/**
 * Single source for the industry landing pages and the service x industry
 * pages, used to build internal links (homepage, hubs, service pages and the
 * related-pages block on each industry page). Every page listed here exists
 * under app/.
 */

/** /for/[slug] industry pages, including the ones that are noindex */
const allIndustryPages: { slug: string; label: string }[] = [
  { slug: "agencies", label: "Marketing & Growth Agencies" },
  { slug: "coaches", label: "High-Ticket Coaches" },
  { slug: "fitness-coaches", label: "Fitness Coaches" },
  { slug: "consultants", label: "B2B Consultants" },
  { slug: "course-creators", label: "Course Creators" },
  { slug: "b2b-services", label: "B2B Service Companies" },
  { slug: "saas", label: "B2B SaaS" },
  { slug: "med-spas", label: "Med Spas & Aesthetics" },
  { slug: "financial-advisors", label: "Financial Advisors" },
  { slug: "insurance-agencies", label: "Insurance Agents" },
  { slug: "real-estate-investors", label: "Real Estate Investors" },
  { slug: "recruitment-agencies", label: "Recruitment Agencies" },
  { slug: "home-improvement", label: "Home Improvement" },
  { slug: "solar-companies", label: "Solar Companies" },
  // 1 Dec 2026: High-Volume Keyword Plan, Stage 2 industry pages
  { slug: "hvac", label: "HVAC Companies" },
  { slug: "construction", label: "Construction Companies" },
  { slug: "electricians", label: "Electricians" },
  { slug: "pest-control", label: "Pest Control Companies" },
  { slug: "medical-practices", label: "Medical Practices" },
  { slug: "chiropractors", label: "Chiropractors" },
  { slug: "orthodontists", label: "Orthodontists" },
  { slug: "home-care", label: "Home Care Agencies" },
  { slug: "manufacturers", label: "Manufacturers" },
  { slug: "auto-dealers", label: "Auto Dealers" },
];

/** Pages kept out of Google until rebuilt with published data. They are not linked from other pages (23 Dec 2026). */
const noindexIndustrySlugs = new Set(["recruitment-agencies"]);

/** /for/[slug] industry pages that are indexable: the list used for internal links */
export const industryPages = allIndustryPages.filter((p) => !noindexIndustrySlugs.has(p.slug));

/** /meta-ads-for-[slug] pages */
export const metaAdsIndustrySlugs = [
  "coaches",
  "consultants",
  // "financial-advisors" is noindex until rebuilt with published data, so it is not linked (23 Dec 2026).
  "med-spas",
  "saas",
] as const;

/** /appointment-setting-for-[slug] pages */
export const appointmentSettingIndustrySlugs = ["agencies", "consultants"] as const;

const LABEL: Record<string, string> = Object.fromEntries(allIndustryPages.map((p) => [p.slug, p.label]));
export const industryLabel = (slug: string) => LABEL[slug] ?? slug.replace(/-/g, " ");

export const metaAdsIndustryLinks = metaAdsIndustrySlugs.map((s) => ({
  href: `/meta-ads-for-${s}`,
  label: `Meta Ads for ${industryLabel(s)}`,
}));

export const appointmentSettingIndustryLinks = appointmentSettingIndustrySlugs.map((s) => ({
  href: `/appointment-setting-for-${s}`,
  label: `Appointment Setting for ${industryLabel(s)}`,
}));

/** Which industry a path belongs to, for /for/x, /meta-ads-for-x and /appointment-setting-for-x. */
export function industryFromPath(pathname: string): string | null {
  const p = pathname.replace(/\/+$/, "");
  const m =
    p.match(/^\/for\/([a-z0-9-]+)$/) ||
    p.match(/^\/meta-ads-for-([a-z0-9-]+)$/) ||
    p.match(/^\/appointment-setting-for-([a-z0-9-]+)$/);
  return m ? m[1] : null;
}
