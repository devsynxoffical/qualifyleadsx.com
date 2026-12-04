import { brandFacts } from "@/lib/brand-facts";

/**
 * 4 Dec 2026 (agent readiness): read-only tools shared by the MCP endpoint (/mcp) and the
 * WebMCP tools registered in the browser (components/seo/WebMcpTools.tsx).
 * Every result below is a campaign already published on the site with its ad spend.
 */
export const SITE = brandFacts.url;

export const publishedResults = [
  { industry: "home services", campaign: "Kitchen remodeling, New York (19 days)", adSpend: "$1,621", result: "337 booked appointments", cost: "$4.81 per appointment" },
  { industry: "home services", campaign: "HVAC company, New Jersey", adSpend: "$1,956", result: "140 appointments, 12 installs, $38,400 revenue", cost: "$13.97 per appointment" },
  { industry: "home services", campaign: "HVAC company, Florida", adSpend: "$5,628", result: "125 appointments, $65,872 net collected", cost: "$45 per appointment", url: "/case-studies/florida-hvac-65k-cash-collected" },
  { industry: "home services", campaign: "HVAC client", adSpend: "$14,548", result: "630 OTP-verified leads", cost: "$23.09 per lead" },
  { industry: "med spa", campaign: "Med spa, 3 New York clinics", adSpend: "$10,387", result: "453 appointments, 303 visits, 247 paying clients, $74,100 revenue", cost: "$22.93 per appointment", url: "/case-studies/nyc-med-spa-rf-microneedling-74k" },
  { industry: "insurance", campaign: "Final expense, pay-per-lead client (one month)", adSpend: "$19,011.31", result: "2,440 leads", cost: "$7.79 per lead" },
  { industry: "insurance", campaign: "Life insurance agents (14 days)", adSpend: "$990", result: "55 qualified leads", cost: "about $18 per lead" },
  { industry: "mortgage", campaign: "Mortgage lender, Texas", adSpend: "$19,725", result: "823 OTP-verified leads", cost: "$23.97 per lead" },
  { industry: "mortgage", campaign: "Mortgage client (21 days)", adSpend: "$5,300", result: "208 leads, 37 closings, $9.2M funded", cost: "$25.48 per lead" },
  { industry: "solar", campaign: "Solar, California and Texas (5 days)", adSpend: "$3,642.68", result: "353 OTP-verified leads", cost: "$10.32 per lead" },
  { industry: "real estate", campaign: "Luxury condos (5 days)", adSpend: "$798", result: "69 qualified leads", cost: "$11.57 per lead" },
  { industry: "real estate", campaign: "Motivated home sellers (7 days)", adSpend: "$4,397", result: "157 seller leads", cost: "$28 per lead" },
  { industry: "b2b", campaign: "B2B agency (2025)", adSpend: "not stated", result: "$846,000 revenue from 235 clients", cost: "average deal $3,600", url: "/case-studies/b2b-agency-scaling-846k" },
  { industry: "b2b", campaign: "AI SaaS (24 days)", adSpend: "not stated", result: "320 customers, $71,934 revenue, 2.78 ROAS", cost: "n/a", url: "/case-studies/b2b-technology-agency-71k" },
  { industry: "coaching", campaign: "Executive consulting funnel (5 days)", adSpend: "not stated", result: "$150,348 revenue incl. 30 done-for-you programs", cost: "n/a", url: "/case-studies/executive-consulting-150k" },
] as const;

export function businessFacts() {
  const o = brandFacts.googleBusinessProfile.office;
  return {
    name: brandFacts.name,
    legalName: brandFacts.legalName,
    url: SITE,
    summary: brandFacts.summary,
    whoItServes: brandFacts.icp,
    pricing: brandFacts.pricing,
    guarantee: brandFacts.guarantee,
    services: brandFacts.services.map((s) => ({ name: s.name, description: s.line, url: `${SITE}${s.path}` })),
    keyFacts: [
      "Published cost per booked appointment: $4.81 to $45",
      "First contact with new leads in under 3 minutes by call, SMS and WhatsApp",
      "88.3% average call show-up rate on the appointment setting system",
      "Clients own the ad account, funnels, CRM and data",
    ],
    contact: {
      email: brandFacts.email,
      telephone: o.telephone,
      whatsapp: `https://wa.me/${brandFacts.whatsappNumber}`,
      bookACall: `${SITE}${brandFacts.bookingPath}`,
      contactPage: `${SITE}/contact`,
      office: o.display,
      openingHours: o.openingHours,
    },
    founder: { name: brandFacts.founder.name, role: brandFacts.founder.role, url: `${SITE}${brandFacts.founder.path}` },
    llmsTxt: `${SITE}/llms.txt`,
  };
}

export function resultsFor(industry?: string) {
  const q = (industry ?? "").toLowerCase().trim();
  const rows = q ? publishedResults.filter((r) => r.industry.includes(q) || r.campaign.toLowerCase().includes(q)) : publishedResults;
  return rows.map((r) => ({ ...r, url: "url" in r && r.url ? `${SITE}${r.url}` : `${SITE}/case-studies` }));
}

/** Search the llms.txt index: every [title](url) link, scored on title words first, then its line. */
export function searchIndex(llmsTxt: string, query: string, limit = 8) {
  const words = query.toLowerCase().split(/\s+/).filter((w) => w.length > 2);
  if (!words.length) return [];
  const seen = new Set<string>();
  const hits: { title: string; url: string; description: string; score: number }[] = [];
  for (const line of llmsTxt.split("\n")) {
    for (const m of line.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g)) {
      const [, title, url] = m;
      if (seen.has(url)) continue;
      const t = title.toLowerCase();
      const l = line.toLowerCase();
      const score = words.reduce((n, w) => n + (t.includes(w) ? 3 : 0) + (l.includes(w) ? 1 : 0), 0);
      if (score > 0) {
        seen.add(url);
        const after = line.slice((m.index ?? 0) + m[0].length).replace(/^[:\s]+/, "");
        hits.push({ title, url, description: line.startsWith("- [") && line.indexOf(m[0]) === 2 ? after : "", score });
      }
    }
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit).map(({ score: _s, ...h }) => h);
}

export const toolDefs = [
  {
    name: "get_business_facts",
    description: "Facts about QualifiedLeadsX: what it does, who it serves, services with URLs, pricing model, guarantee, contact details, phone, office and how to book a call.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "get_published_results",
    description: "Published QualifiedLeadsX campaign results (ad spend, leads or appointments, cost per lead or appointment). Optionally filter by industry, e.g. hvac, insurance, mortgage, solar, real estate, med spa, b2b, coaching.",
    inputSchema: { type: "object", properties: { industry: { type: "string", description: "Optional industry filter" } }, additionalProperties: false },
  },
  {
    name: "search_pages",
    description: "Find the most relevant pages on qualifiedleadsx.com for a topic, service or industry. Returns titles, URLs and one-line descriptions.",
    inputSchema: { type: "object", properties: { query: { type: "string", description: "What to look for, e.g. 'life insurance leads' or 'appointment setting cost'" } }, required: ["query"], additionalProperties: false },
  },
] as const;
