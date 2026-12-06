# SXO: page-type vs SERP for 4 money keywords (2026-12-06)

WebSearch result sets (not guaranteed Google order) classified by page-type taxonomy; QLX pages from raw/crawl-summary.json (no re-fetch). Numeric SXO Gap Score not produced: there was no live PAA or ad data and no per-page render/persona pass.

**SXO Gap Score: Not Assessed** (this score is separate from the SEO Health Score).

## Summary

| Keyword | QLX page | SERP dominant type | Verdict |
|---|---|---|---|
| appointment setting services | /appointment-setting | Fragmented: guides/listicles about 38%, directories about 31%, service pages about 31% | PARTIALLY ALIGNED (service page is a valid but minority type) (Medium) |
| lead generation agency | /lead-generation-agency | Directory + listicle about 82% (strong consensus) | MISMATCH for page type, plus a keyword mismatch in the title/H1 (High) |
| pay per appointment lead generation | /pay-per-appointment | Informational guide about 56% (mixed) | PARTIAL MISMATCH (SERP leans to explainers; Belkins ranks with both a guide and a service page) (Medium) |
| facebook ads agency | /meta-ads-agency | Listicle + directory 80% (strong consensus) | MISMATCH (page type + query wording) (High) |

## appointment setting services
- **QLX page:** Service landing page (2,533 words; Service/FAQPage/ProfessionalService schema)
- **Results classified:** 13
  - directory/marketplace (Clutch x2, DesignRush, IndiaMART): 4
  - guide/editorial/listicle (Capterra, Business News Daily, Inquirer, Programming Insider, 360connect, Belkins listicle): 5
  - vendor service page (iQor, TeleDirect, Sales Focus): 4
- **Consensus:** Fragmented: guides/listicles about 38%, directories about 31%, service pages about 31%
- **Verdict:** PARTIALLY ALIGNED (service page is a valid but minority type)
- **Notes:** Service pages that rank belong to large call-centre brands. Editorial results answer cost, pricing model and how to choose questions, which the QLX page only partly covers.
- **Recommendation:** Keep the page. Add a short 'how pricing works / what a booked vs held appointment is / how to choose a provider' block with a table. Main lever: get listed on Clutch/DesignRush with reviews and pitch the listicles.

## lead generation agency
- **QLX page:** Service landing page titled 'Customer Acquisition Agency for High-Ticket B2B: Done-for-You' (2,173 words)
- **Results classified:** 17
  - directory (Upwork x2, DesignRush x2, Clutch x2, Gartner Digital Markets): 7
  - listicle 'best agencies' (influencermarketinghub x2, Single Grain x2, Leadfeeder, SoftwareTestingHelp, Directive): 7
  - guide (Programming Insider): 1
  - vendor service page (WebFX x2): 2
- **Consensus:** Directory + listicle about 82% (strong consensus)
- **Verdict:** MISMATCH for page type, plus a keyword mismatch in the title/H1
- **Notes:** Users searching this term want to compare agencies. Google serves directories and 'best of' lists. A single agency's service page with AS 2 cannot displace these. The page title does not contain 'lead generation agency'.
- **Recommendation:** Retitle to 'Lead Generation Agency for Service Businesses ...'. Pursue inclusion in the ranking listicles/directories. Use the page for long-tail variants (lead generation agency for HVAC/insurance/coaches) with links from /for/* pages.

## pay per appointment lead generation
- **QLX page:** Service landing page (1,588 words) + supporting /compare/pay-per-lead-vs-pay-per-appointment (896 words, 3 internal inlinks)
- **Results classified:** 16
  - guide/blog/glossary (Belkins blog x2, LeadsHook, Taboola, Cleverly, Medium, SalesHive glossary, SocialBloom x2): 9
  - vendor service page (Belkins x2, Calling Agency, SalesHive, Single Grain): 5
  - directory/marketplace (Saleshandy agencies, Contra): 2
- **Consensus:** Informational guide about 56% (mixed)
- **Verdict:** PARTIAL MISMATCH (SERP leans to explainers; Belkins ranks with both a guide and a service page)
- **Notes:** Best realistic target among the four because the SERP has smaller vendors (SocialBloom, LeadsHook, Cleverly) and few directories.
- **Recommendation:** Put a guide-style explainer on /pay-per-appointment (definition, booked vs held billing, qualification criteria, pros/cons, price ranges, who it fits) or publish a companion guide and link it both ways with the compare page.

## facebook ads agency
- **QLX page:** Service landing page titled 'Meta Ads Agency for B2B & High-Ticket' (1,891 words); 'Facebook' absent from title/H1; /paid-social-agency also competes (869 words)
- **Results classified:** 10
  - listicle (influencermarketinghub x2, TechnologyAdvice x2, WebFX listicle, FitSmallBusiness): 6
  - directory (Clutch x2): 2
  - vendor service page (WebFX, HawkSEM): 2
- **Consensus:** Listicle + directory 80% (strong consensus)
- **Verdict:** MISMATCH (page type + query wording)
- **Notes:** Listicles compare price (e.g. LYFE $650/mo, WebFX from $975/mo per third-party guides). QLX shows no public price, and its page targets 'Meta' wording. Two QLX pages (meta-ads-agency, paid-social-agency) split the intent.
- **Recommendation:** Add 'Facebook Ads Agency' to the title/H1 of /meta-ads-agency. Merge /paid-social-agency into it with a 301. Show a starting price or price range. Pitch FitSmallBusiness/TechnologyAdvice-type listicles.

## User stories (from SERP signals)

- As a service-business owner comparing vendors, I want a shortlist of reputable agencies with prices, because I have been burned by lead vendors, but I can't tell who is legitimate (signal: listicle/directory dominance, 'reviews' queries).
- As a sales leader, I want to know what appointment setting costs per meeting and per model, because I need to justify spend, but quotes are opaque (signal: cost/pricing-model guides rank).
- As an HVAC/mortgage/insurance operator, I want exclusive leads that actually close, because shared leads waste my reps' time, but exclusivity claims are unverifiable (signal: exclusive vs shared vendor blogs).

## Findings

### SXO-1 High: Head-term SERPs want agency comparisons (directories/listicles), not a single agency's service page
- **Evidence:** 'lead generation agency' about 82% and 'facebook ads agency' 80% directory/listicle; 'appointment setting services' fragmented (service pages about 31%)
- **Recommendation:** Earn placement on the ranking third-party pages (reviews on Clutch/DesignRush/G2, listicle outreach); target own pages at long-tail and vertical variants
- **Effort:** Medium | **Surface:** SERP intent | **Verify:** QLX appears on at least 3 of the third-party URLs ranking for these terms

### SXO-2 High: Title/H1 wording does not match two money queries
- **Evidence:** /lead-generation-agency = 'Customer Acquisition Agency...'; /meta-ads-agency = 'Meta Ads Agency...' (no 'Facebook')
- **Recommendation:** Align title/H1 to the query wording and keep the niche qualifier in the subtitle
- **Effort:** Low | **Surface:** on-page | **Verify:** Re-crawl titles; GSC impressions for the exact queries

### SXO-3 Medium: Pay-per-appointment SERP is explainer-led; QLX page is sales-led
- **Evidence:** About 9 of 16 results are guides/glossaries; Belkins ranks with both formats
- **Recommendation:** Add an explainer section or companion guide; strengthen internal links to the compare page (3 inlinks today)
- **Effort:** Low | **Surface:** content format | **Verify:** GSC position for 'pay per appointment' queries

### SXO-4 Medium: Intent split between overlapping pages
- **Evidence:** /meta-ads-agency vs /paid-social-agency; /lead-generation-agency vs /high-ticket-lead-generation vs /services (overlapping H1s)
- **Recommendation:** One canonical page per intent; 301 or merge the rest
- **Effort:** Low | **Surface:** architecture | **Verify:** GSC: one URL per query in Performance > Pages

### SXO-5 Medium: Trust and pricing signals that SERP competitors show are missing
- **Evidence:** Listicles quote competitor prices ($650/mo LYFE, $975/mo WebFX) and review counts (Belkins G2 4.8/93); QLX is custom-quote only and directory profiles showed no reviews
- **Recommendation:** Publish starting price or price range; collect third-party reviews; show review badges on money pages
- **Effort:** Medium | **Surface:** UX/E-E-A-T | **Verify:** Pricing range visible on /pricing and money pages; at least 10 Clutch/G2 reviews

## Limitations
- WebSearch does not expose live Google PAA, ads, AI Overview or exact positions. The page-type mix is an approximation.
- Persona scoring and wireframes were not produced (audit-mode scope).
- QLX pages come from the crawl summary. They were not re-rendered.