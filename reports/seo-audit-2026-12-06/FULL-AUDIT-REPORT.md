# Full SEO Audit: qualifiedleadsx.com
Prepared by DEVSYNX | 6 December 2026 | Tool: Claude SEO v2.7.1 (29 skills, 4 specialist analyses)

## 1. Executive verdict

**SEO Health Score: 70.5 / 100.** The business type is agency / B2B services (done-for-you lead generation and appointment setting).

The site itself is technically sound:
- 162 pages, all returning 200
- one self-referencing canonical per page
- no duplicates, broken links, redirect chains or orphan pages
- fully server-rendered

It does not get results for three reasons, in this order:

1. **No real authority.** Semrush (1 Dec) shows:
   - Authority Score 2.
   - 99% of the 2,200 referring domains are rated 0 to 10, and 41% are .shop, .store or .website domains.
   - About 91% of those links point at the homepage.
   - The link network is marked "Suspicious".

   Google's link-spam systems ignore links like these, so the money pages carry no ranking power. Competitors have Authority Scores of 35 to 48 and 5,000 to 10,600 real referring domains.
2. **The money keywords want lists, not a single agency.** "Lead generation agency" and "facebook ads agency" results are about 80% directories and "best agencies" listicles. qualifiedleadsx.com appeared in 0 of 13 category result sets, and 0 of 4 AI-answer category queries cited it. The only route to those queries in the short term is to be listed on the pages that already rank.
3. **Trust signals are weaker than they look.**
   - The same metric appears with different numbers. The show rate is 88.3% on 17 pages, while the case studies show 67% and 48%. Cost per booked call is $4.81 to $45 on money pages but $90 to $180 on the benchmark page.
   - Large totals have no method behind them: "$150M+", "$50M+", "125+ case studies".
   - The site has no public reviews.
   - Several pages compete for the same head terms.

**Biggest lever:** earn real authority and third-party proof: reviews, directory and listicle inclusion, and genuine mentions. At the same time, narrow the site to the verticals where it has proof.

## 2. Coverage and data limitations

| Item | Value |
|---|---|
| Pages crawled | 162 (all 200, crawl complete) |
| Sitemap URLs | 154 |
| Tools used | Claude SEO crawl, render, sitemap, transport, page and content checks; Lighthouse (mobile, lab); Playwright; WebSearch; owner's Semrush export (1 Dec); stored Search Console snapshots (to 25 Nov) |
| Not available | Search Console API (key missing since 26 Nov), GA4, CrUX field data, DataForSEO, Moz, Common Crawl (blocked), off-site profile pages (blocked) |
| Caveats | Lab performance excludes third-party scripts the sandbox blocked. Crawler tests used each vendor's user-agent string, not the vendors' own IPs. WebSearch order only approximates Google rankings. |

## 3. Weighted score breakdown

| Category | Weight | Score | Weighted | Takeaway |
|---|---|---|---|---|
| Technical SEO | 22% | 87 | 19.1 | Clean indexing and canonicals; missing HSTS and security headers; 2-hop http apex redirect |
| Content Quality | 23% | 58 | 13.3 | Conflicting figures, unsupported totals, thin blog posts, templated case studies |
| On-Page SEO | 20% | 66 | 13.2 | Titles not aligned to search wording; cannibalization at title and anchor level |
| Schema | 10% | 70 | 7.0 | Valid JSON-LD; duplicate breadcrumb "Home" on 69 pages, undated Articles, "Team" co-authors |
| Performance (CWV) | 10% | 68 | 6.8 | Homepage mobile LCP 3.5 to 3.7 s and TBT about 1 s from site-wide animation libraries |
| AI Search Readiness | 10% | 68 | 6.8 | Agent infrastructure strong; Bingbot and Applebot get 403; brand absent from AI and search answers |
| Images | 5% | 84 | 4.2 | Alt text present; a few generic alts; some images without dimensions |
| **Total** | | | **70.5** | |

## 4. Why the site is not getting results (root cause analysis)

| # | Cause | Evidence | Impact |
|---|---|---|---|
| 1 | Low-quality, likely ignored backlink profile | AS 2; 99% of referring domains rated 0 to 10; 41% .shop/.store/.website; anchors like "high quality ... online cheap"; graph marked Suspicious | Critical: no ranking power for any competitive term |
| 2 | SERP type mismatch on head terms | 80% of results are directories and listicles; 0 of 13 result sets contain the site | Critical: own pages cannot win these queries near-term |
| 3 | No third-party proof | No reviews found on Clutch, Trustpilot or G2; directory pages show no reviews; review searches return lookalike brands | High: hurts E-E-A-T, listicle selection and AI citations |
| 4 | Inconsistent and unsupported claims | Show rate of 88.3% vs 67% and 48%; cost per call of $4.81 to $45 vs $90 to $180; "$150M+" on 21 pages; "125+ case studies" vs 14 pages | High: trust and quality signals |
| 5 | Cannibalization and title misalignment | /lead-generation-agency titled "Customer Acquisition Agency"; /meta-ads-agency never says Facebook; 32 "B2B appointment setting" anchors point to /appointment-setting | High: Google cannot tell which page to rank |
| 6 | Topical sprawl | About 30 verticals, 10 city pages with no local office, mastermind content; most pages 650 to 1,000 words | Medium: dilutes topical signals; city pages are a doorway risk |
| 7 | Bing and Apple blocked at the host | Bingbot and Applebot get 403 from Hostinger LiteSpeed; GPTBot gets 429 on pages | Medium: ChatGPT search and Copilot draw on Bing |
| 8 | Recent volatility | Google core updates on 10 Nov and pre-announced for December; about 72 pages changed on 30 Nov | Context: date overlap only, not proof of cause |

## 5. Performance snapshot (Lighthouse mobile, lab, 2 runs)

| Page | Score | LCP | TBT | CLS | Transfer |
|---|---|---|---|---|---|
| / | 64 / 61 | 3.53 / 3.67 s | 948 / 1,050 ms | 0 | 885 KiB |
| /appointment-setting | 78 / 91 | 2.81 / 2.75 s | 531 / 82 ms | 0 | 512 KiB |

- The main cause is a 104 KB bundle with three.js and Lenis, plus GSAP (about 2.2 s of CPU), loaded on every page.
- Homepage main-thread work is 9 to 10 s.
- The homepage HTML is 541 KB with 3,508 elements; 41% of it is CSS class text.

## 6. AI and agent readiness

| Check | Result |
|---|---|
| llms.txt and llms-full.txt | Present |
| Markdown on Accept: text/markdown | Working (homepage about 5,000 tokens vs about 104,000 as HTML) |
| MCP server card and /mcp | Working (initialize, tools/list, tools/call) |
| WebMCP tools | Registered on every page |
| robots.txt Content-Signal | search=yes, ai-input=yes, ai-train=no in all 16 groups |
| Lighthouse Agentic Browsing | 3/3 (mobile) |
| Googlebot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended | 200 |
| Bingbot, Applebot | 403 (host bot protection) |
| GPTBot | 429 on pages |

**Search and entity grounding check** (WebSearch proxy, 6 queries):
- **Brand queries:** returned only Agency Spotter and TechBehemoths, not the site itself.
- **Category queries:** the site was cited in 0 of 4.
- **Recheck date:** 5 January 2027.

**Off-site consistency:**
- Agency Spotter lists a New York location; the site says New Delhi office and a Wyoming registered address.
- A "12+ years experience" badge sits next to "founded 2022".

## 7. Keyword opportunities (summary)

The full table is in findings/cluster.md, with 22 keywords and 14 questions. Volumes are blank unless they came from Semrush.

**Winnable now (long-tail with weak competition):**
- exclusive HVAC leads
- how much do HVAC leads cost
- exclusive vs shared HVAC and mortgage leads
- final expense leads exclusive
- pay per lead vs pay per appointment
- appointment setting for consultants

**Content gaps (priority 1):**
- An appointment setting cost and pricing-models guide.
- A "lead generation vs appointment setting" comparison.
- Review collection.
- Directory and listicle inclusion for head terms.

**Competitors:**

| | Authority Score | Reviews | Pages ranking |
|---|---|---|---|
| Belkins | 41 | G2 4.8 from 93 reviews | Service pages, guides and comparison pages |
| LYFE Marketing | 48 | Trustpilot 4/5 from 101 reviews | Not observed in this check |
| WebFX | Not measured | Not measured | Top of listicles |
| qualifiedleadsx.com | 2 | None found | None in the 13 result sets checked |

## 8. Category findings (highlights)

The complete evidence for every finding is in the findings/*.md files.

**Technical:**
- No HSTS, X-Content-Type-Options, frame protection, Referrer-Policy or Permissions-Policy headers.
- http://qualifiedleadsx.com takes 2 hops.
- Some images have no width or height.
- 12x4 px carousel dots.
- 2 noindexed pages are still linked internally.

**Content:**
- Conflicting figures and unsupported totals, as listed in section 4.
- The "391%" statistic appears on 9 pages with an unclear source.
- /case-studies/Dd9D3rnSCMT is a one-line teaser.
- 10 blog posts have 246 to 348 words of main content.
- Case studies are heavily templated (mean 5-gram Jaccard similarity 0.57).
- The guarantee wording differs between the footer and the terms page.

**On-page:**
- Titles don't match the search wording on two money pages.
- Head terms are cannibalized across the homepage, /lead-generation-agency, /services, /high-ticket-lead-generation, /b2b-lead-generation and /for/b2b-services.
- /meta-ads-agency and /paid-social-agency overlap.
- The internal anchor for "B2B appointment setting" points to the wrong page.
- 83 pages each get 160 internal links from sitewide navigation, while some key pages get only 3.

**Schema:**
- A duplicate "Home" breadcrumb on 69 pages.
- 18 Articles have no dates.
- "Team" organizations are listed as co-authors on 36 posts.
- 85 of 88 videos share the same upload date.
- The Organization sameAs includes the founder's personal LinkedIn instead of a company page.

**Images:**
- 9 generic alt texts.
- 1 alt text written in Unicode math-bold characters.
- A YouTube thumbnail preloaded without dimensions.

**What works:**
- Unique metadata on every page.
- All 640 FAQ answers match the visible text.
- The 24 industry pages are genuinely distinct (mean Jaccard 0.063).
- The statistics page ties every figure to a source.
- The site is fully server-rendered.
- The agent infrastructure is complete.

## 9. Ready-to-paste fixes

These are in the fixes/ folder:
- **04-titles-and-descriptions.csv:** proposed titles and descriptions.
- **schema-breadcrumb-case-study.jsonld** and **schema-blogposting-author-publisher.jsonld:** corrected schema.
- **05-copy-and-offsite.md:** figure reconciliation, plus directory profile text.
- **README.md:** the deployment checklist and the facts still marked TO CONFIRM.
