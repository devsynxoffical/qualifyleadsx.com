# Content Quality & E-E-A-T: qualifiedleadsx.com

**Score: 58/100** - Real first-party campaign data and honest 'no case study yet' industry pages, undermined by conflicting and unsourced headline numbers, inconsistent guarantee wording, templated/broken case studies, 10 thin blog posts and a single named expert.

_Scores are heuristics from claude-seo checks, not Google-internal signals. Audit date 2026-12-06._

## E-E-A-T breakdown (52/100)

| Factor | Score | Key signals |
|---|---|---|
| Experience | 14/20 | Campaign-level results with ad spend (e.g. HVAC $1,956 -> 140 appointments -> 12 installs -> $38,400), video testimonials, ad-account screenshots; but 'original post' links go to the agency's own Instagram, clients anonymised. |
| Expertise | 12/25 | One named expert (Gaurav Kapoor, '12+ years'); founder page 686 words with only LinkedIn as external proof; blog co-bylines are anonymous 'Research Team'/'Strategy Team'; several stats misattributed. |
| Authoritativeness | 9/25 | No press, no third-party citations; footer links to Clutch/Trustpilot/Crunchbase/Sortlist/AgencySpotter profiles could not be verified from this environment (egress blocked). |
| Trustworthiness | 17/30 | Legal entity (Ecom Expertz LLC), New Delhi office with hours and map, earnings disclaimer, results-vary language; but guarantee wording conflicts with Terms, contact page has 1 internal inlink, privacy (278 words) and terms (246 words) are thin, aggregate claims unsupported. |

**AI citation readiness:** 64/100

## Method

Reused raw/crawl-summary.json (162 URLs) and fetched 140 live pages with render_page.py --mode never (all industry, city, lead-type, compare, case-study, benchmark and blog pages plus core money pages). Deterministic checks: content_quality.py (22 pages), metadata_template.py (161 title/description pairs), 5-gram Jaccard similarity by page group, cross-page claim grep over visible text. Scores are heuristics, not Google signals.

## Template similarity (5-gram Jaccard on extracted main text)

| Group | Pages | Mean | Max (pair) | Median boilerplate share |
|---|---|---|---|---|
| industry_/for/* (24) | | 0.063 | 0.348 (/for/fitness-coaches ~ /for/recruitment-agencies) | 0.045 |
| city_/lead-generation-agency/* (10) | | 0.105 | 0.178 (houston-tx ~ texas) | 0.17 |
| case_studies (14) | | 0.573 | 0.842 (Dd9D3rnSCMT ~ agency-backend-continuity-86k) | 0.8 |
| lead_type (6) | | 0.043 | 0.127 () |  |
| compare (6) | | 0.104 | 0.26 () |  |
| benchmarks (6) | | 0.071 |  |  |
| blog (36) | | 0.028 | 0.089 () |  |

Industry pages are not templated; city pages are lightly templated; case studies are heavily templated.

## Cross-page fact contradictions

| Fact | Values found |
|---|---|
| Call show-up rate | 88.3%: /appointment-setting, /b2b-appointment-setting, /sales-outsourcing (+14); 88.4%: /benchmarks/show-rate, /benchmarks/cost-per-booked-call; 82%+: /appointment-setting-for-agencies; 85%+: /appointment-setting-for-consultants, /blog/automated-lead-qualification-system-high-ticket; 80%+: /crm-automation, /for/solar-companies; 67%: /case-studies/nyc-med-spa-rf-microneedling-74k; 48%: /case-studies/florida-hvac-65k-cash-collected |
| Cost per booked call | $4.81-$45 (published): /, /appointment-setting, /pay-per-appointment, /pricing, city pages; $90-$180 average: /benchmarks/cost-per-booked-call intro; $120-$250 per qualified meeting: /benchmarks/cost-per-booked-call FAQ, /benchmarks description; '$30 booked calls are unqualified': /benchmarks/cost-per-booked-call FAQ; sub-$180: /meta-ads-for-coaches description; sub-$240 demos: /meta-ads-for-saas description |
| Guarantee scope | every engagement: homepage FAQ, /pricing, city pages, footer; certain engagements: /terms section 4; no result is guaranteed: case-study FAQs |
| Minimum deal size | $2,000: /about 'Who We Work With'; $3,000: /about FAQ, /high-ticket-lead-generation, /services; $1.5K: /for/course-creators; $7.79 leads / pest control / MCA: lead-type and home-service pages |
| WhatsApp nurture uplift | 35% more calls: /blog/ai-whatsapp-lead-nurture-pipeline-high-ticket; 42% more booked calls: /whatsapp-lead-nurture |
| Speed to lead SLA | under 3 minutes: /appointment-setting, /for/hvac; sub-5-minute: /speed-to-lead, /about; within 180 seconds: /about; under 90 seconds: /for/real-estate-investors; sub-60s: /whatsapp-lead-nurture; sub-45s: /meta-ads-for-med-spas |
| Case study count | 125+ (77 video): /about, 57 pages; 14 URLs / 13 linked: /case-studies hub |

## Findings

### C1. Same metrics carry different numbers on different pages (show rate, cost per booked call, CPL)

- **Severity:** High | **Effort:** Medium | **Surface:** Benchmarks, service pages, city pages, blog
- **Evidence:**
  - Show rate: '88.3% call show-up rate' on 17 pages (e.g. /appointment-setting, /b2b-appointment-setting, /sales-outsourcing); '88.4%' on /benchmarks/show-rate and /benchmarks/cost-per-booked-call; '82%+' (/appointment-setting-for-agencies desc), '85%+' (/appointment-setting-for-consultants desc), '80%+' (/crm-automation, /for/solar-companies). Published case studies show 67% (/case-studies/nyc-med-spa-rf-microneedling-74k: 303 of 453) and 48% (/case-studies/florida-hvac-65k-cash-collected: 60 of 125).
  - Cost per booked call: money pages lead with 'from $4.81 to $45 per booked call in published campaigns' (/, /appointment-setting, /pay-per-appointment, /pricing, all 10 city pages), while /benchmarks/cost-per-booked-call says the '2026 average cost per qualified booked call ... ranges between $90 and $180' and its FAQ says 'Unqualified $30 booked calls typically result from zero-friction native Meta lead forms ... Over 70% of these leads fail to attend or have zero budget'.
  - Same page contradicts itself: /benchmarks/cost-per-booked-call intro '$5,000 offers average $120 to $160 ... $10,000+ ... $180 to $280' vs its own table '$120 to $165', '$175 to $240' ($10K-15K) and '$240 to $380' ($20K+); FAQ 'cost per qualified meeting ranges between $120 and $250'.
  - /benchmarks/cost-per-lead-by-industry: med spa booked call '$65 to $135', solar CPL '$45 to $95', real estate investing CPL '$75 to $180' vs /benchmarks/lead-generation-statistics published campaigns: med spa $22.93 per appointment, solar $10.32 per lead, motivated sellers $28 per lead.
  - WhatsApp nurture: '35% More High-Ticket Calls' (/blog/ai-whatsapp-lead-nurture-pipeline-high-ticket H1) vs 'Convert 42% more booked calls' (/whatsapp-lead-nurture description).
  - /benchmarks/show-rate: 'cross-industry average ... 58.2% when relying on standard email confirmations' vs table 'Email Confirmations Only (Industry Baseline) 52.4%'.
- **Recommendation:** Create one facts register (show rate, cost per appointment range, CPL by industry, speed-to-lead SLA) and render every page from it. Either source the benchmark tables (n campaigns, date range, spend, definition of 'qualified') or reframe them as campaign results like /benchmarks/lead-generation-statistics already does. Replace the single '88.3%' claim with the measured range and its basis. Remove the '$30 booked calls are unqualified' FAQ or reconcile it with the $4.81-$45 published results.
- **Verify:** grep the rendered site for '88.3%', '88.4%', '$90 and $180', '$30 booked calls'; each metric should resolve to one stated value or a sourced range.

### C2. Unsupported aggregate proof claims ($150M+, $50M+, 125+ verified case studies)

- **Severity:** High | **Effort:** Low-Medium | **Surface:** Sitewide (hero stats, about, benchmarks, blog)
- **Evidence:**
  - '$150M+' appears on 21 sampled pages, often as 'Verified' ('$150M+ VERIFIED RESULTS', '$150M+ in verified high-ticket client volume', compare/qualifiedleadsx-alternatives 'Verified Track Record: $150M+ client revenue generated', /blog/vsl-script-template-high-ticket 'template behind $150M+ in client revenue'). No page explains how it is calculated.
  - '$50M+' managed Meta spend on 43 pages (title of /about and /meta-ads-agency); /about body also says 'tens of millions' and 'over $50M in directed Meta ad spend' - consistent but unsourced.
  - '125+ verified/documented case studies' on 57 pages; /about FAQ: 'over 125 documented client case studies, including 77 video breakdowns'. The site has 14 case-study URLs and the /case-studies hub links to 13.
  - Benchmark pages claim 'Aggregated from over $50M+ in managed Meta advertising spend across 125+ client accounts' with no methodology, sample size or date range, yet are marked up as schema.org Dataset.
- **Recommendation:** Either publish the substantiation (how $150M is counted: client-reported revenue? which period? how many accounts) or drop 'verified'. Change '125+ case studies' to what is publicly viewable (e.g. '14 written case studies and N video breakdowns') or publish the library. Add a methodology box to each benchmark page.
- **Verify:** Every aggregate number links to a methodology note; count of case studies on hub matches claim.

### C3. Guarantee and volume-promise wording is inconsistent and reads as an outcome promise

- **Severity:** High | **Effort:** Low | **Surface:** Footer component, homepage FAQ, /high-ticket-lead-generation, /lead-generation-agency, /for/coaches, /for
- **Evidence:**
  - Footer on 134 sampled pages: 'No commitment required 90-day written guarantee'; H2 'The 90-day written guarantee: we take the risk.' on 28 pages; homepage FAQ 'Do you guarantee results? Yes. Every engagement comes with a 90-day written guarantee.'
  - /terms section 4: 'Certain engagements include a written 90-day guarantee' (not every engagement). /pricing defines it as 'no management fee until [agreed milestones] are' met. Case-study FAQs say 'no result is guaranteed'; footer says 'Results vary. Not a guarantee of income.'
  - '30-50 calls a month' still in: title of /high-ticket-lead-generation ('High Ticket Lead Generation: 30-50 Booked Calls Monthly') and its description; /lead-generation-agency description ('book 30-50 qualified sales calls a month. 90-day guarantee.'); /for/coaches description ('30-50 qualified sales calls a month'); /for/coaches body 'Fill your sales calendar with 30 to 50 high-ticket coaching clients' (clients, not calls); /for index body.
  - Scarcity line 'Spots are extremely limited each month.' on 28 pages.
- **Recommendation:** Use one guarantee sentence everywhere that matches the Terms ('Engagements on [plan] include a written 90-day milestone guarantee: if agreed milestones are not met by day 90, we waive the management fee until they are') and link it to the Terms section. Remove '30-50 calls/clients a month' from titles, descriptions and copy unless it is a measured typical range with a basis. Drop unsubstantiated scarcity lines.
- **Verify:** grep '30 to 50', '30 to 50', 'every engagement' and 'we take the risk' return 0 or text identical to the Terms definition.

### C4. '391%' speed-to-lead statistic is attributed to 'MIT research' and to a 5-vs-30-minute comparison

- **Severity:** Medium | **Effort:** Low | **Surface:** /speed-to-lead, /blog/speed-to-lead, /blog/speed-to-lead-statistics-response-time, /appointment-setting, /services, /whatsapp-lead-nurture
- **Evidence:**
  - 9 pages carry '391%' (e.g. /speed-to-lead description 'Increase sales call booking rates by 391%', /blog/speed-to-lead description 'lifts contact rates by 391%', /speed-to-lead stat card 'Under 5 Minutes 391% Conversion Boost').
  - One page states 'MIT research proves that contacting an inbound lead within 5 minutes results in a 391% increase in conversion rates compared to waiting 30 minutes'; another uses it as '391% higher qualification and booking rate'. The same number is described as contact rate, conversion rate and booking rate.
  - No citation link. The widely circulated 391% figure is usually traced to a lead-management vendor study about calling within the first minute, not to MIT or a 5-vs-30-minute comparison (verify against the primary source before republishing).
- **Recommendation:** Find the primary source, quote it exactly (metric, window, sample) with a link, or remove it. Do not present it as a QualifiedLeadsX result ('Increase booking rates by 391% with AI speed to lead').
- **Verify:** Each 391% mention has an outbound citation and consistent metric definition.

### C5. Broken auto-generated case study /case-studies/Dd9D3rnSCMT

- **Severity:** High | **Effort:** Low | **Surface:** Case studies
- **Evidence:**
  - Title '2,440 Client Results Case Study' (31 chars), description 'How this client generated 2,440 with Meta ads...'. Body is a single teaser line: 'While most people are complaining about rising lead costs...'. The FAQ answer to 'What did QualifiedLeadsX do for this client?' is the same truncated line (also in FAQPage JSON-LD).
  - Slug is an Instagram shortcode; 5-gram Jaccard 0.84 with /case-studies/agency-backend-continuity-86k; 94% of its shingles are shared case-study boilerplate. In sitemap, 3 inlinks. The underlying result (2,440 final-expense leads at $7.79) already has a proper home on /final-expense-leads.
- **Recommendation:** 301 to /final-expense-leads (or rewrite as 'Final expense case study: 2,440 leads at $7.79' with a descriptive slug) and add a guard in the case-study generator that blocks publishing when the narrative is under ~150 words.
- **Verify:** URL returns 301 or a page with >300 unique words and a descriptive title.

### C6. Case studies are template-heavy with 1-3 sentences of unique narrative

- **Severity:** Medium | **Effort:** Medium | **Surface:** /case-studies/*
- **Evidence:**
  - 14 case studies: mean 5-gram Jaccard 0.573, max 0.842; median 80% of each page's shingles appear on at least half of the other case studies.
  - Main content after extraction is 425-513 words for 8 of 14 (e.g. /case-studies/digital-media-agency-157k 455, /case-studies/commercial-services-86k 460); most of it is the 'More case study breakdowns' list and a shared 3-question FAQ.
  - 'Original post' links go to the agency's own Instagram reel (e.g. instagram.com/reel/C7v8ZyxNAOa on the Florida HVAC case); clients unnamed; Article markup has no datePublished.
  - 6 of 14 case studies are low-ticket/LTO/continuity funnels ($99/month offer, '$86,275 low-ticket offer'), which conflicts with the 'exclusively high-ticket' positioning (see C7).
- **Recommendation:** Give each case study a fixed structure with unique substance: client profile (industry, offer price, market), starting point and baseline metrics, what was built (ads, funnel, qualification questions), timeline, full funnel numbers, what did not work, and a named client quote or permission note. Add publication dates. Move the related-studies block below the narrative so it does not dominate.
- **Verify:** Re-run 5-gram similarity: mean below 0.3 and each page with 400+ unique words.

### C7. Positioning contradicts the page inventory (exclusively high-ticket B2B vs home-services, insurance and MCA leads)

- **Severity:** Medium | **Effort:** Low | **Surface:** /about, homepage, Organization JSON-LD
- **Evidence:**
  - /about: 'We do not work with pre-revenue ideas or low-ticket ecommerce ... ($2,000 to $25,000+ deal sizes)'; same page FAQ: 'We specialize exclusively in high-ticket B2B service providers ... offers priced between $3,000 and $25,000+' ($2,000 vs $3,000 on one page).
  - Site also targets /for/pest-control, /for/chiropractors, /for/orthodontists, /for/electricians, /final-expense-leads ($7.79 leads), /mca-leads, /life-insurance-leads, /real-estate-leads; homepage H1 is 'for Service Businesses'.
  - Organization description in JSON-LD: 'for agency owners, high-ticket coaches and B2B service businesses doing $10,000+ a month'.
- **Recommendation:** Pick the entity statement that matches the business you actually run (it appears to be 'customer acquisition for service businesses that sell on a call or visit, from home services to high-ticket B2B') and use it verbatim on About, homepage, Organization schema and founder bio. Remove 'exclusively' claims.
- **Verify:** About, homepage hero and Organization.description state the same audience and deal-size range.

### C8. 10 thin blog posts with unsourced statistics

- **Severity:** Medium | **Effort:** Medium | **Surface:** /blog
- **Evidence:**
  - Main-content word counts: /blog/whatsapp-marketing-for-consultants 246, /blog/b2b-sales-closer-job-description 270, /blog/how-to-increase-show-rate 283, /blog/high-ticket-funnel-examples 287, /blog/high-ticket-lead-generation-strategies 307, /blog/vsl-script-template-high-ticket 311, /blog/why-leads-dont-show-up 311, /blog/appointment-setter-compensation-models 312, /blog/meta-advantage-plus-for-b2b 333, /blog/scaling-from-100k-to-500k-coaching 348.
  - Example claims without sources: 'WhatsApp achieves 98% open rates and 50%+ reply rates', 'Corporate executives who ignore email marketing respond to personalized WhatsApp messages within 10 minutes' (/blog/whatsapp-marketing-for-consultants); 'Meta Advantage+ ... drives 40% cheaper B2B booked calls' (/blog/meta-advantage-plus-for-b2b description).
  - Publishing velocity: 36 posts dated Sep-Nov 2026, 24 of them in November 2026. Titles promise 'complete guide'/'5 proven blueprints' that the body does not deliver (e.g. 'High-Ticket Funnel Examples: 5 Proven Blueprints' at 287 words).
- **Recommendation:** Expand each of the 10 to a real guide using the agency's own campaign data (as /blog/how-much-do-hvac-leads-cost does), or merge into stronger posts: show-rate posts -> /blog/how-to-increase-show-rate + /benchmarks/show-rate; VSL template -> /blog/how-to-write-a-vsl-script-12-minute-structure; WhatsApp consultants -> /whatsapp-lead-nurture. Cite or remove third-party stats.
- **Verify:** No indexable post under ~800 words of main content; every statistic has a source line.

### C9. Thin E-E-A-T layer: one named person, anonymous teams, weakly linked contact page

- **Severity:** Medium | **Effort:** Medium | **Surface:** /about, /about/gaurav-kapoor, blog bylines, footer, legal pages
- **Evidence:**
  - Only named staff member is the founder. /about lists 'Media Buying Team', 'Creative & Copy Guild', 'Systems & AI Engineering' with no names. Blog bylines pair Gaurav Kapoor with 'QualifiedLeadsX(TM) Research Team', 'Strategy Team', 'Sales Leadership', 'Operations Team'.
  - /about/gaurav-kapoor: 686 words, only external proof is a LinkedIn link; the 'Which client results has his team documented?' section renders no list in the main text; no prior employers, certifications, talks or photos referenced.
  - /contact has 1 internal inlink (crawl) and 206 words; /privacy 278 words; /terms 246 words; /disclaimer 171 words.
  - Business is operated from New Delhi (shown transparently on /contact and /about) with a US legal address in Sheridan, WY for Ecom Expertz LLC; phone/WhatsApp is +91. City pages say 'Lead Generation Agency in Atlanta/Chicago/...'. This is disclosed, but the US address should be clearly labelled as the registered (non-office) address.
  - Footer links to Clutch, Trustpilot, Crunchbase, Sortlist and AgencySpotter profiles; their existence and review counts could not be verified from this environment (TO CONFIRM).
- **Recommendation:** Add named team members (role, years, LinkedIn) for media buying, setters and copy; expand the founder page with verifiable career history, platforms certifications, interviews/podcasts and a list of the case studies he led; drop anonymous 'Team' bylines. Link /contact in the header or footer. Expand privacy policy to cover lead/CRM data, SMS/WhatsApp consent and processors. Embed third-party review counts only if the profiles exist.
- **Verify:** Contact page has sitewide inlinks; at least 3 named practitioners with bios; footer review profiles resolve 200 with reviews.

### C10. City pages are honest but carry no local proof; low internal link support

- **Severity:** Low | **Effort:** Low | **Surface:** /lead-generation-agency/*
- **Evidence:**
  - 10 city/state pages: mean 5-gram Jaccard 0.105 (max 0.178 Houston~Texas), boilerplate share ~17%. Each cites Census figures and says e.g. 'We have not published an Atlanta case study yet, so these are national results'.
  - Inlinks: Denver 2, Atlanta 3, Chicago 3, Houston 3, New York 3, Florida 4, Miami 4, Texas 4, Dallas 5, Tampa 5. All share 'every engagement includes a 90-day written guarantee' and the $4.81-$45 range.
- **Recommendation:** Keep only markets where you can show local clients or a local angle (NY med spa, NJ HVAC, Texas mortgage, Florida HVAC already exist: lead with them on NY, Texas/Houston/Dallas, Florida/Tampa/Miami). Consider noindexing or consolidating Denver/Atlanta/Chicago until local proof exists. Link state pages to their city pages and from the matching case studies.
- **Verify:** Each indexable city page features at least one in-market result or is consolidated.

### C11. Regulatory-sensitive claims without substantiation

- **Severity:** Low | **Effort:** Low | **Surface:** /meta-ads-for-financial-advisors, /for/solar-companies, speed claims sitewide
- **Evidence:**
  - /meta-ads-for-financial-advisors: 'FINRA & SEC compliant Facebook and Instagram ads' and 'FINRA/SEC compliant lead acquisition'.
  - /for/solar-companies description: 'Credit-checked ($650+ FICO)' homeowners; body 'Homeowner FICO Pre-Check'.
  - /meta-ads-for-med-spas: 'sub-45s speed to lead' vs sitewide 'under 3 minutes' / 'sub-5-minute' (14 different speed claims: 'sub-5-minute' 74x, 'under 3 minutes' 41x, 'within 60 seconds' 12x, 'within 180 seconds' 12x, 'within 90 seconds', 'within 3 seconds').
- **Recommendation:** Reword to 'built with your compliance team's review' (financial advisors) and describe how credit qualification is done (self-reported vs soft pull). Standardise the speed-to-lead SLA to one number with how it is measured.
- **Verify:** Compliance claims reference a process; one SLA figure sitewide.

### C12. 'QualifiedLeadsX Alternatives' page names no alternatives

- **Severity:** Low | **Effort:** Low | **Surface:** /compare/qualifiedleadsx-alternatives
- **Evidence:**
  - /compare/qualifiedleadsx-alternatives compares 'Traditional PPC Agency', 'Cold Email Agency', 'Full In-House Team' only; repeats '$150M+ client revenue generated' and 'Spots are extremely limited each month'; 5-gram Jaccard 0.24-0.26 with other compare pages.
- **Recommendation:** Either name real alternative providers/models with fair, sourced comparisons (see seo-competitor-pages standards) or retitle to 'Lead generation agency vs PPC agency vs in-house team'.
- **Verify:** Title matches content; claims sourced.

## What works

- Industry pages are genuinely differentiated (24 pages, mean 5-gram Jaccard 0.063) and honest: 'No pest control case study yet', 'Built from our home services campaigns'.
- /benchmarks/lead-generation-statistics is a model page: every figure tied to a named published campaign with spend, and explicitly 'campaign results, not industry averages'.
- Answer-first intros with a 'Source:' line and results tables on industry/lead-type pages (e.g. /for/hvac, /hvac-leads, /mortgage-leads) are highly citable.
- Published campaign numbers are internally consistent where checked (HVAC 140 appts x $13.97 = $1,956; med spa 453 x $22.93 = $10,387, 247 clients, $74,100; Florida HVAC $71,500 - $5,628 = $65,872, ROAS 12.70).
- Transparent business details: legal entity, New Delhi office with hours and map, earnings disclaimer, 'results vary' language.
- No templated metadata (metadata_template.py templated_ratio 0.0, 0 duplicate titles/descriptions/H1s across 162 URLs); content_quality.py found no filler or AI-pattern hits on 21 of 22 sampled pages.

## TO CONFIRM

- Existence and review counts of Clutch, Trustpilot, Crunchbase, Sortlist and AgencySpotter profiles (egress blocked)
- Basis of '$150M+ client revenue' and '$50M+ managed spend'
- Whether 125+ case studies exist beyond the 14 pages
- Primary source of the 391% statistic
- Exact guarantee contract terms per plan
