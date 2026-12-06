# Schema / Structured Data: qualifiedleadsx.com

**Score: 70/100** - Broad, valid, server-rendered JSON-LD with a consistent #organization hub, founder Person entity and FAQ text that matches the page; held back by a duplicate 'Home' breadcrumb on 69 pages, unlinked/fictional Organization author nodes, undated Articles, placeholder video upload dates and conflicting page-type nodes.

_Scores are heuristics from claude-seo checks, not Google-internal signals. Audit date 2026-12-06._

## Detection

- **pages_checked:** 140
- **format:** JSON-LD only, server-rendered (no Microdata/RDFa found)
- **all_blocks_valid_json:** True
- **type_counts_top:** {'FAQPage': 131, 'WebSite': 140, 'ProfessionalService': 140, 'Organization(full node, sitewide #organization)': 140, 'BreadcrumbList': 136, 'WebPage': 139, 'Service': 347, 'BlogPosting': 72, 'Article': 21, 'VideoObject': 88, 'Dataset': 5, 'ProfilePage': 2, 'ContactPage': 1, 'CollectionPage': 9, 'ItemList/SiteNavigationElement': 'every page'}
- **self_serving_review_markup:** none (no AggregateRating or Review nodes)
- **faq_visible_text_match:** 640 of 640 questions and answers found in visible page text

Fix files: fixes/schema-breadcrumb-case-study.jsonld, fixes/schema-blogposting-author-publisher.jsonld

## Findings

### S1. BreadcrumbList repeats 'Home' twice on 69 pages

- **Severity:** Medium | **Effort:** Low | **Surface:** Breadcrumb component
- **Evidence:**
  - e.g. /case-studies/florida-hvac-65k-cash-collected: position 1 'Home' -> https://www.qualifiedleadsx.com, position 2 'Home' -> https://www.qualifiedleadsx.com/, then 'Case Studies', then page. Same pattern on all case studies, compare pages, benchmarks children, /b2b-appointment-setting, /crm-automation, /final-expense-leads, newer /for/* pages (69 of 140 sampled).
- **Recommendation:** Generate breadcrumbs from a single source: Home (no trailing-slash duplicate) -> section -> page. See fixes/schema-breadcrumb-case-study.jsonld.
- **Verify:** Rich Results Test: no repeated item; JSON-LD has unique names/URLs per position.

### S2. Duplicate, unlinked and fictional Organization nodes in author/publisher

- **Severity:** Medium | **Effort:** Low | **Surface:** Article/BlogPosting templates
- **Evidence:**
  - Case studies and compare pages: Article author and publisher are inline {'@type':'Organization','name':'QualifiedLeadsX'} without @id (52 such nodes on 18 pages), creating a second, contentless QualifiedLeadsX entity beside https://www.qualifiedleadsx.com/#organization.
  - All 36 blog posts list a second author of type Organization named 'QualifiedLeadsX(TM) Research Team' (18), 'Strategy Team' (6), 'Sales Leadership' (4), 'Operations Team' (3), 'Funnel Engineering Team', 'Copywriting Team'; 3 posts list 'Gaurav Kapoor' as both Person and Organization.
  - Blog publisher node repeats the full Organization (name, logo, sameAs) inline with the same @id; its sameAs list differs from the sitewide node (omits Google Maps CID and Facebook group).
- **Recommendation:** author: [{'@id':'https://www.qualifiedleadsx.com/about#founder'}] (add real Person nodes for other named writers); publisher: {'@id':'https://www.qualifiedleadsx.com/#organization'}. Remove 'Team' organizations from author.
- **Verify:** Only one Organization entity named QualifiedLeadsX per page graph; no Organization in author arrays.

### S3. Article on 18 pages has no datePublished/dateModified (4 also no image)

- **Severity:** Medium | **Effort:** Low | **Surface:** Case study and compare templates
- **Evidence:**
  - All 14 /case-studies/* and 4 /compare/* (appointment-setter-vs-va, done-for-you-vs-done-with-you-lead-generation, meta-ads-vs-google-ads-high-ticket, qualifiedleadsx-alternatives) emit Article without dates; separate WebPage node carries dateModified (e.g. 2026-11-30) instead.
- **Recommendation:** Add datePublished (original result date) and dateModified to the Article node, and show the date visibly. Add image to the 4 compare Articles.
- **Verify:** Rich Results Test Article: no missing-date warnings.

### S4. VideoObject uploadDate is a placeholder on 85 of 88 videos

- **Severity:** Medium | **Effort:** Low | **Surface:** Video data source
- **Evidence:**
  - 85 VideoObject nodes use uploadDate '2026-09-15T00:00:00+00:00' (homepage training ItemList, testimonial ItemList, case-study videos), including testimonials whose descriptions reference earlier campaigns; only 3 have distinct dates (2025-06-12, 2025-06-16, 2026-11-14).
- **Recommendation:** Use each video's real first-publication date (Instagram/YouTube post date or file date); omit the video from markup if unknown.
- **Verify:** uploadDate values vary and match the original posts.

### S5. Organization sameAs mixes the founder's personal profile and unverified directory profiles

- **Severity:** Low | **Effort:** Low | **Surface:** Organization node
- **Evidence:**
  - Sitewide Organization sameAs includes https://www.linkedin.com/in/gauravecom/ (a person) and https://www.facebook.com/groups/qualifiedleadsx (a group), plus Clutch, Crunchbase, Trustpilot, Sortlist and AgencySpotter URLs that could not be verified from this environment.
- **Recommendation:** Keep the LinkedIn /in/ URL on the Person node only; add a LinkedIn company page if one exists. Keep only directory profiles that resolve and are claimed.
- **Verify:** Each sameAs URL returns 200 and represents the organization.

### S6. Two page nodes with one @id and different types on 16 pages

- **Severity:** Low | **Effort:** Low | **Surface:** Page-level schema component
- **Evidence:**
  - /contact: WebPage and ContactPage both '@id ...contact#webpage'; /services: CollectionPage + WebPage; /about/gaurav-kapoor: ProfilePage (#profile) + WebPage (#webpage); also /appointment-setting, /benchmarks, /blog, /book-your-call, /case-studies, /for, /for/agencies, /for/coaches, /for/consultants, /mastermind, /meta-ads-agency, /tools, /tools/lead-scoring-template.
- **Recommendation:** Emit one page node per URL with the most specific type (ContactPage, CollectionPage, ProfilePage) and put dateModified/breadcrumb on it.
- **Verify:** Exactly one WebPage-family node per URL.

### S7. FAQPage on 131 of 140 pages (640 Q&As): no rich-result benefit and repeats unsupported claims

- **Severity:** Info | **Effort:** Low | **Surface:** FAQ component
- **Evidence:**
  - Google retired FAQ rich results for all sites on 7 May 2026. All FAQ text matches visible text (good). Some FAQ answers carry claims flagged in content.md, e.g. homepage 'Do you guarantee results? Yes. Every engagement comes with a 90-day written guarantee' (Terms: 'Certain engagements'), /case-studies/Dd9D3rnSCMT answer 'While most people are complaining about rising lead costs...'.
- **Recommendation:** No urgency to remove. Prioritise keeping FAQ answers accurate; consider trimming FAQPage to pages where Q&A is the main content.
- **Verify:** FAQ answers align with Terms and facts register.

### S8. Dataset markup on benchmark pages lacks provenance fields

- **Severity:** Low | **Effort:** Low | **Surface:** Benchmarks
- **Evidence:**
  - 5 Dataset nodes (/benchmarks/close-rate, /cost-per-booked-call, /cost-per-lead-by-industry, /meta-ads-cpm, /show-rate): missing license, temporalCoverage, distribution; 2 also missing creator. The underlying figures have no methodology (see content C1/C2).
- **Recommendation:** Add creator {'@id':'#organization'}, temporalCoverage, variableMeasured, measurementTechnique and license once the methodology is published; otherwise remove Dataset and keep Article/WebPage.
- **Verify:** Dataset passes Google Dataset Search validation with methodology linked.

### S9. Minor entity inconsistencies

- **Severity:** Low | **Effort:** Low | **Surface:** Homepage schema
- **Evidence:**
  - Homepage WebPage name 'Lead Generation Agency for High-Ticket Offers - QualifiedLeadsX' differs from the title 'Done-for-You Lead Generation and Appointments | QLX'; WebPage @id 'https://www.qualifiedleadsx.com/' vs url without trailing slash.
  - Organization.address is the Sheridan, WY legal address while the ProfessionalService department is New Delhi; this mirrors the visible About page (fine) but label the WY address as registered address in visible text.
  - Offer nodes in hasOfferCatalog have priceCurrency but no price (custom quote) - acceptable, no rich result targeted.
- **Recommendation:** Generate WebPage.name from the page title; normalise URL form in @id and url.
- **Verify:** WebPage.name equals <title> sans suffix.

## What works

- All 140 pages' JSON-LD parses; @context https://schema.org; absolute URLs; no placeholder text.
- Consistent entity hub: #organization, #website, #office-delhi (ProfessionalService with geo, hasMap, openingHours matching /contact), founder Person @id reused as BlogPosting author with sameAs LinkedIn/YouTube.
- No self-serving AggregateRating/Review markup despite testimonials.
- FAQPage text matches visible text on every page checked (640/640).
- BlogPosting includes datePublished/dateModified, speakable, breadcrumb; BreadcrumbList present on 136 pages; Service nodes on service and industry pages.

## TO CONFIRM

- Real upload dates of the 88 videos
- Whether Clutch/Crunchbase/Trustpilot/Sortlist/AgencySpotter profiles exist
- Original publication dates of each case study
- Whether a LinkedIn company page exists
