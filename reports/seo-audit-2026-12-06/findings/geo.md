# GEO / AI Search Readiness: qualifiedleadsx.com

Tested 2026-12-06 · Recheck 2027-01-05

## GEO Readiness Score: 68/100 (heuristic checklist, not a predicted citation rate)

| Dimension | Score |
|---|---|
| Citability | 19/25 |
| Structural Readability | 18/20 |
| Multi Modal | 10/15 |
| Authority Brand | 6/20 |
| Technical Accessibility | 15/20 |

On-site content is unusually well prepared for extraction (server-rendered, 'Short answer' blocks, question H2s, tables, dated bylines, own benchmark data, llms.txt, Markdown). The score is held down by off-site authority: brand queries return no qualifiedleadsx.com page and no reviews, third-party profiles carry conflicting locations, and Bingbot/Applebot user agents receive 403 from Hostinger.

## AI crawler access (live HTTP, unverified UA strings)

| User agent | Governs | robots.txt | / | /llms.txt | deep page |
|---|---|---|---|---|---|
| Googlebot | Google Search, AI Overviews, AI Mode | allowed | 200 | 200 | 200 |
| Bingbot | Bing index -> ChatGPT search grounding, Copilot | allowed | 403 | 403 | 403 |
| GPTBot | OpenAI training only | allowed (Content-Signal ai-train=no) | 429 | 429 | 429 |
| OAI-SearchBot | ChatGPT Search citability | allowed | 200 | 200 | 200 |
| ChatGPT-User | user-triggered ChatGPT fetch | allowed | 200 | 200 | 200 |
| ClaudeBot | Anthropic training only | allowed (ai-train=no) | 200 | 200 | 200 |
| Claude-SearchBot | Claude search citability | allowed | 200 | - | - |
| PerplexityBot | Perplexity search | allowed | 200 | 200 | 200 |
| Google-Extended | Gemini/Vertex training and grounding (not Google Search) | allowed (ai-train=no) | 200 | 200 | 200 |
| Applebot | Siri/Spotlight/Safari search | allowed | 403 | 403 | 403 |

Bingbot and Applebot also get 403 on /robots.txt and /sitemap.xml; GPTBot gets 200 on /robots.txt. msnbot/2.1 and BingPreview UAs get 200. Requests were sent from a non-vendor IP with each vendor's published UA string (unverified traffic). Hostinger/LiteSpeed 'platform: hostinger' 403 page. The repo's docs/seo-log.md reports Bing Webmaster Tools showing 86 indexed pages and 0 crawl issues, which suggests verified Bingbot from Microsoft IPs may pass; this audit could not verify that.

**Access policy lines:** Training: GPTBot (429 at server), ClaudeBot/Google-Extended/CCBot allowed by robots with Content-Signal ai-train=no. Search: Googlebot, OAI-SearchBot, Claude-SearchBot, PerplexityBot 200; Bingbot and Applebot 403. User-triggered: ChatGPT-User, Claude-User, Perplexity-User 200.

## llms.txt
Present (200, text/plain, 15,578 bytes); llms-full.txt present (505 KB). Passes Lighthouse llms-txt rule. Format notes: one duplicate link, several list items with inline or malformed links (e.g. line 49 bare URL). No AI-directed instructions found. llms.txt carries no Google Search weight.

## Search & Entity Grounding Check (WebSearch Proxy)
_Point-in-time, US-only WebSearch results; AI and search answers vary by model, session and location. Directional only; no numeric platform visibility scores were measured._

| Query | Type | Brand appeared | Domain cited | Sources cited | Factual errors |
|---|---|---|---|---|---|
| QualifiedLeadsX | Brand | Yes | No | agencyspotter.com/qualifiedleadsx; techbehemoths.com/company/qualifiedleadsx; agencyspotter.com/qualifiedleadsx/projects | Summary states 'Listings show a New York primary location and a Wyoming headquarters address, so the company's actual base is unclear' (site says New Delhi office + Sheridan WY registered address). TechBehemoths rate '$30-$70/hour' (aggregator estimate). Agency Spotter 0.0 rating, 0 reviews. |
| QualifiedLeadsX reviews | Brand | Yes | No | techbehemoths.com; agencyspotter.com/qualifiedleadsx/reviews; ca.trustpilot.com/review/qclleads.com (different company); trustpilot buyqualifiedleads.com (different company) | 'I found no client reviews for QualifiedLeadsX itself'; confusion risk with similarly named Trustpilot entities (qclleads.com, buyqualifiedleads.com). The sameAs Trustpilot URL did not surface. |
| best appointment setting agency | Category | No | No | usa.inquirer.net; belkins.io (blog + .md); clutch.co directory pages; designrush.com | None observed |
| done for you lead generation agency | Category | No | No | fullenrich.com; adspyder.io; clicksgeek.com; martal.ca; skylinesocial.com; cleverly.co; upwork.com; sales-mind.ai (.md); tomba.io; agencies.semrush.com | None observed |
| pay per appointment lead generation | Use-Case | No | No | belkins.io (incl. .md variants); leadshook.com; taboola.com; saleshandy.com; callingagency.com; cleverly.co; saleshive.com; socialbloom.io | None observed |
| how much does appointment setting cost per booked call | Use-Case | No | No | martal.ca; belkins.io; instantly.ai; salesroads.com; salescaptain.io; tomba.io; clutch.co; fiverr.com | None observed |

Extra checks: 'site:qualifiedleadsx.com' returned no pages from the domain in this search backend; 'QualifiedLeadsX Gaurav Kapoor' on youtube/linkedin/facebook/instagram returned only unrelated Gaurav Kapoor LinkedIn profiles; Reddit/YouTube/Wikidata brand search: nothing found

## Off-Site Entity Consistency Matrix

| Platform | URL | Resolves | Links to site | Name match | Facts | Notes |
|---|---|---|---|---|---|---|
| Clutch | https://clutch.co/profile/qualifiedleadsx | not verified (clutch.co blocked by session network) | unknown | unknown | unverified | clutch.co-restricted WebSearch found no QualifiedLeadsX profile |
| Crunchbase | https://www.crunchbase.com/organization/qualifiedleadsx | not verified (blocked) | unknown | unknown | unverified | Domain-restricted search surfaced only 'Qualified Leads', 'Quality Leads', 'Qleads' (other companies) |
| Trustpilot | https://www.trustpilot.com/review/qualifiedleadsx.com | not verified (blocked) | unknown | unknown | no reviews surfaced | Search surfaces lookalikes qclleads.com, buyqualifiedleads.com, qualifiedleadsnetwork.com |
| Sortlist | https://www.sortlist.com/agency/qualifiedleadsx | indexed (seen via WebSearch); direct fetch blocked | unknown | yes | partial match | Per search summary: operated by Ecom Expertz LLC, Sheridan WY address, founded 2022-01-01; appears under 'Digital Strategy Consultants in Wyoming' |
| Agency Spotter | https://www.agencyspotter.com/qualifiedleadsx | indexed (top result for brand query); direct fetch blocked | unknown | yes | CONTRADICTION | Per search summary: New York primary location + Wyoming HQ; 0 reviews, 0.0 rating, 10-49 staff |
| Google Business Profile | https://maps.google.com/maps?cid=12897087509369850560 | not verified (blocked) | unknown | unknown | unverified | Site schema ties it to the New Delhi office |
| Facebook page | https://www.facebook.com/qualifiedleadsx/ | 200 -> login wall | unknown | unknown | unverified | Login wall blocks unauthenticated fetch |
| Facebook group | https://www.facebook.com/groups/qualifiedleadsx | 200 -> login wall | unknown | unknown | unverified |  |
| Instagram | https://www.instagram.com/qualifiedleadsx/ | 429 -> login redirect | unknown | unknown | unverified |  |
| YouTube | https://www.youtube.com/@QualifiedLeadsX | not verified (blocked) | unknown | unknown | unverified | Channel did not surface in YouTube-restricted brand search |
| LinkedIn (founder) | https://www.linkedin.com/in/gauravecom/ | not verified (blocked) | unknown | unknown | unverified | Personal profile only; no LinkedIn company page in sameAs. Name search returns many unrelated Gaurav Kapoor profiles (disambiguation risk) |
| TechBehemoths (not in sameAs) | https://techbehemoths.com/company/qualifiedleadsx | indexed | unknown | yes | partial | Founded 2022, Gaurav Kapoor, Ecom Expertz LLC, 10-49 staff, auto-estimated $30-70/hr, 0 reviews |

### Fact contradictions
- Location: site = New Delhi office (ProfessionalService schema, GBP) + Sheridan WY registered address (Organization schema); Agency Spotter (per search summary) = New York primary location.
- Cost per booked appointment: llms.txt and /compare/pay-per-lead-vs-pay-per-appointment publish '$4.81 to $45 per booked appointment'; /benchmarks/cost-per-booked-call says the 2026 average is '$90 and $180' per qualified booked call. Different segments, but neither page scopes the other, so an AI can quote either as 'QualifiedLeadsX cost per appointment'.
- Benchmarks page internal mismatch: answer block says $5,000 offers '$120 to $160' and $10,000+ '$180 to $280'; the table on the same page says '$120 to $165', '$175 to $240' ($10-15K) and '$240 to $380' ($20K+).
- '125+ documented client case studies' (llms.txt) vs '125+ client accounts' (benchmarks source line).
- '12+ Years Experience' badge site-wide next to 'Founded 2022' (it is the founder's experience; badge does not say so).
- Homepage hero 'Double Your Revenue Within The Next 90 Days Or We'll Continue Working For You At No Management Fee' vs guarantee elsewhere: 'if mutually agreed growth milestones are not reached'.

## Passage-level citability
- /benchmarks/cost-per-booked-call: 'What is a good cost per booked call in 2026?' H2 + 60-word direct answer + tier table + source line ('Aggregated from 125+ Meta Ads accounts managed by QualifiedLeadsX') + 'Can I cite these benchmarks?' FAQ. Strong, but the answer block and table disagree (see GEO-05) and 'Over 70% of these leads fail to attend' has no source.
- /compare/pay-per-lead-vs-pay-per-appointment: definitional 'Short answer' that a model can lift verbatim; side-by-side table.
- /about/gaurav-kapoor: 'Gaurav Kapoor is the founder of QualifiedLeadsX...' definition sentence, LinkedIn link, list of documented case studies.
- Homepage: 'Short answer' block (58 words) defines the company; preceded by hero marketing copy ('Double Your Revenue...') which sits in the first 30% of the page.
- Stats are first-party; few claims cite external primary sources.

## Server-side rendering
Pass: 3,698 words present without JavaScript; homepage is not a SPA shell.

## Platform readiness (qualitative; not measured with a paid tool)
- Google AI Overviews / AI Mode: on-site readiness good (Googlebot 200, SSR, answer blocks); ranking and authority are the limiter.
- ChatGPT Search / Copilot: OAI-SearchBot 200, but Bing access for the bingbot UA is 403; grounding check found no brand citations.
- Perplexity: PerplexityBot 200; Perplexity leans on Reddit/community sources where the brand has no presence.
- Apple (Siri/Spotlight): Applebot UA 403.

## Findings

### GEO-01 Bingbot and Applebot user agents receive HTTP 403 on every URL, including robots.txt and sitemap.xml (High)
- Evidence: curl with bingbot/2.0 UA: / 403, /llms.txt 403, /benchmarks/cost-per-booked-call 403, /robots.txt 403, /sitemap.xml 403 (787-byte Hostinger LiteSpeed 'Access to this resource on the server is denied!'). Applebot UA identical. Googlebot, OAI-SearchBot, PerplexityBot, ClaudeBot get 200. Tests used unverified UA strings from a non-vendor IP.
- Recommendation: In hPanel (Security / bot protection) or via Hostinger support, allow verified Bingbot, adidxbot and Applebot (verify by reverse DNS/IP list, not UA). Then confirm with Bing Webmaster Tools URL Inspection 'Live URL' and Crawl Control. ChatGPT search and Copilot depend on Bing's index; Applebot feeds Siri/Spotlight.
- Effort: Low (settings/support ticket) · Surface: Hosting (Hostinger hPanel)
- Verify: BWT Live URL inspection returns 200 for /, /robots.txt, /llms.txt; re-run the UA matrix (bingbot, Applebot rows).

### GEO-02 Brand searches do not return qualifiedleadsx.com; only thin directory profiles appear (High)
- Evidence: WebSearch 'QualifiedLeadsX' and 'QualifiedLeadsX reviews': top sources agencyspotter.com and techbehemoths.com; domain not cited; 'site:qualifiedleadsx.com' returned no pages from the domain. 0/4 category and use-case queries mention the brand.
- Recommendation: Treat as an entity-authority gap: submit sitemap in Bing Webmaster Tools and IndexNow once GEO-01 is fixed; earn mentions on pages that already rank for category queries (Clutch/DesignRush appointment-setting lists, roundup articles like those cited); publish the benchmark data as a citable study that others reference.
- Effort: Medium-High (ongoing) · Surface: Off-Site Accounts
- Verify: Re-run the same 6 queries on 2027-01-05; target appeared=true and domain_cited=true for both brand queries.

### GEO-03 No public reviews anywhere; review searches surface lookalike companies (High)
- Evidence: Agency Spotter 0 reviews/0.0; TechBehemoths no reviews; Trustpilot sameAs profile not surfaced; search returns Trustpilot pages for qclleads.com and buyqualifiedleads.com.
- Recommendation: Collect verified reviews from real clients on Clutch (verified interviews), Trustpilot and Google Business Profile; never incentivise or fabricate. Link these profiles from /about and the case studies.
- Effort: Medium · Surface: Off-Site Accounts
- Verify: Search 'QualifiedLeadsX reviews' returns a profile with >0 reviews.

### GEO-04 Conflicting location facts across profiles (New York vs New Delhi vs Wyoming) (Medium)
- Evidence: Agency Spotter (per search summary) lists New York primary location; site schema lists New Delhi office and Sheridan WY registered address; llms.txt says the company has no offices in US city-page locations. AI summary concluded 'actual base is unclear'.
- Recommendation: Edit Agency Spotter (and any other directory) so locations read: office New Delhi, India; registered address Ecom Expertz LLC, Sheridan WY; serves US/UK/CA/AU remotely. Use the same wording everywhere.
- Effort: Low · Surface: Off-Site Accounts
- Verify: Brand WebSearch summary no longer mentions New York.

### GEO-05 Cost-per-appointment figures conflict across key pages (Medium)
- Evidence: llms.txt and /compare/pay-per-lead-vs-pay-per-appointment: '$4.81 to $45 per booked appointment'; /benchmarks/cost-per-booked-call: '$90 and $180' average. The benchmarks page answer block and table also disagree ($120-160 vs $120-165; $180-280 vs $175-240/$240-380).
- Recommendation: Scope each figure in the sentence AI will quote (e.g. 'local home-service campaigns: $4.81-$45; high-ticket $3K-$25K offers: $90-$180'). Make the benchmarks answer block match its own table exactly.
- Effort: Low · Surface: Codebase/CMS
- Verify: grep both pages and llms.txt for the ranges; numbers identical and scoped.

### GEO-06 Headline claims an AI could misquote as a guarantee (Low)
- Evidence: Homepage hero: 'Double Your Revenue Within The Next 90 Days Or We'll Continue Working For You At No Management Fee Until We Do.' Elsewhere the guarantee is tied to 'mutually agreed growth milestones'. Homepage also says 'we consistently scale agency owners and coaches past $100K/month' without a source.
- Recommendation: Align the hero with the written guarantee wording; link the $100K/month claim to a case study or remove it.
- Effort: Low · Surface: Codebase/CMS
- Verify: Homepage hero text matches llms.txt guarantee line.

### GEO-07 Entity profiles incomplete: no LinkedIn company page, founder name ambiguous (Medium)
- Evidence: sameAs lists only the founder's personal LinkedIn (/in/gauravecom). 'QualifiedLeadsX Gaurav Kapoor' search returns ~10 unrelated Gaurav Kapoor profiles. No Wikidata, Reddit or YouTube mentions found.
- Recommendation: Create a LinkedIn company page and add it to sameAs; make the founder's LinkedIn headline name QualifiedLeadsX; add TechBehemoths to sameAs if claimed; put the YouTube channel link in every video description back to the canonical domain.
- Effort: Low-Medium · Surface: Off-Site Accounts
- Verify: Brand+founder search returns the right LinkedIn profile.

### GEO-08 GPTBot UA rate-limited (429) on all content (Info)
- Evidence: GPTBot/1.3 UA: 429 with empty body on /, /llms.txt, deep page; robots.txt 200. robots.txt + Content-Signal say ai-train=no, so this matches stated policy. Does not affect ChatGPT Search (OAI-SearchBot 200).
- Recommendation: None needed if training opt-out is intended; otherwise allow in Hostinger bot protection. Prefer a 403 or robots Disallow over 429 for a deliberate block so the signal is unambiguous.
- Effort: Low · Surface: Hosting
- Verify: UA matrix GPTBot row.

### GEO-09 Off-site profiles could not be verified from this session (Info)
- Evidence: clutch.co, crunchbase.com, trustpilot.com, sortlist.com, agencyspotter.com, youtube.com, linkedin.com, maps.google.com failed DNS (session network allowlist); Facebook/Instagram return login walls.
- Recommendation: Owner should manually confirm each sameAs URL loads, shows 'QualifiedLeadsX', the same description, and links to https://www.qualifiedleadsx.com.
- Effort: Low · Surface: Off-Site Accounts
- Verify: Manual check of 11 sameAs URLs.

## What works
- Content is server-rendered (3,698 words without JS) and served as Markdown via Accept: text/markdown with Vary: Accept, plus .md siblings
- robots.txt has named groups for every major search and AI crawler with Content-Signal search=yes, ai-input=yes, ai-train=no; no search crawler blocked
- Googlebot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, PerplexityBot and Google-Extended all receive 200
- Key pages open with a 'Short answer' block (40-70 words), question H2s, comparison tables, a 'By ... led by Gaurav Kapoor' byline and 'Last updated November 30, 2026'
- Original first-party benchmark data with a source line and explicit citation permission
- Organization schema with legalName, founder, sameAs, foundingDate; separate ProfessionalService for New Delhi office; VideoObject and FAQPage
- llms.txt (15.6 KB) and llms-full.txt present; no hidden or AI-directed manipulative instructions found in llms files or homepage
- Crawl: 162 pages all 200, no ai_directive_pages, no broken links

## Top 5 changes
1. Unblock verified Bingbot/Applebot at Hostinger (GEO-01)
2. Get real, verified reviews on Clutch/Trustpilot/GBP (GEO-03)
3. Fix location contradictions in directories (GEO-04)
4. Scope and reconcile cost-per-appointment numbers (GEO-05)
5. Build off-site entity: LinkedIn company page, category list placements, YouTube->site links (GEO-02, GEO-07)


Raw evidence: raw/geo/ (ua_matrix.csv, agentic_check.json, md/, llms.txt, offsite/).