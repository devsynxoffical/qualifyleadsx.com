#!/usr/bin/env node
/* Live check for the daily run: node seo-ops/tools/live-check.cjs /path [/path ...]
   Opens each page on the live site at 390 and 1366 px and reports status, title, canonical,
   JSON-LD, internal links, console errors and horizontal overflow. Exit code 1 if any page fails. */
const { chromium } = require("playwright");
const SITE = "https://www.qualifiedleadsx.com";
const BLOCKED = /googletagmanager|google-analytics|facebook|doubleclick|youtube|ytimg|vimeo|clarity|ERR_TUNNEL|ERR_PROXY|net::ERR_FAILED|403/i;

(async () => {
  const paths = process.argv.slice(2);
  const fs = require("fs");
  const exe = "/opt/pw-browsers/chromium";
  const browser = await chromium.launch(fs.existsSync(exe) && fs.statSync(exe).isFile() ? { executablePath: exe } : {});
  const linkCache = new Map();
  let failed = 0;
  for (const path of paths) {
    const problems = [];
    let info = {};
    for (const width of [390, 1366]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => { if (m.type() === "error" && !BLOCKED.test(m.text())) errors.push(m.text()); });
      const res = await page.goto(SITE + path, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.waitForTimeout(2500);
      const d = await page.evaluate(() => {
        const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
          try { const j = JSON.parse(s.textContent); return (j["@graph"] || [j]).map((n) => [].concat(n["@type"]).join("+")); } catch { return ["INVALID"]; }
        }).flat();
        return {
          title: document.title,
          canonical: document.querySelector('link[rel="canonical"]')?.href || "",
          robots: document.querySelector('meta[name="robots"]')?.content || "",
          h1: document.querySelectorAll("h1").length,
          ld,
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          links: [...new Set([...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute("href").split("#")[0].split("?")[0]).filter(Boolean))],
        };
      });
      if (res.status() !== 200) problems.push(`${width}px status ${res.status()}`);
      if (d.overflow > 1) problems.push(`${width}px horizontal overflow ${d.overflow}px`);
      if (errors.length) problems.push(`${width}px errors: ${[...new Set(errors)].slice(0, 3).join(" | ")}`);
      if (width === 1366) {
        info = d;
        const want = SITE + (path === "/" ? "" : path);
        if (d.canonical.replace(/\/$/, "") !== want) problems.push(`canonical ${d.canonical}`);
        if (!d.title || d.title.length > 60) problems.push(`title length ${d.title.length}`);
        if (d.h1 !== 1) problems.push(`h1 count ${d.h1}`);
        if (d.ld.includes("INVALID") || !d.ld.length) problems.push("JSON-LD missing or invalid");
        if (/noindex/.test(d.robots)) problems.push("noindex");
        for (const l of d.links) {
          if (!linkCache.has(l)) {
            const r = await page.request.get(SITE + l, { maxRedirects: 0 }).catch(() => null);
            linkCache.set(l, r ? r.status() : 0);
          }
          const s = linkCache.get(l);
          if (s !== 200) problems.push(`link ${l} returns ${s}`);
        }
      }
      await page.close();
    }
    if (problems.length) failed++;
    console.log(`${problems.length ? "FAIL" : "OK  "} ${path} | title(${info.title.length}) "${info.title}" | schema: ${[...new Set(info.ld)].join(", ")} | ${info.links.length} links`);
    for (const p of problems) console.log("     - " + p);
  }
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
