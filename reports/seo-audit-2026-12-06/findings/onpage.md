# On-Page SEO: qualifiedleadsx.com

**Score: 66/100** - Clean, unique, well-sized titles/descriptions and one H1 per page, but the core head terms are split across 4-6 pages with mismatched titles/slugs/nav anchors, outcome promises remain in titles, and many commercial spokes get only 2-11 inlinks.

_Scores are heuristics from claude-seo checks, not Google-internal signals. Audit date 2026-12-06._

## Proposed keyword map (resolves cannibalization)

| URL | Primary query | Note |
|---|---|---|
| / | done-for-you lead generation and appointment setting (brand) | Stop using 'lead generation agency' H2s; link to /lead-generation-agency with that anchor. |
| /lead-generation-agency | lead generation agency | Retitle from 'Customer Acquisition Agency for High-Ticket B2B' to match slug; parent of the city pages; nav anchor 'Lead Generation Agency'. |
| /services | lead generation services (hub) | Change H1 from 'High Ticket Lead Generation Services for $3K to $25K Offers' (collides with /high-ticket-lead-generation) to a services-hub H1. |
| /high-ticket-lead-generation | high ticket lead generation | Remove '30-50 Booked Calls Monthly' from title. |
| /b2b-lead-generation | B2B lead generation agency / qualified B2B leads | Align title ('Qualified B2B Leads: Enterprise Lead Generation Services') and H1 ('B2B Lead Generation Agency for High-Ticket Contracts'); fold /for/b2b-services into it or narrow that page to IT/consultancies/commercial contractors. |
| /appointment-setting | appointment setting services |  |
| /b2b-appointment-setting | B2B appointment setting | Receive the 'B2B appointment setting' anchors currently pointing to /appointment-setting. |
| /pay-per-appointment | pay per appointment lead generation |  |
| /outsourced-sales-closers | outsourced sales closers | Merge /sales-outsourcing here or into /appointment-setting. |
| /meta-ads-agency | Meta ads agency / Facebook ads agency |  |
| /paid-social-agency | paid social agency | Only keep if it covers more than Meta (TikTok/LinkedIn); otherwise 301 to /meta-ads-agency. |
| /for/insurance-agencies | insurance lead generation / lead generation for insurance agents (hub) |  |
| /final-expense-leads | final expense leads |  |
| /life-insurance-leads | life insurance leads |  |
| /blog/best-leads-for-insurance-agents | best leads for insurance agents (informational) |  |
| /for/hvac | HVAC marketing agency |  |
| /hvac-leads | HVAC leads |  |
| /for/med-spas | med spa lead generation / marketing |  |
| /meta-ads-for-med-spas | Facebook ads for med spas |  |

## Findings

### O1. Core head terms split across homepage, /lead-generation-agency, /services, /high-ticket-lead-generation, /b2b-lead-generation and /for/b2b-services

- **Severity:** High | **Effort:** Low-Medium | **Surface:** Homepage, nav, 6 money pages
- **Evidence:**
  - Homepage title 'Done-for-You Lead Generation and Appointments | QLX', H2s 'Lead generation agency FAQ.', 'Lead generation agency for service based businesses...'; homepage WebPage JSON-LD name 'Lead Generation Agency for High-Ticket Offers - QualifiedLeadsX'.
  - /lead-generation-agency: slug says 'lead generation agency' but title is 'Customer Acquisition Agency for High-Ticket B2B: Done-for-You' (61 chars) and H1 'Customer Acquisition Agency for High-Ticket B2B & Coaches'; the sitewide nav links it with anchor 'Done-for-You Lead Generation' (64x) - the homepage's own title phrase.
  - /services H1 'High Ticket Lead Generation Services for $3K to $25K Offers' vs /high-ticket-lead-generation H1 'High Ticket Lead Generation for $3,000 to $25,000+ Offers' (near-identical).
  - /b2b-lead-generation H1 'B2B Lead Generation Agency for High-Ticket Contracts' vs /for/b2b-services H1 'B2B Service Lead Generation for High-Ticket Commercial Contracts' (4-gram Jaccard 0.170, highest in cluster).
  - Body overlap is low (4-gram Jaccard 0.04-0.17), so this is intent/title/anchor cannibalization rather than duplicate content.
- **Recommendation:** Adopt the keyword map in this file: one primary query per URL, title/H1/slug/nav anchor all aligned to it, and cross-links using the target's exact query as anchor. Check GSC 'Pages' per query for these terms to confirm which URL Google prefers before retitling.
- **Verify:** For each head query, exactly one URL has it in title+H1; nav anchor for /lead-generation-agency equals its H1 topic; GSC shows one URL per query after 4-8 weeks.

### O2. Appointment-setting cluster: anchors send 'B2B appointment setting' to the wrong page; overlapping setter pages

- **Severity:** High | **Effort:** Low | **Surface:** Internal links, 3-5 pages
- **Evidence:**
  - 32 internal links with anchor 'B2B appointment setting' point to /appointment-setting; /b2b-appointment-setting has 10 inlinks total (8 body anchors 'B2B appointment setting (services)').
  - /sales-outsourcing ('appointment setters who book qualified calls and closers who run them. 88.3% call show-up rate', 16 inlinks) overlaps /appointment-setting and /outsourced-sales-closers.
  - /appointment-setting-for-agencies ~ /appointment-setting-for-consultants 4-gram Jaccard 0.233, and both overlap /for/agencies and /for/consultants intent.
  - /pay-per-appointment is a distinct pricing-model intent (OK) but shares the '$4.81 to $45' lead and FAQ themes with /appointment-setting.
- **Recommendation:** Re-point 'B2B appointment setting' anchors to /b2b-appointment-setting (or 301 that page into /appointment-setting and drop the anchor). Merge /sales-outsourcing into /outsourced-sales-closers. Make the -for-agencies/-for-consultants pages clearly about the setter service (scripts, setter KPIs, call types) and cross-link from /for/agencies and /for/consultants.
- **Verify:** Anchor audit: 'B2B appointment setting' -> /b2b-appointment-setting only.

### O3. Meta/paid-social and Meta-ads-for-X vs /for/X duplication of intent

- **Severity:** Medium | **Effort:** Low-Medium | **Surface:** Paid social pages
- **Evidence:**
  - /meta-ads-agency (607 internal links, title 'Meta Ads Agency for B2B & High-Ticket ($50M+ Managed Spend)') vs /paid-social-agency (11 inlinks, 'Paid Media Agency for Paid Social on Facebook and Instagram'): same service, same platforms.
  - /meta-ads-for-med-spas vs /for/med-spas 4-gram Jaccard 0.254; parallel pairs for coaches, consultants, financial advisors and SaaS (/meta-ads-for-* and /for/*), plus /blog/meta-ads-for-coaches-guide and /meta-ads-for-coaches.
- **Recommendation:** 301 /paid-social-agency to /meta-ads-agency unless it is rebuilt around non-Meta paid social. Frame /meta-ads-for-X as channel playbooks ('Facebook ads for med spas: campaign structure, creative, CPMs') and /for/X as the done-for-you service; link each pair both ways with distinct anchors. Merge /blog/meta-ads-for-coaches-guide into /meta-ads-for-coaches or make it purely educational.
- **Verify:** No two indexable URLs share the same primary query in title/H1.

### O4. Insurance and HVAC clusters: hub and spokes reuse the same headline numbers; key spokes under-linked

- **Severity:** Medium | **Effort:** Low | **Surface:** Insurance, HVAC pages
- **Evidence:**
  - /for/insurance-agencies description cites '2,440 final expense leads at $7.79 each and life insurance leads at about $18'; the same two figures headline /final-expense-leads, /life-insurance-leads, /blog/best-leads-for-insurance-agents and the broken /case-studies/Dd9D3rnSCMT.
  - /life-insurance-leads: 5 inlinks, 807 words; /final-expense-leads: 153 links (nav). /for/hvac ('HVAC marketing agency'): 13 links vs /hvac-leads 154; same '140 appointments ... $1,956' headline on both.
- **Recommendation:** Hub (/for/insurance-agencies) targets 'insurance lead generation / leads for insurance agents' and links to each lead type with exact-match anchors; spokes own their lead-type query; blog stays informational and links to spokes. Give /for/hvac and /life-insurance-leads in-content links from related pages and case studies.
- **Verify:** Spokes have >=15 contextual inlinks; hub descriptions do not reuse spoke headline numbers.

### O5. '30-50 booked calls a month' promise still in titles/descriptions

- **Severity:** Medium | **Effort:** Low | **Surface:** Metadata
- **Evidence:**
  - Title /high-ticket-lead-generation: 'High Ticket Lead Generation: 30-50 Booked Calls Monthly'; description: '30-50 pre-sold, qualified sales calls a month'.
  - Description /lead-generation-agency: '...book 30-50 qualified sales calls a month. 90-day guarantee.'
  - Description /for/coaches: '...30-50 qualified sales calls a month from clients ready to invest.'
- **Recommendation:** Replace with evidence-led copy (see fixes/04-titles-and-descriptions.csv).
- **Verify:** No title/description contains '30 to 50' or '30 to 50'.

### O6. Commercial spokes rely on very few internal links while 83 pages sit in the sitewide nav/footer

- **Severity:** Medium | **Effort:** Medium | **Surface:** Navigation, footer, hub pages
- **Evidence:**
  - From crawl-summary inlinks: /contact 1, /lead-generation-agency/denver-co 2, atlanta/chicago/houston/new-york 3, florida/miami/texas 4, dallas/tampa 5; /compare/pay-per-lead-vs-pay-per-appointment 3; /real-estate-leads 4; /life-insurance-leads 5; /mca-leads 5; /compare/exclusive-vs-shared-leads 5; /case-studies/high-ticket-funnel-79k 6; /for/auto-dealers 6; /for/chiropractors, /for/home-care, /for/medical-practices, /for/orthodontists, /for/pest-control 7; /b2b-appointment-setting 10; /paid-social-agency 11.
  - Meanwhile 83 URLs receive 150+ links each (43 URLs have 11 or fewer) from global navigation/footer, flattening internal PageRank signals.
- **Recommendation:** Trim the footer to hubs (Services, Industries, Lead types, Locations, Resources, Contact) and add contextual links: industry hub -> every /for/* page; /lead-generation-agency -> all city pages; state pages -> their cities; lead-type pages <- related /for/* and blog posts; case studies -> the matching industry/city page.
- **Verify:** Re-crawl: no indexable commercial page under 10 inlinks; /contact linked sitewide.

### O7. Weak or malformed H1s on hub/landing pages

- **Severity:** Low | **Effort:** Low | **Surface:** Hub pages
- **Evidence:**
  - /case-studies H1 'The numbers don't lie. Here is the proof.' (no topic term); /blog H1 'Our Blogs & Scaling Guides'; /book-your-call H1 "Let's build the funnel that fills your calendar with calls".
  - /mastermind/hidden-facebook-interest H1 renders concatenated: 'AI Client Acquisition Mastermind by QualifiedLeadsXBuild a Predictable Client Acquisition System.Attract ideal clients. Scale profitably.' (missing spaces between child elements).
  - /mastermind/personal-injury-facebook-ads H1 is a 25-word sentence.
- **Recommendation:** H1s: 'Lead Generation Case Studies: Client Results With Ad Spend', 'Client Acquisition Blog: Meta Ads, Funnels and Appointment Setting'; fix the mastermind H1 markup so only the program name is the H1.
- **Verify:** Rendered H1 text is a single descriptive phrase per page.

### O8. Inconsistent brand suffix and thin legal-page metadata

- **Severity:** Low | **Effort:** Low | **Surface:** Metadata
- **Evidence:**
  - Title suffixes across 161 pages: none 116, '| QualifiedLeadsX' 26, '| QualifiedLeadsX(TM)' 11, '| QLX' 3, '- QualifiedLeadsX' 2, '| Mastermind' 2.
  - /disclaimer, /privacy, /terms titles 14-19 chars, descriptions 48-58 chars.
- **Recommendation:** Pick one optional suffix ('| QualifiedLeadsX') and apply only where length allows; drop the TM symbol in titles.
- **Verify:** Single suffix pattern sitewide.

### O9. Homepage intro and differentiator copy server-rendered at opacity:0

- **Severity:** Low | **Effort:** Low | **Surface:** Homepage
- **Evidence:**
  - parse_html.py hidden_text on homepage: 2,135 chars via inline_style, e.g. 'The Done-For-You Client Acquisition System QualifiedLeadsX is a customer acquisition agency for service businesses...' inside style="opacity:0;transform:translateY(36px)" (animation initial state). Not a spam pattern, but key definitional copy depends on JS to become visible.
- **Recommendation:** Render first-viewport definitional text visible by default and animate with CSS that degrades to visible (or use whileInView only below the fold).
- **Verify:** View source / no-JS render shows the intro paragraph visible.

## What works

- 0 duplicate titles, descriptions or H1s across 162 URLs; every page has exactly one H1.
- Titles 35-61 chars and descriptions 110-160 chars on all pages except 3 legal pages; metadata_template.py templated_ratio 0.0, no shared CTA phrases.
- Descriptions lead with concrete numbers and buyer terms ('HVAC leads cost $4.68 to $23.09 each...').
- Industry pages map cleanly to '[industry] marketing / lead generation' queries with honest scoping.
- Self-referencing canonicals on all 161 HTML URLs; no orphan pages.
