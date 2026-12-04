#!/usr/bin/env node
/**
 * 4 Dec 2026 (agent readiness): writes a Markdown version of every indexable page so agents
 * that send `Accept: text/markdown` get clean text instead of ~500 KB of HTML.
 *   /           -> public/index.md
 *   /some/path  -> public/md/some/path.md
 * middleware.ts rewrites Markdown requests to these files. Runs in `postbuild` after
 * build-llms-full.mjs; the output is also committed so it exists if a host skips lifecycle scripts.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, rmSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";

const SITE = "https://www.qualifiedleadsx.com";
const ROOT = ".next/server/app";
const OUT = "public/md";

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");

const abs = (href) => (href.startsWith("/") ? `${SITE}${href}` : href);

function toMarkdown(html) {
  let main = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? html;
  const h1 = main.search(/<h1\b/i);
  if (h1 > 0) main = main.slice(h1);
  main = main
    .replace(/<header\b[\s\S]*?<\/header>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>|<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
    .replace(/<nav\b[\s\S]*?<\/nav>/gi, " ")
    .replace(/<(button|form|iframe|video|canvas)\b[\s\S]*?<\/\1>/gi, " ");
  const md = main
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, (_, t) => `\n\n# ${t}\n\n`)
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_, t) => `\n\n## ${t}\n\n`)
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, (_, t) => `\n\n### ${t}\n\n`)
    .replace(/<a\b[^>]*href="([^"#][^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, text) => {
      const t = text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      return t ? ` [${t}](${abs(href)}) ` : " ";
    })
    .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, t) => `**${t.replace(/<[^>]+>/g, "").trim()}**`)
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<\/(p|div|section|article|tr|ul|ol|table|blockquote|h[1-6])>/gi, "\n")
    .replace(/<(td|th)[^>]*>/gi, " | ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
  return decode(md)
    .split("\n")
    .map((l) => l.replace(/[ \t]+/g, " ").replace(/ ([.,;:])/g, "$1").trim())
    .filter((l, i, arr) => l && !(l === arr[i - 1]))
    .join("\n")
    .replace(/\n(#+ )/g, "\n\n$1")
    .replace(/(\n#+ [^\n]+)\n/g, "$1\n\n")
    .replace(/\n{3,}/g, "\n\n");
}

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, acc);
    else if (name.endsWith(".html")) acc.push(p);
  }
  return acc;
}

if (!existsSync(ROOT)) {
  console.warn("build-markdown: no prerendered pages found, skipping");
  process.exit(0);
}
if (existsSync(OUT)) rmSync(OUT, { recursive: true });

let count = 0;
for (const file of walk(ROOT)) {
  const rel = file.slice(ROOT.length).replace(/\.html$/, "");
  if (/\/(_not-found|404|500|_global-error)$/.test(rel)) continue;
  const html = readFileSync(file, "utf8");
  if (/<meta name="robots" content="[^"]*noindex/i.test(html)) continue;
  const path = rel === "/index" ? "/" : rel;
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? path);
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? "");
  const body = `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(desc)}\nurl: ${SITE}${path === "/" ? "/" : path}\n---\n\n${toMarkdown(html)}\n\n---\nSite index for agents: ${SITE}/llms.txt\nBook a free strategy call: ${SITE}/book-your-call\n`;
  const out = path === "/" ? "public/index.md" : `${OUT}${path}.md`;
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, body);
  count++;
}
console.log(`wrote Markdown for ${count} pages (public/index.md and public/md/)`);
