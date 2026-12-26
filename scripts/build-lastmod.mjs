#!/usr/bin/env node
/**
 * Writes lib/route-lastmod.json: the date each static route's source last
 * changed in git. The sitemap uses it for honest <lastmod> values instead of
 * stamping every URL with "today" (Google learns to ignore lastmod when it
 * changes without the content changing).
 *
 * Run after content changes and commit the result:
 *   npm run seo:lastmod
 *
 * A route's date is the newest commit touching its page directory (page.tsx,
 * layout.tsx) or a shared data file it renders from.
 */
import { execFileSync } from "node:child_process";
import { readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const APP = "app";
const git = (...paths) =>
  execFileSync("git", ["log", "-1", "--format=%cs", "--", ...paths], { encoding: "utf8" }).trim();

// Shared data that page content comes from
const DATA = {
  "/case-studies": ["lib/case-studies-data.ts"],
  "/glossary": ["lib/glossary-data.ts"],
  "/blog": ["lib/blog-data.ts"],
};

function* pageDirs(dir) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (!statSync(p).isDirectory()) continue;
    if (entry.startsWith("[") || entry.startsWith("(") || entry.startsWith("_")) continue;
    try {
      statSync(join(p, "page.tsx"));
      yield p;
    } catch {
      /* no page in this folder */
    }
    yield* pageDirs(p);
  }
}

const out = { "/": git("app/page.tsx", "components/sections") };
for (const dir of pageDirs(APP)) {
  const route = "/" + relative(APP, dir).split(sep).join("/");
  const extra = DATA[route] ?? [];
  const d = git(dir, ...extra);
  if (d) out[route] = d;
}
// Dynamic case study pages: date of the data their visible content comes from. The template
// directory is left out on purpose, so a metadata-only change (robots, schema) does not move the date.
out["/case-studies/*"] = git("lib/case-studies-data.ts", "lib/case-study-meta.ts", "lib/case-study-pages.ts");
// Location pages: each page's own date, taken from git blame of its entry in the data file
// (the newest commit that touched any line between its slug and the next one).
for (const file of ["lib/locations.ts", "lib/locations-us2.ts", "lib/locations-intl.ts"]) {
  const blame = execFileSync("git", ["blame", "--line-porcelain", "--", file], { encoding: "utf8", maxBuffer: 1 << 28 });
  let time = 0;
  let slug = null;
  for (const line of blame.split("\n")) {
    if (line.startsWith("committer-time ")) time = Number(line.slice(15));
    else if (line.startsWith("\t")) {
      const m = line.match(/^\t\s*slug: "([a-z0-9-]+)"/);
      if (m) slug = `/lead-generation-agency/${m[1]}`;
      if (slug) {
        const date = new Date(time * 1000).toISOString().slice(0, 10);
        if (!out[slug] || date > out[slug]) out[slug] = date;
      }
    }
  }
}

const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync("lib/route-lastmod.json", JSON.stringify(sorted, null, 2) + "\n");
console.log(`wrote lib/route-lastmod.json (${Object.keys(sorted).length} routes)`);
