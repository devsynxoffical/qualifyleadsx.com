/**
 * Which case study and location pages are open to search engines.
 *
 * Owner decision, 25 Dec 2026 (seo-ops/plan.md, section 3): near-duplicate case study and
 * location pages are set to noindex, follow and left out of the sitemap until each is
 * rewritten with enough unique content. They stay live and linked for visitors.
 *
 * To reopen a page after a rewrite, add its slug to the matching list below.
 */

/** Hand-built breakdowns plus case studies with 300 or more unique words. Legal and roofing topics belong to sister sites. */
export const indexedCaseStudySlugs = new Set<string>([
  "med-spa-marketing-agency-639k",
  "high-ticket-coaching-203k",
  "digital-media-agency-157k",
  "executive-consulting-150k",
  "florida-hvac-65k-cash-collected",
  "commercial-services-86k",
  "agency-backend-continuity-86k",
  "strategic-consulting-85k",
  "high-ticket-funnel-79k",
  "b2b-technology-agency-71k",
  "nyc-med-spa-rf-microneedling-74k",
  "b2b-agency-scaling-846k",
  "crm-client-1131-verified-leads-whatsapp-sync",
]);

/** The 20 location pages with the most search demand; rewritten one at a time. */
export const indexedLocationSlugs = new Set<string>([
  "melbourne-australia",
  "australia",
  "united-kingdom",
  "sydney-australia",
  "london-uk",
  "miami-fl",
  "perth-australia",
  "toronto-canada",
  "denver-co",
  "phoenix-az",
  "calgary-canada",
  "brisbane-australia",
  "houston-tx",
  "new-york-ny",
  "nashville-tn",
  "austin-tx",
  "san-diego-ca",
  "birmingham-uk",
  "florida",
  "illinois",
]);

export const isCaseStudyIndexed = (slug: string) => indexedCaseStudySlugs.has(slug);
export const isLocationIndexed = (slug: string) => indexedLocationSlugs.has(slug);
