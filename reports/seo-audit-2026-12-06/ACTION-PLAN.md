# Action Plan: qualifiedleadsx.com
Prepared by DEVSYNX | 6 December 2026

## Quick wins (days 1 to 7)

| # | Task | Priority | Surface | Effort | Unblocks / depends on | Verify / falsify | Leading indicator |
|---|---|---|---|---|---|---|---|
| 1 | Allow verified Bingbot and Applebot in Hostinger bot protection; stop rate-limiting GPTBot | High | Hosting/DNS | Low | Unblocks Bing, Copilot and ChatGPT search coverage | Bing Webmaster Tools Live URL test returns 200 | Bing indexed pages rise |
| 2 | Check Search Console > Manual actions; confirm no paid link package is running | Critical | Off-Site Accounts | Low | Decides whether a disavow review is needed | Manual actions page says "No issues detected" | n/a |
| 3 | Reconcile figures site-wide: show rate (define 88.3% source, or replace), cost per call ($4.81 to $45 published vs $90 to $180 benchmark), "$150M+", "$50M+", "125+" | High | Codebase/CMS | Medium | Unblocks trust and AI citation | Crawl: one value per metric, each with a source line | AI answers quote consistent figures |
| 4 | Fix /case-studies/Dd9D3rnSCMT (thin teaser) and point "B2B appointment setting" anchors to /b2b-appointment-setting | High | Codebase/CMS | Low | None | Re-crawl inlinks: /b2b-appointment-setting gains about 30 | GSC impressions for b2b appointment setting |
| 5 | Add HSTS, X-Content-Type-Options, frame-ancestors, Referrer-Policy and Permissions-Policy headers | Medium | Codebase/CMS | Low | None | transport_check shows the headers | n/a |
| 6 | Fix schema: duplicate breadcrumb "Home", Article dates, remove "Team" co-authors, real video upload dates | Medium | Codebase/CMS | Low | None | Rich Results Test: 0 errors and warnings resolved | Rich results eligibility |
| 7 | Fix the directory location mismatch (Agency Spotter lists New York) and the "12+ years" vs "founded 2022" wording | Medium | Off-Site Accounts | Low | Entity consistency | Profiles match the site | Brand queries show consistent facts |

## Strategic investments (weeks 2 to 8)

| # | Task | Priority | Surface | Effort | Unblocks / depends on | Verify / falsify | Leading indicator |
|---|---|---|---|---|---|---|---|
| 8 | Review program: 10+ verified client reviews on Clutch, G2 and the Google Business Profile | Critical | Off-Site Accounts | Medium | Unblocks listicle inclusion | Review counts visible on profiles | Brand queries show reviews |
| 9 | Listicle and directory inclusion for head terms (Clutch, DesignRush, G2, UpCity, GoodFirms, Sortlist; pitch the "best appointment setting companies" lists) | Critical | Off-Site Accounts | Medium | Depends on #8 | Site named on 5+ ranking listicles | Referral sessions; brand search |
| 10 | Earn 30 to 50 real referring domains rated 20+ (pitch the statistics page and calculators to marketing writers, podcasts, guest articles) | Critical | Off-Site Accounts | High | None | Semrush: referring domains rated 20+ | Authority Score above 10 |
| 11 | Retitle /lead-generation-agency ("Lead Generation Agency ...") and /meta-ads-agency ("Facebook Ads Agency ...") after the 14 Dec lock; merge /paid-social-agency intent into /meta-ads-agency | High | Codebase/CMS | Low | Depends on 14 Dec | Title contains the target term; GSC query-to-page mapping | Impressions for the head terms |
| 12 | Consolidate head-term cannibalization: one page per term (homepage, /lead-generation-agency, /services, /high-ticket-lead-generation, /b2b-lead-generation) | High | Codebase/CMS | Medium | None | Each term maps to one URL in GSC | Average position for each term |
| 13 | Publish the appointment-setting cost guide and the "lead generation vs appointment setting" comparison; deepen /pay-per-appointment (booked vs held, qualification rules) | High | Codebase/CMS | Medium | None | Pages indexed within 30 days | Impressions within 60 days |
| 14 | Focus the site: keep depth on verticals with proof (HVAC, med spa, insurance, mortgage, coaches and consultants); merge or noindex thin verticals and city pages | High | Codebase/CMS | Medium | Owner decision on industries | Indexed pages vs impressions per page | Average impressions per indexed page |
| 15 | Reduce site-wide JavaScript: load three.js, Lenis and GSAP only where used; trim homepage DOM and icons | Medium | Codebase/CMS | Medium | None | Lighthouse mobile homepage TBT under 300 ms, LCP under 2.5 s | Performance score above 80 |
| 16 | Expand thin blog posts (10 under 350 words) and add named expert authors | Medium | Codebase/CMS | Medium | None | Word count and author schema | Blog impressions |

## 30-day recheck protocol (5 January 2027)

**1. Re-run the 6 queries:**
- QualifiedLeadsX
- QualifiedLeadsX reviews
- best appointment setting agency
- done for you lead generation agency
- pay per appointment lead generation
- appointment setting for coaches

Record which sources are cited.

**2. Re-test crawler status codes:** Bingbot, Applebot and GPTBot should return 200 on /, /llms.txt and one deep page.

**3. Run Lighthouse mobile on / and /appointment-setting.**

**4. Check Search Console:**
- impressions and clicks for the money pages
- the Manual actions page
- the Rich Results report

**5. Check Semrush:** Authority Score and the number of referring domains rated 20+.

**Success thresholds:**
- Bing and Apple crawlers return 200.
- One value per metric across the site.
- 10+ public reviews.
- At least 3 listicle inclusions.
- Non-brand impressions up week on week.
