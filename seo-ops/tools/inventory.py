#!/usr/bin/env python3
"""Builds seo-ops/pages.csv, keywords.csv and similarity.csv from the last build (.next/server/app),
the live sitemaps and the Search Console exports in seo-ops/data. Run after `npm run build`."""
import csv, glob, html, json, os, re, subprocess, collections

ROOT = ".next/server/app"
SITE = "https://www.qualifiedleadsx.com"
N = 6  # shingle length in words

def text_of(doc):
    m = re.search(r"<main\b.*?</main>", doc, re.S | re.I)
    main = m.group(0) if m else doc
    main = re.sub(r'<section class="marquee-row.*?</section>', " ", main, flags=re.S)
    main = re.sub(r"<(script|style|svg|noscript|nav|footer|header|template)\b.*?</\1>", " ", main, flags=re.S | re.I)
    main = re.sub(r"<[^>]+>", " ", main)
    return re.sub(r"\s+", " ", html.unescape(main)).strip()

def kind(p):
    if p.startswith("/lead-generation-agency/"): return "location"
    if p.startswith("/case-studies/"): return "case study"
    if p.startswith("/blog/category/"): return "blog category"
    if p.startswith("/blog/"): return "blog post"
    if p.startswith("/for/"): return "industry"
    if p.startswith("/tools/"): return "tool"
    if p.startswith("/compare/"): return "comparison"
    if p.startswith("/benchmarks/"): return "benchmark"
    if p.startswith("/mastermind/"): return "training"
    if re.search(r"-leads$", p): return "lead type"
    if p.startswith("/meta-ads-for-") or p.startswith("/appointment-setting-for-"): return "service by audience"
    if p in ("/privacy", "/terms", "/disclaimer"): return "legal"
    if p in ("/", "/blog", "/for", "/tools", "/compare", "/benchmarks", "/mastermind", "/case-studies", "/lead-generation-agency", "/services", "/glossary"): return "hub"
    return "service or other"

sitemap = set()
for s in ("core", "industries", "locations", "content"):
    xml = subprocess.run(["curl", "-s", f"{SITE}/sitemap-{s}.xml"], capture_output=True, text=True).stdout
    sitemap |= {u.replace(SITE, "") or "/" for u in re.findall(r"<loc>(.*?)</loc>", xml)}

lastmod = json.load(open("lib/route-lastmod.json"))
gsc_pages = {r["page"].replace(SITE, "") or "/": r for r in csv.DictReader(open("seo-ops/data/Pages.csv"))}
top_query = {}
for r in csv.DictReader(open("seo-ops/data/QueryPages.csv")):
    p = r["page"].replace(SITE, "") or "/"
    if p not in top_query or int(r["impressions"]) > int(top_query[p]["impressions"]): top_query[p] = r

pages = {}
for f in glob.glob(ROOT + "/**/*.html", recursive=True):
    path = "/" + os.path.relpath(f, ROOT)[:-5]
    if path == "/index": path = "/"
    if path.startswith("/_") or path in ("/404", "/500"): continue
    doc = open(f, encoding="utf-8").read()
    title = html.unescape((re.search(r"<title>(.*?)</title>", doc, re.S) or [None, ""])[1])
    robots = (re.search(r'<meta name="robots" content="([^"]*)"', doc) or [None, "index, follow"])[1]
    canon = (re.search(r'<link rel="canonical" href="([^"]*)"', doc) or [None, ""])[1]
    words = text_of(doc).split()
    pages[path] = dict(path=path, type=kind(path), title=title, robots=robots, canon=canon, words=words)

# shared text inside each templated group
groups = collections.defaultdict(list)
for p in pages.values(): groups[p["type"]].append(p)
sim_rows = []
for g, members in groups.items():
    if len(members) < 3 or g in ("hub", "legal", "service or other"): continue
    sh = {m["path"]: [" ".join(m["words"][i:i + N]).lower() for i in range(max(0, len(m["words"]) - N + 1))] for m in members}
    count = collections.Counter()
    for p, lst in sh.items():
        for s in set(lst): count[s] += 1
    for m in members:
        lst = sh[m["path"]]
        if not lst: continue
        covered = [False] * len(m["words"])
        shared = 0
        for i, s in enumerate(lst):
            if count[s] > 1:
                shared += 1
                for k in range(i, i + N): covered[k] = True
        m["shared"] = round(100 * shared / len(lst))
        m["unique_words"] = covered.count(False)
        sim_rows.append((g, m["path"], len(m["words"]), m["shared"], m["unique_words"]))

with open("seo-ops/similarity.csv", "w", newline="") as f:
    w = csv.writer(f); w.writerow(["group", "url", "words", "shared_text_pct", "unique_words", "flag"])
    for g, p, n, s, u in sorted(sim_rows, key=lambda r: (r[0], -r[3])):
        w.writerow([g, p, n, s, u, "over 40% shared" if s > 40 else ("under 600 unique words" if u < 600 else "")])

def kw_from_title(t):
    t = re.split(r"\s[|:]\s|\s\|\s", t)[0]
    return re.sub(r"\s+", " ", t).strip().lower()

with open("seo-ops/pages.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["url", "type", "main_keyword_from_title", "top_query_90d", "word_count", "shared_text_pct", "unique_words", "indexable", "in_sitemap",
                "last_seo_edit", "clicks_90d", "impressions_90d", "position_90d", "status"])
    for p in sorted(pages.values(), key=lambda p: (p["type"], p["path"])):
        g = gsc_pages.get(p["path"], {})
        idx = "no" if "noindex" in p["robots"] else "yes"
        status = []
        if idx == "no": status.append("noindex")
        if idx == "yes" and p["path"] not in sitemap: status.append("indexable but not in sitemap")
        if idx == "no" and p["path"] in sitemap: status.append("noindex in sitemap")
        if p.get("shared", 0) > 40: status.append("over 40% shared text")
        elif "unique_words" in p and p["unique_words"] < 600: status.append("under 600 unique words")
        pos = float(g["position"]) if g else None
        if g and 4 <= pos <= 30 and int(g["impressions"]) >= 20: status.append("striking distance")
        if not g and idx == "yes": status.append("no impressions in 90 days")
        tq = top_query.get(p["path"])
        w.writerow([p["path"], p["type"], kw_from_title(p["title"]), tq["query"] if tq else "", len(p["words"]), p.get("shared", ""), p.get("unique_words", ""),
                    idx, "yes" if p["path"] in sitemap else "no", lastmod.get(p["path"], ""), g.get("clicks", 0), g.get("impressions", 0), g.get("position", ""), "; ".join(status)])

# keyword tracker: every query/page pair with 5+ impressions; volume and difficulty need a paid tool
with open("seo-ops/keywords.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["keyword", "url", "volume", "difficulty", "impressions_90d", "clicks_90d", "current_position", "target_position"])
    for r in sorted(csv.DictReader(open("seo-ops/data/QueryPages.csv")), key=lambda r: -int(r["impressions"])):
        if int(r["impressions"]) < 5: continue
        pos = float(r["position"])
        w.writerow([r["query"], r["page"].replace(SITE, "") or "/", "", "", r["impressions"], r["clicks"], pos, 3 if pos <= 10 else 10 if pos <= 30 else 20])

missing = sorted(sitemap - set(pages))
print("pages", len(pages), "sitemap", len(sitemap), "sitemap urls without a built page:", missing[:10])
by = collections.Counter(p["type"] for p in pages.values()); print(dict(by))
for g in sorted(groups):
    ms = [m for m in groups[g] if "shared" in m]
    if ms: print(f"{g:22} n={len(ms):3} median shared {sorted(m['shared'] for m in ms)[len(ms)//2]}%  over40={sum(m['shared']>40 for m in ms)}  under600={sum(m['unique_words']<600 for m in ms)}  median unique words {sorted(m['unique_words'] for m in ms)[len(ms)//2]}")
