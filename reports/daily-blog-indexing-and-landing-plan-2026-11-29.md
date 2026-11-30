# QualifiedLeadsX: daily blog, indexing and landing page plan (from 29 Nov 2026)

Rules for every item:
- Facts come only from results already published on the site (lib/case-studies-data.ts, lib/brand-facts.ts).
- No em dashes.
- Titles under 60 characters, descriptions under 155, one H1 with the keyword.
- No Google Indexing API.
- The owner lifted the 7-day rule on 29 Nov. The HOLD row (title, meta and H1 of the 6 locked pages until 14 Dec) stays.

## 1. Why AEO and GEO results are near zero today (diagnosis)

1. **Bing cannot crawl the site.** Bingbot gets 403 from Hostinger on every page.
   - ChatGPT search and Copilot answer largely from the Bing index.
   - While Bingbot is blocked, new pages and updates do not reach those answers.
   - This is the single biggest GEO blocker, and it is a hosting setting (owner action).
2. **GPTBot is rate-limited (429).** OpenAI's training crawler cannot read the site.
   - OAI-SearchBot, PerplexityBot and ClaudeBot do get 200.
3. **Few third-party mentions.** AI answers favour brands that other sites mention. We cannot create those mentions from the codebase:
   - reviews on Google and Clutch
   - listings
   - guest articles
   - podcast appearances
4. **Young index.** Google indexed 109 of 130 URLs at the last check. 21 were discovered but not indexed, or not known.
5. **On-page gaps, fixed today:**
   - landing pages had almost no question-style headings and no tables of results
   - the homepage streamed 21 sections as hidden blocks at the end of the HTML

## 2. Daily blog plan (1 post a day)

### Format of every post (the template in lib/blog-data.ts)
- An `aeoSummary` with the question, a 40 to 70 word answer and 3 bullets. It renders as the "Quick answer" box and the speakable schema.
- 6 to 8 sections whose H2s are written as the questions people ask.
- At least one table, ideally of published results.
- 6 FAQs, rendered on the page and as FAQPage schema.
- 3 or more internal links to the matching landing page, a related post and a case study.
- Author: Gaurav Kapoor (Person schema), with publishedAt and updatedAt dates.

### Calendar (topic, target query, proof used, landing page linked)
Topics come from queries Search Console already shows for the site, and from published results.

| Day | Date | Post | Target query | Proof | Links to |
|---|---|---|---|---|---|
| 1 | 29 Nov | Best leads for insurance agents (published) | best leads for insurance agents | 2,440 final expense at $7.79; life about $18 | /for/insurance-agencies |
| 2 | 30 Nov | How much do HVAC leads cost? | hvac leads cost | 630 at $23.09; 326 at $4.68; 140 appointments | /hvac-leads |
| 3 | 1 Dec | Mortgage leads: cost and do they close? | qualified mortgage leads | 823 at $23.97; 208 leads to 37 closings | /mortgage-leads |
| 4 | 2 Dec | Motivated seller leads for real estate investors | real estate investor lead generation | 157 at $28; Texas 2,279 leads | /for/real-estate-investors |
| 5 | 3 Dec | How to generate life insurance leads | generate life insurance leads | 55 at about $18 | /for/insurance-agencies |
| 6 | 4 Dec | Home improvement lead sources compared | home improvement lead sources | 361 at $5.10; 542 at $23.82; 337 appointments | /for/home-improvement |
| 7 | 5 Dec | How much do solar leads cost? | solar leads cost | 353 at $10.32; 232 in 15 days | /for/solar-companies |
| 8 | 6 Dec | How to choose a lead generation agency | how to choose a lead generation agency | published results format, ownership, speed | /lead-generation-agency |
| 9 | 7 Dec | B2B appointment setting pricing: how quotes work | b2b appointment setting quote | custom quoted; $4.81 to $45 | /appointment-setting |
| 10 | 8 Dec | MQL vs SQL: what marketing qualified leads are | how to get marketing qualified leads | qualification method | /blog/how-to-qualify-leads |
| 11 | 9 Dec | Meta ad frequency formula and when it hurts | frequency formula in meta ads | calculator | /tools/ad-frequency-calculator |
| 12 | 10 Dec | Marketing efficiency ratio (MER) explained | marketing efficiency ratio calculator | calculator | /tools/mer-calculator |
| 13 | 11 Dec | Show up rate: formula and benchmarks | show up rate | 88.3%; med spa 67% | /tools/show-rate-calculator |
| 14 | 12 Dec | Lead conversion rate: formula and examples | lead conversion rate | med spa 453 to 247 | /tools/lead-conversion-rate-calculator |
| 15 | 13 Dec | How to calculate cost per result in Meta ads | how to calculate cost per result | calculator | /tools/meta-ads-bid-strategy-calculator |
| 16 | 14 Dec | Outsourced lead generation for real estate investors | outsourced lead generation for real estate investors | 157 at $28 | /for/real-estate-investors |
| 17 | 15 Dec | How med spas book more consultations | med spa marketing | 453 appointments, $74,100 | /for/med-spas |
| 18 | 16 Dec | Compliant lead generation for financial advisors | lead generation for financial advisors | method only | /for/financial-advisors |
| 19 | 17 Dec | Exclusive vs shared final expense leads | final expense leads | $7.79 | /final-expense-leads |
| 20 | 18 Dec | Appointment setter job description (VA vs setter) | virtual assistant appointment setter job description | setter vs VA | /compare/appointment-setter-vs-va |
| 21 | 19 Dec | What is a qualified appointment? | qualified appointment setting | qualification questions | /appointment-setting |
| 22 | 20 Dec | Speed to lead for insurance agents | insurance speed to lead | under 3 minutes | /speed-to-lead |
| 23 | 21 Dec | Advertising to sales ratio: how to calculate it | advertising to sales ratio calculator | calculator | /tools |
| 24 | 22 Dec | Lead generation for home builders | closing leads for home builders | remodeling results | /for/home-improvement |
| 25 | 23 Dec | High-ticket lead generation for consultants | high ticket lead generation services for consultants | $150,348; $85K month | /for/consultants |
| 26 | 24 Dec | How to judge an agency's case studies | case studies on actual sales lift | published case study format | /case-studies |
| 27 | 26 Dec | Qualified meeting generation for B2B | qualified meeting generation | AI SaaS 320 customers | /b2b-lead-generation |
| 28 | 27 Dec | Paid ads for high-ticket offers under $10K | lead generation agencies paid ads high ticket | $4.81 to $45 | /meta-ads-agency |
| 29 | 28 Dec | Lead generation for marketing agencies | lead generation for agencies | agency cases | /for/agencies |
| 30 | 29 Dec | Year in review: what our published campaigns show | lead generation results 2026 | all published results | /case-studies |

Before writing each post:
- Re-check Search Console when the key is available.
- Swap in a stronger query if one has appeared.
- Never publish a topic without real facts to support it.

## 3. Indexing workflow (every new post or changed page)

1. Publish:
   - commit as DEVSYNX and push to the branch and main (Hostinger deploys main)
   - confirm the page returns 200 live
2. Sitemap: the post appears automatically in /sitemap.xml and the content sitemap with lastmod, and in /feed.xml (RSS).
3. Internal links:
   - from the matching landing page and from one older related post
   - the blog hub and category hub list it automatically
4. llms.txt: add the post to "Most important guides". llms-full.txt rebuilds on every build.
5. Bing:
   - submit the URL through the Bing Webmaster API, at most 20 URLs a day
   - currently blocked: the Bing key must be re-sent, and Bingbot must be allowed in Hostinger
6. IndexNow: tried on every run. It currently returns 403 (key verification), so the key file and host setup need an owner check.
7. Google:
   - the owner requests indexing in Search Console (URL Inspection, then Request indexing)
   - limit 10 a day, newest posts first
   - no Indexing API
8. Check after 3, 7 and 14 days: URL Inspection status, impressions and position for the target query. Results go in reports/recovery-tracker.csv.

## 4. Landing page plan

### Done 29 Nov
"Direct answers" sections were added to 12 landing pages. Each has 3 or 4 question H2s with answer-first paragraphs (speakable), plus a table of published results on 7 pages:
- /appointment-setting
- /pay-per-appointment
- /for/insurance-agencies
- /hvac-leads
- /mortgage-leads
- /for/coaches
- /for/consultants
- /for/med-spas
- /for/financial-advisors
- /meta-ads-agency
- /b2b-lead-generation
- /lead-generation-agency

### Next, in order
1. Same answer sections, with published results, on:
   - /final-expense-leads
   - /for/agencies
   - /high-ticket-lead-generation
   - /speed-to-lead
   - /outsourced-sales-closers
   - /for/real-estate-investors
   - /for/home-improvement
   - /for/solar-companies
2. City pages: one local FAQ per page drawn from that city's Census facts, plus a link to the newest related post.
3. Comparison tables on the 4 compare pages, with published cost per appointment where relevant.
4. After 14 Dec (when the HOLD lifts): titles, metas and H1s for the 6 locked pages, based on the Search Console queries they actually rank for.
5. Homepage: keep watching Lighthouse. The 29 Nov Suspense change measured 0.58 to 0.68 mobile, against 0.55 to 0.67 before. The next speed step is trimming client JavaScript on the home sections (needs owner approval: component work).

## 5. AEO and GEO actions that need the owner

1. **Hostinger:** allow Bingbot and GPTBot. They are blocked by the firewall or bot protection, not by robots.txt. This is the largest GEO lever.
2. **Keys:** re-send the Search Console JSON key and the Bing Webmaster key, both lost when the container was rebuilt.
3. **Reviews:** ask clients with published results for Google and Clutch reviews (templates in reports/gbp-optimization-qualifiedleadsx-2026-11-25.md).
4. **Mentions:** use guest posts, podcasts and directory profiles that name QualifiedLeadsX with a link. AI tools quote brands that other sites quote.
5. **Business Profile:** rename it to "QualifiedLeadsX" and approve the new description and services.
6. **GA4:** give Data API access and the property ID, so AI referral traffic can be measured (chatgpt.com, perplexity.ai).

## 6. How results are measured
- **Weekly:** Search Console impressions, clicks and position for each post's target query and each landing page; indexed count.
- **Weekly:** the AI prompt checks in audit/geo_prompts.md (A1 to A6), run in ChatGPT, Perplexity and Google AI Overviews. Log whether QualifiedLeadsX is named or linked.
- **Monthly:** referral sessions from AI tools in GA4, once access is given.
