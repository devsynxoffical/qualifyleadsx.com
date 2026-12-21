import { caseStudyHref } from "@/lib/case-study-pages";
import type { LocationFact, LocationFaq, LocationPage, LocationProof, LocationService } from "@/lib/locations";

/**
 * 11 Dec 2026: second batch of US location pages (15 cities, 7 states).
 * URL: /lead-generation-agency/[slug]. Rules, same as lib/locations.ts:
 * - Every figure comes from two official U.S. Census Bureau files, linked on each card:
 *   Vintage 2024 population estimates (sub-est2024.csv) and County Business Patterns 2022
 *   (cbp22co.zip for counties, cbp22st.zip for states). Sector counts are establishments by
 *   2-digit NAICS code in the same files.
 * - Proof comes only from published campaigns. Where no campaign from the city or state is
 *   published, the page says so and labels the results as national.
 * - No office or address is claimed anywhere. No em or en dashes.
 */

const POP_SRC = "U.S. Census Bureau, Vintage 2024 city and town population estimates";
const POPST_SRC = "U.S. Census Bureau, Vintage 2024 population estimates";
const POP_URL = "https://www2.census.gov/programs-surveys/popest/datasets/2020-2024/cities/totals/sub-est2024.csv";
const CBP_SRC = "U.S. Census Bureau, County Business Patterns 2022 (county file)";
const CBP_URL = "https://www2.census.gov/programs-surveys/cbp/datasets/2022/cbp22co.zip";
const CBPST_SRC = "U.S. Census Bureau, County Business Patterns 2022 (state file)";
const CBPST_URL = "https://www2.census.gov/programs-surveys/cbp/datasets/2022/cbp22st.zip";

const HUB = { name: "Lead generation agency (US)", href: "/lead-generation-agency" };
const L = (slug: string) => `/lead-generation-agency/${slug}`;
const ig = (id: string) => caseStudyHref(id);
const n = (x: number) => x.toLocaleString("en-US");

type SectorKey = "construction" | "finance" | "realestate" | "professional" | "health";
const SECTOR: Record<SectorKey, string> = {
  construction: "construction businesses (NAICS 23)",
  finance: "finance and insurance offices (NAICS 52)",
  realestate: "real estate, rental and leasing businesses (NAICS 53)",
  professional: "professional, scientific and technical service firms (NAICS 54)",
  health: "health care and social assistance establishments (NAICS 62)",
};

/* Census extract, 11 Dec 2026. pop: [July 2024 estimate, 2020 census base]. est and emp: all sectors. */
type Data = { pop: [number, number]; est: number; emp: number } & Record<SectorKey, number>;
const D: Record<string, Data> = {
  "los-angeles-ca": { pop: [3878704, 3899449], est: 304305, emp: 3898570, construction: 17404, finance: 13124, realestate: 19195, professional: 42722, health: 37635 },
  "san-diego-ca": { pop: [1404452, 1384429], est: 92799, emp: 1338161, construction: 8171, finance: 5044, realestate: 7337, professional: 16042, health: 11184 },
  "san-francisco-ca": { pop: [827526, 878392], est: 33513, emp: 732257, construction: 1794, finance: 2293, realestate: 2160, professional: 7303, health: 3462 },
  "austin-tx": { pop: [993588, 961899], est: 41596, emp: 697945, construction: 3057, finance: 2559, realestate: 3203, professional: 8549, health: 4367 },
  "san-antonio-tx": { pop: [1526656, 1434322], est: 39091, emp: 798631, construction: 2972, finance: 2606, realestate: 2515, professional: 4542, health: 5392 },
  "orlando-fl": { pop: [334854, 307785], est: 44612, emp: 817584, construction: 4273, finance: 2349, realestate: 3738, professional: 6728, health: 4318 },
  "jacksonville-fl": { pop: [1009833, 949618], est: 28051, emp: 495479, construction: 3099, finance: 1598, realestate: 1751, professional: 3480, health: 3209 },
  "phoenix-az": { pop: [1673164, 1608415], est: 107648, emp: 1940767, construction: 9311, finance: 7346, realestate: 9063, professional: 15056, health: 14863 },
  "charlotte-nc": { pop: [943476, 874687], est: 36081, emp: 685465, construction: 3020, finance: 2618, realestate: 2924, professional: 5029, health: 3692 },
  "las-vegas-nv": { pop: [678922, 645822], est: 53591, emp: 917211, construction: 3543, finance: 3241, realestate: 4114, professional: 7696, health: 6718 },
  "seattle-wa": { pop: [780995, 737020], est: 70530, emp: 1290681, construction: 6749, finance: 3590, realestate: 5583, professional: 11012, health: 8565 },
  "boston-ma": { pop: [673458, 678622], est: 21968, emp: 675861, construction: 1143, finance: 1839, realestate: 1468, professional: 3464, health: 2078 },
  "philadelphia-pa": { pop: [1573916, 1603794], est: 29876, emp: 668999, construction: 1703, finance: 1352, realestate: 1473, professional: 3194, health: 4416 },
  "nashville-tn": { pop: [704963, 689451], est: 21694, emp: 487904, construction: 1439, finance: 1303, realestate: 1289, professional: 2379, health: 2324 },
  "washington-dc": { pop: [702250, 689545], est: 23874, emp: 527355, construction: 518, finance: 1139, realestate: 1496, professional: 5703, health: 2331 },
  california: { pop: [39431263, 39555674], est: 1023181, emp: 16032440, construction: 85171, finance: 51105, realestate: 65433, professional: 142540, health: 127019 },
  "new-york": { pop: [19867248, 20203772], est: 540271, emp: 8429776, construction: 51229, finance: 25110, realestate: 34072, professional: 61831, health: 59805 },
  illinois: { pop: [12710158, 12821814], est: 322349, emp: 5533883, construction: 29603, finance: 19709, realestate: 13984, professional: 38012, health: 36347 },
  georgia: { pop: [11180878, 10713755], est: 258377, emp: 4249362, construction: 21664, finance: 15425, realestate: 15158, professional: 32446, health: 28774 },
  colorado: { pop: [5957493, 5775324], est: 181963, emp: 2481196, construction: 20453, finance: 10928, realestate: 14558, professional: 28086, health: 18726 },
  arizona: { pop: [7582384, 7158110], est: 159857, emp: 2787701, construction: 14928, finance: 10188, realestate: 12689, professional: 20330, health: 21543 },
  "north-carolina": { pop: [11046024, 10441499], est: 254636, emp: 4106761, construction: 27508, finance: 13899, realestate: 15388, professional: 27428, health: 27098 },
};

/* Published proof (all from lib/case-studies-data.ts). */
const P = {
  nycMedSpa: { headline: "453 appointments for a med spa with 3 New York clinics", detail: "$10,387 in Meta ads, $22.93 per booked appointment, 303 shows (67%), 247 paying clients and $74,100 in revenue.", href: "/case-studies/nyc-med-spa-rf-microneedling-74k" },
  nyRemodel: { headline: "337 kitchen remodeling appointments in 19 days in New York", detail: "Cold traffic, several ad angles tested quickly, $4.81 per booked appointment.", href: ig("DRRS7f-Eh_0") },
  flHvac: { headline: "$65,872 net cash collected for a Florida HVAC company", detail: "$5,628 in ads, 125 booked appointments at $45 each, ROAS 12.70.", href: "/case-studies/florida-hvac-65k-cash-collected" },
  txMortgage: { headline: "823 OTP-verified mortgage leads for a Texas client", detail: "$19,725 in ad spend at $23.97 per verified lead.", href: ig("DPgb2jLiczr") },
  txRemodel: { headline: "542 remodeling leads in 30 days for a Texas client", detail: "$12,911 in ads at $23.82 per lead.", href: ig("DPbXMSAEkxX") },
  txRealEstate: { headline: "Texas real estate business scaled from $4K to $22K+ a month in ad spend", detail: "August: $23,363 spent for 1,046 leads at $22.34 per lead, after a July test of 247 leads at $16.48.", href: ig("DPHVugSEhxg") },
  txSolar: { headline: "300 OTP-verified solar leads in 10 days for a Texas client", detail: "$14.71 per lead at a $50 CPM.", href: ig("DXYzVttjusP") },
  finalExpense: { headline: "2,440 final expense leads in one month", detail: "$19,011 in spend at $7.79 per lead for a pay-per-lead insurance client.", href: "/for/insurance-agencies" },
  luxuryRE: { headline: "10 luxury real estate buyer appointments in 24 hours", detail: "$172.90 in ads, $17.29 per appointment.", href: "/pay-per-appointment" },
  njHvac: { headline: "140 booked HVAC appointments and 12 installs", detail: "$1,956 in ads at $13.97 per appointment, $38,400 collected.", href: "/hvac-leads" },
};
type ProofKey = keyof typeof P;

const S = {
  appt: { title: "Appointment setting", text: "Every lead called or messaged within minutes, qualified on budget and timing, and booked into your calendar with reminders.", href: "/appointment-setting", linkText: "Appointment setting services" },
  b2b: { title: "B2B lead generation", text: "Qualified calls with decision makers for consultancies, agencies and B2B service firms.", href: "/b2b-lead-generation", linkText: "B2B lead generation" },
  medSpas: { title: "Med spa consultations", text: "Consultations booked and reminded for aesthetics clinics, reported through to paying clients.", href: "/for/med-spas", linkText: "Lead generation for med spas" },
  finAdv: { title: "Financial advisor meetings", text: "Educational ads and an asset-based survey, so advisors only meet people above their minimums.", href: "/for/financial-advisors", linkText: "Lead generation for financial advisors" },
  insurance: { title: "Insurance leads", text: "Exclusive leads from your own campaign, only in the states you are licensed in, with calls booked for your agents.", href: "/for/insurance-agencies", linkText: "Lead generation for insurance agents" },
  reInvestors: { title: "Motivated seller leads", text: "Seller leads for investors and wholesalers, qualified on timeline, condition and price.", href: "/motivated-seller-leads", linkText: "Motivated seller leads" },
  realEstate: { title: "Real estate leads", text: "Buyer and seller enquiries qualified and booked for agents and brokerages.", href: "/real-estate-leads", linkText: "Real estate leads" },
  home: { title: "Home improvement leads", text: "Booked in-home estimates for remodeling, renovation and home service companies.", href: "/for/home-improvement", linkText: "Lead generation for home improvement" },
  hvac: { title: "HVAC leads", text: "Booked in-home visits for heating and cooling companies, reported through to installs.", href: "/hvac-leads", linkText: "HVAC leads" },
  solar: { title: "Solar appointments", text: "Homeowner leads verified by one-time passcode and booked for a site assessment.", href: "/for/solar-companies", linkText: "Lead generation for solar companies" },
  mortgage: { title: "Mortgage leads", text: "Purchase and refinance leads verified by one-time passcode before they reach your loan officers.", href: "/mortgage-leads", linkText: "Mortgage leads" },
  coaches: { title: "Coaches and consultants", text: "Booked sales calls for coaching and consulting offers priced from about $3,000.", href: "/for/coaches", linkText: "Lead generation for coaches" },
  agencies: { title: "Marketing agencies", text: "Retainer prospects booked from a case-study funnel, qualified on budget before the call.", href: "/for/agencies", linkText: "Lead generation for agencies" },
  saas: { title: "SaaS and software demos", text: "Demo requests qualified on company size and role, then booked for your sales team.", href: "/for/saas", linkText: "Lead generation for SaaS" },
  consultants: { title: "Consulting firms", text: "Discovery calls with owners and executives who match your minimum engagement size.", href: "/for/consultants", linkText: "Lead generation for consultants" },
  medical: { title: "Medical practices", text: "New patient consultations booked for elective and private-pay treatments.", href: "/for/medical-practices", linkText: "Lead generation for medical practices" },
  construction: { title: "Construction and contractors", text: "Qualified project enquiries for builders and specialty contractors.", href: "/for/construction", linkText: "Lead generation for construction" },
  payPer: { title: "Pay per appointment", text: "Campaigns judged on booked, qualified appointments rather than raw form fills.", href: "/pay-per-appointment", linkText: "Pay per appointment lead generation" },
} satisfies Record<string, LocationService>;
type ServiceKey = keyof typeof S;

const PRICE_BASE =
  "You pay a monthly management fee plus your own ad spend, and the fee is quoted after a strategy call because it depends on the offer and the market. Published campaigns have booked appointments for between $4.81 and $45 each, and every engagement includes a 90-day written guarantee.";

type Spec = {
  slug: string;
  kind: "city" | "state";
  name: string;
  region: string;
  stateName: string;
  /** Area the business counts cover, e.g. "Los Angeles County". */
  area: string;
  tz: string;
  titleName?: string;
  descFor: string;
  keywords: string[];
  intro: string;
  marketIntro: string;
  sectors: [SectorKey, SectorKey];
  whoFor: string;
  services: ServiceKey[];
  serviceText?: Partial<Record<ServiceKey, string>>;
  proof: ProofKey[];
  /** Proof keys that ran in this city or state. */
  local?: ProofKey[];
  pricingNote: string;
  areaFaq: LocationFaq;
  extraFaqs: LocationFaq[];
  nearby: string;
  parent: { name: string; href: string };
  siblings: { name: string; href: string }[];
  children?: { name: string; href: string }[];
  industries: { name: string; href: string }[];
};

function build(s: Spec): LocationPage {
  const d = D[s.slug];
  const isState = s.kind === "state";
  const [pop, base] = d.pop;
  const change = pop >= base ? `up from ${n(base)}` : `down from ${n(base)}`;
  const place = isState ? s.name : `the city of ${s.name}`;
  const facts: LocationFact[] = [
    { value: n(pop), label: `people living in ${place} (July 2024 estimate), ${change} at the 2020 census base`, source: isState ? POPST_SRC : POP_SRC, sourceUrl: POP_URL },
    { value: n(d.est), label: `business establishments in ${s.area} in 2022`, source: isState ? CBPST_SRC : CBP_SRC, sourceUrl: isState ? CBPST_URL : CBP_URL },
    { value: n(d.emp), label: `paid employees at those establishments in 2022`, source: isState ? CBPST_SRC : CBP_SRC, sourceUrl: isState ? CBPST_URL : CBP_URL },
    ...s.sectors.map((k) => ({ value: n(d[k]), label: `${SECTOR[k]} in ${s.area} in 2022`, source: isState ? CBPST_SRC : CBP_SRC, sourceUrl: isState ? CBPST_URL : CBP_URL })),
  ];
  const localKeys = s.local ?? [];
  const proof: LocationProof[] = s.proof.map((k) => ({ ...P[k], local: localKeys.includes(k) }));
  const first = P[s.proof[0]];
  const hasLocal = localKeys.length > 0;
  const proofIntro = hasLocal
    ? `We have published results from ${isState ? s.name : s.stateName}, shown first; the other examples are national campaigns run with the same system:`
    : `We have not published a case study from ${s.name} yet, so these are national results from the same system: ads, qualifying questions, contact within minutes and booked appointments. Your strategy call covers what to expect in ${s.name} before any spend.`;
  const titleName = s.titleName ?? (isState ? s.name : `${s.name}, ${s.region}`);
  const long = `Lead Generation Agency in ${titleName} | QualifiedLeadsX`;
  const title = long.length <= 60 ? long : `Lead Generation Agency in ${titleName} | QLX`;
  const descBase = `Lead generation agency in ${titleName.replace(/, [A-Z]{2}$/, "")} for ${s.descFor}: qualified leads and booked sales appointments.`;
  const description = `${descBase} Book a call.`.length <= 155 ? `${descBase} Book a call.` : descBase;
  const faqs: LocationFaq[] = [
    {
      q: `How much does a lead generation agency cost in ${s.name}?`,
      a: `Expect a monthly management fee plus your own ad spend. Our fee is custom quoted after a strategy call. For reference, one published campaign reads: ${first.headline.charAt(0).toLowerCase() + first.headline.slice(1)} (${first.detail.replace(/\.$/, "")}).`,
    },
    hasLocal
      ? { q: `Do you have results from ${isState ? s.name : s.stateName}?`, a: `Yes. ${P[localKeys[0]].headline}: ${P[localKeys[0]].detail}` }
      : { q: `Do you have results from ${s.name}?`, a: `Not published yet. The results on this page are national campaigns that used the same system, and they are labelled that way. We start with a small test budget so you see real ${s.name} costs before scaling.` },
    s.areaFaq,
    ...s.extraFaqs,
    {
      q: `Do you need an office in ${s.name} to run campaigns here?`,
      a: `No. Campaigns are run remotely and targeted by ZIP code, county or radius. Appointments are booked in your ${s.tz} calendar, and reporting calls are held online.`,
    },
    {
      q: `Are the leads exclusive?`,
      a: `Yes. The campaign runs in an ad account in your name, and every lead and booked appointment goes only to your business. Nothing is resold to another company in ${s.name}.`,
    },
  ];
  return {
    slug: s.slug,
    kind: s.kind,
    name: s.name,
    region: s.region,
    stateName: s.stateName,
    title,
    description,
    h1: `Lead Generation Agency in ${s.titleName ?? s.name}`,
    keywords: s.keywords,
    intro: s.intro,
    marketIntro: s.marketIntro,
    facts,
    proofIntro,
    proof,
    servicesIntro: `What ${s.name} businesses usually hire us for:`,
    whoFor: s.whoFor,
    services: s.services.map((k) => ({ ...S[k], text: s.serviceText?.[k] ?? S[k].text })),
    pricing: `${PRICE_BASE} ${s.pricingNote}`,
    faqs,
    nearby: s.nearby,
    parent: s.parent,
    siblings: s.siblings,
    children: s.children,
    industries: s.industries,
  };
}

const CA = { name: "Lead generation agency in California", href: L("california") };
const TX = { name: "Lead generation agency in Texas", href: L("texas") };
const FL = { name: "Lead generation agency in Florida", href: L("florida") };
const AZ = { name: "Lead generation agency in Arizona", href: L("arizona") };
const NC = { name: "Lead generation agency in North Carolina", href: L("north-carolina") };

const specs: Spec[] = [
  /* ------------------------------- California ------------------------------- */
  {
    slug: "los-angeles-ca", kind: "city", name: "Los Angeles", region: "CA", stateName: "California", area: "Los Angeles County", tz: "Pacific Time",
    descFor: "med spas, real estate, coaching and B2B firms",
    keywords: ["lead generation agency los angeles", "lead generation los angeles", "lead generation companies in los angeles", "b2b lead generation los angeles"],
    intro: "QualifiedLeadsX is a done-for-you lead generation agency for Los Angeles businesses that sell on a call or a consultation: med spas and aesthetics clinics, real estate teams, coaches and consultants, and B2B service firms from the Westside to the Valley. We run the Meta ads, ask your qualifying questions in the form, contact every lead within minutes and book qualified prospects into your calendar. Published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "Los Angeles County is the largest county business market in the United States by number of establishments. The size cuts both ways: the audience is huge, and so is the number of firms chasing the same buyer. The official figures:",
    sectors: ["professional", "health"],
    whoFor: "Los Angeles is not one market. A med spa in Beverly Hills, a remodeler in the San Fernando Valley and a consultancy in Santa Monica need different ads, different questions and different radius targeting. With more than 42,000 professional service firms and more than 37,000 health care establishments in the county, generic ads get ignored. We build the campaign around one offer and one service area, qualify on budget and timing inside the form, and follow up within minutes so your team speaks to the lead first. If you serve only the Westside, or only Long Beach and the South Bay, the ads run only there.",
    services: ["medSpas", "realEstate", "coaches", "b2b"],
    proof: ["nycMedSpa", "luxuryRE", "nyRemodel"],
    pricingNote: "In Los Angeles, ad costs are usually above the national average, so we judge campaigns on cost per booked appointment and cost per client, not cost per click.",
    areaFaq: { q: "Can you target only part of Los Angeles?", a: "Yes. Ads can be limited to the ZIP codes, cities or radius you serve, for example the Westside only, the San Fernando Valley, the South Bay or Pasadena and the San Gabriel Valley. Each area can have its own ad set so you see cost per appointment by area." },
    extraFaqs: [
      { q: "Is Los Angeles too competitive for paid lead generation?", a: "It is competitive, not closed. Los Angeles County had 304,305 business establishments in 2022, so shared leads are contacted by several firms at once. Exclusive leads from your own ad account, qualified in the form and called within minutes, are how smaller firms win here." },
      { q: "Can you run Spanish-language campaigns in Los Angeles?", a: "Yes, if your team can serve Spanish-speaking clients. You approve the copy, and the qualifying questions and follow-up messages are written in the same language as the ad." },
    ],
    nearby: "Santa Monica, Beverly Hills, Pasadena, Glendale, Burbank, Long Beach, Torrance, the San Fernando Valley and the rest of Los Angeles County, plus Orange County to the south.",
    parent: CA, siblings: [], industries: [{ name: "Med spas", href: "/for/med-spas" }, { name: "Coaches", href: "/for/coaches" }],
  },
  {
    slug: "san-diego-ca", kind: "city", name: "San Diego", region: "CA", stateName: "California", area: "San Diego County", tz: "Pacific Time",
    descFor: "solar, home service, medical and professional firms",
    keywords: ["lead generation agency san diego", "lead generation san diego", "lead generation companies san diego"],
    intro: "QualifiedLeadsX runs lead generation for San Diego businesses that close on a call or an in-home visit: solar and home improvement companies, HVAC contractors, medical and aesthetics practices, and professional service firms across the county. We build the Meta ads, qualify every lead with your questions, follow up within minutes and book qualified prospects into your calendar. Published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "The city of San Diego has grown since the 2020 census, and San Diego County counts more than 92,000 business establishments. The official figures:",
    sectors: ["construction", "professional"],
    whoFor: "San Diego County has 8,171 construction businesses and more than 16,000 professional service firms, which shapes who contacts us: contractors and solar installers who want booked site visits with homeowners, and consultancies and specialist practices that want qualified calls. Homeowner campaigns are usually targeted by city and ZIP code, from Chula Vista and the South Bay up to Carlsbad and Oceanside, because drive time decides whether an estimate is worth attending. Every lead is verified and exclusive to your business.",
    services: ["solar", "home", "hvac", "medical"],
    proof: ["txSolar", "nyRemodel", "flHvac"],
    pricingNote: "For homeowner offers in San Diego, we report cost per booked visit and cost per sold job, so you can compare the campaign with your other lead sources.",
    areaFaq: { q: "Do you cover North County and the South Bay?", a: "Yes. Campaigns can target the city of San Diego only or any mix of Chula Vista, National City, La Mesa, El Cajon, Escondido, Carlsbad, Oceanside and the rest of San Diego County, with a separate ad set for each area." },
    extraFaqs: [
      { q: "Do you generate solar leads in San Diego?", a: "Yes. Homeowners answer qualifying questions about ownership, roof and electric bill, confirm their phone number with a one-time passcode and are booked for an assessment. A published solar campaign in Texas produced 300 verified leads in 10 days at $14.71 each; San Diego costs are tested with a small budget first." },
    ],
    nearby: "Chula Vista, National City, La Mesa, El Cajon, Poway, Escondido, Carlsbad, Oceanside, Encinitas and the rest of San Diego County.",
    parent: CA, siblings: [], industries: [{ name: "Solar companies", href: "/for/solar-companies" }, { name: "Home improvement", href: "/for/home-improvement" }],
  },
  {
    slug: "san-francisco-ca", kind: "city", name: "San Francisco", region: "CA", stateName: "California", area: "San Francisco County", tz: "Pacific Time",
    descFor: "SaaS, consulting, finance and B2B service firms",
    keywords: ["lead generation agency san francisco", "b2b lead generation san francisco", "lead generation companies san francisco"],
    intro: "QualifiedLeadsX is a lead generation agency for San Francisco and Bay Area companies that sell through a sales call or a demo: software and SaaS firms, consultancies, financial advisors and B2B service businesses. We run the ads, qualify every enquiry on company size, role and budget, respond within minutes and book qualified meetings into your team's calendar. Published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "San Francisco is a compact city and county with a business base weighted toward professional services and finance. The official figures:",
    sectors: ["professional", "finance"],
    whoFor: "San Francisco County has 7,303 professional, scientific and technical service firms and 2,293 finance and insurance offices in a city of about 830,000 people. Most of the companies we speak to here sell to other businesses, often nationally, and use the Bay Area as a base. For them the campaign is targeted by job role and company type, not by ZIP code. Local practices such as wealth advisors, clinics and home service firms are different: those campaigns are limited to the city, the Peninsula or the East Bay, wherever clients will actually travel from.",
    services: ["saas", "b2b", "finAdv", "consultants"],
    proof: ["nycMedSpa", "luxuryRE", "finalExpense"],
    pricingNote: "For B2B offers in San Francisco, we report cost per qualified meeting and cost per closed deal, because a low cost per lead means little if the lead is not a decision maker.",
    areaFaq: { q: "Do you cover the wider Bay Area?", a: "Yes. Campaigns can run in San Francisco only or across Oakland, Berkeley, San Mateo, Palo Alto, San Jose and Marin County. B2B campaigns that sell nationally are targeted by role and company type instead of location." },
    extraFaqs: [
      { q: "Do you work with SaaS companies in San Francisco?", a: "Yes. Demo requests are qualified on company size, role and current tools before they reach your sales team, so account executives spend their time on buyers rather than students and vendors." },
    ],
    nearby: "Oakland, Berkeley, Daly City, San Mateo, Palo Alto, San Jose, Marin County and the rest of the Bay Area.",
    parent: CA, siblings: [], industries: [{ name: "SaaS", href: "/for/saas" }, { name: "Consultants", href: "/for/consultants" }],
  },

  /* ---------------------------------- Texas ---------------------------------- */
  {
    slug: "austin-tx", kind: "city", name: "Austin", region: "TX", stateName: "Texas", area: "Travis County", tz: "Central Time",
    descFor: "software, real estate, solar and home service firms",
    keywords: ["lead generation agency austin", "lead generation austin tx", "b2b lead generation austin"],
    intro: "QualifiedLeadsX runs lead generation for Austin businesses that close on a call or a visit: software and B2B service firms, real estate investors and agents, solar installers and home service companies across Travis County and the wider metro. We build the Meta ads, qualify each lead with your questions, follow up within minutes and book qualified prospects into your calendar. Several of our published campaigns ran in Texas.",
    marketIntro: "Austin has grown by more than 30,000 people since the 2020 census base and is close to one million residents. The official figures:",
    sectors: ["professional", "realestate"],
    whoFor: "Travis County has 8,549 professional, scientific and technical service firms, more than any other sector we track, and 3,203 real estate businesses. That gives Austin two distinct kinds of client. Software, agency and consulting firms want qualified demos and discovery calls, usually from buyers outside Austin. Investors, agents, solar installers and remodelers want homeowners in specific suburbs such as Round Rock, Cedar Park or Pflugerville. Both use the same system; the targeting and the qualifying questions are what change.",
    services: ["saas", "reInvestors", "solar", "mortgage"],
    proof: ["txRealEstate", "txSolar", "txMortgage"], local: ["txRealEstate", "txSolar", "txMortgage"],
    pricingNote: "Published Texas campaigns have cost $14.71 to $23.97 per verified lead, depending on the offer.",
    areaFaq: { q: "Do you cover Round Rock, Cedar Park and the rest of the Austin metro?", a: "Yes. Campaigns can target Austin only or include Round Rock, Cedar Park, Georgetown, Pflugerville, Leander, Kyle and San Marcos, across Travis, Williamson and Hays counties." },
    extraFaqs: [
      { q: "Do you generate real estate investor leads in Austin?", a: "Yes. Motivated seller campaigns qualify on timeline, property condition and asking price. A published Texas real estate campaign produced 1,046 leads in one month at $22.34 each after a test month at $16.48." },
    ],
    nearby: "Round Rock, Cedar Park, Georgetown, Pflugerville, Leander, Lakeway, Kyle, Buda and San Marcos.",
    parent: TX, siblings: [], industries: [{ name: "SaaS", href: "/for/saas" }, { name: "Real estate investors", href: "/for/real-estate-investors" }],
  },
  {
    slug: "san-antonio-tx", kind: "city", name: "San Antonio", region: "TX", stateName: "Texas", area: "Bexar County", tz: "Central Time",
    descFor: "home service, insurance, mortgage and medical firms",
    keywords: ["lead generation agency san antonio", "lead generation san antonio", "lead generation companies san antonio"],
    intro: "QualifiedLeadsX is a lead generation agency for San Antonio businesses that sell on a call or an in-home visit: HVAC and remodeling companies, insurance agencies, mortgage brokers and medical practices in Bexar County. We run the ads, qualify every lead, follow up within minutes in English or Spanish copy you approve, and book qualified prospects into your calendar. Several of our published campaigns ran in Texas.",
    marketIntro: "San Antonio has added more than 90,000 people since the 2020 census base, the largest numeric gain of any US city in the Census Bureau estimates. The official figures:",
    sectors: ["health", "construction"],
    whoFor: "Bexar County has 5,392 health care and social assistance establishments and 2,972 construction businesses, and a population that keeps growing. The businesses we hear from most are HVAC and remodeling contractors who want booked estimates, insurance and mortgage offices that want verified leads instead of shared lists, and clinics offering elective treatments. Many serve bilingual households, so campaigns can run in English, Spanish or both, with the follow-up in the same language as the ad.",
    services: ["hvac", "home", "insurance", "mortgage"],
    proof: ["txRemodel", "txMortgage", "flHvac"], local: ["txRemodel", "txMortgage"],
    pricingNote: "Published Texas campaigns have cost $23.82 per remodeling lead and $23.97 per verified mortgage lead.",
    areaFaq: { q: "Do you cover New Braunfels and the Hill Country suburbs?", a: "Yes. Campaigns can target San Antonio only or include New Braunfels, Schertz, Cibolo, Boerne, Helotes and Converse, with a separate ad set per area." },
    extraFaqs: [
      { q: "Can you run Spanish-language ads in San Antonio?", a: "Yes, if your team can serve Spanish-speaking clients. You approve the copy, and the form questions and follow-up messages match the language of the ad." },
    ],
    nearby: "Alamo Heights, Leon Valley, Converse, Schertz, Cibolo, Helotes, Boerne and New Braunfels.",
    parent: TX, siblings: [], industries: [{ name: "HVAC", href: "/for/hvac" }, { name: "Insurance agents", href: "/for/insurance-agencies" }],
  },

  /* --------------------------------- Florida --------------------------------- */
  {
    slug: "orlando-fl", kind: "city", name: "Orlando", region: "FL", stateName: "Florida", area: "Orange County", tz: "Eastern Time",
    descFor: "HVAC, home service, real estate and insurance firms",
    keywords: ["lead generation agency orlando", "lead generation orlando", "lead generation companies orlando fl"],
    intro: "QualifiedLeadsX runs lead generation for Orlando businesses that close on a call or a visit: HVAC and home service companies, real estate investors and agents, insurance agencies and med spas across Orange County and Central Florida. We build the Meta ads, qualify every lead, follow up within minutes and book qualified prospects into your calendar. Our published Florida HVAC campaign collected $65,872 net from $5,628 in ads.",
    marketIntro: "The city of Orlando is small compared with its metro: most customers live in Orange County and its neighbours. The city itself has grown by about 27,000 people since the 2020 census base. The official figures:",
    sectors: ["construction", "realestate"],
    whoFor: "Orange County has 4,273 construction businesses and 3,738 real estate businesses, and steady population growth keeps demand for housing, air conditioning and insurance high. Contractors usually want booked in-home visits in specific suburbs, while investors and agents want sellers and buyers qualified on timeline. Campaigns can cover Orlando only or reach across Orange, Seminole and Osceola counties, and every lead is exclusive to your business.",
    services: ["hvac", "home", "reInvestors", "insurance"],
    proof: ["flHvac", "finalExpense", "luxuryRE"], local: ["flHvac"],
    pricingNote: "The published Florida HVAC campaign booked 125 appointments at $45 each.",
    areaFaq: { q: "Do you cover Kissimmee, Winter Park and the rest of Central Florida?", a: "Yes. Campaigns can target Orlando only or include Winter Park, Kissimmee, Sanford, Lake Mary, Winter Garden, Apopka and Clermont, across Orange, Seminole, Osceola and Lake counties." },
    extraFaqs: [
      { q: "Do you generate HVAC leads in Orlando?", a: "Yes. Homeowners are qualified on system age, ownership and urgency and booked for an in-home visit. A Florida HVAC company collected $65,872 net from $5,628 in ads with this system." },
    ],
    nearby: "Winter Park, Kissimmee, Sanford, Lake Mary, Altamonte Springs, Winter Garden, Apopka and Clermont.",
    parent: FL, siblings: [], industries: [{ name: "HVAC", href: "/for/hvac" }, { name: "Real estate investors", href: "/for/real-estate-investors" }],
  },
  {
    slug: "jacksonville-fl", kind: "city", name: "Jacksonville", region: "FL", stateName: "Florida", area: "Duval County", tz: "Eastern Time",
    descFor: "insurance, mortgage, HVAC and home service firms",
    keywords: ["lead generation agency jacksonville", "lead generation jacksonville fl", "lead generation companies jacksonville"],
    intro: "QualifiedLeadsX is a lead generation agency for Jacksonville businesses that sell on a call or a visit: insurance agencies, mortgage brokers, HVAC companies and home service contractors across Duval County and Northeast Florida. We run the ads, qualify every lead with your questions, follow up within minutes and book qualified prospects into your calendar. Our published Florida HVAC campaign collected $65,872 net from $5,628 in ads.",
    marketIntro: "Jacksonville passed one million residents in the Census Bureau's July 2024 estimate, up by about 60,000 since the 2020 census base. The official figures:",
    sectors: ["finance", "construction"],
    whoFor: "Duval County has 1,598 finance and insurance offices and 3,099 construction businesses. Insurance and mortgage offices come to us when shared vendor leads stop converting; contractors come when referrals are not enough to fill the calendar. Jacksonville covers a very large area, so homeowner campaigns are normally split by side of town, with the Beaches, the Southside and Orange Park each in its own ad set. Every lead is exclusive and contacted within minutes.",
    services: ["insurance", "mortgage", "hvac", "home"],
    proof: ["flHvac", "finalExpense", "txMortgage"], local: ["flHvac"],
    pricingNote: "Published campaigns have delivered final expense leads at $7.79 and verified mortgage leads at $23.97.",
    areaFaq: { q: "Do you cover the Beaches, Orange Park and St. Augustine?", a: "Yes. Campaigns can target Jacksonville only or include Jacksonville Beach, Atlantic Beach, Orange Park, Fleming Island, Ponte Vedra and St. Augustine, across Duval, Clay and St. Johns counties." },
    extraFaqs: [
      { q: "Can you generate insurance leads for Jacksonville agents?", a: "Yes. Leads come from your own campaign, only in the states you are licensed in, and are qualified on age and coverage before a call is booked. A published campaign delivered 2,440 final expense leads in one month at $7.79 each." },
    ],
    nearby: "Jacksonville Beach, Atlantic Beach, Neptune Beach, Orange Park, Fleming Island, Ponte Vedra Beach and St. Augustine.",
    parent: FL, siblings: [], industries: [{ name: "Insurance agents", href: "/for/insurance-agencies" }, { name: "HVAC", href: "/for/hvac" }],
  },

  /* ------------------------------ Other US cities ------------------------------ */
  {
    slug: "phoenix-az", kind: "city", name: "Phoenix", region: "AZ", stateName: "Arizona", area: "Maricopa County", tz: "Mountain Standard Time",
    descFor: "HVAC, solar, real estate and insurance firms",
    keywords: ["lead generation agency phoenix", "lead generation phoenix az", "lead generation companies in phoenix"],
    intro: "QualifiedLeadsX runs lead generation for Phoenix businesses that close on a call or an in-home visit: HVAC and solar companies, real estate investors, insurance agencies and med spas across Maricopa County. We build the Meta ads, qualify every lead, follow up within minutes and book qualified prospects into your calendar. Published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "Phoenix is the fifth largest city in the United States by the July 2024 estimate and has added about 65,000 people since the 2020 census base. Maricopa County counts more than 107,000 business establishments. The official figures:",
    sectors: ["construction", "realestate"],
    whoFor: "Maricopa County has 9,311 construction businesses and 9,063 real estate businesses. Heat makes air conditioning a necessity, sun makes solar attractive, and growth keeps houses changing hands, so most of our Phoenix conversations are with HVAC companies, solar installers and investors. Homeowner campaigns are targeted by city across the Valley, from Scottsdale and Tempe to Glendale and Gilbert, and every lead is verified and exclusive to you.",
    services: ["hvac", "solar", "reInvestors", "insurance"],
    proof: ["njHvac", "txSolar", "txRealEstate"],
    pricingNote: "For reference, published campaigns have booked HVAC appointments at $13.97 and delivered verified solar leads at $14.71.",
    areaFaq: { q: "Do you cover Scottsdale, Mesa and the rest of the Valley?", a: "Yes. Campaigns can target Phoenix only or include Scottsdale, Tempe, Mesa, Chandler, Gilbert, Glendale, Peoria and Surprise, with a separate ad set per city." },
    extraFaqs: [
      { q: "Do you generate HVAC and solar leads in Phoenix?", a: "Yes. Homeowners answer questions about ownership, system age or electric bill, and are booked for an in-home visit. We have not published a Phoenix campaign yet, so costs are tested with a small budget before scaling." },
    ],
    nearby: "Scottsdale, Tempe, Mesa, Chandler, Gilbert, Glendale, Peoria, Surprise and Goodyear.",
    parent: AZ, siblings: [], industries: [{ name: "HVAC", href: "/for/hvac" }, { name: "Solar companies", href: "/for/solar-companies" }],
  },
  {
    slug: "charlotte-nc", kind: "city", name: "Charlotte", region: "NC", stateName: "North Carolina", area: "Mecklenburg County", tz: "Eastern Time",
    descFor: "financial, insurance, real estate and home service firms",
    keywords: ["lead generation agency charlotte", "lead generation charlotte nc", "b2b lead generation charlotte"],
    intro: "QualifiedLeadsX is a lead generation agency for Charlotte businesses that sell on a call or a consultation: financial advisors, insurance agencies, real estate teams and home service companies across Mecklenburg County. We run the ads, qualify every lead with your questions, follow up within minutes and book qualified prospects into your calendar. Published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "Charlotte has added almost 69,000 people since the 2020 census base. The official figures:",
    sectors: ["finance", "professional"],
    whoFor: "Mecklenburg County has 2,618 finance and insurance offices and 5,029 professional service firms, which is why advisors and insurance agencies make up a large share of the Charlotte businesses we speak to. Advisors need prospects above their asset minimum, so the survey asks about investable assets before any call is offered. Home service companies use the same system with different questions, and target by suburb across the state line into South Carolina where they are licensed to work.",
    services: ["finAdv", "insurance", "realEstate", "home"],
    proof: ["finalExpense", "luxuryRE", "nyRemodel"],
    pricingNote: "For advisors, we report cost per qualified meeting, meaning a prospect who met your asset minimum and attended.",
    areaFaq: { q: "Do you cover Concord, Gastonia and the South Carolina suburbs?", a: "Yes. Campaigns can target Charlotte only or include Concord, Huntersville, Matthews, Mooresville and Gastonia, plus Fort Mill and Rock Hill in South Carolina if you serve them." },
    extraFaqs: [
      { q: "Do you work with financial advisors in Charlotte?", a: "Yes. Educational ads lead to a short survey on assets, goals and timing, and only prospects above your minimum are offered a meeting. Compliance wording is approved by you before launch." },
    ],
    nearby: "Concord, Huntersville, Cornelius, Matthews, Mint Hill, Mooresville and Gastonia, plus Fort Mill and Rock Hill across the state line.",
    parent: NC, siblings: [], industries: [{ name: "Financial advisors", href: "/for/financial-advisors" }, { name: "Insurance agents", href: "/for/insurance-agencies" }],
  },
  {
    slug: "las-vegas-nv", kind: "city", name: "Las Vegas", region: "NV", stateName: "Nevada", area: "Clark County", tz: "Pacific Time",
    descFor: "real estate, solar, HVAC and med spa businesses",
    keywords: ["lead generation agency las vegas", "lead generation las vegas", "lead generation companies las vegas"],
    intro: "QualifiedLeadsX runs lead generation for Las Vegas businesses that close on a call or a visit: real estate investors and agents, solar and HVAC companies, and med spas across Clark County. We build the Meta ads, qualify every lead with your questions, follow up within minutes and book qualified prospects into your calendar. Published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "The city of Las Vegas has added about 33,000 people since the 2020 census base, and Clark County as a whole counts more than 53,000 business establishments. The official figures:",
    sectors: ["realestate", "health"],
    whoFor: "Clark County has 4,114 real estate businesses and 6,718 health care establishments. Much of the valley's housing sits outside the city limits, in Henderson, North Las Vegas, Summerlin and unincorporated areas such as Paradise and Spring Valley, so campaigns are planned for the county rather than the city boundary. Investors and agents want qualified sellers and buyers, solar and HVAC companies want homeowners booked for a visit, and aesthetics clinics want consultations that show up.",
    services: ["reInvestors", "solar", "hvac", "medSpas"],
    proof: ["luxuryRE", "txSolar", "nycMedSpa"],
    pricingNote: "For reference, a published luxury real estate campaign booked 10 buyer appointments in 24 hours for $172.90 in ads.",
    areaFaq: { q: "Do you cover Henderson, Summerlin and North Las Vegas?", a: "Yes. Campaigns can target the city of Las Vegas only or all of Clark County, including Henderson, North Las Vegas, Summerlin, Paradise, Spring Valley and Boulder City." },
    extraFaqs: [
      { q: "Do you generate med spa bookings in Las Vegas?", a: "Yes. Consultations are booked for a specific treatment, with reminders to protect the show rate. A New York med spa booked 453 appointments at $22.93 each with this system; Las Vegas costs are tested before scaling." },
    ],
    nearby: "Henderson, North Las Vegas, Summerlin, Paradise, Spring Valley, Enterprise and Boulder City.",
    parent: HUB, siblings: [], industries: [{ name: "Real estate investors", href: "/for/real-estate-investors" }, { name: "Med spas", href: "/for/med-spas" }],
  },
  {
    slug: "seattle-wa", kind: "city", name: "Seattle", region: "WA", stateName: "Washington", area: "King County", tz: "Pacific Time",
    descFor: "software, B2B, home service and medical firms",
    keywords: ["lead generation agency seattle", "b2b lead generation seattle", "lead generation companies seattle"],
    intro: "QualifiedLeadsX is a lead generation agency for Seattle businesses that sell through a call, a demo or an in-home visit: software and B2B service firms, remodelers and HVAC companies, and medical and aesthetics practices across King County. We run the ads, qualify every enquiry, follow up within minutes and book qualified prospects into your calendar. Published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "Seattle has added almost 44,000 people since the 2020 census base, and King County counts more than 70,000 business establishments. The official figures:",
    sectors: ["professional", "construction"],
    whoFor: "King County has 11,012 professional, scientific and technical service firms and 6,749 construction businesses. The first group, mostly software, consulting and agency firms, sells nationally and needs qualified demos and discovery calls. The second group works locally: remodelers, heat pump and HVAC installers and specialty contractors who need homeowners booked for an estimate in the neighbourhoods they serve, from Seattle itself to Bellevue, Kirkland and Renton.",
    services: ["saas", "b2b", "home", "hvac"],
    proof: ["nyRemodel", "njHvac", "nycMedSpa"],
    pricingNote: "For B2B offers we report cost per qualified meeting; for homeowner offers, cost per booked visit and cost per sold job.",
    areaFaq: { q: "Do you cover Bellevue, Tacoma and the Eastside?", a: "Yes. Campaigns can target Seattle only or include Bellevue, Redmond, Kirkland, Renton, Kent, Everett and Tacoma, across King, Snohomish and Pierce counties." },
    extraFaqs: [
      { q: "Do you run B2B lead generation for Seattle software companies?", a: "Yes. Enquiries are qualified on company size, role and current tools, and only matching prospects are booked for a demo. Campaigns that sell nationally are targeted by role rather than by location." },
    ],
    nearby: "Bellevue, Redmond, Kirkland, Renton, Kent, Shoreline, Everett and Tacoma.",
    parent: HUB, siblings: [], industries: [{ name: "SaaS", href: "/for/saas" }, { name: "Home improvement", href: "/for/home-improvement" }],
  },
  {
    slug: "boston-ma", kind: "city", name: "Boston", region: "MA", stateName: "Massachusetts", area: "Suffolk County", tz: "Eastern Time",
    descFor: "financial, consulting, medical and B2B firms",
    keywords: ["lead generation agency boston", "b2b lead generation boston", "lead generation companies boston"],
    intro: "QualifiedLeadsX runs lead generation for Boston businesses that sell on a call or a consultation: financial advisors, consultancies, medical and aesthetics practices and B2B service firms. We build the ads, qualify every enquiry with your questions, follow up within minutes and book qualified prospects into your calendar. Published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "Boston proper is one of the smaller big cities by area, and Suffolk County, which also includes Chelsea, Revere and Winthrop, is only the core of a much larger metro. The official figures:",
    sectors: ["finance", "professional"],
    whoFor: "Suffolk County has 1,839 finance and insurance offices and 3,464 professional service firms, and its establishments employ far more people than live in the city, which shows how many clients commute in. Advisors and consultancies here need prospects who meet a minimum, so qualification matters more than volume. Practices and home service firms usually target the suburbs their clients come from, inside Route 128 or out toward Worcester and the North and South Shore.",
    services: ["finAdv", "consultants", "medSpas", "b2b"],
    proof: ["nycMedSpa", "finalExpense", "luxuryRE"],
    pricingNote: "Boston ad costs are usually above the national average, so campaigns are judged on cost per qualified meeting and cost per client.",
    areaFaq: { q: "Do you cover Cambridge and Greater Boston?", a: "Yes. Campaigns can target Boston only or include Cambridge, Somerville, Brookline, Newton, Quincy, Waltham and the North and South Shore, with a separate ad set per area." },
    extraFaqs: [
      { q: "Do you work with consulting firms in Boston?", a: "Yes. Discovery calls are booked with owners and executives who match your minimum engagement size, using qualifying questions on company size, role and the problem they want solved." },
    ],
    nearby: "Cambridge, Somerville, Brookline, Newton, Quincy, Waltham, Chelsea and Revere.",
    parent: HUB, siblings: [], industries: [{ name: "Financial advisors", href: "/for/financial-advisors" }, { name: "Consultants", href: "/for/consultants" }],
  },
  {
    slug: "philadelphia-pa", kind: "city", name: "Philadelphia", region: "PA", stateName: "Pennsylvania", area: "Philadelphia County", tz: "Eastern Time",
    descFor: "medical, home service, insurance and B2B firms",
    keywords: ["lead generation agency philadelphia", "lead generation philadelphia", "lead generation companies philadelphia"],
    intro: "QualifiedLeadsX is a lead generation agency for Philadelphia businesses that sell on a call or a visit: medical and aesthetics practices, remodeling and HVAC companies, insurance agencies and B2B service firms. We run the ads, qualify every lead with your questions, follow up within minutes and book qualified prospects into your calendar. Published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "Philadelphia is a city and a county in one, with about 1.57 million residents. Health care is its largest sector by number of establishments among those we track. The official figures:",
    sectors: ["health", "professional"],
    whoFor: "Philadelphia County has 4,416 health care and social assistance establishments and 3,194 professional service firms. Clinics offering elective treatments want consultations that show up, not form fills. Contractors want homeowners booked for an estimate, often in the row-home neighbourhoods of the city or in the suburbs of Montgomery, Delaware and Bucks counties. Many firms also serve South Jersey across the river, and campaigns can include it where you are licensed.",
    services: ["medical", "medSpas", "home", "insurance"],
    proof: ["nycMedSpa", "njHvac", "nyRemodel"],
    pricingNote: "For reference, a published New Jersey HVAC campaign booked 140 appointments at $13.97 each.",
    areaFaq: { q: "Do you cover the Main Line, Bucks County and South Jersey?", a: "Yes. Campaigns can target Philadelphia only or include the Main Line, King of Prussia, Bucks, Montgomery and Delaware counties, and Cherry Hill and Camden County in New Jersey if you serve them." },
    extraFaqs: [
      { q: "Do you book consultations for Philadelphia clinics?", a: "Yes. Campaigns are built around one treatment and one location, patients answer screening questions in the form, and booked consultations get reminders. A New York med spa gained 247 paying clients from 453 booked appointments with this system." },
    ],
    nearby: "The Main Line, King of Prussia, Bucks County, Montgomery County, Delaware County, and Cherry Hill and Camden across the river.",
    parent: HUB, siblings: [], industries: [{ name: "Medical practices", href: "/for/medical-practices" }, { name: "Home improvement", href: "/for/home-improvement" }],
  },
  {
    slug: "nashville-tn", kind: "city", name: "Nashville", region: "TN", stateName: "Tennessee", area: "Davidson County", tz: "Central Time",
    descFor: "medical, real estate, home service and B2B firms",
    keywords: ["lead generation agency nashville", "lead generation nashville tn", "lead generation companies nashville"],
    intro: "QualifiedLeadsX runs lead generation for Nashville businesses that close on a call or a visit: medical and aesthetics practices, real estate investors and agents, home service companies and B2B firms across Davidson County and Middle Tennessee. We build the ads, qualify every lead, follow up within minutes and book qualified prospects into your calendar. Published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "Nashville and Davidson County share one metropolitan government, and the population has grown by about 15,000 since the 2020 census base. The official figures:",
    sectors: ["health", "realestate"],
    whoFor: "Davidson County has 2,324 health care and social assistance establishments and 1,289 real estate businesses. Clinics and med spas want booked consultations for specific treatments. Investors and agents want sellers and buyers qualified on timeline in a market where prices have moved quickly. Much of the growth is in the surrounding counties, so most campaigns include Franklin, Brentwood, Murfreesboro or Hendersonville as well as Nashville itself.",
    services: ["medSpas", "reInvestors", "home", "appt"],
    proof: ["nycMedSpa", "txRealEstate", "nyRemodel"],
    pricingNote: "For reference, a published med spa campaign paid $22.93 per booked appointment.",
    areaFaq: { q: "Do you cover Franklin, Brentwood and Murfreesboro?", a: "Yes. Campaigns can target Nashville only or include Franklin, Brentwood, Murfreesboro, Hendersonville, Mount Juliet and Smyrna, across Davidson, Williamson, Rutherford and Sumner counties." },
    extraFaqs: [
      { q: "Do you generate real estate leads in Nashville?", a: "Yes. Seller campaigns qualify on timeline, condition and price, and buyer campaigns on budget and financing. We have not published a Nashville campaign yet, so costs are tested with a small budget first." },
    ],
    nearby: "Franklin, Brentwood, Murfreesboro, Hendersonville, Mount Juliet, Smyrna and Gallatin.",
    parent: HUB, siblings: [], industries: [{ name: "Med spas", href: "/for/med-spas" }, { name: "Real estate investors", href: "/for/real-estate-investors" }],
  },
  {
    slug: "washington-dc", kind: "city", name: "Washington", region: "DC", stateName: "District of Columbia", area: "the District of Columbia", tz: "Eastern Time",
    titleName: "Washington, DC",
    descFor: "consulting, B2B, financial and professional firms",
    keywords: ["lead generation agency washington dc", "b2b lead generation washington dc", "lead generation companies dc"],
    intro: "QualifiedLeadsX is a lead generation agency for Washington, DC businesses that sell on a call or a consultation: consultancies, B2B service firms, financial advisors and private practices in the District, Northern Virginia and suburban Maryland. We run the ads, qualify every enquiry with your questions, follow up within minutes and book qualified prospects into your calendar. Published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "The District has about 700,000 residents, but its business base is dominated by professional services to a degree few cities match. The official figures:",
    sectors: ["professional", "finance"],
    whoFor: "The District has 5,703 professional, scientific and technical service firms out of 23,874 establishments, close to one in four. Consultancies and B2B firms here usually sell to organisations rather than consumers, so campaigns are targeted by role and sector and qualified on budget and authority. Advisors, clinics and home service firms are different: their clients live across the wider region, in Arlington, Alexandria, Bethesda and Silver Spring, and targeting follows where clients live rather than the District line.",
    services: ["consultants", "b2b", "finAdv", "appt"],
    proof: ["nycMedSpa", "finalExpense", "luxuryRE"],
    pricingNote: "For B2B and consulting offers we report cost per qualified meeting and cost per signed engagement.",
    areaFaq: { q: "Do you cover Northern Virginia and Maryland?", a: "Yes. Campaigns can target the District only or include Arlington, Alexandria, Tysons, Reston, Bethesda, Silver Spring and Rockville, with a separate ad set for each state you are licensed in." },
    extraFaqs: [
      { q: "Do you work with consulting firms in Washington, DC?", a: "Yes. Discovery calls are booked with decision makers who match your minimum engagement size. Qualifying questions cover organisation type, role, budget and timing before any call is offered." },
    ],
    nearby: "Arlington, Alexandria, Tysons, Reston and Fairfax in Virginia, and Bethesda, Silver Spring and Rockville in Maryland.",
    parent: HUB, siblings: [], industries: [{ name: "Consultants", href: "/for/consultants" }, { name: "Financial advisors", href: "/for/financial-advisors" }],
  },

  /* ---------------------------------- States ---------------------------------- */
  {
    slug: "california", kind: "state", name: "California", region: "California", stateName: "California", area: "California", tz: "Pacific Time",
    descFor: "med spa, solar, real estate, coaching and B2B businesses",
    keywords: ["lead generation agency california", "lead generation companies in california", "b2b lead generation california"],
    intro: "QualifiedLeadsX is a lead generation agency for California service businesses: med spas, solar and home improvement companies, real estate teams, coaches and B2B firms from San Diego to the Bay Area. We run the ads, qualify every lead, follow up within minutes and book qualified people into your calendar. Pricing is a custom management fee plus ad spend, and published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "California is the largest state market in the country, with more than one million business establishments. The official state figures:",
    sectors: ["professional", "health"],
    whoFor: "California has 142,540 professional, scientific and technical service firms and 127,019 health care establishments, more than any other state. No single campaign covers it sensibly: Los Angeles, San Diego, the Bay Area, Sacramento and the Central Valley differ in cost, language and what buyers expect. We plan by metro, with separate ad sets and often separate offers, and report cost per booked appointment for each. Start with the Los Angeles, San Diego or San Francisco page if you are based there.",
    services: ["medSpas", "solar", "coaches", "b2b"],
    proof: ["nycMedSpa", "txSolar", "luxuryRE"],
    pricingNote: "California ad costs vary widely by metro, which is why reporting is split by area.",
    areaFaq: { q: "Which California cities do you work in?", a: "All of them. We have dedicated pages for Los Angeles, San Diego and San Francisco, and campaigns can target any California city, county or ZIP code, including Sacramento, San Jose, Fresno, Orange County and the Inland Empire." },
    extraFaqs: [
      { q: "Can one campaign cover several California metros?", a: "Yes. One account can run separate ad sets for each metro, so you see cost per appointment in Los Angeles, San Diego and the Bay Area side by side and move budget to the area that performs." },
    ],
    nearby: "Los Angeles, San Diego, San Francisco, San Jose, Sacramento, Fresno, Orange County and the Inland Empire.",
    parent: HUB, siblings: [{ name: "Texas", href: L("texas") }, { name: "Florida", href: L("florida") }, { name: "Arizona", href: L("arizona") }],
    children: [{ name: "Los Angeles", href: L("los-angeles-ca") }, { name: "San Diego", href: L("san-diego-ca") }, { name: "San Francisco", href: L("san-francisco-ca") }],
    industries: [{ name: "Med spas", href: "/for/med-spas" }, { name: "Solar companies", href: "/for/solar-companies" }],
  },
  {
    slug: "new-york", kind: "state", name: "New York State", region: "New York", stateName: "New York", area: "New York State", tz: "Eastern Time",
    titleName: "New York State",
    descFor: "med spa, home improvement, financial and B2B businesses",
    keywords: ["lead generation agency new york state", "lead generation companies in new york", "lead generation long island"],
    intro: "QualifiedLeadsX is a lead generation agency for New York State service businesses: med spas, remodeling companies, financial advisors and B2B firms from New York City and Long Island to Albany, Rochester and Buffalo. We run the ads, qualify every lead, follow up within minutes and book qualified people into your calendar. Two of our published campaigns ran in New York.",
    marketIntro: "New York State has more than 540,000 business establishments. The official state figures:",
    sectors: ["health", "professional"],
    whoFor: "New York State has 59,805 health care establishments and 61,831 professional service firms. Downstate and upstate behave like different markets: ad costs in New York City and Long Island are higher and buyers are contacted by more firms, while Albany, Syracuse, Rochester and Buffalo are less crowded and often cheaper per lead. Campaigns are planned for the region you serve, and the New York City page covers the five boroughs in more detail.",
    services: ["medSpas", "home", "finAdv", "b2b"],
    proof: ["nycMedSpa", "nyRemodel", "finalExpense"], local: ["nycMedSpa", "nyRemodel"],
    pricingNote: "Published New York campaigns paid $22.93 per med spa appointment and $4.81 per remodeling appointment.",
    areaFaq: { q: "Which parts of New York State do you cover?", a: "All of it. We have a dedicated New York City page, and campaigns can target Long Island, Westchester, the Hudson Valley, Albany, Syracuse, Rochester, Buffalo or any county or ZIP code you serve." },
    extraFaqs: [
      { q: "Is lead generation cheaper upstate than in New York City?", a: "Often, because fewer advertisers compete for the same audience, but it depends on the offer. We run separate ad sets for each region so you can see the real cost per appointment in each instead of an average." },
    ],
    nearby: "New York City, Long Island, Westchester, the Hudson Valley, Albany, Syracuse, Rochester and Buffalo.",
    parent: HUB, siblings: [{ name: "California", href: L("california") }, { name: "Florida", href: L("florida") }, { name: "Illinois", href: L("illinois") }],
    children: [{ name: "New York City", href: L("new-york-ny") }],
    industries: [{ name: "Med spas", href: "/for/med-spas" }, { name: "Home improvement", href: "/for/home-improvement" }],
  },
  {
    slug: "illinois", kind: "state", name: "Illinois", region: "Illinois", stateName: "Illinois", area: "Illinois", tz: "Central Time",
    descFor: "insurance, financial, home service and B2B businesses",
    keywords: ["lead generation agency illinois", "lead generation companies in illinois"],
    intro: "QualifiedLeadsX is a lead generation agency for Illinois service businesses: insurance agencies, financial advisors, home service companies and B2B firms in Chicago, the collar counties and downstate. We run the ads, qualify every lead, follow up within minutes and book qualified people into your calendar. Pricing is a custom management fee plus ad spend, and published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "Illinois has more than 322,000 business establishments and a finance and insurance sector that is large for its population. The official state figures:",
    sectors: ["finance", "professional"],
    whoFor: "Illinois has 19,709 finance and insurance offices and 38,012 professional service firms. Most of that sits in Chicago and its suburbs, in Cook, DuPage, Lake, Will and Kane counties, where campaigns are targeted by suburb. Downstate markets such as Springfield, Peoria, Rockford and Champaign are smaller and usually run as one regional campaign. The Chicago page covers the city in more detail.",
    services: ["insurance", "finAdv", "home", "b2b"],
    proof: ["finalExpense", "nyRemodel", "njHvac"],
    pricingNote: "For reference, a published insurance campaign delivered final expense leads at $7.79 each.",
    areaFaq: { q: "Which Illinois cities do you work in?", a: "All of them. We have a dedicated Chicago page, and campaigns can target Naperville, Aurora, Joliet, Schaumburg, Rockford, Peoria, Springfield or any county or ZIP code you serve." },
    extraFaqs: [
      { q: "Can you generate insurance leads for Illinois agents?", a: "Yes. Leads come from your own campaign, only in the states you are licensed in, and are qualified on age and coverage before a call is booked. They are exclusive to your agency." },
    ],
    nearby: "Chicago, Naperville, Aurora, Joliet, Schaumburg, Rockford, Peoria and Springfield.",
    parent: HUB, siblings: [{ name: "New York State", href: L("new-york") }, { name: "Georgia", href: L("georgia") }, { name: "Colorado", href: L("colorado") }],
    children: [{ name: "Chicago", href: L("chicago-il") }],
    industries: [{ name: "Insurance agents", href: "/for/insurance-agencies" }, { name: "Financial advisors", href: "/for/financial-advisors" }],
  },
  {
    slug: "georgia", kind: "state", name: "Georgia", region: "Georgia", stateName: "Georgia", area: "Georgia", tz: "Eastern Time",
    descFor: "home service, real estate, insurance and B2B businesses",
    keywords: ["lead generation agency georgia", "lead generation companies in georgia"],
    intro: "QualifiedLeadsX is a lead generation agency for Georgia service businesses: HVAC and home improvement companies, real estate investors, insurance agencies and B2B firms in metro Atlanta, Savannah, Augusta and the rest of the state. We run the ads, qualify every lead, follow up within minutes and book qualified people into your calendar. Published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "Georgia has added more than 460,000 people since the 2020 census base. The official state figures:",
    sectors: ["construction", "realestate"],
    whoFor: "Georgia has 21,664 construction businesses and 15,158 real estate businesses, and a population that keeps growing. That growth drives demand for housing, air conditioning and insurance, which is where most of our Georgia enquiries come from. Metro Atlanta campaigns are split by county, because Fulton, Cobb, Gwinnett and DeKalb behave differently, while Savannah, Augusta, Columbus and Macon each run as their own area. The Atlanta page covers the metro in more detail.",
    services: ["hvac", "home", "reInvestors", "insurance"],
    proof: ["flHvac", "txRealEstate", "finalExpense"],
    pricingNote: "For reference, published campaigns booked HVAC appointments at $13.97 to $45 each.",
    areaFaq: { q: "Which Georgia cities do you work in?", a: "All of them. We have a dedicated Atlanta page, and campaigns can target Marietta, Alpharetta, Savannah, Augusta, Columbus, Macon, Athens or any county or ZIP code you serve." },
    extraFaqs: [
      { q: "Do you generate HVAC leads in Georgia?", a: "Yes. Homeowners are qualified on system age, ownership and urgency and booked for an in-home visit. We have not published a Georgia campaign yet; a Florida HVAC company collected $65,872 net from $5,628 in ads with the same system." },
    ],
    nearby: "Atlanta, Marietta, Alpharetta, Sandy Springs, Savannah, Augusta, Columbus, Macon and Athens.",
    parent: HUB, siblings: [{ name: "Florida", href: L("florida") }, { name: "North Carolina", href: L("north-carolina") }, { name: "Texas", href: L("texas") }],
    children: [{ name: "Atlanta", href: L("atlanta-ga") }],
    industries: [{ name: "HVAC", href: "/for/hvac" }, { name: "Real estate investors", href: "/for/real-estate-investors" }],
  },
  {
    slug: "colorado", kind: "state", name: "Colorado", region: "Colorado", stateName: "Colorado", area: "Colorado", tz: "Mountain Time",
    descFor: "home service, solar, real estate and B2B businesses",
    keywords: ["lead generation agency colorado", "lead generation companies in colorado"],
    intro: "QualifiedLeadsX is a lead generation agency for Colorado service businesses: remodeling, HVAC and solar companies, real estate teams, and software and consulting firms along the Front Range. We run the ads, qualify every lead, follow up within minutes and book qualified people into your calendar. Published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "Colorado has added more than 180,000 people since the 2020 census base. The official state figures:",
    sectors: ["construction", "professional"],
    whoFor: "Colorado has 20,453 construction businesses and 28,086 professional, scientific and technical service firms, both high for a state of under six million people. Most of the population lives along the Front Range, from Fort Collins through Denver and Aurora to Colorado Springs, so campaigns are usually planned by city along that corridor. Contractors target homeowners by suburb; software and consulting firms target by role and sell beyond the state. The Denver page covers the metro in more detail.",
    services: ["home", "solar", "hvac", "saas"],
    proof: ["nyRemodel", "txSolar", "njHvac"],
    pricingNote: "For reference, a published remodeling campaign booked appointments at $4.81 and a solar campaign delivered verified leads at $14.71.",
    areaFaq: { q: "Which Colorado cities do you work in?", a: "All of them. We have a dedicated Denver page, and campaigns can target Colorado Springs, Aurora, Fort Collins, Boulder, Lakewood, Pueblo, Grand Junction or any county or ZIP code you serve." },
    extraFaqs: [
      { q: "Do you generate home improvement leads in Colorado?", a: "Yes. Homeowners answer questions about the project, ownership and timing and are booked for an in-home estimate. We have not published a Colorado campaign yet, so costs are tested with a small budget before scaling." },
    ],
    nearby: "Denver, Aurora, Lakewood, Boulder, Fort Collins, Colorado Springs, Pueblo and Grand Junction.",
    parent: HUB, siblings: [{ name: "Arizona", href: L("arizona") }, { name: "Texas", href: L("texas") }, { name: "California", href: L("california") }],
    children: [{ name: "Denver", href: L("denver-co") }],
    industries: [{ name: "Home improvement", href: "/for/home-improvement" }, { name: "Solar companies", href: "/for/solar-companies" }],
  },
  {
    slug: "arizona", kind: "state", name: "Arizona", region: "Arizona", stateName: "Arizona", area: "Arizona", tz: "Mountain Standard Time",
    descFor: "HVAC, solar, real estate and insurance businesses",
    keywords: ["lead generation agency arizona", "lead generation companies in arizona"],
    intro: "QualifiedLeadsX is a lead generation agency for Arizona service businesses: HVAC and solar companies, real estate investors, insurance agencies and med spas in Phoenix, Tucson and the rest of the state. We run the ads, qualify every lead, follow up within minutes and book qualified people into your calendar. Published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "Arizona has added more than 420,000 people since the 2020 census base, the fifth largest gain of any state. The official state figures:",
    sectors: ["health", "construction"],
    whoFor: "Arizona has 21,543 health care establishments and 14,928 construction businesses. Two thirds of the state's businesses are in Maricopa County, so most campaigns start in the Phoenix area and are split by city across the Valley. Tucson, Flagstaff, Prescott and Yuma run as separate areas with their own ad sets. Arizona does not observe daylight saving time, and appointment reminders are sent in local time all year. The Phoenix page covers the Valley in more detail.",
    services: ["hvac", "solar", "reInvestors", "medSpas"],
    proof: ["njHvac", "txSolar", "luxuryRE"],
    pricingNote: "For reference, published campaigns booked HVAC appointments at $13.97 and delivered verified solar leads at $14.71.",
    areaFaq: { q: "Which Arizona cities do you work in?", a: "All of them. We have a dedicated Phoenix page, and campaigns can target Tucson, Mesa, Chandler, Scottsdale, Gilbert, Flagstaff, Prescott, Yuma or any county or ZIP code you serve." },
    extraFaqs: [
      { q: "Do you generate solar leads in Arizona?", a: "Yes. Homeowners answer questions about ownership, roof and electric bill, confirm their number with a one-time passcode and are booked for an assessment. We have not published an Arizona campaign yet; a Texas solar campaign delivered 300 verified leads in 10 days at $14.71 each." },
    ],
    nearby: "Phoenix, Tucson, Mesa, Chandler, Scottsdale, Gilbert, Glendale, Flagstaff and Yuma.",
    parent: HUB, siblings: [{ name: "California", href: L("california") }, { name: "Colorado", href: L("colorado") }, { name: "Texas", href: L("texas") }],
    children: [{ name: "Phoenix", href: L("phoenix-az") }],
    industries: [{ name: "HVAC", href: "/for/hvac" }, { name: "Solar companies", href: "/for/solar-companies" }],
  },
  {
    slug: "north-carolina", kind: "state", name: "North Carolina", region: "North Carolina", stateName: "North Carolina", area: "North Carolina", tz: "Eastern Time",
    descFor: "financial, home service, real estate and insurance firms",
    keywords: ["lead generation agency north carolina", "lead generation companies in north carolina"],
    intro: "QualifiedLeadsX is a lead generation agency for North Carolina service businesses: financial advisors, insurance agencies, home improvement companies and real estate teams in Charlotte, the Triangle, the Triad and the coast. We run the ads, qualify every lead, follow up within minutes and book qualified people into your calendar. Published campaigns have booked appointments from $4.81 to $45 each.",
    marketIntro: "North Carolina has added more than 600,000 people since the 2020 census base. The official state figures:",
    sectors: ["construction", "finance"],
    whoFor: "North Carolina has 27,508 construction businesses, more than neighbouring Georgia, and 13,899 finance and insurance offices. The state has several separate metros rather than one dominant city: Charlotte, Raleigh and Durham, Greensboro and Winston-Salem, Asheville and Wilmington. Each runs as its own area with its own ad set and its own cost per appointment. Contractors target by county; advisors and insurance agencies qualify on assets, age or coverage before a call is booked. The Charlotte page covers that metro in more detail.",
    services: ["home", "finAdv", "insurance", "realEstate"],
    proof: ["nyRemodel", "finalExpense", "luxuryRE"],
    pricingNote: "For reference, a published remodeling campaign booked appointments at $4.81 and an insurance campaign delivered leads at $7.79.",
    areaFaq: { q: "Which North Carolina cities do you work in?", a: "All of them. We have a dedicated Charlotte page, and campaigns can target Raleigh, Durham, Cary, Greensboro, Winston-Salem, Fayetteville, Asheville, Wilmington or any county or ZIP code you serve." },
    extraFaqs: [
      { q: "Can one campaign cover Charlotte and the Triangle?", a: "Yes. One account can run separate ad sets for Charlotte, Raleigh and Durham and the Triad, so you see cost per appointment in each metro and can move budget to the one that performs." },
    ],
    nearby: "Charlotte, Raleigh, Durham, Cary, Greensboro, Winston-Salem, Fayetteville, Asheville and Wilmington.",
    parent: HUB, siblings: [{ name: "Georgia", href: L("georgia") }, { name: "Florida", href: L("florida") }, { name: "New York State", href: L("new-york") }],
    children: [{ name: "Charlotte", href: L("charlotte-nc") }],
    industries: [{ name: "Financial advisors", href: "/for/financial-advisors" }, { name: "Home improvement", href: "/for/home-improvement" }],
  },
];

export const usPages2: LocationPage[] = specs.map(build);
