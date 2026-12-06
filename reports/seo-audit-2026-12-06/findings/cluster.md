# Keywords, competitors and content gaps (seo-cluster, audit mode), 2026-12-06

Zero paid keyword tool; search_volume, difficulty_score and current_position are null (WebSearch fallback). Semrush aggregate figures from owner export only. 13 WebSearch calls (over the 8-12 cap because they were shared with the SXO and backlinks passes). WebSearch result order is not guaranteed to equal Google rank.

## Findings

### KW-1 Critical: Money head terms are owned by directories and listicles; a site with AS 2 cannot win them with its own pages near-term
- **Evidence:** WebSearch: 'lead generation agency' and 'facebook ads agency' result sets are about 80% directories/listicles (Clutch, Upwork, DesignRush, influencermarketinghub, technologyadvice, fitsmallbusiness); service pages only from WebFX/HawkSEM/Belkins-tier brands
- **Recommendation:** Shift effort to (a) getting listed on those pages and (b) long-tail commercial-investigation and vertical lead terms
- **Effort:** Medium | **Surface:** SERP/strategy | **Verify:** GSC: impressions/clicks on non-brand long-tail queries over the next 90 days

### KW-2 High: QLX is invisible across all 13 category result sets checked
- **Evidence:** qualifiedleadsx.com appeared in none of the 13 WebSearch result sets; Semrush: 12 ranking keywords, best position 44; GSC avg position about 38
- **Recommendation:** See KW-1 and BL-1
- **Effort:** High | **Surface:** SERP | **Verify:** Semrush Organic Positions count of top-20 keywords

### KW-3 High: Topical sprawl: 162 URLs spanning about 30 verticals, 10 city pages, mastermind and course content
- **Evidence:** crawl-summary.json: /for/* (about 25 verticals from orthodontists to pest control to manufacturers), /lead-generation-agency/{10 cities}, HVAC/mortgage/MCA/final-expense/real-estate lead pages, /mastermind/* incl. personal-injury Facebook ads; most vertical pages are 650-1,000 words
- **Recommendation:** Pick 3-4 core verticals that have case-study proof (HVAC, med spa, coaches/consultants, insurance) and build depth there; merge or noindex verticals without proof; noindex or merge city pages unless there is real local presence
- **Effort:** Medium | **Surface:** content architecture | **Verify:** Indexed page count in GSC vs impressions per page

### KW-4 High: Keyword-to-page misalignment on money pages
- **Evidence:** /lead-generation-agency title/H1 = 'Customer Acquisition Agency for High-Ticket B2B'; /meta-ads-agency never says 'Facebook Ads Agency' in title/H1; 'facebook ads agency' appears only in a blog post title
- **Recommendation:** Align title/H1 to the target query wording while keeping the niche qualifier
- **Effort:** Low | **Surface:** on-page | **Verify:** Crawl: title contains target term; GSC query-to-page mapping

### KW-5 Medium: Flat sitewide linking: 83 of 162 pages receive 160 internal links each
- **Evidence:** crawl-summary.json inlinks distribution: 160 inlinks on 83 pages (mega-menu/footer links everything); key compare page /compare/pay-per-lead-vs-pay-per-appointment has 3 inlinks
- **Recommendation:** Reduce global nav to core hubs; use contextual hub-and-spoke links (cost guide -> pricing -> pay-per-appointment -> compare pages)
- **Effort:** Medium | **Surface:** internal links | **Verify:** Re-crawl: inlinks concentrated on hubs; no money page under 10 contextual inlinks

### KW-6 Medium: Missing high-intent comparison/cost content that competitors rank with
- **Evidence:** See content_gap_matrix (appointment setting cost, lead gen vs appointment setting, competitor alternatives)
- **Recommendation:** Publish P1 gaps first
- **Effort:** Medium | **Surface:** content | **Verify:** Pages indexed and earning impressions in GSC within 60 days

## Keyword Opportunity Table

Volume, difficulty and position are null (not measured). est_difficulty and opportunity are qualitative, inferred from the top-result competition.

| Keyword | Cluster | Intent | Est. difficulty | Opportunity | Current | Action | Target URL |
|---|---|---|---|---|---|---|---|
| appointment setting services | appointment setting | commercial | High | Low (short term) | not seen in WebSearch top results | Keep service page; earn placement on Clutch/DesignRush/BND/Belkins-style listicles that hold the SERP | /appointment-setting |
| lead generation agency | lead generation | commercial | Very high | Low (short term) | not seen in WebSearch top results | Retitle page to the target term (currently 'Customer Acquisition Agency'); pursue listicle inclusion | /lead-generation-agency |
| facebook ads agency | paid social | commercial | Very high | Low (short term) | not seen in WebSearch top results | Add 'Facebook Ads Agency' to title/H1 of /meta-ads-agency (currently Meta-only wording) | /meta-ads-agency |
| pay per appointment lead generation | pricing models | commercial/informational | Medium-high | Medium | not seen in WebSearch top results | Expand /pay-per-appointment with a definition/billing-rules/pros-cons/pricing explainer section | /pay-per-appointment |
| how much do appointment setting services cost | pricing models | commercial investigation | Medium | High | not seen in WebSearch top results | Create dedicated cost guide (gap: only lead-gen-agency cost post exists) | NEW: /blog/appointment-setting-cost |
| appointment setting pricing models | pricing models | commercial investigation | Medium | High | not seen in WebSearch top results | Merge into the appointment setting cost guide | NEW: /blog/appointment-setting-cost |
| lead generation vs appointment setting | appointment setting | informational | Medium | Medium-high | not seen in WebSearch top results | New comparison page under /compare | NEW: /compare/lead-generation-vs-appointment-setting |
| pay per lead vs pay per appointment | pricing models | commercial investigation | Medium-low | High | not seen in WebSearch top results | Existing page has only 3 internal inlinks and 896 words; deepen and link from /pay-per-appointment and /pricing | /compare/pay-per-lead-vs-pay-per-appointment |
| exclusive hvac leads | hvac | transactional | Medium | High | not seen in WebSearch top results | Strengthen /hvac-leads with cost-per-booked-install data and HVAC case study proof | /hvac-leads |
| exclusive vs shared hvac leads | hvac | commercial investigation | Low-medium | High | not seen in WebSearch top results | Add HVAC section/table to exclusive-vs-shared compare page | /compare/exclusive-vs-shared-leads |
| how much do hvac leads cost | hvac | commercial investigation | Low-medium | High | not seen in WebSearch top results | Existing post; add internal links from /hvac-leads and /for/hvac | /blog/how-much-do-hvac-leads-cost |
| facebook ads for hvac companies | hvac | commercial investigation | Low | High | not seen in WebSearch top results | Existing post; link to Florida HVAC case study | /blog/facebook-ads-for-hvac-companies |
| exclusive mortgage leads | mortgage | transactional | Medium | Medium | not seen in WebSearch top results | Add evaluation checklist + cost-per-funded-loan math | /mortgage-leads |
| exclusive vs shared mortgage leads | mortgage | commercial investigation | Low-medium | Medium-high | not seen in WebSearch top results | Mortgage-specific section on compare page | /compare/exclusive-vs-shared-leads |
| final expense leads exclusive | insurance | transactional | Medium | Medium | not seen in WebSearch top results | Add TCPA/exclusivity/refund-terms proof; few strong pages compete | /final-expense-leads |
| lead generation for insurance agents | insurance | commercial | Medium | Medium | unknown | Keep; link to best-leads-for-insurance-agents post | /for/insurance-agencies |
| lead generation for coaches | coaches | informational | Medium | Medium | not seen in WebSearch top results | SERP wants guides: target with /blog/how-to-get-coaching-clients style guide; keep /for/coaches as conversion page | /blog/how-to-get-coaching-clients |
| facebook ads for coaches | coaches | commercial investigation | Medium | Medium | unknown | Consolidate /meta-ads-for-coaches and /blog/meta-ads-for-coaches-guide (likely cannibalising) | /meta-ads-for-coaches |
| belkins alternatives | comparison | commercial investigation | Low-medium | Medium | not seen in WebSearch top results | New alternatives page (competitors publish vs pages; QLX only has 'qualifiedleadsx alternatives') | NEW: /compare/belkins-alternatives |
| b2b appointment setting vs in-house sdr | appointment setting | commercial investigation | Low-medium | Medium | unknown | Existing post; add cost calculator embed | /blog/b2b-appointment-setting-vs-in-house-sdr-teams |
| best appointment setting companies | appointment setting | commercial | High | Low (owned) / High (earned) | not seen in WebSearch top results | Not winnable with own page at AS 2; pitch for inclusion in ranking listicles (Belkins, Inquirer, BND) | EARNED: third-party listicles |
| appointment setting for consultants | appointment setting | commercial | Low | Medium | unknown | Existing page; low word count (917); add case study | /appointment-setting-for-consultants |

## PAA / question queries

Question-mining fallback: WebSearch hides the live Google PAA box, so these questions come from result titles and snippets.

| Question | Source type | Stage | Answered on site | Target |
|---|---|---|---|---|
| What are appointment setting services? | inferred_question | awareness | True | /appointment-setting |
| How much do appointment setting services cost per appointment? | inferred_question | consideration | False | NEW: /blog/appointment-setting-cost |
| Is outsourcing appointment setting worth it? | inferred_question | consideration | False | NEW: /blog/appointment-setting-cost |
| What is the difference between lead generation and appointment setting? | inferred_question | awareness | False | NEW: /compare/lead-generation-vs-appointment-setting |
| How does pay per appointment lead generation work? | inferred_question | consideration | True | /pay-per-appointment |
| Do you pay per booked appointment or per held (attended) appointment? | inferred_question | decision | None | /pay-per-appointment |
| What counts as a qualified appointment? | inferred_question | consideration | None | /pay-per-appointment |
| Pay per lead vs pay per appointment: which is better? | inferred_question | consideration | True | /compare/pay-per-lead-vs-pay-per-appointment |
| Are exclusive leads worth the higher price than shared leads? | inferred_question | consideration | True | /compare/exclusive-vs-shared-leads |
| How much do exclusive HVAC leads cost? | inferred_question | consideration | True | /blog/how-much-do-hvac-leads-cost |
| How much does a Facebook ads agency charge per month? | inferred_question | consideration | None | /blog/facebook-ads-agency-vs-in-house-media-buyer |
| How do I choose a lead generation agency? | inferred_question | consideration | False | /lead-generation-agency |
| Belkins vs Callbox: which is better? | autocomplete_or_forum | decision | False | NEW: /compare/belkins-alternatives |
| Are final expense leads from Fiverr/live transfers legitimate and TCPA compliant? | autocomplete_or_forum | decision | False | /final-expense-leads |

## Competitor snapshot

Selection method: Domains appearing most often across 13 category WebSearch result sets (appointment setting services, lead generation agency, pay per appointment, facebook ads agency, appointment setting cost, lead gen vs appointment setting) plus owner-named Semrush competitors

| Dimension | belkins.io | webfx.com | lyfemarketing.com | qualifiedleadsx.com |
|---|---|---|---|---|
| semrush_authority_score | 41 | None | 48 | 2 |
| seen_in | appointment setting services, pay per appointment (4 URLs), appointment setting cost, lead gen agency (named), lead gen vs appointment setting | lead generation agency (2 URLs), facebook ads agency (2 URLs) | facebook ads agency listicles (fitsmallbusiness) | none of the 13 result sets |
| landing_pages | Dedicated /pay-per-appointment service page + matching blog guide | Dedicated lead-gen agency and Facebook advertising agency pages | n/a observed directly | Has pages for every money term (162 URLs) incl. /pay-per-appointment, /appointment-setting |
| depth | Pricing-models guide, vs pages (belkins-vs-callbox), 'best appointment setting companies' listicle | Own 'best facebook advertising companies' listicle | n/a | Many 650-1,000-word templated industry/city pages |
| proof | G2 4.8/5 from 93 reviews (per G2 compare page via WebSearch) | Cited #1 in third-party listicles | Trustpilot 4/5 from 101 reviews | Self-published case studies; directory profiles with no reviews observed |
| assets | Serves .md versions of pages (LLM-readable) | n/a observed | n/a | 10 calculators/tools, benchmarks |
| pricing_clarity | Explains setup fee + per-appointment model publicly | Starting price cited in listicles ($975/month per third-party guide) | $650/month cited in listicle | Custom quote only; per-call figures ($4.81) repeated sitewide |

## Content gap matrix

| Priority | Topic | Gap type | Stage | Why it matters | Format | Effort |
|---|---|---|---|---|---|---|
| P1 | Appointment setting cost / pricing models guide | missing page | consideration | Every competitor in the SERP has one (Belkins, SalesBread, Martal, SalesRoads); high commercial intent | Cost guide with pricing-model table + calculator embed | Medium |
| P1 | Lead generation vs appointment setting | missing page | awareness | Core category question; 5+ vendor pages rank | Comparison page | Low |
| P1 | Third-party reviews (Clutch/G2/Trustpilot) | proof gap | decision | Belkins/Callbox/LYFE show 90-230 reviews; QLX directory profiles show none; listicles select from review platforms | Review collection campaign | Medium |
| P1 | Listicle/directory inclusion for head terms | SERP presence gap | consideration | Head-term SERPs are 80%+ listicles/directories; being listed is the only near-term route to those queries | Outreach/PR, directory profiles | Medium |
| P2 | Competitor alternatives / vs pages (Belkins, Callbox, LYFE) | missing page | decision | Competitors publish vs pages; lower-difficulty bottom-funnel queries | Alternatives pages with honest comparison table | Low |
| P2 | Pay-per-appointment explainer depth (booked vs held, qualification criteria, refunds) | depth gap | consideration | SERP for the term is mostly guides/glossaries | Expand existing service page with explainer section | Low |
| P2 | Exclusive vs shared leads per vertical (HVAC, mortgage, insurance) | depth gap | consideration | Vertical SERPs are weak (vendor blogs, parasite pages); winnable long-tail | Vertical sections or spokes off the compare page | Medium |
| P1 | Topical focus: prune/merge thin industry and city pages | quality/sprawl | all | About 35 'for/' and city pages of 650-1,000 words on a site with no authority dilute topical signals; city pages with no local presence risk doorway classification | Consolidate; noindex or merge weakest | Medium |

## Hub/spoke add-on (blog exists)

- **Hub: Appointment setting pricing.** /pricing links to the new appointment-setting cost guide, /pay-per-appointment, /compare/pay-per-lead-vs-pay-per-appointment and /compare/lead-generation-vs-appointment-setting. Every spoke links back to the hub.
- **Hub: Exclusive leads by vertical.** /compare/exclusive-vs-shared-leads links to /hvac-leads, /mortgage-leads, /final-expense-leads and the matching cost posts.
- **Merge candidates (cannibalisation):** /meta-ads-for-coaches with /blog/meta-ads-for-coaches-guide; /speed-to-lead with /blog/speed-to-lead with /blog/speed-to-lead-statistics-response-time; /high-ticket-lead-generation with /lead-generation-agency with /services (overlapping 'high ticket lead generation' H1s).
