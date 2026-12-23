# SEO / AEO / GEO work log

One entry per working session. Every item marked done was implemented, built and checked
(type check, lint, `npm run seo:validate`, `npm run seo:links`) before it was pushed.
"Live" means pushed to `main`; Hostinger deploys from `main`.

Daily metrics come from `npm run seo:daily` (Search Console) and are stored in
`reports/seo-tracking.csv`.

---

## 2026-11-10 (session 2)

**Data:** last 28 days: 351 impressions, 6 clicks, 57 pages and 51 queries with impressions,
3 queries on page 1. Last 7 days: 135 impressions, 1 click, average position 53.8.
91 of 112 sitemap URLs indexed (URL Inspection, 10 Nov).

**New queries found:** solar appointments cluster (6 queries, positions 48–95), virtual
assistant appointment setter cluster (4 queries, 45–80), "best practices for facebook ads
management for coaches" (61.5), "bid strategy calculator" (47.5).

**Done**
- `/for/solar-companies`: new section comparing bought vs exclusive solar appointments,
  two real solar campaign results, 5-step process, 3 FAQs; title "Solar Appointment
  Setting: Exclusive, Pre-Qualified Leads".
- `/compare/appointment-setter-vs-va`: "What is a virtual appointment setter?" answer,
  comparison table, when to use each, 2 FAQs; title "Appointment Setter vs Virtual
  Assistant (VA): Which to Hire".
- `/blog/meta-ads-for-coaches-guide`: "Best practices for Facebook ads management for
  coaches" section and matching FAQ.
- Removed visitor-facing "AEO Direct Answer" / "(AEO / GEO)" labels on 55 files; the
  answer blocks now read "Quick answer" (content and structured data unchanged).
- `scripts/seo-daily.mjs` (`npm run seo:daily`): daily Search Console tracking, new-query
  detection and striking-distance list.

---

## 2026-11-10 (session 3): Google Analytics 4

**Done**
- GA4 tag `G-QQLRYFBWPL` (stream "Qualifiedleadsx", ID 16314271000) on every page, loaded
  after the page is interactive.
- Lead events sent to GA4 (verified in a browser against the production build):
  `generate_lead` (form=booking) on booking-form submit, `generate_lead` (form=email_optin) on
  the email opt-in forms, `contact` (method=whatsapp) on WhatsApp clicks, `view_booking_form`
  when the booking form is shown. Meta Pixel events are unchanged.

**Owner actions**
- In GA4 → Admin → Events (after the first events arrive, up to 24 h), mark `generate_lead`
  and `contact` as **key events**.
- In GA4 → Admin → Property access management, add the tracking service account as
  **Viewer** so the daily session can report organic leads.
- Link GA4 to Search Console (Admin → Product links → Search Console links).

## 2026-11-11 (daily session)

**Data (Search Console):** last 28 days: 382 impressions (was 351), 6 clicks, 60 pages
(was 57), 54 queries (was 51), 4 on page 1 (was 3). Last 7 days: 148 impressions, 1 click,
average position 52.5. New queries: "speed to lead statistics" (88), "lead generation
calculator" (64), a Turkish SaaS lead-gen question (/for/saas, position 1).

**Indexing:** 35 URLs submitted to the Indexing API at 04:15 UTC; all rejected with 429
("Publish requests per day" already used by the shared Google Cloud project). A retry is
scheduled for 08:20 UTC, after the quota reset. **Retry at 08:21 UTC: 38 URLs submitted, 38 accepted, 0 failed**
(the 21 not-indexed sitemap URLs plus 17 new or updated pages from 10–11 Nov). Accepted means
Google received the crawl request; it is not confirmation of indexing.

**Done**
- New tool `/tools/meta-ads-bid-strategy-calculator` ("bid strategy calculator" query on
  /tools): cost cap per lead and per booked call, target and break-even cost per client,
  strategy recommendation from Meta's ~50 events/week learning threshold. Added to the tools
  hub, footer, related links, sitemap, IndexNow list and llms.txt. Maths checked by hand.
- `/meta-ads-for-law-firms` (239 → 633 unique words): four real MVA/PI results, intake
  process, 2 FAQs; title "Facebook Ads for Law Firms: Exclusive MVA & PI Leads".
- `/meta-ads-for-med-spas` (230 → 490): two real results, best practices, FAQ.
- `/meta-ads-for-real-estate-investors` (227 → 510): two real results, seller offers,
  2 FAQs targeting "motivated seller leads"; title "Facebook Ads for Real Estate Investors:
  Seller Leads".

## 2026-11-11 (session 2: fresh audit + Bing Webmaster Tools)

**Google index audit (URL Inspection, all 119 sitemap URLs, ~08:40 UTC):** 98 indexed
(was 91/112 on 10 Nov), 17 "Discovered – not indexed", 4 unknown. All 7 pages published
10–11 Nov were indexed within ~24 h (both calculators, 3 case studies, 2 guides). No
canonical conflicts. 8 rich-result FAILs are pages last crawled before the 10 Nov breadcrumb
fix went live; they should clear on recrawl. 12 updated URLs submitted to the Indexing API
(12 accepted).

**Pages improved:** /for/real-estate-investors (225 → 573 unique words; owns "motivated seller
leads", "investor lead broker", "pre-qualified investor leads"); /meta-ads-for-real-estate-
investors refocused on Facebook ads + Meta Housing Special Ad Category; CPA vs CPL post
(330 → 731, title matches the query); lead-gen cost post (quick cost summary + FAQ);
high-ticket sales post (title); /benchmarks/close-rate (title/description lead with
numbers; position 3.5, 0 clicks); /meta-ads-agency (description no longer says
"guaranteed booked calls"); cost per booked call calculator ("cost per qualified meeting");
blog hub links to the service pages; breakdowns on the 3 unindexed case studies.

**Bing Webmaster Tools (API):** site verified; ~27 pages in Bing's index; 0 impressions;
sitemap last read 4 Nov with 29 URLs. Resubmitted sitemap.xml + 3 child sitemaps (Bing read
all four on 11 Nov: 36/31/52 URLs, Success). Submitted 100 priority URLs with SubmitUrlBatch
(daily quota 100 → 0). IndexNow rejects the key ("UserForbiddedToAccessSite") although the
key file is live.

**Crawler access check (`npm run seo:bots`):** Googlebot, OAI-SearchBot, PerplexityBot,
ClaudeBot and browsers get 200. Requests with a "bingbot" user agent get 403 from
Hostinger/LiteSpeed on every URL, and GPTBot gets 429. These tests come from a non-Microsoft
IP, so the 403 may be bot verification; Bing's real sitemap fetch succeeded today. Needs an
owner check (below).

**Tooling:** `npm run seo:bots` (crawler access), `npm run seo:bing` (Bing status / sitemap
and URL submission; key via BING_WEBMASTER_API_KEY, never committed). Node needs
`NODE_USE_ENV_PROXY=1` in this cloud environment. New personal environment
"qualifyleadsx.com" allows Bing, IndexNow, the live site and Google APIs.

**Owner actions**
- Bing Webmaster Tools → URL Inspection → "Live URL" on the homepage: confirm Bingbot gets 200.
- If it does not, or IndexNow keeps failing: in hPanel check the website's security / bot
  protection settings, or ask Hostinger support to allow verified Bingbot and Microsoft's
  IndexNow key verifier (evidence: LiteSpeed returns 403 to user agents containing
  "bingbot"/"adidxbot" on every URL, including robots.txt and the key file).
- Optional: GPTBot gets 429; allow it if you want OpenAI training crawls (ChatGPT search
  uses OAI-SearchBot, which is allowed).

## 2026-11-12 (daily session)

**Data (Search Console):** last 28 days: 423 impressions (was 382 on 11 Nov), 6 clicks, 62 pages
(was 60), 62 queries (was 54), 4 on page 1. Last 7 days: 177 impressions, 1 click, average
position 54.9. New queries (8): "cost per qualified meeting" (11 impressions, position 83, cost
per booked call calculator), "outsourced closers" (34), "speed to lead stats" (34), "speed to lead
study" (97), "speed to lead ai" (65), "med spa lead generation" (77), "meta ads coaching" (91),
"digital customer acquisition agency" (87). Striking distance: "the closer matrix reviews" (8.2),
"facebook ads targeting for high ticket products" (18.5), "b2b roas" (14.3); all three pages were
retitled 10–11 Nov, so left unchanged to let Google re-evaluate.

**Done (live, verified on www.qualifiedleadsx.com)**
- `/outsourced-sales-closers`: title "Outsourced Sales Closers: Commission-Based Closers"; new
  section on what outsourced closers do and when to hire them, outsourced vs in-house table,
  three checks before hiring, 2 FAQs. Only facts already on the page (10–15% commission,
  $3K–$25K offers, weekly call audits, 14-day onboarding).
- Cost per booked call calculator: title and H1 now include "Qualified Meeting"; quick answer
  defines cost per qualified meeting.
- Speed to lead statistics post: studies heading names HBR, MIT and InsideSales.com.
- New page (built 11 Nov at the owner's request): `/mastermind/personal-injury-facebook-ads`
  (Sniper Method mastermind with Vimeo video); description shortened to 148 characters.

**Indexing:** Google Indexing API: 27 submitted, 27 accepted (new mastermind page, mastermind
hub, today's 3 changed pages and the not-indexed sitemap URLs from the 11 Nov inspection). Bing:
27 URLs submitted. Accepted means the crawl request was received, not that the page is indexed.

**Checks:** Googlebot, OAI-SearchBot, PerplexityBot, ClaudeBot 200; Bingbot 403 and GPTBot 429
(unchanged, owner action below). Bing: sitemaps read 11 Nov, 0 impressions, 0 crawl issues.

## 2026-11-12 (session 2: full strategy pass)

Full report: `reports/QualifiedLeadsX_SEO_Strategy_Report_Nov_12_2026.html` (and .pdf).

**Index audit (URL Inspection, all 120 sitemap URLs):** 99 indexed (was 98/119), 12 "Discovered –
not indexed", 9 unknown (includes the PI mastermind page published 11 Nov). All 120 return 200
live. 8 rich-result FAILs and 3 calculator canonical mismatches are stale crawls (6–10 Nov,
before earlier fixes); verified clean live, recrawl requested.

**Done (live, verified)**
- Cannibalisation / wrong page: homepage now targets "client & customer acquisition agency"
  (23 impressions were landing on /for/agencies) with a new FAQ; /for/agencies links that phrase
  to the homepage. /lead-generation-agency owns "qualified lead generation services" and no longer
  says "30–50 calls guaranteed". /high-ticket-lead-generation title adds "Agency" and the blog hub
  links to it with the exact anchor. /appointment-setting title: "Qualified Appointments Booked".
- CAC benchmarks post description leads with its own figures; solar FAQ on preset residential
  appointments.
- New guide `/blog/buy-qualified-leads-vs-generating-your-own` for the "buy qualified/coaching
  leads, buy solar appointments, qualified b2b leads, investor lead broker" cluster (real
  campaign data only).
- Results gallery (ClientSuccess): 60 screenshots to WebP with width/height, 48.2 MB → 3.6 MB.
  Mobile full-scroll image bytes: homepage 9.8 → 1.6 MB, PI mastermind 9.3 → 1.2 MB.

**Indexing:** Google 15 more accepted (42 today in total), Bing 15 more (42 today).

**Backlog additions**
- Homepage mobile TBT 2.6 s (lab): profile and defer animated shader backgrounds and
  below-the-fold video on mobile without changing the design.
- Re-inspect the 8 rich-result pages and 3 calculators on 15–16 Nov.
- Check positions for customer acquisition agency / qualified lead generation services / high
  ticket lead generation in 7–10 days.

**Owner actions (authority):** Source of Sources, Qwoted, Featured.com and Help a B2B Writer for
expert-quote links using the /benchmarks data; agency/coaching podcast guesting; Clutch and
DesignRush profiles with 3–5 reviews.

## 2026-11-12 (session 3: homepage speed)

**Root cause (CPU profile, mobile, 4x CPU):** the WebGL hero (three.js with three post-processing
passes, two of them bloom) caused about 3.5 s of the homepage's ~4 s Total Blocking Time; with its
chunk blocked, TBT was ~0.56 s.

**Fix (live, verified):** on phones and low-core devices the hero renders at 1x pixel density,
at most 30 fps, and draws one fully faded-in frame on load; the animation loop starts on the first
scroll, touch or key press (the hero is scroll-driven). Unused shadow map removed. Desktop unchanged.

**Result (lab, live site):** TBT 3.5–5.2 s → 1.0–1.25 s (4x CPU). With slow 4G (cwv.cjs): LCP
2.7 s → 1.2 s, TBT 2.6 s → 1.1 s, CLS 0. Before/after screenshot:
`reports/screenshots/homepage-hero-before-after-mobile.png`.

## 2026-11-13 (daily session)

**Data (Search Console):** last 28 days: 448 impressions (was 423), 6 clicks, 65 pages (was 62),
66 queries (was 62), 5 on page 1 (was 4). Last 7 days: 194 impressions, 1 click, average position
55.7. New queries: "buy investor leads" (85.5), "meta ads for med spa" (79), "lead qualifying
services" (57), "qualified case studies" (7). Striking-distance pages unchanged (retitled 10–11 Nov).

**Bing:** 66 pages in Bing's index (was ~27 on 11 Nov); first Bing impression recorded. Bingbot user
agent still gets 403 from Hostinger in our test; GPTBot 429.

**Done (live, verified)**
- Thin service-for-industry pages upgraded with page-specific sections and 2 FAQs each, real case
  data only: `/appointment-setting-for-coaches` (321 → 433 unique words; coaching cases $203,941,
  $157,184, $150,348), `/appointment-setting-for-agencies` (300 → 384; $846K and $639K agency
  cases), `/meta-ads-for-saas` (312 → 409; AI SaaS 320 customers, $71,934 in 24 days, 2.78 ROAS).
  New titles on all three.
- `/meta-ads-for-med-spas`: title and H1 "Meta & Facebook Ads for Med Spas".
- `/for/real-estate-investors`: FAQ for "buy investor leads" and a link to the buying-leads guide.

**Indexing:** Google 25 submitted, 25 accepted (today's 5 pages + 20 not-indexed sitemap URLs from
the 12 Nov inspection). Bing: 25 submitted.

**Next:** remaining thin pages (meta-ads-for-coaches, -consultants, -course-creators,
-financial-advisors, appointment-setting-for-consultants, -saas); re-inspect all sitemap URLs on
15–16 Nov.

## 2026-11-13 (session 2: master SEO/AEO/GEO prompt)

Full report: `SEO_FIX_REPORT.md`. Baseline and after audits: `audit/baseline.*`, `audit/after.*`.
Done (live, verified): robots for all bots, single-hop 301s, OG image on every page (71 missing),
Reveal performance fix (home TBT 3.28 to 2.59 s live), 3 merges (301 via middleware) and 3 noindexes,
8 thin pages upgraded today, brand-facts source, founder Gaurav Kapoor + /about/gaurav-kapoor,
bylines and real updated dates, short answers on 15 money pages, llms-full.txt, GEO prompts,
5 new GA4 events. Indexing: Google 21 accepted, Bing 21 submitted.
Open: Hostinger blocks Bingbot/Applebot (403) and GPTBot (429); home Lighthouse 51; 46 pages under 5 FAQs.

## 2026-11-14 (daily session)

**Data (Search Console):** latest day 33 impressions (highest single day so far); last 7 days 233
impressions (was 194), 1 click; last 28 days 499 impressions (was 448), 6 clicks, 71 pages, 77
queries (was 66), 5 on page 1. New queries (11) include "hvac meta ads" (3), "lead conversion rate
calculator" (90), "roas benchmarks by industry" (38), "alternatives to qualified" (81).

**Done (live, verified)**
- New tool `/tools/lead-conversion-rate-calculator`: booking, show, close and lead-to-client
  rates, revenue per lead, weakest stage (compared only with the site's published 58.2% show rate
  and 24-31% close rate). Tested in a browser; added to tools hub, footer, related links, content
  sitemap, IndexNow list and llms.txt.
- B2B ROAS post: title "B2B ROAS Benchmarks by Industry (2026)" and a section of ROAS figures
  from published case studies, each linked (HVAC 12.70, med spa ~7.1x, LTO 3.32x, membership
  ~3.0x, AI SaaS 2.78, booking funnel 2.72).
- HVAC guide title: "Facebook & Meta Ads for HVAC Companies: Real Numbers".

**Indexing:** URL Inspection on all 117 sitemap URLs: 97 indexed (99/120 on 12 Nov; merged pages
removed), 12 discovered not indexed, 7 unknown. Newly indexed: /about/gaurav-kapoor,
/b2b-lead-generation, /blog/buy-qualified-leads-vs-generating-your-own,
/mastermind/personal-injury-facebook-ads. Rich-result FAILs: same 8 pages, all last crawled
6-10 Nov (before the fix). Google Indexing API: 4 accepted; Bing: 4 submitted.

**Owner actions unchanged:** Hostinger blocks Bingbot (403) and GPTBot (429); GSC "Validate fix"
on Breadcrumbs.

## 2026-11-15 (daily session)

**Data (Search Console):** latest day 44 impressions (new high); last 7 days 273 impressions (was
233), 1 click, average position 51.4 (was 54.8); last 28 days 553 impressions (was 499), 6 clicks,
73 pages, 87 queries (was 77), 8 on page 1 (was 5). New queries (10) include "how to get marketing
qualified leads" (position 6.7), "va appointment setter" (36), "appointment setting virtual
assistant" (60.5), "lead generation roi calculator" (94), "meta ads for hvac contractors" (91).

**Done (live, verified)**
- `/blog/how-to-qualify-leads`: title "How to Qualify Leads and Get Marketing Qualified Leads",
  new description; the 5-point checklist is now listed (budget, authority, need, timeline, fit);
  new section on getting MQLs and MQL vs SQL; 2 FAQs.
- `/compare/appointment-setter-vs-va`: FAQ "Should I hire a VA appointment setter?".
- `/tools`: ROAS calculator described as a lead generation ROI calculator.
- Commits are now authored by DEVSYNX with no Claude attribution (owner request, 14 Nov).

**Indexing:** Google Indexing API 23 accepted (3 changed pages + the 20 not-indexed sitemap URLs
from the 14 Nov inspection); Bing 23 submitted. Bing: 68 pages in index.

**Owner actions unchanged:** Hostinger blocks Bingbot (403) and GPTBot (429).

## Backlog (highest impact first)

1. Resubmit the 21 not-indexed URLs and the new URLs to the Indexing API (quota resets daily).
2. Done 11 Nov: bid strategy calculator. Next tool candidate: "lead generation calculator" (pos 64 on /tools).
3. Striking distance: /blog/high-ticket-sales-training-framework (8.2), broad targeting post
   (18.5), B2B ROAS post (14.3), /meta-ads-agency (8.2): CTR-focused titles and answer blocks.
4. Thin service-for-industry pages (meta-ads-for-*, appointment-setting-for-*): upgrade in
   batches of 3–5 using real case data.
5. Align booked-call cost on /blog/how-much-does-meta-ads-cost ($140–$280) with the
   benchmark pages ($90–$180).
6. The 10 original named case studies: add written breakdowns like the 3 published on 10 Nov.
7. Done 12 Nov: homepage mobile TBT (3D hero) cut to ~1 s.
8. New supporting guides only where a query cluster appears in Search Console.

## Needs the owner (cannot be done from the codebase)

- **Directory and citation profiles** (backlinks + AI-search mentions): Clutch, DesignRush,
  GoodFirms, Sortlist, G2 services, Crunchbase, LinkedIn company page. Copy is ready in
  `docs/growth-playbook/brand-profile-kit.md`.
- **Reviews** on Clutch / Google from 3–5 clients (needed before any review schema).
- **Google Analytics 4 access** for the tracking service account (Viewer), so organic leads
  and conversions can be tracked; Search Console covers impressions and clicks only.
- **Search Console:** resubmit `/sitemap.xml`; "Validate fix" on the Breadcrumbs report.
- **Bing Webmaster Tools:** add the site and submit the sitemap (feeds ChatGPT search and Copilot).
- **OpenSEO credits** (4 left) if keyword-volume, backlink or AI-visibility data is wanted.

## 2026-11-16: Google Business Profile (locations/6499443464649758122, via Windsor)
- Status: API reports OPEN; re-asserted OPEN. `has_google_updated=true`: Google-applied edits are waiting for the owner's review (likely source of the "Permanently closed" label).
- Updated: description (no URL), website https://www.qualifiedleadsx.com/, primary phone +91 96256 95456, 8 service items, appointment link /book-your-call.
- Photos uploaded from /gbp/: logo (profile), cover, 5 client-result screenshots (AT_WORK).
- 3 posts published: HVAC case study (Learn more), Lead Conversion Rate Calculator (Learn more), open-for-clients post (Book).
- Owner-only: review Google updates in the dashboard, remove keyword stuffing from the business name, add real office/team photos.

## 2026-11-16 (daily run, 08:44 UTC)
**Measured:** GSC last 28 days 620 impressions, 6 clicks, 80 pages, 97 queries, 8 on page 1; last 7 days 305 impressions, 1 click, avg position 47.9. 10 new queries (top: "marketing efficiency ratio calculator" pos 18 → /tools). Bing: 68 indexed, 0 crawl issues, 3 impressions in 18 days.
**Indexing:** Bing 23 URLs submitted (all not-indexed sitemap URLs + 3 changed pages). Google Indexing API 6 accepted today (plus 12 earlier today with the diagnosis).
**Done:** no page edits. Following SEO_DIAGNOSIS_2026-11-16.md: core-page metadata freeze until 14 Dec; striking-distance pages (b2b ROAS post, broad-targeting post) already have 5+ internal links.
**Backlog:** backlink plan (docs/backlink-plan-qualifiedleadsx.pdf, local only, PDFs are gitignored); re-check on 30 Nov whether /lead-generation-agency replaced /for/agencies for "customer acquisition agency"; /blog/how-to-qualify-leads is "crawled, not indexed" despite pos 9.6 for "how to get marketing qualified leads": resubmitted, do not rewrite again.
**Owner actions:** week 1 of the backlink plan (Clutch, G2, DesignRush, LinkedIn company page, Crunchbase, 5 review requests); decide the address rule (Wyoming vs Delhi).

## 2026-11-16 (PM): personal injury leads
**Demand (Keyword Planner, US, Nov 2025–Oct 2026, from the user):** personal injury leads 100–1K (3-month +900%), personal injury lead generation 100–1K, lead generation (for) personal injury 100–1K, personal injury leads for attorneys 10–100, personal injury leads for sale 10–100, personal injury lead generation companies 10–100. Credit repair leads / credit repair lead generation 100–1K each.
**Done:** new /personal-injury-leads (title "Personal Injury Leads: Exclusive MVA Lead Generation"). Only numbers from the MVA case study; answers "for sale" honestly (we don't resell leads). Linked from /for/law-firms, PI mastermind, MVA case study, law-firm related links, sitemap, llms.txt, llms-full.txt. Live (HTTP 200, verified). Google Indexing API 4 accepted, Bing 4 submitted.
**Not done, needs the owner:** credit repair leads page. The site has no credit repair client, campaign or result to build it on; waiting for real data.
**Flagged:** /for/law-firms and /meta-ads-for-law-firms show stats with no source on the site (3.8x pipeline growth, 83–84% show rate, "100% state bar compliant", "15 to 35 retainers monthly", "80% lower cost than Google"). Owner to confirm or remove.
**Seen:** a Clutch profile (clutch.co/profile/qualifiedleadsx) was added to schema sameAs, the footer and About page upstream.

## 2026-11-17: SEO/AEO/GEO cycle (see SEO_REPORT_2026-11-17.md)
**Done:**
- 23 titles shortened to 60 characters or fewer (keyword prefix kept).
- 6 descriptions trimmed to 155 characters or fewer.
- Unsourced law-firm stats replaced with the MVA case study figures.
- llms files list the Clutch, Crunchbase and Trustpilot profiles.
- PI page added to the footer.
- AEO question on the broad-targeting post matched to its query.

**Indexing:**
- Google Indexing API: 6 accepted, 23 got 429 (quota); resubmit 18 Nov.
- Bing: 29 accepted.
- /blog/how-to-qualify-leads is now indexed.
- 13 URLs discovered but not indexed, 7 unknown to Google, 1 crawled but not indexed.

**Backlog:**
- Resubmit the 23 URLs to Google on 18 Nov.
- Measure the 16–17 Nov changes on 30 Nov.
- Homepage mobile performance.

**Owner:**
- Clutch and Trustpilot reviews.
- Credit-repair results.
- Confirm the $50M+ and $150M+ claims.
- Address rule.

## 2026-11-17 (daily run, 08:44 UTC)
**Measured:** GSC latest day 16 Nov: 70 impressions. Last 7 days: 324 impressions, 0 clicks, avg position 43.3. Last 28 days: 715 impressions, 6 clicks, 81 pages, 103 queries. 6 new single-impression queries, including "facebook ads for personal injury law firms" at pos 63 on the PI mastermind. "how to get marketing qualified leads" is now at 15.7 (was 6.7–9.6) since the post was re-indexed.
**Indexing:** Google Indexing API accepted all 23 URLs that hit the quota earlier today.
**Done:** no further page edits; today's cycle (SEO_REPORT_2026-11-17.md) already changed 28 pages.

## 2026-11-18: SEO/AEO/GEO cycle (see SEO_REPORT_2026-11-18.md)
**Done:**
- New /tools/mer-calculator and /tools/ad-frequency-calculator (GSC demand: pos 18 and 10.5 on the /tools hub).
- Mobile homepage: three.js deferred to first input, plus a hero still and preload. Live: TBT 1,320–2,510 → 730–860 ms, perf 46–52 → 52–60.
- 9 descriptions trimmed (0 over 155 now).

**Indexing:**
- 100 of 118 indexed (up from 97); the PI page is indexed.
- Google: 29 accepted.
- Bing: 25 accepted (after a temporary 503).

**Backlog:**
- 30 Nov measurement.
- Homepage hydration: convert static sections to server components.
- 18 URLs not indexed: crawl budget, waiting on authority.

**Owner:**
- Reviews.
- Tool-directory submissions.
- GA4 Data API plus property ID.
- Credit-repair data.

## 2026-11-18 (PM): Google Business Profile + niche lead pages
**GBP (locations/6499443464649758122, via Windsor):**
- Description rewritten to include "QualifiedLeadsX (Qualified LeadsX)", the founder and the MVA/PI/final expense services.
- Service items: 11 (added MVA & PI leads, final expense & burial insurance leads, mass tort).
- 9 photos uploaded: 3 training-call thumbnails and 6 client-result screenshots.
- 3 posts: MER calculator, MVA leads (8,810 at $7.61), final expense (2,440 at $7.79). All PROCESSING at creation; the 16 Nov HVAC post was still PROCESSING on 18 Nov.

**Website ↔ GBP:**
- Organization/WebSite alternateName.
- ProfessionalService node for the Delhi office (hasMap to the Maps listing).
- About page "Find QualifiedLeadsX on Google" block with a review link.
- Footer and llms.txt link.

**New pages (live, verified):** /mva-leads, /final-expense-leads (covers burial insurance), /mass-tort-leads (no mass tort results yet, stated). /personal-injury-leads retitled.
**Indexing:** Google 6 accepted, Bing 6 accepted.

**Owner:**
- Rename the GBP to "QualifiedLeadsX".
- Review the pending Google updates.
- Collect reviews (review link on /about).
- Upload the 3 Facebook training videos as MP4 (facebook.com is blocked from this environment).
- Send real mass tort results.

## 2026-11-18 14:13 IST: 12-hourly run #1
**Measured:**
- Rank monitor vs the baseline taken 3 minutes earlier: no change. Search Console's latest day is still 17 Nov.
- GSC 7 days: 335 impressions, 2 clicks, avg position 39.3. 28 days: 778 impressions, 8 clicks, 83 pages, 110 queries.
- 7 new queries.
- Bing: 74 indexed, 1 4xx in its latest crawl, 0 crawl issues.
- Bots: OK except spoofed Bingbot (403) and GPTBot (429), which is Hostinger bot protection.

**Done:** no page changes or indexing requests; the 18 Nov cycle already did both today.

**Backlog (next run):**
- "meta ads budget calculator" (pos 63.5) and "meta ads calculator" (6 impressions, pos 55.3) land on /tools/meta-ads-bid-strategy-calculator instead of /tools/meta-ads-budget-calculator. Check whether the budget calculator answers "meta ads calculator" and how strongly the two link to each other.
- "med spa cost per lead benchmark" is at pos 17 on /benchmarks/cost-per-lead-by-industry: check the med spa row and answer.

## 2026-11-19 02:13 IST: 12-hourly run #2
**Measured (new GSC day: 18 Nov):**
- 7 days: 471 impressions (+104 vs run #1), 3 clicks (+1), 69 pages (+9), 82 queries (+7), avg position 33.8 (was 38.1).
- 28 days: 882 impressions, 9 clicks, 117 queries.
- Movers up: "facebook ads for coaches" 82 → 60, "virtual assistant appointment setter" 78 → 57.5, "meta ads for hvac contractors" 94.7 → 77.8.
- Movers down: "marketing efficiency ratio calculator" 18 → 24.7 (the new /tools/mer-calculator is not indexed yet; the query still lands on /tools), "qualified appointment setting" 39 → 45.5.
- New: "high ticket agency mastermind" (pos 19, /mastermind), "qlxcorp.com" (pos 10), "digital marketing agency in rajouri garden" (pos 61, homepage; local search near the Delhi office).
- Bing: 74 indexed, 0 crawl issues.

**Done:**
- FAQ "Is this a Meta ads calculator for Facebook and Instagram?" on /tools/meta-ads-budget-calculator (for "meta ads calculator", which lands on the bid strategy calculator).
- FAQ "What is a good cost per lead for a med spa?" on /benchmarks/cost-per-lead-by-industry (pos 17 query; existing $24–$52 figures).
- No title or description changes (14-day rule).

**Backlog:**
- Recheck on 21 Nov whether /tools/mer-calculator and /tools/ad-frequency-calculator are indexed and take over their queries from /tools.
- Full URL Inspection due 21 Nov.

## 2026-11-19 12:30 IST: performance investigation (owner request)
Full report: SEO_INVESTIGATION_2026-11-19.md. Change log with before metrics and checks: reports/recovery-tracker.csv.

**Baseline (Search Console, 22 Oct to 18 Nov):** 678 impressions, 9 clicks, CTR 1.3%, avg position 40.5. No earlier 28-day or 3-month period to compare (data starts 19 Oct). First half vs second half: impressions 82 → 596, clicks 5 → 4, position 31.3 → 41.8. GA4 data not accessible (Data API disabled).

**Biggest problems found:** no authority (0 linking pages, 0 brand searches), title churn (188 commits in 30 days; /lead-generation-agency retitled 6 times), 113 new URLs with 39 at 0 impressions, homepage industry tiles pointing at a noindex page and an unindexed page.

**Done:**
- C1: homepage industry tiles now point to /personal-injury-leads, /mva-leads and /final-expense-leads (indexed pages with published results) instead of /for/law-firms and the noindex /for/insurance-agencies.
- C2: 5 unindexed service × industry pages 301-redirected to the matching indexed page (meta-ads-for-law-firms, meta-ads-for-real-estate-investors, meta-ads-for-course-creators, appointment-setting-for-coaches, appointment-setting-for-saas); links and sitemap updated (118 URLs).
- C3: recovery tracker created; core pages on HOLD for title/description/H1 edits until 14 Dec.
- 12-hourly routine prompt updated to fill the tracker and respect the hold.

## 2026-11-19 PM: new lead pages (owner request: new SEO pages with full layout and lead capture)
Checked first whether new pages were justified. Customer acquisition agency, solar appointments and motivated seller leads already have pages (/lead-generation-agency, /for/solar-companies, /for/real-estate-investors), so new pages there would compete with them. Built pages only where published proof exists and no page did:
- /roofing-leads: 10 published roofing campaigns (5,246 leads across 9 lead campaigns, $4.27–$24 CPL).
- /hvac-leads: 6 published HVAC campaigns; GSC already shows HVAC queries landing on a blog post.
- /mortgage-leads: 5 published mortgage and refinance campaigns (208 leads → 37 closings).
New template components/landing/RichLeadPage.tsx: lead form beside the hero, screenshot proof cards with lightbox, funnel or CPL table, budget estimator, process cards, qualification chips, comparison, FAQ accordion, CTA. The form now tags each lead with its source page.
Homepage tiles: Roofing → /roofing-leads, HVAC (was unlinked) → /hvac-leads, Mortgage Brokers → /mortgage-leads. Footer, related links, sitemap, llms.txt and IndexNow list updated. Tracker rows N1–N3, F1.

## 2026-11-19 14:13 IST: 12-hourly run #3
**Measured:** no new Search Console day since run #2 (latest still 18 Nov). 7 days: 488 impressions (+17 late data), 3 clicks, 64 pages, 79 queries, avg position 31.0 (was 33.8). Lost queries are the 7-day window moving, not drops. New HVAC queries ("hvac facebook ads cost" pos 29, "facebook ads for hvac contractors" pos 44) support the new /hvac-leads page. Bing: 74 indexed, 0 crawl issues. Bots: all 200.
**Tracker:** no rows due (first check 3 Dec).
**Changed:** nothing. No new data day, and today already shipped C1–C3 and N1–N3; more edits now would blur what caused any movement.
**Indexing:** all changed pages were already submitted to Google and Bing earlier today.

## 2026-11-19 evening: full index submission + URL Inspection
- Submitted all 121 sitemap URLs to the Google Indexing API (121 accepted) and 80 to Bing (daily limit; 41 left for 20 Nov). IndexNow returned 403 "UserForbiddedToAccessSite" although the key file is served correctly (likely Hostinger bot protection); Bing's own API worked.
- URL Inspection, all 121: 105 indexed (was 100 of 118), 10 unknown to Google, 6 discovered but not indexed. Unknown: /benchmarks/meta-ads-cpm, /blog/scaling-from-100k-to-500k-coaching, /case-studies/strategic-consulting-85k, /compare/done-for-you-vs-done-with-you-lead-generation, /compare/meta-ads-vs-google-ads-high-ticket, /for/home-improvement, /hvac-leads, /mortgage-leads, /roofing-leads, /tools/roas-calculator. Discovered: /case-studies/b2b-technology-agency-71k, /case-studies/executive-consulting-150k, /crm-automation, /for/financial-advisors, /for/law-firms, /tools/ltv-cac-calculator. Recheck 21 Nov.

Indexing submissions 2026-11-19 10:40 UTC: 121 URLs to Google (all sitemap URLs) and 80 to Bing. Owner rule from now on: max 20 pages in any 24 hours; next batch no earlier than the 21 Nov 14:13 IST run.

## 2026-11-20 02:13 IST: 12-hourly run #4
**Measured:** new partial Search Console day 19 Nov (25 impressions so far, 0 clicks). 7 days: 552 impressions (+64), 3 clicks, 65 pages, 84 queries, avg position 29.8 (was 31.0). 28 days: 990 impressions, 9 clicks, 127 queries, 9 on page 1.
- Up: "meta ads for hvac contractors" 77.8 → 68, "qualified b2b leads" 72.2 → 67.3, "qualified appointments" 82 → 74, "lead conversion rate" 91 → 86. Down: none.
- New: "agencies that optimize meta ads for booked consultations, not just leads" pos 2 on /meta-ads-agency; "how to calculate cost per result" pos 18; "real estate outbound lead generation service for investors" pos 54.
- Bing: 78 indexed (was 74), 0 crawl issues. Bots: Googlebot, OAI-SearchBot, PerplexityBot, ClaudeBot 200; spoofed Bingbot 403 and GPTBot 429 (Hostinger bot protection, unchanged).
**Tracker:** nothing due (first check 3 Dec).
**Changed:** nothing. Top striking-distance query ("facebook ads agency vs hiring an in-house media buyer", pos 5, 24 impressions, 0 clicks) already matches the page title exactly; 0 clicks from 24 impressions at pos 5 is within normal variation. Today's 6 changes need time before more edits.
**Indexing:** none sent (owner limit 20 per 24 hours; next batch allowed in the 21 Nov 14:13 IST run).

## 2026-11-20: SEO Recovery Plan (qualifiedleadsx.com part) live
Verified live: homepage title "Done-for-You Outsourced Lead Generation", one H1 (keyword line only); /appointment-setting, /pay-per-appointment, /for/insurance-agencies (now indexable), /for/financial-advisors, /for/coaches, /blog/how-to-get-coaching-clients all 200 with one H1. 301s live: /personal-injury-leads, /mva-leads, /mass-tort-leads, /for/law-firms, /meta-ads-for-law-firms -> /services; /roofing-leads -> /for/home-improvement. Sitemaps no longer list them. Tracker rows P1-P7. Indexing requests for the new pages wait for the 21 Nov 14:13 IST run (owner limit 20 per 24 hours).

## 2026-11-20: Instagram case study reels
Owner sent 77 unique reels/posts. 70 were already on /case-studies with their videos. Added the 7 missing ones as video case studies (downloaded with yt-dlp, re-encoded H.264 720p, thumbnails): DfuDbu2S7qc (MVA agency DWY sessions), Dfrv-GDSHhw (credit repair 196 leads at $6.07), DfBrxnMy4Yf (15,538 home service leads at $10.64), DeObqYNSuH2 (353 solar leads at $10.32), DeMdVqDSMLy (hackathon 34,397 enquiries at $7.82), DeJ4e7Wy7g2 (roofing 101 leads at $8.95), DeCJICayIm1 (hackathon 27,169 enquiries at $7.59). Dd9D3rnSCMT (2,440 final expense leads) switched from a still image to its video. Video count updated 69 -> 77 (about, case studies, funnel proof, llms.txt).

## 2026-11-20 14:13 IST: 12-hourly run #5
**Measured:** latest Search Console day still 19 Nov (now 74 impressions, 0 clicks for that day). 7 days: 573 impressions (+21 late data), 3 clicks, 66 pages, 88 queries, avg position 29.3 (was 29.8). 28 days: 1,026 impressions, 8 clicks, 134 queries.
- Up: "facebook ads for coaches" 60 → 38 (/meta-ads-for-coaches), "virtual assistant appointment setter" 57.5 → 37, "qualified appointments" 74 → 69.3 (/appointment-setting), "qualified lead generation services" 73.3 → 68.8 (/), "customer acquisition agencies" 60.2 → 55.8. Down: none.
- New: "qualified appointment" pos 48.3 on /appointment-setting, "facebook ads for hvac companies" pos 34, "lead to customer rate calculator" pos 46. "mass tort leads" (72) and "tort leads" (66) were for /mass-tort-leads, which now 301s to /services (owner plan).
- Bing: 78 indexed, 0 crawl issues. Bots unchanged (Googlebot and AI search bots 200; spoofed Bingbot 403, GPTBot 429).
**Tracker:** nothing due (first check 3 Dec).
**Changed:** nothing in this run. Today's recovery-plan changes (P1–P7) and the 8 case-study videos need time; the video deploy (814e41c) was pushed 10 minutes before this run and is not live yet.
**Indexing:** none sent (owner limit; next batch in the 21 Nov 14:13 IST run, starting with the pages changed on 20 Nov).

## 2026-11-20: scroll stuck fix
Owner report: case study popup could not be scrolled. Cause: Lenis smooth scroll captured all wheel events, so scrollable panels inside popups never received them. Fix: Lenis allowNestedScroll + prevent for [data-lenis-prevent]/[role=dialog]; data-lenis-prevent and role=dialog on the case study modal, image lightbox and email opt-in popup; data-lenis-prevent on the mobile menu panel and the homepage stage-2 panel. Tested at 1366x768: popup panel and caption scroll (0 -> 186 and 0 -> 841 px), all 118 sitemap pages scroll with the mouse wheel (0 stuck), page scrolls after closing the case study popup, lightbox and mobile menu.

## 2026-11-20: case study detail pages redesigned
Owner report: /case-studies/<slug> pages were plain with no video or results. Rebuilt the template: video (or screenshot) beside the H1, accurate stat tiles and summary per named case (new stats/summary fields in lib/case-study-meta.ts, numbers copied from each post), breakdown, original post text (hashtags hidden), 6 more case studies with thumbnails, FAQ, lead form (source_page tagged). Removed invented numbers that appeared on every case page (82% show-up rate, <5 min, 178+ closed clients, "over 80% attendance", "12-minute VSL", "first 14 days").

## 2026-11-20: speed
Lighthouse mobile (live, before): / 65 (LCP 3.6 s, TBT 740 ms, 7.0 MB), /case-studies 84, case study page 95, /appointment-setting 90, /pay-per-appointment 94, /for/coaches 94, new coaching guide 96, /hvac-leads 95. Homepage cause: testimonial player preloaded a 6.4 MB hosted MP4 (index at end of file) on every visit; fixed by setting the video src only when play is pressed (homepage weight about 0.9 MB, 0 MP4 requests before play, plays on click). Below-the-fold homepage sections wrapped in separate Suspense boundaries to split hydration (local TBT avg about 810 -> 600 ms). Remaining: one about 700 ms React hydration task from the animated homepage sections; reducing it needs a bigger refactor.

Live after (20 Nov): / 69 and 74 (two runs; LCP 3.4/2.7 s, TBT 620/640 ms, 782 KB), /case-studies 89, /appointment-setting 94.

## 2026-11-20: header and footer redesign
Owner: footer looked messy (60+ links in long columns). New shared lib/menu.ts. Header: dropdowns for Services, Industries (two columns), Resources (tools, benchmarks, blog, comparisons, glossary) and Mastermind, each with View all; removed internal badges such as "1500+ Words"; Benchmarks/Tools/Blog moved under Resources. Footer: brand + contact + socials, four short columns (Services, Industries, Resources, Company) with View all, closed "Browse all pages" section keeping every page linked, legal links in the bottom bar. Link audit: 0 broken, 0 orphans.

## 2026-11-20: footer, all links in dropdowns
Owner: footer should be very neat, everything in dropdown or hover. Footer is now brand row (logo, one line, Book call, socials, WhatsApp), one row of menus (Services, Industries, Resources, Case Studies, Mastermind, Company, Reviews, plus Related to this page when a page has related links) that open on hover on desktop and on tap on mobile (accordion), and a bottom bar with email and legal links. All links stay in the HTML (link audit 0 broken, 0 orphans).

## 2026-11-21 02:13 IST: 12-hourly run #6
**Measured:** new Search Console day 20 Nov (40 impressions, 0 clicks, partial). 7 days: 636 impressions (+63), 3 clicks, 71 pages (+5), 104 queries (+16), avg position 29.6. 28 days: 1,089 impressions, 8 clicks, 150 queries, 9 on page 1.
- Up: "hvac meta ads" 72.8 → 57.1, "lead conversion rate calculator" 77 → 68.8. Down: "metaadsagency.com" 79 → 84.7.
- New pages already showing: /mortgage-leads ("mortgage leads exclusive" pos 37, "qualified personal loan leads" 51, "refi leads" 64), so Google has picked it up. /tools/lead-conversion-rate-calculator now 53 impressions at pos 21.4.
- Mass tort queries ("buy mass tort leads" pos 38, "mass tort case leads" 53) still reach /mass-tort-leads, which now 301s to /services under the owner's recovery plan (topic owned by scalewithads.us).
- Bing: 78 indexed, 0 crawl issues.
**Tracker:** nothing due (first check 3 Dec).
**Changed:** nothing in this run; 20 Nov already shipped the recovery-plan pages, case study redesign, speed fix and new header/footer.
**Indexing:** none sent (owner limit; next batch in the 21 Nov 14:13 IST run).

## 2026-11-21 14:13 IST: 12-hourly run #7
**Measured:** Search Console day 20 Nov reached 117 impressions (best day so far; previous best 83). 7 days: 672 impressions, 3 clicks, 72 pages, 118 queries, avg position 28.2 (was 29.6). 28 days: 1,165 impressions, 8 clicks, 165 queries, 10 on page 1.
- Up: "lead conversion rate calculator" 68.8 → 52.4, "average cost per lead by industry" 70.8 → 62.7, "hvac meta ads" 57.1 → 50.3, "roas benchmarks by industry" 20.8 → 15. Down: none.
- New: "burial insurance leads" pos 28.3 (/final-expense-leads), "frequency formula meta" pos 11 (/tools/ad-frequency-calculator), "qualified mass tort leads" pos 19 (/mass-tort-leads, now redirected).
- Bing: 79 indexed, 0 crawl issues.
**URL Inspection (all 119 sitemap URLs):** 109 indexed (was 105 of 121 on 19 Nov), 9 discovered not indexed, 1 unknown. Newly indexed: /hvac-leads, /mortgage-leads, /for/home-improvement, /case-studies/executive-consulting-150k. New 20 Nov pages (/pay-per-appointment, /blog/how-to-get-coaching-clients, /for/insurance-agencies) already indexed. Still not indexed: /benchmarks/meta-ads-cpm, /case-studies/b2b-technology-agency-71k, /case-studies/strategic-consulting-85k, /compare/done-for-you-vs-done-with-you-lead-generation, /compare/meta-ads-vs-google-ads-high-ticket, /crm-automation, /for/financial-advisors, /tools/ltv-cac-calculator, /tools/roas-calculator, /blog/scaling-from-100k-to-500k-coaching.
**Changed:** nothing on the site (20 Nov changes need time).
Indexing submissions 2026-11-21 08:55 UTC: 20 URLs to Google (20 accepted) and Bing (20 accepted): / /appointment-setting /pay-per-appointment /for/insurance-agencies /for/financial-advisors /for/coaches /blog/how-to-get-coaching-clients /case-studies /case-studies/b2b-technology-agency-71k /case-studies/strategic-consulting-85k /case-studies/florida-hvac-65k-cash-collected /case-studies/nyc-med-spa-rf-microneedling-74k /case-studies/b2b-agency-scaling-846k /case-studies/med-spa-marketing-agency-639k /case-studies/high-ticket-coaching-203k /case-studies/digital-media-agency-157k /case-studies/executive-consulting-150k /case-studies/commercial-services-86k /case-studies/agency-backend-continuity-86k /case-studies/high-ticket-funnel-79k
Not resent (sent 19 Nov, unchanged since, 7-day rule): the unchanged not-indexed URLs above. Next batch allowed from the 22 Nov 14:13 IST run.

## 2026-11-21: Google Preferred Sources button
Owner request. components/ui/PreferredSourceButton.tsx links to https://www.google.com/preferences/source?q=qualifiedleadsx.com (new tab; Google blue #1a73e8, white text, G logo). Placed in the footer (every page) and after the conclusion of every blog post. Google only: no AI assistant (ChatGPT, Perplexity, Gemini apps, Claude) offers an equivalent setting.

## Run 8: 21 Nov 2026 20:44 UTC (02:13 IST run, no indexing by rule)
- GSC 7d: 711 impressions (+39 vs run 7), 4 clicks (+1), 74 pages, 124 queries (+6), avg position 29.1 (was 28.2). Latest day with data: 21 Nov (partial).
- New queries: "air conditioning leads" (pos 60.5, /hvac-leads), "home improvement contractor leads" (69, /for/home-improvement), "show up rate" (9, /tools/show-rate-calculator), consulting programs question (pos 1, /for/consultants).
- Striking distance: "facebook ads agency vs hiring an in-house media buyer" pos 5.0, 24 impr, 0 clicks. Title already matches the query exactly and was changed 17 Nov (14-day rule until 1 Dec), so no edit. Other striking queries have 1-6 impressions: too thin to justify a change.
- Bots: Googlebot, OAI-SearchBot, PerplexityBot, ClaudeBot 200; Bingbot 403 and GPTBot 429 (Hostinger bot protection, unchanged).
- Bing: 79 in index, crawled 40, 0 crawl issues, 8 impressions in 23 days; quota 80 today.
- Tracker: no check_on dates due (first due 3-4 Dec).
- Changes: none (no evidence-backed change available).
- Deploy: Preferred Sources commit b976ccb is on main but still not live at 20:45 UTC (Hostinger deploy stalled; owner asked to redeploy).

## Run 9: 22 Nov 2026 08:44 UTC (14:13 IST run)
- GSC: no new day since run 8 (latest 21 Nov: 84 impressions, 2 clicks). 28d: 1,259 impressions, 10 clicks, 99 pages, 190 queries, 12 on page 1. 7d impression-weighted avg position 29.6.
- Up: hvac meta ads 50.3 -> 41, air conditioning leads 60.5 -> 52, qualified appointments 67.8 -> 61.6, qualified b2b leads 64.2 -> 59.1. Down: how to get marketing qualified leads 15.7 -> 24.7, high ticket lead generation 53.8 -> 62.7 (1-3 impressions each).
- New: ~10 home improvement lead queries on /for/home-improvement (pos 63-81); insurance agent queries on /for/insurance-agencies (pos 44-70); marketing efficiency ratio (48) on /tools/mer-calculator.
- Bots unchanged: Bingbot 403, GPTBot 429; others 200. Bing: 86 in index, 0 crawl issues, 12 impressions in 24 days.
- Change P8: "home improvement leads" and "HVAC leads" links on /pay-per-appointment (live, verified 08:56 UTC). Tracker row P8, check 10 Dec.
- Preferred Sources button live (verified).
Indexing submissions 2026-11-22 08:56 UTC: Google 1 URL (1 accepted): /pay-per-appointment (changed today; all other sitemap URLs were sent 19 Nov, so the 7-day rule holds them until 26 Nov). Bing 20 URLs (accepted; never sent to Bing before, except the changed first one): /pay-per-appointment /hvac-leads /mortgage-leads /final-expense-leads /tools/lead-conversion-rate-calculator /tools/mer-calculator /tools/ad-frequency-calculator /about/gaurav-kapoor /blog/how-to-qualify-leads /blog/high-ticket-lead-generation-strategies /blog/meta-ads-for-coaches-guide /blog/scaling-from-100k-to-500k-coaching /blog/buy-qualified-leads-vs-generating-your-own /blog/cost-per-acquisition-vs-cost-per-lead /blog/how-to-increase-show-rate /blog/why-leads-dont-show-up /blog/vsl-script-template-high-ticket /blog/appointment-setter-compensation-models /blog/b2b-sales-closer-job-description /blog/meta-advantage-plus-for-b2b
- 22 Nov: plan steps 2-4 changes P9, P10, P11 (homepage topic links, Meta ads agency + qualified appointment setting links, lead to customer conversion rate paragraph) verified live. Changed URLs to submit to Google in the next 14:13 IST run: /, /tools/lead-conversion-rate-calculator, /blog/facebook-ads-agency-vs-in-house-media-buyer, /blog/how-to-hire-an-appointment-setter.

## Run 10: 22 Nov 2026 20:44 UTC (02:13 IST run, no indexing by rule)
- GSC 7d: 748 impressions (+27), 5 clicks (+0), 74 pages, 149 queries (+12), avg position 30.4 (was 29.6). 22 Nov is partial (25 impressions so far). 28d: 1,286 impressions, 10 clicks, 201 queries, 13 on page 1.
- New: 7 insurance agent queries on /for/insurance-agencies (pos 41-61, incl. "lead generation for insurance agents" pos 41); 4 pay per appointment queries on /pay-per-appointment (pos 50-83). Both pages are 2 days old and already ranking for their target terms.
- Up: marketing efficiency ratio formula 79 -> 64. No queries down.
- /mass-tort-leads (301 to /services since 20 Nov) still shows 32 impressions; expected to fade as Google processes the redirect.
- Bots unchanged (Bingbot 403, GPTBot 429). Bing: 86 in index, 0 crawl issues.
- Tracker: nothing due (first 3-4 Dec). Changes: none this run (P9-P11 went live today; waiting for data).

## Run 11: 23 Nov 2026 08:44 UTC (14:13 IST run)
- GSC: 22 Nov = 174 impressions, 0 clicks (best day so far; previous best 117 on 20 Nov). 7d: 865 impressions (+117), 5 clicks, 200 queries (+51), avg position 34.6 (was 30.4; the drop is many new low-position queries). 28d: 1,440 impressions, 10 clicks, 255 queries, 13 on page 1.
- Up: buy coaching leads 98 -> 27.8 (/blog/how-to-get-coaching-clients), exclusive home improvement leads 81 -> 56, qualified lead generation company 32.5 -> 17 (/), refi leads 64 -> 52 (/mortgage-leads), lead conversion rate calculator 48 -> 42. Down: how to get marketing qualified leads 24.7 -> 46 (1 impr), burial insurance leads 28 -> 35, qualified appointment setting 47 -> 52.
- New: 58 queries, many home improvement and insurance agent terms on the new and rebuilt pages.
- Bots unchanged (Bingbot 403, GPTBot 429). Bing: 96 in index (+10), 0 crawl issues.
- URL Inspection re-run done today in the technical audit (reports/technical-seo-audit-2026-11-23.md): 109 of 119 indexed, unchanged since 21 Nov.
- Changes: none this run (P9-P11 went live 22 Nov; audit fixes wait for owner decision).
Indexing submissions 2026-11-23 08:57 UTC: Google 4 URLs (4 accepted, changed 22 Nov): / /tools/lead-conversion-rate-calculator /blog/facebook-ads-agency-vs-in-house-media-buyer /blog/how-to-hire-an-appointment-setter. Bing 13 URLs (accepted): the same 4 plus 9 never sent to Bing: /blog/category/funnel-strategy /blog/category/lead-qualification /blog/category/paid-advertising /blog/category/scaling-economics /blog/whatsapp-marketing-for-consultants /mastermind/7-days-paid-trial /mastermind/hidden-facebook-interest /mastermind/lto-funnel-scale /mastermind/personal-injury-facebook-ads. All sitemap URLs have now been sent to Bing at least once.

## 23 Nov 2026: Gaurav Sir SEO brief (CLAUDE_CODE_SEO_qualifiedleadsx_com.md + Keyword Volume Plan)
Rules followed: content and SEO elements only (no UI or layout changes, no sitewide footer links), no em dashes added (and existing ones removed on the pages touched), no new numbers except published case-study figures, no Google Indexing API.

Task 1 (near page 1), before -> after:
- /blog/facebook-ads-agency-vs-in-house-media-buyer (pos 5.0): H1 "Facebook Ads Agency vs In-House Media Buyer: Which Is Right for a High-Ticket Business in 2026?" -> "Facebook Ads Agency vs Hiring an In-House Media Buyer: Which Costs Less?"; description rewritten to lead with the two costs (for clicks); title kept (already the exact query). 5 FAQs already. New contextual links from 3 posts (Meta ads for coaches guide, Advantage+ for B2B, B2B ROAS).
- /tools/ad-frequency-calculator (10.5): 4 -> 5 FAQs (added "What is the frequency formula in Meta ads?"); new links from broad targeting post, Advantage+ for B2B, Meta ads for coaches guide. Title/H1 already contain the phrase.
- /blog/b2b-roas-benchmarks-qualified-appointment-generation (b2b roas 14.3, roas benchmarks by industry 20.8): H1 -> "B2B ROAS Benchmarks by Industry for High-Ticket Offers"; H2 -> "ROAS Benchmarks by Industry: Results From Our Published Case Studies"; direct answer rewritten from published case studies only (2.72 to 12.70); description rewritten; links from cost-per-acquisition, B2B CAC and scaling-coaching posts.
- /blog/how-to-qualify-leads (how to get marketing qualified leads 15.7): H1 -> "How to Qualify Leads and Get Marketing Qualified Leads"; direct answer rewritten for the query; new section "MQL vs SQL: When Does a Lead Go to Sales?"; FAQs 3 -> 5; removed unsourced "40%" and "30%+" FAQ claims and "close rates above 25%"; links from why-leads-dont-show-up, buy-qualified-leads post and the lead scoring template page.
- /blog/meta-ads-for-high-ticket-b2b-broad-targeting (18.5): title -> "Facebook Ads Targeting for High-Ticket Products"; H1 -> "Facebook Ads Targeting for High-Ticket Products and B2B Offers"; direct answer rewritten; removed unsourced "$50M+ spend", "30+ B2B verticals", "38% lower" and the unpublished lookalike CPL comparison (kept the published 2,064 registrations at $0.50 CPL); links from in-house post (existing), Meta ads for coaches guide and high-ticket strategies post.
- /tools/mer-calculator (marketing efficiency ratio calculator 24.7): title/H1 already contain the phrase, short answer and 5 FAQs present; new links from B2B ROAS, cost-per-acquisition and B2B CAC posts.
- "data mirage calculator" (18.0 on /tools): no page or topic on the site matches; nothing changed.

Task 2 (keyword plan):
- appointment setting services, pay per appointment, lead generation for insurance agents: pages already target the keyword in title and H1 with 6+ FAQs (20 Nov); no change.
- lead scoring template: title -> "Lead Scoring Template: Free High-Ticket Scoring Rubric", H1 -> "Lead Scoring Template & High-Ticket Scoring Rubric", new description, downloadable CSV (/downloads/lead-scoring-template.csv), points explained, FAQs 3 -> 5, removed unsourced "125+ client acquisition funnels".
- lead generation calculator (/tools): title -> "Lead Generation Calculator & Free Marketing Tools", H1 same, description rewritten, quick answer now names which calculator to use, FAQs 3 -> 5.
- lead generation for financial advisors: replaced unsourced "15 to 35 discovery sessions monthly" FAQ with an honest answer; added "How does lead generation for financial advisors work?" (5 FAQs).
- how to get coaching clients: FAQs 4 -> 5 (published coaching results only); new links from Meta ads for coaches guide and scaling-coaching post.
- customer acquisition agency: homepage FAQ question -> "What does a customer acquisition agency like QualifiedLeadsX do?" (FAQ only; homepage changed within 7 days).
- marketing qualified leads: covered in Task 1.
- qualified lead generation services (P3): no change.

Task 3:
- Sitewide footer links to sister sites: none exist (checked code and live HTML); nothing to remove. No sitewide footer links added (owner instruction 23 Nov).
- Disavow: no backlink export available in this session (OpenSEO has no credits), so docs/disavow.txt was not created.

Verification: tsc, eslint (0 errors), next build, seo:validate PASS, seo:links PASS (link checker now accepts .csv files), playbook audit OK; every changed page checked locally at 390 px: 1 H1 containing the keyword, title <= 58 chars, description <= 155, FAQPage schema with 5+ questions, no horizontal overflow, no em dashes.
- 23 Nov: brief changes verified live (lead scoring CSV 200, new titles/H1s/sections on /tools, qualify-leads, B2B ROAS, broad targeting, in-house, financial advisors, ad frequency). Bing already received 13 URLs at 08:57 UTC today, so these 9 changed URLs go to Bing/IndexNow in the 24 Nov 14:13 IST run (20-a-day rule). Google: owner to request indexing manually (Indexing API no longer used).

## 23 Nov 2026: Gaurav Sir Page Content Plan (CLAUDE_CODE_CONTENT_qualifiedleadsx.md), 5 pages
Note (7-day rule): all five pages were edited in the last 7 days (20, 22 and 23 Nov). The changelog shows those edits were ours, implementing the same owner plan, so the full content plan was applied, not only FAQs and meta. Text only: no components, layout, classes, images, forms or section order changed. No em dashes. Only figures listed as published proof in the plan.

- / : title "Done-for-You Outsourced Lead Generation | QualifiedLeadsX" -> "Done-for-You Lead Generation and Appointments | QLX" (the plan's "| QualifiedLeadsX" version is 63 characters, over the 60 limit, so the short brand used on the other plan pages was used); description -> plan text, trimmed to 151 characters ("We run the ads" -> "We run ads", "book sales appointments" -> "book appointments"); H1 "...for High-Ticket Offers" -> "...for Service Businesses"; system panel, "Why most lead generation agencies fail", "What makes QualifiedLeadsX different" (subtitle; the section has 7 cards, the plan has 4 points, so the points went into the section intro and the 7 cards were kept), results intro, industries intro replaced with plan copy; 18 FAQs replaced by the plan's 6 (FAQPage schema reads the same data); links to /appointment-setting, /pay-per-appointment, /for/insurance-agencies, /for/financial-advisors.
- /appointment-setting: title "Appointment Setting Services: Qualified Sales Appointments" -> "Appointment Setting Services That Book Sales Calls | QLX"; description and OG/Twitter -> plan text; H1 "...Book Qualified Sales Appointments" -> "...Book Qualified Sales Calls"; "What our appointment setting services include" intro, "Why 5 Minutes..." intro and the 4 tier cards (Intent, Budget, Timing, Authority) replaced; plan sections "How appointment setting is priced" and "What good appointment setting looks like in numbers" do not exist as sections, so their copy went into the existing summary box and the "Real Client Calendars" intro; removed the unconfirmed "30 to 50 sales-ready appointments every month" promise (hero subtitle and summary box) per the plan's check note; Velocify named next to 58.2%; 9 FAQs (6 + 3 deep-dive) replaced by the plan's 6; links to /pay-per-appointment, /, /for/insurance-agencies.
- /pay-per-appointment: title -> "Pay Per Appointment Lead Generation | QualifiedLeadsX"; description and H1 -> plan text; proof and funnel intros replaced; 6 process steps rewritten to the plan's 5 steps (the 6th card, "Exclusive to you", kept to avoid removing an item); comparison and audience cards rewritten with the plan copy split across the existing 4+4 items and 3 cards; FAQs replaced (6); links to /appointment-setting, /for/insurance-agencies, /.
- /for/insurance-agencies: title -> "Lead Generation for Insurance Agents: Exclusive Leads | QLX"; description and H1 -> plan text; proof, cost and process intros replaced; comparison (4+4) and audience cards (3) rewritten; FAQs replaced (6); Service schema already has areaServed United States; links to /pay-per-appointment, /for/financial-advisors, /appointment-setting.
- /for/financial-advisors: title unchanged (already the plan title); description (incl. OG and Service schema) and H1 -> plan text; quick answer, "Engineered For Fiduciary Wealth Advisors" intro and "Explore Cross-Industry Case Studies" intro replaced; FAQs replaced (5); links to /for/insurance-agencies, /appointment-setting, /.

Verification: tsc, eslint (0 errors), next build, seo:validate PASS, seo:links PASS, playbook audit OK; each page checked locally at 390 px: one H1 (exact plan text), title 51-59 characters, description 144-154, FAQPage schema 5-6 questions matching the visible FAQs, no horizontal overflow, no em dashes, no "30 to 50" promise.
Open for owner: the "30-50 booked calls a month" promise still appears on /high-ticket-lead-generation (title and description), /services and /meta-ads-agency (outside this plan).
- 23 Nov: Page Content Plan changes verified live on all 5 pages (new H1s and FAQs present).

## Run 12: 23 Nov 2026 20:44 UTC (02:13 IST run, no indexing by rule)
- GSC 7d: 996 impressions (+131), 6 clicks (+1), 223 queries (+23), avg position 35.9 (was 34.6; more new low-position queries). 28d: 1,571 impressions, 11 clicks, 277 queries, 13 on page 1. 23 Nov partial (62 impressions so far).
- Up: pay per appointment lead generation 85.5 -> 70.8, insurance appointment setting services 62 -> 52.5, meta ads calculator 55 -> 50, lead conversion rate 84.5 -> 79.3, exclusive home improvement leads 56 -> 53.
- Down: insurance leads for agents 33 -> 51 (4 impr), insurance lead generation 43 -> 57.5, high ticket lead generation 10 -> 18 (3 impr), lead generation for consultants 53 -> 64. Small samples; /for/insurance-agencies copy changed today, Google has not recrawled it yet.
- /mass-tort-leads (301 since 20 Nov) still shows 12+ impressions for mass tort queries; expected to fade.
- Bots unchanged (Bingbot 403, GPTBot 429). Bing: 96 in index, 0 crawl issues.
- Changes: none this run (14 pages changed on 23 Nov; waiting for recrawl). Fixed earlier tonight on owner request: testimonial video thumbnails (commit da2f5a0, live).

## Run 13: 24 Nov 2026 08:44 UTC (14:13 IST run)
- GSC: 23 Nov = 253 impressions, 4 clicks (best day so far; previous best 174 on 22 Nov). 7d: 1,102 impressions (+106), 10 clicks (+4), 238 queries, avg position 35.8. 28d: 1,759 impressions, 15 clicks, 301 queries, 15 on page 1.
- Up: ad frequency calculator 10.5 -> 2 (on /tools), meta ads calculator 50 -> 30.5, meta ads for hvac contractors 50 -> 28, cost per lead by industry 69 -> 39.5, burial insurance leads 35 -> 28.5, pay per appointment lead generation 71 -> 65, lead scoring template 64 -> 60 (13 impr), qualified b2b leads 55.5 -> 51, buy insurance leads 82 -> 71.
- Bots unchanged (Bingbot 403, GPTBot 429). Bing: 98 in index (+2), 0 crawl issues.
- Changes: none this run (14 pages changed 23 Nov; waiting for recrawl).
Indexing submissions 2026-11-24 08:44 UTC: Bing 20 URLs (accepted): / /appointment-setting /pay-per-appointment /for/insurance-agencies /for/financial-advisors /tools /tools/lead-scoring-template /tools/ad-frequency-calculator /blog/facebook-ads-agency-vs-in-house-media-buyer /blog/b2b-roas-benchmarks-qualified-appointment-generation /blog/how-to-qualify-leads /blog/meta-ads-for-high-ticket-b2b-broad-targeting /blog/how-to-get-coaching-clients /blog/meta-ads-for-coaches-guide /blog/meta-advantage-plus-for-b2b /blog/cost-per-acquisition-vs-cost-per-lead /blog/b2b-client-acquisition-cost-cac-benchmarks-2026 /blog/scaling-from-100k-to-500k-coaching /blog/why-leads-dont-show-up /blog/buy-qualified-leads-vs-generating-your-own. IndexNow (same 20, direct POST): HTTP 403 UserForbiddedToAccessSite (key file check fails, most likely Hostinger bot protection blocking the IndexNow fetcher). Google Indexing API not used; owner to request indexing manually in Search Console. Not yet sent to Bing (cap reached): /blog/high-ticket-lead-generation-strategies.

## 24 Nov 2026: Gaurav Sir AEO/GEO plan (CLAUDE_CODE_AEO_GEO_gaurav.md), qualifiedleadsx.com section only
Scope: qualifiedleadsx.com only (owner instruction 23 Nov: work only on this site). 7-day rule applied: the 5 content-plan pages were edited 23 Nov, so only FAQs changed on them today; body items are scheduled for 1 Dec.
- New guide /blog/appointment-setting-vs-cold-calling (target "appointment setting vs cold calling"): answer box, comparison table, cost per booked appointment table (published cases only), "does appointment setting work" section with the med spa case, 5 numbered steps, 6 FAQs with FAQPage schema, named author (Gaurav Kapoor), links to /appointment-setting, /pay-per-appointment, /. Linked from 3 related guides (in-house SDR, setter compensation, speed to lead statistics).
- Blog renderer: optional comparison table per section (structural support the plan asks for; uses existing table styling).
- /appointment-setting FAQs 6 -> 8: "What are the best appointment setting services?" (criteria list) and "Does appointment setting work?" (med spa: 453 appointments, 247 clients).
- /for/insurance-agencies FAQs 6 -> 7: "How do insurance agents get leads?" ($7.79 and about $18 per lead).
- llms.txt: published-results key facts line; new guide and MQL guide added to "Most important guides".
- audit/geo_prompts.md: 6 GEO prompts from the plan, baseline all zeros (24 Nov), monthly tracking table.
- Already in place (checked): robots.txt allows GPTBot, OAI-SearchBot, PerplexityBot, Google-Extended, ClaudeBot; Organization schema with sameAs (Clutch, Crunchbase, Trustpilot, Sortlist, Agency Spotter, GBP, Facebook, Instagram, YouTube); llms.txt and llms-full.txt; one brand description sentence.
- Scheduled for 1 Dec (after the 7-day window): "In short" answer with one published figure at the top of /, /appointment-setting, /pay-per-appointment, /for/insurance-agencies, /for/financial-advisors; "Key facts" blocks; "Cost per appointment by industry" table on /pay-per-appointment; in-house vs outsourced vs pay-per-appointment cost table on /appointment-setting; steps blocks on the insurance and advisor pages.
- Owner decision: the plan's cost table lists MVA $19.62, but MVA was moved to the sister sites on 20 Nov; it will be left out unless the owner says otherwise.
- Not possible here: disavow upload (needs the backlink export), Clutch/G2 profiles, Reddit answers, monthly prompt checks in ChatGPT/Gemini/Perplexity (manual).
Verification: tsc, eslint 0 errors, build, seo:validate PASS, seo:links PASS, playbook audit OK; new guide and both pages checked locally at 390 px (one H1, title 53-59, description 144-147, FAQPage 6-8 questions, no overflow, no em dashes).
- 24 Nov: AEO/GEO changes verified live (new guide /blog/appointment-setting-vs-cold-calling, new FAQs on /appointment-setting). Guide goes to Bing in the 25 Nov 14:13 IST run (20-a-day cap used today).

## Run 14: 24 Nov 2026 20:44 UTC (02:13 IST run, no indexing by rule)
- GSC 7d: 1,222 impressions (+120), 12 clicks (+2), 78 pages (+3), 250 queries (+12), avg position 36.2. 28d: 1,879 impressions, 17 clicks, 313 queries, 15 on page 1. 24 Nov partial (72 impressions so far).
- Up: /for/insurance-agencies is climbing on almost every insurance query (exclusive insurance leads 65.5 -> 52, insurance lead generation 58.7 -> 53.3, buy insurance leads 71 -> 62, how to get commercial insurance leads 62 -> 37.5, insurance leads for agents 51 -> 47); pay per appointment lead generation 65.3 -> 55.6 (10 impr).
- Down: insurance agency lead generation 47 -> 55 (4 impr).
- Bots unchanged (Bingbot 403, GPTBot 429). Bing: 98 in index, 0 crawl issues.
- Changes: none this run (pages changed 23-24 Nov are being recrawled; 1 Dec scheduled body work pending).

## 25 Nov 2026: City Page Plan (CLAUDE_CODE_CITY_PAGES_GAURAV.md + City_Page_Map_Gaurav_Sites.csv), QLX rows only
Scope: qualifiedleadsx.com only (owner instruction: this website only). FTP, BSH, SFS and CL rows not touched.
Step 1, URL map for QLX rows:
| CSV URL | Status | Action |
|---|---|---|
| /appointment-setting-services | conflict: /appointment-setting already targets "appointment setting services" (edited 23-24 Nov) | 301 to /appointment-setting (no duplicate page) |
| /lead-generation-agency | exists (last change 17 Nov; HOLD on title/meta/H1 until 14 Dec) | body only: new "Lead generation companies near me: cities we serve" section linking all 10 location pages |
| /lead-generation-agency/{new-york-ny, miami-fl, chicago-il, atlanta-ga, denver-co, tampa-fl, houston-tx, dallas-tx} | missing | built |
| /lead-generation-agency/{florida, texas} | missing | built (Florida links to Miami and Tampa, Texas to Houston and Dallas) |
| /for/real-estate-investors | exists (18 Nov) | not changed this run |
| /for/insurance-agencies | exists, edited 23-24 Nov | skipped (7-day rule) |
| /for/final-expense | duplicate of existing /final-expense-leads | 301 to /final-expense-leads |
| /for/health-insurance | missing | blocked: no published health insurance or Medicare campaign to use as proof |
| /for/mortgage | duplicate of existing /mortgage-leads | 301 to /mortgage-leads |
| /for/financial-advisors | exists, edited 23 Nov | skipped (7-day rule) |
| /for/coaches, /for/saas, /b2b-lead-generation | exist | week 12 rows, not changed |
Local facts: US Census Bureau files only (Vintage 2024 city population estimates sub-est2024.csv; County Business Patterns 2022 county and state files), each linked on the page. census.gov web pages and the keyless API were blocked, so the official data files on www2.census.gov were used. Proof: published campaigns only, labeled local only for New York (NYC med spa, NY remodeling), Florida (Florida HVAC) and Texas (mortgage, remodeling, real estate, solar); Chicago, Atlanta and Denver say they have no local case study and use national results.
Template: Service schema with areaServed (City or State), FAQPage, BreadcrumbList; no LocalBusiness, no address. CTA: booking link only (phone number awaiting owner choice). No footer "Cities we serve" block (owner instruction 23 Nov: no sitewide footer links); the US hub links to every city instead. New pages are in /sitemap-locations.xml, which robots.txt now references.
Verification (local build): all 10 pages 200, self canonical, one H1, titles 49-56, descriptions 142-154, JSON-LD parses, FAQPage 5-6, no em dash, 712-945 words, uniqueness vs siblings 65%+ (lowest Tampa/Miami 65%), no mobile overflow; 3 redirects return 301; seo:validate and seo:links PASS.
Note: the plan says at most 3 new pages per run; the owner asked for all tasks today, so all 10 QLX location pages were built in one run.

## Run 15: 25 Nov 2026 08:44 UTC (14:13 IST run)
- GSC: 24 Nov = 313 impressions, 0 clicks (new daily high; previous 253 on 23 Nov). 7d: 1,383 impressions (+161), 10 clicks, 259 queries, avg position 38.1. 28d: 2,110 impressions, 16 clicks, 334 queries, 17 on page 1 (+2).
- Up: best insurance leads for agents 21 -> 14, meta ads calculator 30.5 -> 17, auto insurance leads for agents 60 -> 47.5, refinance mortgage leads 63 -> 50, insurance lead generation 53 -> 50 (12 impr). /mass-tort-leads and /mva-leads (301 since 20 Nov) still show legacy impressions.
- Bots unchanged (Bingbot 403, GPTBot 429). Bing: 99 in index, 0 crawl issues.
- Deploy: city pages commit cea81f2 is on main but not live yet (10 location URLs return 404); Bing submission for them waits until live.
- Changes: none this run.
Indexing submissions 2026-11-25 08:47 UTC: Bing 2 URLs (accepted): /blog/appointment-setting-vs-cold-calling /blog/high-ticket-lead-generation-strategies. Google: owner manual request.
- 25 Nov: city pages verified live (10 x 200, 3 redirects 301, sitemap-locations 10 URLs, hub section live). Indexing submissions 2026-11-25 08:51 UTC: Bing 11 URLs (accepted): /lead-generation-agency + the 10 location pages. Google: owner manual request (10 a day, priority NY, Miami, Chicago, Atlanta, Denver, Tampa, Houston, Dallas, Florida, Texas).

## 25 Nov 2026 (evening): detailed QLX session
Rules followed: qualifiedleadsx.com only; content and SEO only; published numbers only; no em dashes; HOLD row (title/meta/H1 of /, /lead-generation-agency, /for/agencies, /for/coaches, /high-ticket-lead-generation, /b2b-lead-generation until 14 Dec) and the 7-day rule respected.

1. Unconfirmed monthly-volume promises removed (owner content plan 23 Nov: keep "30 to 50 appointments a month" only if the owner confirms it is typical; not confirmed). Replaced with published proof ($4.81 to $45 per booked appointment; 88.3% call show-up rate; named case studies):
   - /services (service card, budget FAQ, body), /meta-ads-agency (meta description, body, budget FAQ), /high-ticket-lead-generation (Service schema, body), /for/b2b-services (meta, OG, schema, body), /for/saas (meta, OG, schema, body), /vsl-funnels (meta, OG, schema), /b2b-lead-generation (schema, body, deep dive), /lead-generation-agency (FAQ, 2 body sentences), /for/agencies (2 stat tiles, body, FAQ), /meta-ads-for-saas (quick answer, 3 stat tiles: 30-60 demos, $215 per demo, 84% show replaced with the published AI SaaS case: 320 customers, $71,934, 2.78 ROAS), /appointment-setting-for-agencies (FAQ, quick answer, 2 stat tiles).
   - Left as is (locked): HOLD titles and meta descriptions on /high-ticket-lead-generation, /for/coaches, /lead-generation-agency, /b2b-lead-generation OG, /for/agencies OG; /for hub card and /for/coaches body (edited 20 Nov, 7-day rule).
2. Thin pages rebuilt with published results (audit 23 Nov: about 270 unique words each):
   - /for/fitness-coaches: removed unsourced 35-60 consultations, $112 per call, 4.6x, $85-145 per call, $450-850 CAC; new quick answer, 4 stat tiles, 4 FAQs and a "Published fitness coaching results" section ($203,941 in 11 days: 1,566 memberships, 246 OTOs, 35 mastermind clients; 696 courses for $70,673 at 3.24 ROAS) plus a 5-step funnel outline.
   - /for/course-creators: removed unsourced 4.2x, $2,800, 15 mins, 32%, 3.5-5.5x ROAS, $8,500 LTV; new quick answer, tiles, FAQs and a results section ($69,652 in 8 days at 3.65x; 537 members in 19 days for $57,577; 696 courses for $70,673) plus a 5-step outline.
3. Links to not-indexed case studies: /for/agencies body now links /case-studies/strategic-consulting-85k; /for/saas body links /case-studies/b2b-technology-agency-71k; /meta-ads-for-saas cites the same SaaS case.
4. reports/gbp-optimization-qualifiedleadsx-2026-11-25.md: full Business Profile audit and change plan (description validated by Google in validate-only mode; no live profile changes made).
Verification: tsc, eslint 0 errors, build, seo:validate PASS, seo:links PASS, playbook audit OK; 13 changed pages checked locally at 390 px: one H1, descriptions 120-155, JSON-LD parses, FAQPage present, no overflow, no monthly-volume promise in rendered text.
- 25 Nov 18:31 UTC: evening changes verified live (fitness results section live; no volume promise in page text on course creators, meta ads for SaaS, services; /for/agencies only in its HOLD-locked social preview description). Indexing submissions 2026-11-25 18:31 UTC: Bing 7 URLs (accepted): /for/fitness-coaches /for/course-creators /for/agencies /for/saas /meta-ads-for-saas /appointment-setting-for-agencies /services (20 total in 24 hours).

## Run 16: 25 Nov 2026 20:44 UTC (02:13 IST run, no indexing by rule)
- GSC 7d: 1,494 impressions (+111), 10 clicks, 278 queries (+19), avg position 37.8 (was 38.1). 28d: 2,221 impressions, 16 clicks, 351 queries, 17 on page 1. 25 Nov partial (63 impressions so far).
- Up: qualified mortgage leads 50.5 -> 43.7, pre qualified mortgage leads 76 -> 70, pre qualified insurance leads 70.5 -> 62.7, mortgage refi leads 67 -> 59, b2b appointment setting for saas 30 -> 26.5. Down: best insurance leads for agents 14 -> 20 (3 impr), refi leads 52 -> 58.5.
- New: 19 queries, incl. best leads for insurance agents (25), high ticket agency mastermind (13), qualified meeting generation (51.7).
- Bots unchanged (Bingbot 403, GPTBot 429). Bing: 99 in index, 0 crawl issues.
- URL Inspection re-run started on all 130 sitemap URLs (incl. the 10 new location pages); results appended when complete.
- Changes: none this run (evening session already changed 15 pages today).
- URL Inspection 25 Nov 20:5x UTC (130 sitemap URLs): 109 indexed (unchanged), 8 discovered not indexed (same as 23 Nov: crm-automation, 2 compare pages, 2 case studies, financial advisors, LTV:CAC calculator, Meta ads CPM benchmark), 13 unknown to Google (ROAS calculator, scaling-coaching post, plus the 11 pages published 24-25 Nov: cold-calling guide and 10 location pages, not crawled yet). No losses.

## 26 Nov 2026: Day 1 of the two-day SEO, AEO and GEO plan (metadata, slugs, schema dates)
Rules followed: qualifiedleadsx.com only; content and SEO only (no UI changes); no em dashes; HOLD row untouched; 7-day rule respected (only title, meta and social preview changes on pages edited since 19 Nov).

1. Metadata audit of all 130 sitemap URLs (local production build): no duplicate titles or descriptions, one H1 on every page, every slug lowercase and hyphenated with no stop-word clutter or dates (slugs left as they are: changing indexed URLs would reset their history).
2. Fixes:
   - /speed-to-lead title 61 -> 59 characters: "Speed to Lead Automation: Reply to Leads in Under 5 Minutes".
   - /hvac-leads description 159 -> 146; /mortgage-leads description 161 -> 148 (same published figures).
   - /blog/why-leads-dont-show-up description: em dash removed.
3. Social previews (og:title, og:description, twitter:title, twitter:description) now match each page's own title and description on 49 static pages (they showed older titles or the sitewide default on /about and /book-your-call), plus every blog post and blog category page (shared from the same title logic). HOLD pages left as they are.
4. GEO / freshness: every page with a breadcrumb now carries a WebPage node with its real last-changed date (dateModified from git history, lib/route-lastmod.json); webPageNode also reads the per-page date instead of a fixed 4 Nov date. Answer blocks checked: every service, industry, tool, benchmark, compare and blog page already opens with a "Quick answer" or "In short" block.
5. Homepage rendering (Suspense boundaries put 21 below-the-fold sections into hidden streamed blocks in the HTML) noted; not changed today because the homepage was edited on 23 Nov (7-day rule). Earliest change date: 30 Nov.
Verification: tsc, eslint 0 errors, build, seo:validate PASS (0 required missing), seo:links PASS, metadata re-audit: only HOLD pages differ.
- 26 Nov: Day 1 changes verified live 08:43 UTC (/speed-to-lead new title; og:title matches page title on /hvac-leads, /mortgage-leads, /about, /book-your-call, /blog/why-leads-dont-show-up; WebPage dateModified present). Indexing submissions 2026-11-26 08:53 UTC: Bing 13 URLs (accepted): /speed-to-lead /hvac-leads /mortgage-leads /about /book-your-call /blog/why-leads-dont-show-up /crm-automation /compare/meta-ads-vs-google-ads-high-ticket /compare/done-for-you-vs-done-with-you-lead-generation /for/financial-advisors /tools/ltv-cac-calculator /benchmarks/meta-ads-cpm /tools/roas-calculator. IndexNow: 403 UserForbiddedToAccessSite (unchanged). Google: owner manual request.

## Run 17: 26 Nov 2026 08:44 UTC (14:13 IST run)
- GSC: no new day since the last run (latest 25 Nov). 7d: 1,548 impressions (+54 late data), 9 clicks, 278 queries, avg position 38.5.
- Up: quick lead acquisition 27 -> 21.8 (/speed-to-lead), qualified personal loan leads 51 -> 43, lead conversion rate 79 -> 70. Down: qualified b2b leads 51 -> 64.8 (homepage, 6 impr), facebook ads for coaches 52 -> 59.5.
- 13 new queries, incl. 2 AI-style prompts at position 1 (/benchmarks, /meta-ads-agency).
- Striking distance: facebook ads agency vs hiring an in-house media buyer (pos 5, 24 impr), b2b appointment setting quote (pos 8, 10 impr).
- Bots unchanged (Bingbot 403, GPTBot 429; OAI-SearchBot, PerplexityBot, ClaudeBot 200). Bing: 102 in index (+3), 0 crawl issues.
- Tracker: no rows due today.
- Changes this run: none beyond the Day 1 work above (already 55 files today).

## Run 18: 26 Nov 2026 20:44 UTC (02:13 IST run, no indexing by rule)
- Search Console and Bing not measured: the container was rebuilt and its key files are gone (the Search Console service-account JSON in the uploads folder and the Bing key in the scratchpad). reports/rank-monitor-latest.md still shows the 08:44 UTC run. Both keys must be re-supplied before the next run.
- Bots: Googlebot, OAI-SearchBot, PerplexityBot, ClaudeBot and browser 200 on all 5 paths; Bingbot 403 and GPTBot 429 (unchanged, Hostinger setting).
- Tracker: no rows due (earliest check_on 3 Dec).
- Changes: none (no fresh data to justify a change; Day 1 work already shipped today).

## 27 Nov 2026: Day 2 of the two-day SEO, AEO and GEO plan (FAQs, llms.txt, links to not-indexed pages)
Rules followed: qualifiedleadsx.com only; content and SEO only; published figures only (lib/case-studies-data.ts source posts); no em dashes; HOLD row untouched; 7-day rule (FAQ additions on pages changed recently; body links only on pages whose content was last changed 19 Nov, the 26 Nov edit being metadata only).
- Search Console and Bing not pulled: the container was rebuilt and both key files are missing. Dependencies were reinstalled (npm ci).
1. 10 new FAQs (in the visible FAQ and FAQPage schema), each answering a real Search Console query with published numbers:
   - /for/real-estate-investors (queries: real estate investor lead generation, outsourced lead generation for real estate investors): outsourcing (157 seller leads, $4,397, 7 days, $28 each) and scaling (Texas: $4,069 -> $22,456 a month; 2,279 OTP-verified leads from $49,888).
   - /for/home-improvement (queries: buy home improvement leads, home improvement lead sources): buy vs generate (361 inquiries at $5.10; 542 Texas leads at $23.82) and lead sources (337 kitchen remodeling appointments in 19 days at $4.81).
   - /for/solar-companies: solar cost per lead (353 OTP-verified leads in 5 days at $10.32; 232 leads in 15 days from about $6,000).
   - /meta-ads-for-consultants: consulting results ($150,348 in five days; $85K month).
   - /meta-ads-for-med-spas: cost per med spa appointment (453 at $22.93; 303 showed; 247 clients; $74,100).
   - /benchmarks/cost-per-lead-by-industry: published CPL by industry (7 niches with spend shown).
   - /benchmarks/close-rate: published close outcomes (247 of 303 attended, about 82%; 140 HVAC appointments to 12 installs).
   - /appointment-setting (query: b2b appointment setting quote, position 8, 10 impressions): how to get a quote (custom quoted, brand-facts wording).
2. llms.txt: stale "no location pages yet" line replaced with the location hub link; new key-facts line with published cost per lead by industry. llms-full.txt rebuilt.
3. Contextual links into pages Google has discovered but not indexed:
   - /benchmarks/cost-per-lead-by-industry -> /benchmarks/meta-ads-cpm and /for/financial-advisors
   - /benchmarks/close-rate -> /tools/ltv-cac-calculator
   - /meta-ads-for-consultants -> /compare/meta-ads-vs-google-ads-high-ticket
   - /compare/qualifiedleadsx-alternatives -> /compare/done-for-you-vs-done-with-you-lead-generation
   - /for/real-estate-investors -> /crm-automation
Verification: tsc, eslint 0, build, seo:validate PASS (0 required missing), seo:links PASS (0 broken), playbook audit 0 issues; 9 changed pages at 390 px: one H1, titles 40-59, descriptions 134-155, FAQPage present, JSON-LD parses, no overflow, no em dashes.
- 27 Nov: Day 2 changes verified live (new FAQs on /for/real-estate-investors and /appointment-setting, new links on /benchmarks/cost-per-lead-by-industry and /compare/qualifiedleadsx-alternatives, llms.txt cost-per-lead line). Bing submission not possible: Bing key missing after container rebuild. Changed URLs for Bing and Search Console: /for/real-estate-investors /for/home-improvement /for/solar-companies /meta-ads-for-consultants /meta-ads-for-med-spas /benchmarks/cost-per-lead-by-industry /benchmarks/close-rate /compare/qualifiedleadsx-alternatives /appointment-setting.

## Run 19: 27 Nov 2026 08:44 UTC (14:13 IST run)
- Search Console and Bing not measured: both key files are still missing after the container rebuild (service-account JSON in uploads; Bing key in scratchpad).
- Bots: Googlebot, OAI-SearchBot, PerplexityBot, ClaudeBot, browser 200; Bingbot 403, GPTBot 429 (unchanged).
- Indexing: Bing submission not possible (no key). IndexNow tried: 403 UserForbiddedToAccessSite. Owner, request in Search Console: the 9 Day 2 URLs listed above.
- Tracker: no rows due (earliest check_on 3 Dec).
- Changes: none (Day 2 work shipped earlier today; no fresh data to justify more).

## Run 20: 27 Nov 2026 20:43 UTC (02:13 IST run, no indexing by rule)
- Search Console and Bing not measured: both key files still missing (third run in a row).
- Bots unchanged: Googlebot, OAI-SearchBot, PerplexityBot, ClaudeBot, browser 200; Bingbot 403, GPTBot 429.
- Tracker: no rows due (earliest check_on 3 Dec).
- Changes: none (no fresh data; Day 2 changes went live 27 Nov).

## Run 21: 28 Nov 2026 08:43 UTC (14:13 IST run)
- Search Console and Bing not measured: both key files still missing (fourth run in a row).
- Bots unchanged: Googlebot, OAI-SearchBot, PerplexityBot, ClaudeBot, browser 200; Bingbot 403, GPTBot 429.
- Indexing: no pages changed since the 27 Nov submission list; Bing not possible (no key); IndexNow 403 UserForbiddedToAccessSite.
- Tracker: no rows due (earliest check_on 3 Dec).
- Changes: none (no fresh data to justify a change).

## Run 22: 28 Nov 2026 20:43 UTC (02:13 IST run, no indexing by rule)
- Search Console and Bing not measured: both key files still missing (fifth run in a row).
- Bots unchanged: Googlebot, OAI-SearchBot, PerplexityBot, ClaudeBot, browser 200; Bingbot 403, GPTBot 429.
- Tracker: no rows due (earliest check_on 3 Dec).
- Changes: none (no fresh data).

## Run 23: 29 Nov 2026 08:43 UTC (14:13 IST run)
- Search Console and Bing not measured: both key files still missing (sixth run in a row).
- Bots unchanged: Googlebot, OAI-SearchBot, PerplexityBot, ClaudeBot, browser 200; Bingbot 403, GPTBot 429.
- Indexing: nothing changed since 27 Nov; Bing not possible (no key); IndexNow 403 UserForbiddedToAccessSite.
- Tracker: no rows due (earliest check_on 3 Dec).
- Changes: none (no fresh data).

## 29 Nov 2026: owner request "leave 7 days rule, daily blog + indexing plan, enhance landing pages, SEO/AEO/GEO"
- Owner lifted the 7-day rule (HOLD row for title/meta/H1 of 6 pages until 14 Dec kept).
- Plan: reports/daily-blog-indexing-and-landing-plan-2026-11-29.md (diagnosis of zero AEO/GEO, 30-day blog calendar, indexing workflow, landing page roadmap, owner actions).
- New post: /blog/best-leads-for-insurance-agents (Gaurav Kapoor; quick answer; 7 question H2s; 2 tables; 6 FAQs; published figures: 2,440 final expense leads at $7.79 from $19,011.31; 55 life insurance leads at about $18 from $990). Linked from /for/insurance-agencies and llms.txt.
- Landing pages: new "direct answers" section (components/seo/AnswerSection.tsx, content in lib/answer-content.ts): 3-4 question H2s with answer-first speakable paragraphs, plus a published-results table on 7 pages. Pages: /appointment-setting, /pay-per-appointment, /for/insurance-agencies, /hvac-leads, /mortgage-leads, /for/coaches, /for/consultants, /for/med-spas, /for/financial-advisors, /meta-ads-agency, /b2b-lead-generation, /lead-generation-agency.
- Homepage: removed 21 Suspense wrappers; all sections now in the HTML in reading order (were hidden streamed blocks). Lighthouse mobile local: before 0.55 / 0.67, after 0.68 / 0.63 / 0.58 (no regression beyond noise).
- Em dashes removed from body copy on /for/coaches, /meta-ads-agency (4), /b2b-lead-generation, /lead-generation-agency.
Verification: tsc, eslint 0, build, seo:validate PASS, seo:links PASS (0 broken, 0 orphans), playbook audit 0 issues; 14 pages at 390 px: one H1, FAQPage, no overflow, no em dashes.
- 29 Nov: verified live: /blog/best-leads-for-insurance-agents 200 and in sitemap-content.xml; answer sections live on /hvac-leads and /appointment-setting; /for/insurance-agencies links the post; homepage has 0 hidden streamed blocks; llms.txt lists the post. Daily blog scheduled task created (11:41 IST). Bing not submitted (key missing). Owner, request in Search Console: /blog/best-leads-for-insurance-agents, /, /appointment-setting, /pay-per-appointment, /for/insurance-agencies, /hvac-leads, /mortgage-leads, /for/coaches, /for/consultants, /meta-ads-agency.

## Run 24: 29 Nov 2026 20:43 UTC (02:13 IST run) + landing page batch 2
- Search Console and Bing not measured: both key files still missing. Bots unchanged (Bingbot 403, GPTBot 429; others 200). Tracker: no rows due (earliest 3 Dec).
- Owner lifted the 7-day rule on 29 Nov, so landing page batch 2 from the plan was done: direct-answer sections (question H2s, speakable answers, published-results tables on 6 pages) on /final-expense-leads, /for/agencies, /high-ticket-lead-generation, /speed-to-lead, /outsourced-sales-closers, /for/real-estate-investors, /for/home-improvement, /for/solar-companies. Questions already present in a page's FAQ were left out to avoid duplicates. /for/agencies FAQ em dash removed.
- Verification: tsc, eslint 0, build, seo:validate PASS, seo:links PASS (0 broken), playbook audit 0; 8 pages at 390 px: one H1, FAQPage, no overflow, no em dashes.
- 29 Nov batch 2 verified live (/final-expense-leads, /for/agencies, /for/real-estate-investors, /for/solar-companies answer sections). Owner, request in Search Console: the 8 batch 2 URLs.

## 30 Nov 2026: daily blog post 2
- New post: /blog/how-much-do-hvac-leads-cost (target: how much do HVAC leads cost / hvac leads cost). Quick answer; 6 question H2s; 2 tables; 6 FAQs; Gaurav Kapoor. Proof: published HVAC campaigns only (630 at $23.09 from $14,548; 326 at $4.68; 55 at $11.02 from $606; NJ 140 appointments from $1,956, 12 installs, $38,400; FL 125 appointments from $5,628, $65,872 net).
- Links: from /hvac-leads answer section; to /hvac-leads, /appointment-setting, /case-studies/florida-hvac-65k-cash-collected, /blog/facebook-ads-for-hvac-companies, /blog/buy-qualified-leads-vs-generating-your-own. Added to llms.txt guides.
- Checks: tsc, eslint 0, build, seo:validate PASS, seo:links PASS (0 broken), playbook audit (only the known HOLD title on /lead-generation-agency); 390 px: one H1, title 59, description 143, FAQPage, no overflow, no em dashes.
- Indexing: Bing key missing (not submitted); Google: owner manual request.
- 30 Nov: /blog/how-much-do-hvac-leads-cost verified live (200, in sitemap-content.xml, linked from /hvac-leads). IndexNow 403. Owner, request in Search Console: /blog/how-much-do-hvac-leads-cost.

## Run 25: 30 Nov 2026 08:44 UTC (14:13 IST run)
- Search Console and Bing not measured: both key files still missing.
- Bots unchanged: Googlebot, OAI-SearchBot, PerplexityBot, ClaudeBot, browser 200; Bingbot 403, GPTBot 429.
- Indexing: Bing not possible (no key); IndexNow 403. Changed since last owner list: /blog/how-much-do-hvac-leads-cost, /hvac-leads (owner: request in Search Console).
- Tracker: no rows due (earliest 3 Dec).
- Changes: none this run (daily post 2 published earlier today; no fresh data to justify more).

## 30 Nov 2026: DEVSYNX full SEO/AEO/GEO implementation run
Rules: 7-day rule applied (only pages last changed before 23 Nov upgraded; locked hubs and blog posts not edited except rule-compliance fixes); HOLD title/meta/H1 fields untouched (dash fix reverted on those fields); facts only from published campaigns and brand facts.
- New pages (6): /pricing (lead generation pricing), /real-estate-leads (real estate leads for agents), /benchmarks/lead-generation-statistics (quotable stats with sources, Article schema), /compare/pay-per-lead-vs-pay-per-appointment (Article), /compare/exclusive-vs-shared-leads (Article), /tools/cost-per-lead-calculator (WebApplication). All: keyword-first title, one H1 with keyword, 40 to 60 word direct answer, numbered how-it-works, published results tables, 5 to 6 visible FAQs with FAQPage schema, BreadcrumbList, visible Last updated, CTA top and bottom.
- Upgraded (6 + template): /tools/cac-calculator, /tools/cost-per-booked-call-calculator, /tools/mer-calculator, /tools/meta-ads-bid-strategy-calculator (keyword-first titles and H1s, direct answers, Last updated, formula + worked example + how to improve sections with published-results tables, FAQs to 6; unsourced benchmark claims removed from CAC and cost per booked call FAQs), /about/gaurav-kapoor (title, Last updated, 5 FAQs + FAQPage schema, real dateModified, off-lane MVA case swapped for coaching case, service links), case study template (links to new calculator, statistics and pricing pages on all case study pages).
- Template: NicheLeadsPage now shows Last updated and supports Article schema.
- Rule compliance: em and en dashes removed from all page code, components and content data (1,500+ instances; ranges now "X to Y"), except verbatim quoted client posts and the locked HOLD title/meta fields. /for/med-spas and /for/fitness-coaches descriptions rewritten to 151 and 143 characters with published facts (old fitness description had an unsourced "30 to 60 clients monthly" claim).
- Sitemap: 6 new URLs. llms.txt: 6 new pages in Services, Comparisons and Guides. llms-full.txt: 60 pages (new pages and 2 new posts added; off-lane MVA case and 4 lower-value pages removed).
- Blog calendar: day 8 topic changed to "how to choose a lead generation agency" (pay per lead vs pay per appointment now has its own comparison page).
Verification: tsc, eslint 0, build, seo:validate PASS, seo:links PASS (0 broken, 0 orphans), full sitemap crawl (138 URLs): no duplicate titles or descriptions, one H1 everywhere, only the known HOLD title over 60; 12 changed pages at 390 and 1366 px: no overflow, JSON-LD parses, FAQPage present, no dashes.
- 30 Nov live verification: all 6 new and 5 upgraded pages return 200 with the new titles, H1s, FAQPage schema (Article on stats and comparisons, WebApplication on calculators) and "Last updated November 30, 2026"; no dashes or overflow at 390 px. New URLs present in sitemap-core and sitemap-content; llms.txt lists all 6; llms-full.txt includes them. Redirects tested: 4 legacy 301s single hop; http non-www is 2 hops (Hostinger HTTPS redirect, then app to www): hosting setting, owner action. Bots: GPTBot now 200 (was 429); Bingbot still 403. IndexNow 403 (key verification); Bing API key missing; Google Indexing API not used. Owner, request indexing in Search Console: /pricing, /benchmarks/lead-generation-statistics, /tools/cost-per-lead-calculator, /real-estate-leads, /compare/pay-per-lead-vs-pay-per-appointment, /compare/exclusive-vs-shared-leads, /tools/cac-calculator, /tools/cost-per-booked-call-calculator, /tools/mer-calculator, /tools/meta-ads-bid-strategy-calculator.

## 1 Dec 2026: High-Volume Keyword Plan, Stage 2 (new Tier A pages, difficulty under 25)
Source: owner plan of 1 Dec (Semrush US data, keyword map saved in reports/plans/high-volume-keyword-map-2026-12-01.csv).
- 15 new pages, each with keyword-first title, one H1 with the main keyword, 40 to 60 word direct answer, numbered how-it-works, published results or a plain statement that no case study exists for that industry (closest published result shown and labelled), 5 FAQs with FAQPage schema, Service schema, breadcrumbs, Last updated date:
  /for/hvac (hvac marketing agency, 2,900, KD 24), /for/pest-control (pest control marketing, 1,600, KD 6), /for/chiropractors (chiropractic marketing, 1,300, KD 13), /for/home-care (home care marketing, 1,000, KD 12), /for/orthodontists (orthodontic marketing, 1,000, KD 13), /for/medical-practices (medical marketing agency, 4,400, KD 17), /for/construction (construction marketing, 2,900, KD 23), /for/manufacturers (manufacturing marketing, 1,600, KD 22), /for/electricians (electrician marketing, 1,300, KD 23), /for/auto-dealers (automotive marketing, 1,600, KD 24), /sales-outsourcing (sales outsourcing, 1,900, KD 16), /paid-social-agency (paid media agency, 2,900, KD 23), /b2b-appointment-setting (b2b appointment setting, 1,000, KD 23), /life-insurance-leads (life insurance leads, 1,900, KD 24), /mca-leads (mca leads, 1,900, KD 24).
- Not built: /white-label-facebook-ads (QLX does not offer white label; agencies page argues against it), /for/law-firms (legal lane belongs to the sister site). Retargets of the 15 existing pages wait for the 7-day window (most changed 29 to 30 Nov; plan says 7 Dec) and the HOLD row (14 Dec).
- Internal links: new industry slugs added to the industry hub list and sector groups (hub /for and sibling related-link blocks), new services added to related-services data, lead-page groups for life insurance and MCA; every new page has 4 to 17 inbound links (MCA 5 after adding a contextual link). Pages are 53% to 66% unique against each other (5-word shingles).
- Sitemap: 15 URLs added. llms.txt: services and industry pages added.
Verification: tsc, eslint 0, build, seo:validate PASS, seo:links PASS (0 broken, 0 orphans), full crawl of 153 sitemap URLs: no duplicate titles or descriptions, one H1 each, only the HOLD title over 60; 15 pages at 390 and 1366 px: no overflow, JSON-LD parses, FAQPage present, no dashes.
- 1 Dec: all 15 Stage 2 pages verified live (200, new title and H1, FAQPage schema, Last updated December 1, 2026, no dashes, no overflow at 390 px); 10 in sitemap-industries, 5 in sitemap-core; /for hub links all 10 new industry pages. IndexNow 403; Bing key missing; Google Indexing API not used.

## 4 Dec 2026: agent readiness fixes (owner request, 8 items)
1. WebMCP: components/seo/WebMcpTools.tsx registers 4 tools on page load via navigator.modelContext.registerTool (fallback provideContext): get_business_facts, get_published_results, search_pages (read-only) and book_strategy_call (opens the booking form). The booking form carries toolname="request_strategy_call" and tooldescription (declarative WebMCP); the user still submits.
2. MCP: read-only MCP server at /mcp (Streamable HTTP, JSON-RPC: initialize, ping, tools/list, tools/call; same 3 read-only tools). Server card at /.well-known/mcp/server-card.json (name, version, endpoint, transport, capabilities, tools).
3. robots.txt now a route handler with "Content-Signal: search=yes, ai-input=yes, ai-train=no" in every group; /mcp disallowed for crawlers.
4/5. Markdown: scripts/build-markdown.mjs (postbuild) writes a Markdown version of every indexable page (166 pages; /index.md and /md/...). middleware.ts serves it for Accept: text/markdown (Vary: Accept). Homepage Markdown is about 20 KB (about 5,000 tokens) against about 104,000 tokens of HTML. Most HTML weight is 300 inline icons and utility classes; trimming that is a design change, so agents get the Markdown instead.
6. Homepage Link header: llms.txt (describedby), /index.md (alternate, text/markdown) and the MCP server card.
7. New /contact page (email, phone, WhatsApp, booking, Delhi office and hours, registered address; ContactPage schema), linked from the homepage intro together with About; added to sitemap and llms.txt.
8. Organization schema: telephone added (+91 96256 95456, the published Business Profile number) on the node and both contact points.
Verification: tsc, eslint 0, build, seo:validate PASS, seo:links PASS; local tests: robots Content-Signal, server card 200 JSON, MCP initialize/tools/call, Markdown 200 text/markdown for / and /for/hvac, Link header present, HTML still default, /contact linked and 200, telephone in Organization, WebMCP tools registered with a mock navigator.modelContext.
- 4 Dec: all 8 agent readiness items verified live (robots Content-Signal; server card 200 JSON; /mcp tools/list; Markdown 200 text/markdown with Vary: Accept for / and /for/hvac; HTML unchanged by default; Link header on /; /contact linked from homepage and 200; Organization telephone; booking form toolname).

## 7 Dec 2026: SEO, AEO and GEO expert pages; first international country and city pages
- New service pages: /seo-experts, /aeo-experts, /geo-experts (content in lib/search-pages.ts). No client results claimed; proof is limited to what can be checked on this site.
- New country pages under /lead-generation-agency/: united-kingdom, australia, canada, germany, united-arab-emirates.
- New city pages: london-uk, manchester-uk, sydney-australia, melbourne-australia, toronto-canada, vancouver-canada, berlin-germany, munich-germany, dubai-uae, abu-dhabi-uae (content in lib/locations-intl.ts).
- Each page states that there is no local office and no local published case study; proof is labelled as US results.
- Market figures cite official statistics bodies. They were collected from search results on the official domains, not read on the pages themselves (the session could not load those hosts). Spot-check before relying on them.
- Template: new "Rules for contacting leads" section, Country areaServed, countries listed on the /lead-generation-agency hub. Hub title, meta and H1 untouched (HOLD).
- brand-facts areaServed and llms.txt now include Germany and the United Arab Emirates.

## 9 Dec 2026: SEO Fix Plan (9 Dec 2026)
- Fix 1 titles and descriptions: /b2b-appointment-setting ("B2B Appointment Setting: Request a Free Quote | QLX"), /life-insurance-leads ("Exclusive Life Insurance and Final Expense Leads | QLX"), /appointment-setting (description only; title already matched the plan). Do not change these again before 23 Dec; compare CTR then.
- Search Console shows "b2b appointment setting quote" (133 impressions, position 7.6, 0 clicks) ranks on /appointment-setting, so its description now names B2B and a free quote. /b2b-appointment-setting got a quote FAQ.
- New page /motivated-seller-leads (lib/motivated-seller.ts): about 1,680 words, Service, Offer and FAQPage schema, published investor figures only. Linked from the menu, /for/real-estate-investors, /real-estate-leads and two blog posts.
- Technical: all 172 sitemap URLs return 200 with a matching canonical and no noindex. 11 legacy or guessed URLs that returned 404 now 301 to the closest live page (next.config.ts and middleware.ts). The exact 7 URLs in the Search Console "Not found" report could not be read through the API.
- Internal links: /life-insurance-leads now linked in content from 4 pages.

## 9 Dec 2026 (second pass): same fix types applied to the rest of the site
- Source: Search Console 19 Oct to 8 Dec, all pages with 40+ impressions, plus a crawl of all 209 built pages.
- Page-one rankings with no clicks: /benchmarks/show-rate (position 7.3, 86 impressions) title -> "Average Appointment Show Rate 2026: 58% vs 88% Benchmarks", description leads with the 58.2% and 88.4% figures already on the page. /tools/show-rate-calculator (position 8.7, 81 impressions) title -> "Free Show-Up Rate & No-Show Calculator | QualifiedLeadsX". Do not change again before 23 Dec.
- Internal links: every US city page now links to the other 7 US cities and every international city page to the other 9 (Denver went from 2 to 8 in-content links). SEO, AEO and GEO expert pages added to the related services of 9 service pages. Industry pages now list 9 similar industries, rotated from the page's own position, so electricians, pest control, construction, auto dealers, chiropractors and home care are linked from more pages. /mortgage-leads now links to /motivated-seller-leads. /compare/pay-per-lead-vs-pay-per-appointment now links to /pay-per-appointment (both were ranking for "pay per appointment").
- Crawl result: one H1 on every page, no duplicate titles or descriptions among indexable pages, no internal link points at a redirect, only the HOLD title on /lead-generation-agency is over 60 characters.

## 11 Dec 2026: location expansion, batch 2 (30 new pages, 55 location pages in total)
- US cities (15), lib/locations-us2.ts: Los Angeles, San Diego, San Francisco, Austin, San Antonio, Orlando, Jacksonville, Phoenix, Charlotte, Las Vegas, Seattle, Boston, Philadelphia, Nashville, Washington DC.
- US states (7): California, New York State, Illinois, Georgia, Colorado, Arizona, North Carolina. Existing New York, Chicago, Atlanta and Denver pages now sit under their state page; Texas and Florida list their new cities.
- Data: every US figure extracted on 11 Dec from the Census Bureau files linked on the page (sub-est2024.csv, cbp22co.zip, cbp22st.zip): population 2024 and 2020 base, establishments, employees, and two sector counts by NAICS code per page. Ranking statements (Phoenix fifth largest city, San Antonio largest numeric gain, Los Angeles County most establishments, Arizona fifth largest state gain) checked against the same files.
- International cities (8), lib/locations-intl.ts: Birmingham, Edinburgh, Brisbane, Perth, Calgary, Montreal, Hamburg, Frankfurt. Figures from ONS, NRS, ABS, Statistics Canada, Statistikamt Nord and Destatis, taken from search results on the official domains because those hosts cannot be opened from the build environment. Spot-check before relying on them.
- Proof: local results shown only where a published campaign ran in that state (Texas, Florida, New York); every other page says no local case study is published and labels results as national or US.
- llms.txt updated; sitemap-locations.xml picks the pages up automatically.
- Checks: build, seo:validate PASS, seo:links PASS (0 broken, 0 orphans), titles <= 60, descriptions <= 155, one H1, no dashes, 700+ words per page, no overflow at 390 and 1366 px.

## 11 Dec 2026: weekly client report (4 to 11 Dec)
- reports/QualifiedLeadsX_SEO_Weekly_Report_04Dec-11Dec-2026.pdf: performance (Search Console, 4 to 10 Dec against 27 Nov to 3 Dec), page improvement, work by date, all 55 location pages, backlinks and authority.
- Builder: /tmp/qa/wk.cjs (session scratch). All figures from Search Console; backlink counts from the 1 Dec Semrush export.

## 15 Dec 2026: daily SEO and lead work (run 1)
- Scheduled task "QLX daily SEO and lead work" set up on 15 Dec (daily). Data: Search Console 6 to 12 Dec against 29 Nov to 5 Dec, by page and by query plus page.
- /mca-leads (last changed 1 Dec). Reason: "mca lead generation campaign" position 10.3, "merchant cash advance appointment leads" 10.4, "mca appointment leads" 11.5, 1 click from 176 impressions. Description before: "Exclusive merchant cash advance (MCA) leads from Meta ads in your own account, qualified on revenue and time in business. No MCA case study yet." After: "Run your own MCA lead generation campaign: exclusive merchant cash advance leads from Meta ads, phone verified, contacted in minutes and booked for a call." Two FAQs added (appointments or leads; what a campaign includes), both from steps already on the page. Title unchanged.
- /compare/appointment-setter-vs-va (last changed 30 Nov). Reason: 130 impressions in 14 days at position 10 to 13 with 0 clicks; "can a virtual assistants qualify leads and book appointments?" at 8.2. Description before: "Appointment setter vs virtual assistant (VA): compare conversion rates, compensation, qualification skills, and sales impact for high-ticket offers." After: "Virtual assistant or appointment setter? Trained setters book 8% to 15% of opt-ins into qualified calls, VAs 2% to 4%. Pay, skills and when each fits." One FAQ added for the position 8 question. Title unchanged.
- /tools/cac-calculator (last changed 30 Nov). Reason: two long questions about working out blended CAC from ad spend and CRM data sit at position 5 to 6 (18 impressions, 0 clicks). One FAQ added that answers it and states the calculator does not connect to an ad account or CRM. Title and description unchanged.
- /tools/lead-conversion-rate-calculator (last changed 26 Nov). Reason: 423 impressions in 14 days, 0 clicks, position 22 to 23; "lead conversion rate formula" at 80. Title before: "Lead Conversion Rate Calculator (Free) | QualifiedLeadsX". After: "Lead Conversion Rate Calculator & Formula | QualifiedLeadsX". Description now opens with the formula (clients won ÷ leads × 100).
- Do not change the titles or descriptions of these four pages again before 29 Dec.
- Looked at and left alone: /benchmarks/close-rate (position 5.8, 108 impressions, 1 click; Search Console shows no queries for it, so there is nothing to aim a rewrite at), /tools/ad-frequency-calculator (page already answers its ranking queries), /for/real-estate-investors and /motivated-seller-leads (share "buy motivated seller leads"; the new page is 6 days old and already at 20.3, the internal link is in place).
- Design check at 390 and 1366 px on 12 pages (the 4 above plus /benchmarks/close-rate, /tools/ad-frequency-calculator, /outsourced-sales-closers, /vsl-funnels, /for/real-estate-investors, /motivated-seller-leads, /tools, /benchmarks): no horizontal overflow, no broken images, one H1 each, no script errors. Nothing to fix.
- Checks: build, seo:validate PASS, seo:links PASS.

- Live on www confirmed 15 Dec. IndexNow with the existing site key returned 403 from Bing (same as 30 Nov and 1 Dec). Added a second key file, public/053905f2b4b942dfab9249168fb834ff.txt, issued by the OpenSEO project, and once it was live the 4 changed URLs were submitted through that route and accepted (15 Dec): /mca-leads, /compare/appointment-setter-vs-va, /tools/cac-calculator, /tools/lead-conversion-rate-calculator. Use the OpenSEO IndexNow route from now on.

## 16 Dec 2026: daily SEO and lead work (run 2)
- Data: Search Console 7 to 13 Dec (17 clicks, 3,954 impressions) against 30 Nov to 6 Dec (14 clicks, 3,693 impressions), by page and by query plus page.
- /for/home-improvement (last changed 30 Nov). Reason: about 200 impressions a week at position 49 with 0 clicks; queries are "home improvement lead generation", "home improvement leads", "home improvement lead generation companies", "home improvement leads for sale" and "exclusive home improvement leads" (position 33). Title before: "Home Improvement Leads | QualifiedLeadsX". After: "Exclusive Home Improvement Leads & Lead Generation". Description before: "Exclusive homeowner lead generation for roofing, solar, HVAC, and kitchen remodeling contractors. Pre-set in-home estimates with verified property owners." After: "Home improvement lead generation for remodeling, HVAC and solar contractors: exclusive homeowner leads and confirmed in-home estimates, never shared." One FAQ added (leads are not sold by the lead; campaigns run in the contractor's own account).
- /compare/done-for-you-vs-done-with-you-lead-generation (last changed 30 Nov). Reason: "done for you lead generation" has 33 impressions in 14 days at position 41.8 and the title said "Lead Gen", not the phrase searched. Title before: "Done For You vs Done With You Lead Gen | QualifiedLeadsX". After: "Done For You Lead Generation vs Done With You (DFY vs DWY)". Description before: "Compare Done-For-You (DFY) vs Done-With-You (DWY) lead generation. Economics, time investment, execution risk, and which model scales faster." After: "Done for you lead generation vs done with you: who builds and runs the campaigns, cost, time needed, execution risk and which model scales faster."
- Shared queries, /for/real-estate-investors and /motivated-seller-leads. Reason: the investor page still collects "buy motivated seller leads" (57 impressions, position 21.6), "motivated house seller leads" (27, 41.4) and "motivated leads" (15, 36.9), while the dedicated page already ranks higher where it shows (16.6). Investor page: added an in-content link under the quick answer with the anchor "motivated seller leads for real estate investors". Dedicated page: one FAQ added that defines motivated house seller, motivated home seller and distressed seller leads, using the definition already on the page. No title or description changed on either page (the dedicated page is frozen until 23 Dec). Review after 23 Dec whether the investor page title should move to "real estate investor lead generation".
- Do not change the titles or descriptions of /for/home-improvement and the done for you comparison again before 30 Dec.
- Looked at and left alone: /tools/cost-per-lead-calculator (72 impressions at 36.7, title already matches the query exactly), /meta-ads-agency ("b2b meta ads agency" at 33, title already says B2B), /lead-generation-agency (61 character title, no clicks data pointing to a better one yet).
- Design check at 390 and 1366 px on 12 pages (the 4 above plus /tools/cost-per-lead-calculator, /meta-ads-agency, /lead-generation-agency, /case-studies, /for/coaches, /compare/exclusive-vs-shared-leads, /benchmarks/cost-per-lead-by-industry, /lead-generation-agency/melbourne-australia): no horizontal overflow, no broken images, one H1 each. Nothing to fix.
- Checks: build, seo:validate PASS, seo:links PASS.

- Live on www confirmed 16 Dec. IndexNow (OpenSEO route): 4 changed URLs submitted and accepted: /for/home-improvement, /compare/done-for-you-vs-done-with-you-lead-generation, /for/real-estate-investors, /motivated-seller-leads.

## 20 Dec 2026: daily SEO and lead work (run 3)
- Runs of 17, 18 and 19 Dec were not carried out (17 Dec stopped at the data stage; 18 and 19 Dec reached the session on 20 Dec). No site changes on those days.
- Data: Search Console 11 to 17 Dec (6 clicks, 4,007 impressions) against 4 to 10 Dec (22 clicks, 3,618 impressions).
- Finding: pages outside /lead-generation-agency/ lost ground from 10 Dec. Their daily impressions went from about 400 to 660 (1 to 9 Dec) to about 220 to 480 (11 to 18 Dec) and average position from about 25 to 33 to about 38 to 47. Examples, week of 29 Nov to 5 Dec against 11 to 17 Dec: /outsourced-sales-closers 18.4 (6 to 12 Dec) to 32.6, /benchmarks/cost-per-lead-by-industry 15.3 to 42.7, /tools/ad-frequency-calculator 16.2 to 34.1, /tools/lead-conversion-rate-calculator 22.1 to 35.8, /tools/cac-calculator 29.4 to 53.3, /benchmarks 18.9 to 49.7, /appointment-setting 23.6 to 61.5. The 15 Dec log note that the average position change came only from new location pages was incomplete.
- Timeline of what shipped before the drop: 7 Dec 15 international location pages and 3 expert pages; 9 Dec fix plan plus sitewide cross links between city, industry and service pages; 11 Dec 30 more location pages. The drop starts 10 Dec. Cause not proven: either a reaction to 45 templated location pages added in 5 days, or a Google ranking change in the same days.
- Technical checks on 9 affected pages with a Googlebot user agent: all 200, self canonical, index and follow, no X-Robots-Tag, robots.txt allows crawling, response 1.4 to 2.1 seconds. No technical fault found.
- No title, description or content changes today: with rankings moving sitewide, more retitles would only make the cause harder to read.
- Fix: sitemap-locations.xml gave every location page lastmod 2026-11-25, including pages created on 7 and 11 Dec. Now 2026-12-11, the date the location data last changed (lib/sitemap-entries.ts).
- Design check at 390 and 1366 px on 12 pages (/outsourced-sales-closers, /appointment-setting, /vsl-funnels, /benchmarks/close-rate, /tools/cost-per-booked-call-calculator, /lead-generation-agency/united-kingdom, /lead-generation-agency/phoenix-az, /lead-generation-agency/london-uk, /mass-tort-leads, /speed-to-lead, /for/financial-advisors, /tools/lead-scoring-template): no horizontal overflow, no broken images, one H1 each. Nothing to fix.
- Hold: do not add more location pages until the owner decides (see report of 20 Dec).
- Checks: build, seo:validate PASS, seo:links PASS.

## 21 Dec 2026: daily SEO and lead work (run 4)
- Data: Search Console 12 to 18 Dec (8 clicks, 3,919 impressions) against 5 to 11 Dec (18 clicks, 3,593 impressions). GA4 is still not connected to the OpenSEO project, so lead events could not be read.
- Pages outside /lead-generation-agency/: daily impressions 252 to 477 and average position 38 to 47 on 12 to 20 Dec. No further fall since 13 Dec, no recovery yet.
- Pages that stopped showing: /mca-leads had 180 impressions on 5 to 11 Dec and none on 12 to 18 Dec (1 on 19 Dec, 3 on 20 Dec). /b2b-appointment-setting, /life-insurance-leads, /tools/cost-per-lead-calculator, /compare/exclusive-vs-shared-leads and /compare/pay-per-lead-vs-pay-per-appointment also have no impressions on 12 to 18 Dec.
- Index check (Search Console URL inspection, 10 URLs: the 6 above plus /appointment-setting, /outsourced-sales-closers, /lead-generation-agency/melbourne-australia, /lead-generation-agency/brisbane-australia): all "Submitted and indexed", Google canonical equals declared canonical, fetch successful. Nothing is deindexed. Live check with a Googlebot user agent on 7 pages: all 200, self canonical, index and follow.
- Last Google crawl dates: /mca-leads 2 Dec, /b2b-appointment-setting 2 Dec, /life-insurance-leads 3 Dec, /tools/cost-per-lead-calculator 1 Dec, both comparison pages 1 Dec, /lead-generation-agency/melbourne-australia 8 Dec, /appointment-setting 14 Dec, /outsourced-sales-closers 19 Dec. Google has not yet recrawled several pages changed on 9 and 15 Dec, so those changes are not yet in its index.
- Holding well: / (position 4.9, 2 clicks), /benchmarks/close-rate (8.2, 2 clicks), /tools/cost-per-booked-call-calculator (30.8 to 10.2, 1 click), /motivated-seller-leads (17.7, 68 impressions), /lead-generation-agency/united-kingdom (51.9 to 35.1, 236 impressions; "lead generation agencies uk" 10.4, "marketing agency lead generation" 10.9).
- No title, description or content changes today. Reasons: rankings are still unsettled sitewide; the pages with queries at position 4 to 20 are frozen (/motivated-seller-leads until 23 Dec, location pages changed 11 Dec until 25 Dec); the remaining candidates have under 12 impressions each.
- Design check at 390 and 1366 px on 10 pages (/mca-leads, /b2b-appointment-setting, /life-insurance-leads, /tools/cost-per-lead-calculator, /compare/exclusive-vs-shared-leads, /compare/pay-per-lead-vs-pay-per-appointment, /b2b-lead-generation, /high-ticket-lead-generation, /lead-generation-agency/australia, /lead-generation-agency/sydney-australia): no horizontal overflow, no broken images, one H1 each, titles 60 or fewer, descriptions 155 or fewer. Nothing to fix.
- No IndexNow submission (no page changed). Location page hold stays until the owner decides.

## 21 Dec 2026: new training page (owner request)
- New page /mastermind/insurance-lead-generation-meta-ads, built from the owner's YouTube live "The Insurance Lead Generation System We Run With Meta Ads (Full Training)" (video nUZb06mQW9U, about 1 hour 23 minutes). Content is written from the video transcript (pulled through vidIQ, 5 credits, approved by the owner): audiences for final expense, life insurance, Medicare and annuities; the four sample ad scripts; 12 angles with hooks and scripts; one written ad per niche; lead form questions; the follow-up flow; KPIs. No results or metrics added.
- Title "Insurance Lead Generation With Meta Ads: Full Training" (54), description 154 characters, one H1. Schema: WebPage, Article with VideoObject (16 Clip chapters), FAQPage (8), Breadcrumb.
- New component components/ui/YouTubeChapters.tsx: click-to-play YouTube player with a chapter list, jump buttons in each section, and ?t= deep links.
- Linked from: Mastermind menu, /mastermind hub (card and ItemList), related links on /final-expense-leads, /life-insurance-leads and /for/insurance-agencies. Added to the sitemap. No footer link.
- Open: the video's live date is not confirmed. uploadDate and datePublished use the page date (21 Dec 2026) until the owner gives the real date.
- Do not change this page's title or description before 4 Jan 2027.
- Checks: build, seo:validate PASS, seo:links PASS, 390 and 1366 px (no overflow, one H1, player and chapter jumps work).

- Live on www confirmed 21 Dec. IndexNow (OpenSEO route): 5 URLs submitted: the new page, /mastermind, /final-expense-leads, /life-insurance-leads, /for/insurance-agencies.


## 21 Dec 2026: case study pages and WhatsApp click counter (owner request)

- Case studies: every one of the 132 case studies now has its own page at /case-studies/{slug} (the pop-up is gone). Each page has a hero (industry, key figures, buttons), the video or dashboard screenshot, the campaign write-up in plain text, a 4 step "how results like this are built" section, key figures and related services, a "Next case study" card and button (videos also offer "Play next case study" when they end), client testimonials, 3 more case studies, FAQ and a lead form.
- All titles, summaries and figures were written from the campaign's own published numbers and machine checked against the source text (119 new rows, 0 figures missing from the source).
- Instagram: the "View on Instagram" button and every link out to an Instagram post were removed from the case studies. Proof cards on /hvac-leads, /mortgage-leads, /pay-per-appointment, /for/insurance-agencies, /for/course-creators, /for/fitness-coaches and all location pages now link to the matching case study page on this site instead.
- Old case study URLs that used the post ID redirect (308) to the new slug.
- Indexing: the 13 named case studies stay indexable and in the sitemap. The 119 new pages are live and linked from the hub but set to noindex, follow and kept out of the sitemap for now (many are short, several cover legal and roofing topics that belong to the sister sites, and core pages lost rankings after the last batch of templated pages). Opening them to Google is a one line change in lib/case-study-pages.ts once the owner decides.
- WhatsApp buttons added: hero of all 25 industry pages (NicheLeadsPage), hero of every country, state and city page, hero of the 4 rich landing pages, the closing banner used on about 67 pages, and three places on each case study page. The floating button stays on every page.
- WhatsApp click counter: every WhatsApp click sends the GA4 event click_whatsapp with the page and the button position. In addition, the first click per visitor per page sends one notification to the lead inbox through FormSubmit with the page, button and time (no visitor data). Switch off with NEXT_PUBLIC_WA_CLICK_EMAIL=off.
- No title or meta description of an existing page was changed. /case-studies keeps its title and description.
- Checks: tsc clean, build OK, seo:validate PASS, seo:links PASS (0 broken, 0 orphans). Browser test: play next works, 0 Instagram post links on 11 sample pages, counter posts once per page, no overflow at 390 and 1366 px.
- Live on www confirmed on 21 Dec: new case study pages return 200, old ID URLs redirect, 0 Instagram post links, WhatsApp buttons present on industry, location, landing and case study pages. Sitemap holds 14 case study URLs (hub plus 13 named).
- IndexNow: 14 URLs submitted (hub plus the 13 named case studies). With the 5 sent earlier that makes 19 of the 20 allowed for 21 Dec.
- Needs owner: decide whether to open the 119 new case study pages to Google; confirm the email per WhatsApp click is wanted (GA4 counts every click either way).

## 21 Dec 2026: case studies opened to Google, pages open at the top (owner request)

- Owner decision: index all case study pages. The noindex tag was removed from the 119 new case study pages and all 132 are now in sitemap-core.xml (the 13 original at priority 0.9, the new ones at 0.6).
- Three short meta descriptions on new case study pages were lengthened from the campaign's own text (all descriptions now 70 to 155 characters).
- Bug fix: after clicking a link, some pages opened part way down instead of at the top (confirmed on the live site going from one case study to the next). The smooth scroll library kept the old position. Every page change now starts at the top; the browser Back button still returns to where the visitor was. Tested at 390 and 1366 px.
- IndexNow: daily limit almost used on 21 Dec (19 of 20), so the 119 new URLs go to Bing in batches of 20 a day from 22 Dec. Google finds them through the sitemap.
- Checks: tsc clean, build OK, seo:validate PASS, seo:links PASS (0 broken, 0 orphans, 0 on-page issues, 323 indexable pages).

## 22 Dec 2026: daily SEO and lead work (run 5)

- Data (Search Console, 13 to 19 Dec against 6 to 12 Dec): clicks 8 against 19, impressions 3,791 against 3,740, average position about 47 against 40. Daily position has improved from 51.9 on 13 Dec to 44.1 on 19 Dec. GA4 is still not connected, so no conversion data.
- Movers: /lead-generation-agency/united-kingdom 61 to 266 impressions (position 44.6 to 34.8); /motivated-seller-leads 12 to 74 impressions, 1 click (position 17.2); /benchmarks/close-rate 2 clicks at position 8.5; /for/home-improvement 203 to 267 impressions. Down: /outsourced-sales-closers (18.4 to 40.7), /vsl-funnels (16.5 to 39.1), /for/real-estate-investors (32.9 to 43.1).
- No title, description or content changes today. Reasons: the pages with queries at position 4 to 20 are frozen (/motivated-seller-leads and /for/real-estate-investors until 23 Dec, /compare/appointment-setter-vs-va until 29 Dec, location pages until 25 Dec); /benchmarks/close-rate shows no queries to aim at; the pages that fell rank beyond position 35 where a title rewrite has no data to work from. The 21 Dec changes (132 case study pages opened to Google) need time to be crawled before anything else is moved.
- Design check at 390 and 1366 px on 10 pages (/case-studies, 3 case study pages, /mortgage-leads, /pay-per-appointment, /for/fitness-coaches, /lead-generation-agency/united-kingdom, /benchmarks/close-rate, /motivated-seller-leads): no overflow, no broken images, one H1 each, titles 39 to 59, descriptions 73 to 154. Nothing to fix.
- IndexNow: 20 new case study URLs submitted (batch 1; legal and roofing case studies are left out of submissions). 73 remain, 20 a day.
- Needs owner: connect GA4 in OpenSEO; request indexing in Search Console for /case-studies and the top case study pages; real publish date of the insurance training video; decision on the 55 location pages.

## 22 Dec 2026: weekly client report (11 to 18 Dec, dated 18 Dec)
- reports/QualifiedLeadsX_SEO_Weekly_Report_11Dec-18Dec-2026.pdf (owner request): performance (Search Console, 11 to 17 Dec against 4 to 10 Dec), old and current positions, new location pages in Google, top 10 rankings, work by date (15, 16 and 17 Dec), totals, quality checks, outlook. Client-facing: gains only, no suggestions, case study pages not included (built 21 Dec).
- Builder: /tmp/qa/wk2.cjs (session scratch). All figures from Search Console.

## 23 Dec 2026: insurance training page reworked, recordings ribbon on every page (owner request)
- /mastermind/insurance-lead-generation-meta-ads: video cover no longer zooms or darkens and the play button moved to the lower left, clear of the cover title and presenter. Embed sends a referrer (referrerPolicy) so YouTube accepts the player.
- Same page, less text on screen: audiences, form questions, angles, sample ad and ad copy merged into one tabbed block per niche (components/mastermind/NichePlaybook.tsx, all four panels stay in the HTML); the six "what the training covers" cards and three note cards removed; the eight follow-up steps are now tap-to-open. Page height at 1366 px went from 14,841 to about 10,400 px. Title, description and H1 unchanged (frozen until 4 Jan 2027).
- Same page, proof added: two published insurance case studies with their screenshots and figures (2,440 final expense leads at $7.79; 55 life insurance leads in 14 days at $18) and the client video reviews section.
- Client call recordings ribbon (UFSquareMarquee) now renders inside the Footer component, so it shows above the footer on every page. Removed from the three pages that placed it by hand, to avoid showing it twice. It holds images only, no links.
- Checks: tsc, build, seo:validate PASS, seo:links PASS (0 broken, 0 orphans). Design check on 8 pages at 390 and 1366 px: no overflow, one H1. Video playback itself could not be tested from the build machine (YouTube player host not reachable there).
