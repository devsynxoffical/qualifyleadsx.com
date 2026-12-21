import { caseStudyHref } from "@/lib/case-study-pages";
import type { LocationPage, LocationProof, LocationRule, LocationService } from "@/lib/locations";

/**
 * 7 Dec 2026: country and city pages outside the United States (UK, Australia, Canada, Germany, UAE).
 * URL: /lead-generation-agency/[slug]. Rules:
 * - Market figures are official statistics with their source link (ONS, DBT, ABS, Statistics Canada,
 *   Destatis and the state offices, FCSC, Dubai and Abu Dhabi statistics bodies).
 * - No case study from these countries is published, and every page says so. Proof shown is from
 *   published US campaigns and is labelled as US results.
 * - Contact rules summarize the official regulator pages linked on each card. Not legal advice.
 * - No office or address is claimed in any of these places. No em or en dashes.
 */
const HUB = { name: "Lead generation agency (US)", href: "/lead-generation-agency" };
const L = (slug: string) => `/lead-generation-agency/${slug}`;
const us = (p: Omit<LocationProof, "local">): LocationProof => ({ ...p, local: false });

const P = {
  medSpa: us({ headline: "453 appointments for a med spa with 3 New York clinics", detail: "$10,387 in Meta ads, $22.93 per booked appointment, 303 visits, 247 paying clients and $74,100 in revenue.", href: "/case-studies/nyc-med-spa-rf-microneedling-74k" }),
  hvac: us({ headline: "$65,872 net cash collected for a Florida HVAC company", detail: "$5,628 in ads, 125 booked appointments at $45 each.", href: "/case-studies/florida-hvac-65k-cash-collected" }),
  luxuryRE: us({ headline: "10 luxury real estate buyer appointments in 24 hours", detail: "$172.90 in ads, $17.29 per appointment.", href: "/pay-per-appointment" }),
  remodel: us({ headline: "337 kitchen remodeling appointments in 19 days", detail: "Cold traffic in New York, several ad angles tested quickly, $4.81 per booked appointment.", href: caseStudyHref("DRRS7f-Eh_0") }),
};

const proofIntro = (place: string) =>
  `We have not published a case study from ${place} yet, and we will not pretend otherwise. These are published results from US campaigns that used the same system: ads, qualifying questions, contact within minutes and booked appointments. Costs in ${place} will differ, and we test them with a small budget before scaling.`;

const price = (place: string, currency: string) =>
  `You pay a monthly management fee plus your own ad spend. The fee is quoted after a strategy call because it depends on the offer and the market. Meta bills ad spend in the currency of your ad account, which for most businesses in ${place} is ${currency}. Published US campaigns have booked appointments for between $4.81 and $45 each (US dollars); expect a different figure in ${place}, which the first weeks of testing will show.`;

const S = {
  appt: { title: "Appointment setting", text: "Every lead contacted within minutes, qualified on your criteria and booked into your calendar with reminders.", href: "/appointment-setting", linkText: "Appointment setting services" },
  b2b: { title: "B2B lead generation", text: "Qualified meetings with decision makers for professional and business service firms.", href: "/b2b-lead-generation", linkText: "B2B lead generation" },
  meta: { title: "Meta ads", text: "Facebook and Instagram campaigns built and managed in your own ad account.", href: "/meta-ads-agency", linkText: "Meta ads agency" },
  coaches: { title: "Coaches and consultants", text: "Booked sales calls for high-ticket coaching and consulting offers.", href: "/for/coaches", linkText: "Lead generation for coaches" },
  agencies: { title: "Marketing agencies", text: "Retainer prospects booked from a case-study funnel.", href: "/for/agencies", linkText: "Lead generation for agencies" },
  medSpas: { title: "Aesthetics clinics and med spas", text: "Consultations booked and reminded, reported through to paying clients.", href: "/for/med-spas", linkText: "Lead generation for med spas" },
  home: { title: "Home improvement", text: "Booked in-home visits for remodeling and home service companies.", href: "/for/home-improvement", linkText: "Lead generation for home improvement" },
  realEstate: { title: "Real estate", text: "Buyer and seller enquiries qualified and booked for agents and developers.", href: "/real-estate-leads", linkText: "Real estate leads" },
  saas: { title: "SaaS and software", text: "Demo requests qualified and booked for software companies.", href: "/for/saas", linkText: "Lead generation for SaaS" },
  hvac: { title: "HVAC and trades", text: "Booked in-home visits for heating, cooling and trade businesses.", href: "/for/hvac", linkText: "Lead generation for HVAC" },
  highTicket: { title: "High-ticket offers", text: "Acquisition built for offers priced from about $3,000.", href: "/high-ticket-lead-generation", linkText: "High-ticket lead generation" },
  manufacturers: { title: "Manufacturers", text: "Qualified enquiries from buyers and distributors for industrial firms.", href: "/for/manufacturers", linkText: "Lead generation for manufacturers" },
} satisfies Record<string, LocationService>;

const NOTE = "Leads in our campaigns fill in a form and ask to be contacted. The consent wording, call screening and opt-out handling for your campaign are agreed with you before launch. The cards below summarize the regulator's own guidance and are not legal advice.";

const RULES: Record<string, LocationRule[]> = {
  uk: [
    { title: "Marketing calls: TPS and CTPS", text: "Under the Privacy and Electronic Communications Regulations (PECR), live marketing calls must not go to numbers registered with the Telephone Preference Service or the Corporate TPS unless the person has consented to your calls, or to anyone who has told you to stop.", source: "Information Commissioner's Office, guide to PECR", sourceUrl: "https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/telephone-marketing/" },
    { title: "Marketing emails and texts", text: "Marketing emails and texts to individuals normally need consent, with a limited soft opt-in exception for your own existing customers. The Information Commissioner's Office enforces these rules alongside the UK GDPR.", source: "Information Commissioner's Office, guide to PECR", sourceUrl: "https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/" },
  ],
  au: [
    { title: "Email and SMS: the Spam Act 2003", text: "Commercial emails and text messages need the recipient's consent, must identify the sender and must include a working unsubscribe. It is up to the sender to prove consent.", source: "Australian Communications and Media Authority", sourceUrl: "https://www.acma.gov.au/avoid-sending-spam" },
    { title: "Calls: the Do Not Call Register", text: "Telemarketing calls must not be made to a number on the Do Not Call Register unless the person has consented. The ACMA enforces both sets of rules.", source: "Australian Communications and Media Authority", sourceUrl: "https://www.acma.gov.au/do-not-call-register" },
  ],
  ca: [
    { title: "Email and SMS: CASL", text: "Under Canada's anti-spam legislation, commercial electronic messages need express or implied consent, identification of the sender and an unsubscribe mechanism. The CRTC is the main enforcer, alongside the Competition Bureau and the Office of the Privacy Commissioner.", source: "Canadian Radio-television and Telecommunications Commission", sourceUrl: "https://crtc.gc.ca/eng/internet/anti.htm" },
    { title: "Calls: the National Do Not Call List", text: "Telemarketers must respect the National Do Not Call List unless the person has given express consent to be called. The CRTC enforces these rules.", source: "Canadian Radio-television and Telecommunications Commission", sourceUrl: "https://crtc.gc.ca/eng/phone/telemarketing/reg.htm" },
  ],
  de: [
    { title: "Calls: section 7 UWG", text: "Under section 7 of the Act Against Unfair Competition (UWG), an advertising call to a consumer needs prior express consent, and an advertising call to a business needs at least presumed consent.", source: "Federal Ministry of Justice, UWG section 7", sourceUrl: "https://www.gesetze-im-internet.de/uwg_2004/__7.html" },
    { title: "Email: prior express consent", text: "Advertising by email needs the recipient's prior express consent, with a narrow exception for your own existing customers. Personal data is also covered by the GDPR (DSGVO).", source: "Federal Ministry of Justice, UWG (English translation)", sourceUrl: "https://www.gesetze-im-internet.de/englisch_uwg/englisch_uwg.html" },
  ],
  ae: [
    { title: "Telemarketing: Cabinet Resolution No. 56 of 2024", text: "Companies need prior approval from the competent authority to make marketing calls, must not call consumers whose numbers are on the DNCR (the national register of numbers opted out of marketing calls), and may make marketing calls only between 9:00 am and 6:00 pm.", source: "Telecommunications and Digital Government Regulatory Authority", sourceUrl: "https://tdra.gov.ae/en/consumer-tool-hub/topics/telemarketing-voice-spam" },
    { title: "Personal data: Federal Decree-Law No. 45 of 2021", text: "The UAE's federal law on the protection of personal data sets the rules for collecting and using personal data. Some free zones, such as DIFC and ADGM, have their own data protection regulations.", source: "UAE Government portal", sourceUrl: "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws" },
  ],
};

const ONS = "Office for National Statistics, mid-2025 population estimates";
const ONS_URL = "https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates/bulletins/annualmidyearpopulationestimates/mid2025";
const DBT = "Department for Business and Trade, Business population estimates 2026";
const DBT_URL = "https://www.gov.uk/government/statistics/business-population-estimates-2026/business-population-estimates-for-the-uk-and-regions-2026-statistical-release";
const ABS_POP = "Australian Bureau of Statistics, National, state and territory population";
const ABS_POP_URL = "https://www.abs.gov.au/statistics/people/population/national-state-and-territory-population/latest-release";
const ABS_BIZ = "Australian Bureau of Statistics, Counts of Australian Businesses";
const ABS_BIZ_URL = "https://www.abs.gov.au/statistics/economy/business-indicators/counts-australian-businesses-including-entries-and-exits/latest-release";
const ABS_REG = "Australian Bureau of Statistics, Regional population 2024-25";
const ABS_REG_URL = "https://www.abs.gov.au/statistics/people/population/regional-population/latest-release";
const SC_SUB = "Statistics Canada, population estimates for subprovincial areas, 2025";
const SC_SUB_URL = "https://www150.statcan.gc.ca/n1/daily-quotidien/260114/dq260114a-eng.htm";
const SC_BIZ = "Statistics Canada, Canadian business counts, June 2026";
const SC_BIZ_URL = "https://www150.statcan.gc.ca/n1/daily-quotidien/260814/dq260814d-eng.htm";
const SC_BIZ_CMA_URL = "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3310117601";

export const intlPages: LocationPage[] = [
  /* ------------------------------ United Kingdom ------------------------------ */
  {
    slug: "united-kingdom",
    kind: "country",
    country: "United Kingdom",
    name: "United Kingdom",
    inName: "the UK",
    region: "UK",
    stateName: "United Kingdom",
    title: "Lead Generation Agency in the UK | QualifiedLeadsX",
    description: "Lead generation agency for UK service businesses: Meta ads, lead qualification and booked sales appointments, with PECR and TPS rules in mind.",
    h1: "Lead Generation Agency in the UK",
    keywords: ["lead generation agency uk", "lead generation companies uk", "b2b lead generation uk", "appointment setting uk"],
    intro:
      "QualifiedLeadsX is a done-for-you lead generation agency that works remotely with UK service businesses that sell on a call or a consultation: B2B firms, agencies, coaches, consultants and clinics. We run Meta ads in your own ad account, ask your qualifying questions in the form, contact every lead within minutes and book qualified prospects into your calendar in UK time. We have no UK office and no published UK case study yet; the results on this page are from US campaigns.",
    marketIntro:
      "The UK is a market of small firms: the official count is 5.6 million private sector businesses, and almost all of them have fewer than 50 employees. That is the audience for B2B offers and the competition for consumer ones.",
    facts: [
      { value: "69,483,900", label: "people living in the UK at mid-2025", source: ONS, sourceUrl: ONS_URL },
      { value: "5.6 million", label: "private sector businesses in the UK at the start of 2026, registered and unregistered", source: DBT, sourceUrl: DBT_URL },
      { value: "2.79 million", label: "businesses registered for VAT or PAYE in March 2026", source: "Office for National Statistics, UK business: activity, size and location 2026", sourceUrl: "https://www.ons.gov.uk/businessindustryandtrade/business/activitysizeandlocation/bulletins/ukbusinessactivitysizeandlocation/2026" },
    ],
    proofIntro: proofIntro("the UK"),
    proof: [P.medSpa, P.remodel, P.luxuryRE],
    servicesIntro: "What UK businesses ask us for:",
    whoFor:
      "The UK suits our model when the sale happens on a call and one client is worth enough to pay for testing: consultancies, agencies, coaching businesses, software firms and private clinics. Campaigns can run nationally or be limited to a nation, a region or a set of postcodes. Financial services are different: financial promotions in the UK are regulated by the FCA, so regulated firms need to clear ad copy through their own compliance process before anything goes live.",
    services: [S.b2b, S.appt, S.coaches, S.medSpas],
    rules: RULES.uk,
    rulesNote: NOTE,
    pricing: price("the UK", "pounds sterling"),
    faqs: [
      { q: "Do you have an office in the UK?", a: "No. QualifiedLeadsX works remotely. Our registered address is in Wyoming, USA and our team works from New Delhi, India. Calls and appointments are booked in UK time." },
      { q: "Do you have UK case studies?", a: "Not published yet. The results we show are from US campaigns that used the same system. For a UK campaign we start with a small test budget so you see real UK costs before scaling." },
      { q: "Can you screen calls against the TPS?", a: "PECR requires that live marketing calls are not made to TPS or CTPS registered numbers without consent. In our campaigns people request contact through a form, and the consent wording and any screening are agreed with you before launch." },
      { q: "What currency are UK campaigns billed in?", a: "Meta bills ad spend in the currency of your ad account, usually pounds sterling for UK businesses. Our management fee is quoted after a strategy call." },
      { q: "Which parts of the UK do you cover?", a: "England, Scotland, Wales and Northern Ireland. Campaigns can target the whole country, one nation, a city region or specific postcodes." },
      { q: "How big is the time difference with your team?", a: "India Standard Time is 5 hours 30 minutes ahead of GMT and 4 hours 30 minutes ahead of British Summer Time, so the UK working day overlaps with ours." },
    ],
    nearby: "England, Scotland, Wales and Northern Ireland, including London, Manchester, Birmingham, Leeds, Glasgow, Edinburgh, Bristol, Cardiff and Belfast.",
    parent: HUB,
    siblings: [{ name: "Australia", href: L("australia") }, { name: "Canada", href: L("canada") }, { name: "Germany", href: L("germany") }, { name: "the UAE", href: L("united-arab-emirates") }],
    children: [{ name: "London", href: L("london-uk") }, { name: "Manchester", href: L("manchester-uk") }, { name: "Birmingham", href: L("birmingham-uk") }, { name: "Edinburgh", href: L("edinburgh-uk") }],
    industries: [{ name: "B2B service firms", href: "/for/b2b-services" }, { name: "Consultants", href: "/for/consultants" }, { name: "Agencies", href: "/for/agencies" }],
  },
  {
    slug: "london-uk",
    kind: "city",
    country: "United Kingdom",
    name: "London",
    region: "UK",
    stateName: "United Kingdom",
    title: "Lead Generation Agency in London, UK | QualifiedLeadsX",
    description: "Lead generation for London service businesses: Meta ads, qualified leads and booked appointments. A remote team, with official London market figures.",
    h1: "Lead Generation Agency in London",
    keywords: ["lead generation agency london", "lead generation companies london", "b2b lead generation london"],
    intro:
      "QualifiedLeadsX works remotely with London service businesses that sell on a call or consultation: consultancies, agencies, software firms, clinics and property businesses. We run the Meta ads, qualify each lead with your questions, make contact within minutes and book appointments in UK time. We are not based in London and have not published a London case study; results shown here are from US campaigns.",
    marketIntro:
      "London has about one private sector business for every nine residents. Buyers here are contacted by many suppliers, so speed of reply and proof decide who gets the meeting.",
    facts: [
      { value: "9,122,909", label: "people living in London at mid-2025", source: "Office for National Statistics, local statistics for London", sourceUrl: "https://www.ons.gov.uk/explore-local-statistics/areas/E12000007-london/indicators" },
      { value: "1.01 million", label: "private sector businesses in the London region at the start of 2026", source: DBT, sourceUrl: DBT_URL },
    ],
    proofIntro: proofIntro("London"),
    proof: [P.medSpa, P.luxuryRE],
    servicesIntro: "What London businesses ask us for:",
    whoFor:
      "London campaigns usually fall into two groups. B2B firms in the City, Canary Wharf, the West End and Shoreditch want meetings with decision makers, and ads are aimed by job role and interest across Greater London. Local businesses such as aesthetics clinics, dentists and home improvement firms want customers within a travel time, so ads are limited to chosen boroughs or postcodes. Tell us which you are and the campaign is built around it.",
    services: [S.b2b, S.medSpas, S.agencies, S.realEstate],
    rules: RULES.uk,
    rulesNote: NOTE,
    pricing: price("London", "pounds sterling"),
    faqs: [
      { q: "Are you a London-based agency?", a: "No. We work remotely with London businesses and have no London office. Strategy calls are held online and appointments are booked in UK time." },
      { q: "Can ads be limited to certain London boroughs?", a: "Yes. Campaigns can target the whole of Greater London, selected boroughs, or a radius around your premises, with separate ad sets so you can see the cost per appointment in each area." },
      { q: "Do you have results from London?", a: "Not published yet. We show US results from the same system and start London campaigns with a small test budget to find the real local cost per appointment." },
      { q: "Is London more expensive to advertise in?", a: "Usually, because many advertisers compete for the same audience. We do not quote a London figure we have not measured; the first weeks of testing show your actual cost." },
    ],
    nearby: "All 32 London boroughs and the City of London, plus the commuter belt in Surrey, Kent, Essex and Hertfordshire.",
    parent: { name: "Lead generation agency in the UK", href: L("united-kingdom") },
    siblings: [{ name: "Manchester", href: L("manchester-uk") }, { name: "Dubai", href: L("dubai-uae") }, { name: "Berlin", href: L("berlin-germany") }],
    industries: [{ name: "B2B service firms", href: "/for/b2b-services" }, { name: "Med spas", href: "/for/med-spas" }],
  },
  {
    slug: "manchester-uk",
    kind: "city",
    country: "United Kingdom",
    name: "Manchester",
    region: "UK",
    stateName: "United Kingdom",
    title: "Lead Generation Agency in Manchester | QualifiedLeadsX",
    description: "Lead generation for Manchester and Greater Manchester businesses: Meta ads, qualified leads and booked appointments from a remote team.",
    h1: "Lead Generation Agency in Manchester",
    keywords: ["lead generation agency manchester", "lead generation manchester", "b2b lead generation manchester"],
    intro:
      "QualifiedLeadsX works remotely with businesses in Manchester and across Greater Manchester that sell on a call or a visit: agencies, software and digital firms, trades, clinics and consultancies. We run Meta ads, qualify every lead, reply within minutes and book appointments in UK time. We have no Manchester office and no published Manchester case study; the results below are from US campaigns.",
    marketIntro:
      "Manchester itself is a city of under 600,000 people, but most campaigns should be planned for Greater Manchester, which is five times larger and where most customers and staff actually live.",
    facts: [
      { value: "588,256", label: "people living in the city of Manchester at mid-2025", source: "Office for National Statistics, local statistics for Manchester", sourceUrl: "https://www.ons.gov.uk/explore-local-statistics/areas/E08000003-manchester/indicators" },
      { value: "3,017,590", label: "people living in Greater Manchester at mid-2025", source: "Office for National Statistics, local statistics for Greater Manchester", sourceUrl: "https://www.ons.gov.uk/explore-local-statistics/areas/E47000001-greater-manchester" },
    ],
    proofIntro: proofIntro("Manchester"),
    proof: [P.remodel, P.hvac],
    servicesIntro: "What Manchester businesses ask us for:",
    whoFor:
      "Greater Manchester has ten boroughs: Manchester, Salford, Trafford, Stockport, Tameside, Oldham, Rochdale, Bury, Bolton and Wigan. Trades and home improvement firms usually target the boroughs their vans can reach, while agencies and digital firms around the city centre, Salford Quays and MediaCity sell nationally and use Manchester only as their base. Both work with the same system; only the targeting changes.",
    services: [S.home, S.agencies, S.saas, S.appt],
    rules: RULES.uk,
    rulesNote: NOTE,
    pricing: price("Manchester", "pounds sterling"),
    faqs: [
      { q: "Do you cover all of Greater Manchester?", a: "Yes. Campaigns can target any of the ten boroughs, from Manchester and Salford to Stockport, Bolton and Wigan, with a separate ad set for each area you serve." },
      { q: "Are you based in Manchester?", a: "No. We work remotely and have no Manchester office. Calls are held online and appointments are booked in UK time." },
      { q: "Can a Manchester business run a national campaign?", a: "Yes. Many agencies and software firms in Manchester sell across the UK. Targeting is set by where your customers are, not where your office is." },
      { q: "Do you have Manchester results?", a: "Not published yet. We show US results from the same system and test with a small budget first." },
    ],
    nearby: "Manchester, Salford, Trafford, Stockport, Tameside, Oldham, Rochdale, Bury, Bolton and Wigan, plus nearby Cheshire and Lancashire.",
    parent: { name: "Lead generation agency in the UK", href: L("united-kingdom") },
    siblings: [{ name: "London", href: L("london-uk") }, { name: "Toronto", href: L("toronto-canada") }, { name: "Melbourne", href: L("melbourne-australia") }],
    industries: [{ name: "Home improvement", href: "/for/home-improvement" }, { name: "Agencies", href: "/for/agencies" }],
  },

  /* --------------------------------- Australia --------------------------------- */
  {
    slug: "australia",
    kind: "country",
    country: "Australia",
    name: "Australia",
    region: "Australia",
    stateName: "Australia",
    title: "Lead Generation Agency in Australia | QualifiedLeadsX",
    description: "Lead generation agency for Australian service businesses: Meta ads, qualified leads and booked appointments, planned around Spam Act and DNCR rules.",
    h1: "Lead Generation Agency in Australia",
    keywords: ["lead generation agency australia", "lead generation companies australia", "b2b lead generation australia", "appointment setting australia"],
    intro:
      "QualifiedLeadsX is a done-for-you lead generation agency that works remotely with Australian service businesses: trades and home improvement companies, clinics, coaches, consultants and B2B firms. We run Meta ads in your ad account, qualify each lead with your questions, make contact within minutes and book appointments in your local time zone. We have no Australian office and no published Australian case study yet; the results on this page are from US campaigns.",
    marketIntro:
      "Australia has one actively trading business for roughly every ten residents, and about two thirds of them employ nobody. The people are concentrated in a handful of capital cities, so most campaigns are planned city by city.",
    facts: [
      { value: "27,921,150", label: "people living in Australia at 31 March 2026", source: ABS_POP, sourceUrl: ABS_POP_URL },
      { value: "2,814,778", label: "actively trading businesses at 30 June 2026", source: ABS_BIZ, sourceUrl: ABS_BIZ_URL },
      { value: "996,203", label: "of those businesses employ staff", source: ABS_BIZ, sourceUrl: ABS_BIZ_URL },
    ],
    proofIntro: proofIntro("Australia"),
    proof: [P.hvac, P.remodel, P.medSpa],
    servicesIntro: "What Australian businesses ask us for:",
    whoFor:
      "The model fits Australian businesses that sell through a quote visit, a consultation or a sales call. Trades, solar and renovation companies target the suburbs they service. Clinics target a travel radius. Coaches, consultants and B2B firms usually run nationally. Australia spans several time zones, so appointment slots and reminder times are set for the state each lead lives in.",
    services: [S.home, S.medSpas, S.coaches, S.b2b],
    rules: RULES.au,
    rulesNote: NOTE,
    pricing: price("Australia", "Australian dollars"),
    faqs: [
      { q: "Do you have an office in Australia?", a: "No. QualifiedLeadsX works remotely, with a registered address in Wyoming, USA and a team in New Delhi, India. Appointments are booked in the lead's local Australian time zone." },
      { q: "Do you have Australian case studies?", a: "Not published yet. The results shown are from US campaigns using the same system. Australian campaigns start with a small test budget so the real local cost is known before scaling." },
      { q: "How do the Spam Act and Do Not Call Register affect follow-up?", a: "Commercial emails and texts need consent, sender identification and an unsubscribe, and telemarketing calls must not go to registered numbers without consent. In our campaigns people ask to be contacted through a form, and the consent wording is agreed with you before launch." },
      { q: "Which states and cities do you cover?", a: "All of them: New South Wales, Victoria, Queensland, Western Australia, South Australia, Tasmania, the ACT and the Northern Territory. Campaigns can target a state, a city or individual suburbs." },
      { q: "How big is the time difference with your team?", a: "Sydney and Melbourne are 4 hours 30 minutes ahead of India Standard Time, or 5 hours 30 minutes during daylight saving, so the Australian afternoon overlaps with our working day." },
    ],
    nearby: "New South Wales, Victoria, Queensland, Western Australia, South Australia, Tasmania, the ACT and the Northern Territory, including Sydney, Melbourne, Brisbane, Perth and Adelaide.",
    parent: HUB,
    siblings: [{ name: "the UK", href: L("united-kingdom") }, { name: "Canada", href: L("canada") }, { name: "Germany", href: L("germany") }, { name: "the UAE", href: L("united-arab-emirates") }],
    children: [{ name: "Sydney", href: L("sydney-australia") }, { name: "Melbourne", href: L("melbourne-australia") }, { name: "Brisbane", href: L("brisbane-australia") }, { name: "Perth", href: L("perth-australia") }],
    industries: [{ name: "Home improvement", href: "/for/home-improvement" }, { name: "Solar companies", href: "/for/solar-companies" }, { name: "Coaches", href: "/for/coaches" }],
  },
  {
    slug: "sydney-australia",
    kind: "city",
    country: "Australia",
    name: "Sydney",
    region: "Australia",
    stateName: "Australia",
    title: "Lead Generation Agency in Sydney | QualifiedLeadsX",
    description: "Lead generation for Sydney service businesses: Meta ads, qualified leads and booked appointments in Sydney time, from a remote team.",
    h1: "Lead Generation Agency in Sydney",
    keywords: ["lead generation agency sydney", "lead generation sydney", "b2b lead generation sydney"],
    intro:
      "QualifiedLeadsX works remotely with Sydney service businesses that sell on a quote visit, a consultation or a call: renovation and trade companies, clinics, finance and professional firms, coaches and consultants. We run Meta ads, qualify each lead, reply within minutes and book appointments in Sydney time. We have no Sydney office and no published Sydney case study; the results below are from US campaigns.",
    marketIntro:
      "Greater Sydney is Australia's largest city and stretches from the coast to the foot of the Blue Mountains. A lead in Penrith is not a lead for a business in Bondi, so targeting by area matters more here than the headline population.",
    facts: [
      { value: "5.64 million", label: "people living in Greater Sydney at 30 June 2025", source: ABS_REG, sourceUrl: ABS_REG_URL },
    ],
    proofIntro: proofIntro("Sydney"),
    proof: [P.remodel, P.medSpa],
    servicesIntro: "What Sydney businesses ask us for:",
    whoFor:
      "Sydney campaigns are built around travel time. Trades and renovation firms pick the regions they service, such as the Eastern Suburbs, the North Shore, the Inner West, Parramatta and the Hills, or the Sutherland Shire. Clinics target a radius. Professional firms in the CBD, North Sydney and Macquarie Park sell across the city or nationally. Each region gets its own ad set so you can see where appointments are cheapest.",
    services: [S.home, S.medSpas, S.b2b, S.realEstate],
    rules: RULES.au,
    rulesNote: NOTE,
    pricing: price("Sydney", "Australian dollars"),
    faqs: [
      { q: "Can ads be limited to certain parts of Sydney?", a: "Yes. Campaigns can target chosen regions, suburbs or a radius around your premises, with a separate ad set per area." },
      { q: "Are you based in Sydney?", a: "No. We work remotely and have no Sydney office. Calls are online and appointments are booked in Sydney time." },
      { q: "Do you have Sydney results?", a: "Not published yet. We show US results from the same system and start with a small test budget to find the real local cost." },
      { q: "Do you work with Sydney trades and renovation firms?", a: "Yes. Home improvement is one of the categories we run most often. Leads are asked about the job, the suburb and the timeline before a visit is booked." },
    ],
    nearby: "The Sydney CBD, Eastern Suburbs, North Shore, Northern Beaches, Inner West, Parramatta, the Hills District, Western Sydney and the Sutherland Shire, plus the Central Coast and Wollongong.",
    parent: { name: "Lead generation agency in Australia", href: L("australia") },
    siblings: [{ name: "Melbourne", href: L("melbourne-australia") }, { name: "London", href: L("london-uk") }, { name: "Vancouver", href: L("vancouver-canada") }],
    industries: [{ name: "Home improvement", href: "/for/home-improvement" }, { name: "Med spas", href: "/for/med-spas" }],
  },
  {
    slug: "melbourne-australia",
    kind: "city",
    country: "Australia",
    name: "Melbourne",
    region: "Australia",
    stateName: "Australia",
    title: "Lead Generation Agency in Melbourne | QualifiedLeadsX",
    description: "Lead generation for Melbourne service businesses: Meta ads, qualified leads and booked appointments in Melbourne time, from a remote team.",
    h1: "Lead Generation Agency in Melbourne",
    keywords: ["lead generation agency melbourne", "lead generation melbourne", "b2b lead generation melbourne"],
    intro:
      "QualifiedLeadsX works remotely with Melbourne service businesses that sell on a visit, a consultation or a call: builders and trades, clinics, coaches, consultants and B2B firms. We run Meta ads, qualify every lead, reply within minutes and book appointments in Melbourne time. We have no Melbourne office and no published Melbourne case study; the results below are from US campaigns.",
    marketIntro:
      "Greater Melbourne added about 105,000 people in the year to June 2025, more than Greater Sydney added in the same year. Much of that growth is in new estates on the city's edges, which is where demand for trades and home services is building.",
    facts: [
      { value: "5.44 million", label: "people living in Greater Melbourne at 30 June 2025, up about 105,000 in a year", source: ABS_REG, sourceUrl: ABS_REG_URL },
    ],
    proofIntro: proofIntro("Melbourne"),
    proof: [P.hvac, P.remodel],
    servicesIntro: "What Melbourne businesses ask us for:",
    whoFor:
      "Melbourne splits into the inner city and a wide ring of suburbs. Builders, landscapers and heating and cooling firms target growth corridors in the west, north and south east. Clinics and studios in the inner suburbs target a short travel radius. Coaches, consultants and software firms based in the CBD, Southbank or Richmond usually sell nationally. The targeting follows where your buyers live.",
    services: [S.hvac, S.home, S.coaches, S.appt],
    rules: RULES.au,
    rulesNote: NOTE,
    pricing: price("Melbourne", "Australian dollars"),
    faqs: [
      { q: "Can ads target specific Melbourne suburbs?", a: "Yes. Campaigns can target chosen suburbs, council areas or a radius around your premises, with separate ad sets so costs can be compared by area." },
      { q: "Are you based in Melbourne?", a: "No. We work remotely and have no Melbourne office. Calls are online and appointments are booked in Melbourne time." },
      { q: "Do you have Melbourne results?", a: "Not published yet. We show US results from the same system and start with a small test budget." },
      { q: "Can one campaign cover Melbourne and regional Victoria?", a: "Yes. Geelong, Ballarat, Bendigo and other regional centres can be added as separate ad sets alongside Melbourne." },
    ],
    nearby: "The Melbourne CBD, inner suburbs, the western, northern and south eastern growth corridors and the Mornington Peninsula, plus Geelong, Ballarat and Bendigo.",
    parent: { name: "Lead generation agency in Australia", href: L("australia") },
    siblings: [{ name: "Sydney", href: L("sydney-australia") }, { name: "Manchester", href: L("manchester-uk") }, { name: "Toronto", href: L("toronto-canada") }],
    industries: [{ name: "HVAC", href: "/for/hvac" }, { name: "Coaches", href: "/for/coaches" }],
  },

  /* ---------------------------------- Canada ---------------------------------- */
  {
    slug: "canada",
    kind: "country",
    country: "Canada",
    name: "Canada",
    region: "Canada",
    stateName: "Canada",
    title: "Lead Generation Agency in Canada | QualifiedLeadsX",
    description: "Lead generation agency for Canadian service businesses: Meta ads, qualified leads and booked appointments, planned around CASL and the National DNCL.",
    h1: "Lead Generation Agency in Canada",
    keywords: ["lead generation agency canada", "lead generation companies canada", "b2b lead generation canada", "appointment setting canada"],
    intro:
      "QualifiedLeadsX is a done-for-you lead generation agency that works remotely with Canadian service businesses: home service companies, clinics, real estate teams, coaches, consultants and B2B firms. We run Meta ads in your ad account, qualify each lead with your questions, make contact within minutes and book appointments in your local time zone. We have no Canadian office and no published Canadian case study we can stand behind yet; the results on this page are from US campaigns.",
    marketIntro:
      "Canada has about 1.37 million business locations with employees, spread across six time zones but concentrated in a few metropolitan areas. Its anti-spam law sets detailed consent rules, so how consent is collected matters from the first ad.",
    facts: [
      { value: "41,798,407", label: "people living in Canada on 1 July 2026", source: "Statistics Canada, Canada's population estimates, second quarter 2026", sourceUrl: "https://www150.statcan.gc.ca/n1/daily-quotidien/260923/dq260923b-eng.htm" },
      { value: "1.37 million", label: "business locations with employees in June 2026", source: SC_BIZ, sourceUrl: SC_BIZ_URL },
    ],
    proofIntro: proofIntro("Canada"),
    proof: [P.hvac, P.luxuryRE, P.medSpa],
    servicesIntro: "What Canadian businesses ask us for:",
    whoFor:
      "Canadian campaigns behave much like US ones, with two differences. First, consent under CASL has to be clear and recorded, so the form states plainly who will contact the lead and how. Second, the market is narrower: most buyers live in a few metro areas, so campaigns are built per city. Businesses in Quebec should plan for French-language ads and follow-up; tell us on the call which language your customers use, and we will say plainly whether we are the right fit.",
    services: [S.hvac, S.realEstate, S.coaches, S.b2b],
    rules: RULES.ca,
    rulesNote: NOTE,
    pricing: price("Canada", "Canadian dollars"),
    faqs: [
      { q: "Do you have an office in Canada?", a: "No. QualifiedLeadsX works remotely, with a registered address in Wyoming, USA and a team in New Delhi, India. Appointments are booked in the lead's local Canadian time zone." },
      { q: "Do you have Canadian case studies?", a: "Not published yet. The results shown are from US campaigns using the same system. Canadian campaigns start with a small test budget so the real local cost is known before scaling." },
      { q: "How does CASL affect lead follow-up?", a: "Commercial emails and texts need express or implied consent, sender identification and an unsubscribe. In our campaigns people request contact through a form, and the consent wording is agreed with you before launch." },
      { q: "Do you run campaigns in French?", a: "Our site and strategy calls are in English. If your customers are French speaking, raise it on the call and we will tell you plainly whether we can serve the campaign well." },
      { q: "Which provinces and cities do you cover?", a: "All provinces and territories. Campaigns can target a province, a metropolitan area or specific postal code areas." },
    ],
    nearby: "Ontario, Quebec, British Columbia, Alberta, Manitoba, Saskatchewan and the Atlantic provinces, including Toronto, Vancouver, Montreal, Calgary, Edmonton and Ottawa.",
    parent: HUB,
    siblings: [{ name: "the UK", href: L("united-kingdom") }, { name: "Australia", href: L("australia") }, { name: "Germany", href: L("germany") }, { name: "the UAE", href: L("united-arab-emirates") }],
    children: [{ name: "Toronto", href: L("toronto-canada") }, { name: "Vancouver", href: L("vancouver-canada") }, { name: "Calgary", href: L("calgary-canada") }, { name: "Montreal", href: L("montreal-canada") }],
    industries: [{ name: "HVAC", href: "/for/hvac" }, { name: "Real estate investors", href: "/for/real-estate-investors" }, { name: "Coaches", href: "/for/coaches" }],
  },
  {
    slug: "toronto-canada",
    kind: "city",
    country: "Canada",
    name: "Toronto",
    region: "Canada",
    stateName: "Canada",
    title: "Lead Generation Agency in Toronto | QualifiedLeadsX",
    description: "Lead generation for Toronto and GTA service businesses: Meta ads, qualified leads and booked appointments in Eastern time, from a remote team.",
    h1: "Lead Generation Agency in Toronto",
    keywords: ["lead generation agency toronto", "lead generation toronto", "b2b lead generation toronto"],
    intro:
      "QualifiedLeadsX works remotely with service businesses in Toronto and the Greater Toronto Area that sell on a visit, a consultation or a call: home service companies, real estate teams, clinics, financial and professional firms, coaches and consultants. We run Meta ads, qualify every lead, reply within minutes and book appointments in Eastern time. We have no Toronto office and no published Toronto case study; the results below are from US campaigns.",
    marketIntro:
      "The Toronto metropolitan area holds about one in six Canadians and more than a quarter of a million business locations with employees. It is the largest single market in the country for both consumer and B2B offers.",
    facts: [
      { value: "7,108,874", label: "people living in the Toronto census metropolitan area on 1 July 2025", source: SC_SUB, sourceUrl: SC_SUB_URL },
      { value: "262,535", label: "business locations with employees in the Toronto metropolitan area in June 2026", source: SC_BIZ, sourceUrl: SC_BIZ_CMA_URL },
    ],
    proofIntro: proofIntro("Toronto"),
    proof: [P.luxuryRE, P.hvac],
    servicesIntro: "What Toronto businesses ask us for:",
    whoFor:
      "The GTA is several markets in one: the City of Toronto, Peel with Mississauga and Brampton, York with Vaughan and Markham, Durham and Halton. Home service firms choose the regions their crews cover. Real estate teams target by neighbourhood and price band. Financial and professional firms downtown usually sell across Ontario. Winters are long, so heating work and renovation enquiries follow the seasons and budgets are planned around that.",
    services: [S.hvac, S.realEstate, S.b2b, S.appt],
    rules: RULES.ca,
    rulesNote: NOTE,
    pricing: price("Toronto", "Canadian dollars"),
    faqs: [
      { q: "Do you cover the whole GTA?", a: "Yes. Campaigns can target Toronto, Peel, York, Durham and Halton together or separately, with an ad set for each region you serve." },
      { q: "Are you based in Toronto?", a: "No. We work remotely and have no Toronto office. Calls are online and appointments are booked in Eastern time." },
      { q: "Do you have Toronto results?", a: "Not published yet. We show US results from the same system and start with a small test budget to find the real local cost." },
      { q: "How big is the time difference with your team?", a: "India Standard Time is 10 hours 30 minutes ahead of Eastern Standard Time and 9 hours 30 minutes ahead in summer. Lead follow-up and appointment times are set for Toronto hours." },
    ],
    nearby: "Toronto, Mississauga, Brampton, Vaughan, Markham, Richmond Hill, Oakville, Burlington, Pickering and Oshawa, plus Hamilton and Kitchener-Waterloo.",
    parent: { name: "Lead generation agency in Canada", href: L("canada") },
    siblings: [{ name: "Vancouver", href: L("vancouver-canada") }, { name: "London", href: L("london-uk") }, { name: "Melbourne", href: L("melbourne-australia") }],
    industries: [{ name: "HVAC", href: "/for/hvac" }, { name: "Financial advisors", href: "/for/financial-advisors" }],
  },
  {
    slug: "vancouver-canada",
    kind: "city",
    country: "Canada",
    name: "Vancouver",
    region: "Canada",
    stateName: "Canada",
    title: "Lead Generation Agency in Vancouver | QualifiedLeadsX",
    description: "Lead generation for Vancouver and Metro Vancouver service businesses: Meta ads, qualified leads and booked appointments in Pacific time.",
    h1: "Lead Generation Agency in Vancouver",
    keywords: ["lead generation agency vancouver", "lead generation vancouver", "b2b lead generation vancouver"],
    intro:
      "QualifiedLeadsX works remotely with service businesses in Vancouver and across Metro Vancouver that sell on a visit, a consultation or a call: renovation and trade firms, real estate teams, clinics, software companies, coaches and consultants. We run Meta ads, qualify every lead, reply within minutes and book appointments in Pacific time. We have no Vancouver office and no published Vancouver case study; the results below are from US campaigns.",
    marketIntro:
      "Metro Vancouver is Canada's third largest metropolitan area and its main Pacific market. It is hemmed in by sea and mountains, so the population is spread along a few corridors rather than in a ring around the centre.",
    facts: [
      { value: "3,088,036", label: "people living in the Vancouver census metropolitan area on 1 July 2025", source: SC_SUB, sourceUrl: SC_SUB_URL },
      { value: "121,423", label: "business locations with employees in the Vancouver metropolitan area in June 2026", source: SC_BIZ, sourceUrl: SC_BIZ_CMA_URL },
    ],
    proofIntro: proofIntro("Vancouver"),
    proof: [P.remodel, P.luxuryRE],
    servicesIntro: "What Vancouver businesses ask us for:",
    whoFor:
      "Bridges and tunnels shape how far customers and crews will travel here, so campaigns are split by area: Vancouver and Burnaby, the North Shore, Richmond and Delta, Surrey and Langley, and the Tri-Cities. Renovation and trade firms pick the areas they serve. Software and professional firms downtown usually sell across Canada and the US west coast, in the same Pacific time zone.",
    services: [S.home, S.realEstate, S.saas, S.appt],
    rules: RULES.ca,
    rulesNote: NOTE,
    pricing: price("Vancouver", "Canadian dollars"),
    faqs: [
      { q: "Do you cover all of Metro Vancouver?", a: "Yes. Campaigns can target Vancouver, Burnaby, the North Shore, Richmond, Surrey, Langley and the Tri-Cities together or as separate ad sets." },
      { q: "Are you based in Vancouver?", a: "No. We work remotely and have no Vancouver office. Calls are online and appointments are booked in Pacific time." },
      { q: "Do you have Vancouver results?", a: "Not published yet. We show US results from the same system and start with a small test budget." },
      { q: "Can a campaign cover Vancouver and Victoria?", a: "Yes. Victoria, the Fraser Valley and other parts of British Columbia can be added as separate ad sets." },
    ],
    nearby: "Vancouver, Burnaby, North and West Vancouver, Richmond, Delta, Surrey, Langley, Coquitlam and New Westminster, plus the Fraser Valley and Victoria.",
    parent: { name: "Lead generation agency in Canada", href: L("canada") },
    siblings: [{ name: "Toronto", href: L("toronto-canada") }, { name: "Sydney", href: L("sydney-australia") }, { name: "Munich", href: L("munich-germany") }],
    industries: [{ name: "Home improvement", href: "/for/home-improvement" }, { name: "SaaS", href: "/for/saas" }],
  },

  /* ---------------------------------- Germany ---------------------------------- */
  {
    slug: "germany",
    kind: "country",
    country: "Germany",
    name: "Germany",
    region: "Germany",
    stateName: "Germany",
    title: "Lead Generation Agency in Germany | QualifiedLeadsX",
    description: "Lead generation agency for companies in Germany: Meta ads, qualified leads and booked sales calls, planned around GDPR and UWG consent rules.",
    h1: "Lead Generation Agency in Germany",
    keywords: ["lead generation agency germany", "lead generation companies germany", "b2b lead generation germany"],
    intro:
      "QualifiedLeadsX is a done-for-you lead generation agency that works remotely with companies in Germany that sell on a call or a demo: B2B service firms, software companies, manufacturers, consultants and coaches. We run Meta ads in your ad account, qualify each lead with your questions, make contact quickly and book calls in Central European Time. Our site and strategy calls are in English. We have no German office and no published German case study; the results on this page are from US campaigns.",
    marketIntro:
      "Germany is the largest economy in the European Union and a market of small firms: 84% of the 3.5 million legal units in the business register have fewer than ten employees. It also has strict rules on unsolicited calls and email.",
    facts: [
      { value: "83.5 million", label: "people living in Germany at the end of 2025", source: "Federal Statistical Office (Destatis), press release 203 of 16 June 2026", sourceUrl: "https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/06/PD26_203_124.html" },
      { value: "3.5 million", label: "legal units in the statistical business register, reporting year 2024", source: "Federal Statistical Office (Destatis), business register", sourceUrl: "https://www.destatis.de/EN/Themes/Economic-Sectors-Enterprises/Enterprises/Business-Register/business-register.html" },
    ],
    proofIntro: proofIntro("Germany"),
    proof: [P.medSpa, P.luxuryRE],
    servicesIntro: "What companies in Germany ask us for:",
    whoFor:
      "We are a fit for two kinds of German company. The first sells to English-speaking markets such as the US, the UK or Australia and wants booked calls there; this is the work our published results come from. The second sells inside Germany and wants inbound leads who have asked to be contacted, which is how German consent rules expect marketing to work. For campaigns in German, tell us on the call; we will say plainly whether we can serve it well.",
    services: [S.b2b, S.saas, S.manufacturers, S.highTicket],
    rules: RULES.de,
    rulesNote: NOTE,
    pricing: price("Germany", "euros"),
    faqs: [
      { q: "Do you run campaigns in German?", a: "Our site and strategy calls are in English. If your buyers expect German ads and German follow-up, raise it on the call and we will tell you plainly whether we are the right fit." },
      { q: "Do you have an office in Germany?", a: "No. QualifiedLeadsX works remotely, with a registered address in Wyoming, USA and a team in New Delhi, India. Calls are booked in Central European Time." },
      { q: "Is cold calling allowed in Germany?", a: "Under section 7 of the UWG, advertising calls to consumers need prior express consent and calls to businesses need at least presumed consent. Our model is inbound: people fill in a form and ask to be contacted." },
      { q: "Do you have German case studies?", a: "Not published yet. The results shown are from US campaigns using the same system. A campaign in Germany starts with a small test budget." },
      { q: "Can you help a German company win clients in the US or UK?", a: "Yes. That is the work closest to our published results. Ads, follow-up and booked calls are run in English for the market you want to enter." },
    ],
    nearby: "All 16 federal states, including Berlin, Munich, Hamburg, Frankfurt, Cologne, Dusseldorf and Stuttgart, plus Austria and Switzerland on request.",
    parent: HUB,
    siblings: [{ name: "the UK", href: L("united-kingdom") }, { name: "Australia", href: L("australia") }, { name: "Canada", href: L("canada") }, { name: "the UAE", href: L("united-arab-emirates") }],
    children: [{ name: "Berlin", href: L("berlin-germany") }, { name: "Munich", href: L("munich-germany") }, { name: "Hamburg", href: L("hamburg-germany") }, { name: "Frankfurt", href: L("frankfurt-germany") }],
    industries: [{ name: "B2B service firms", href: "/for/b2b-services" }, { name: "SaaS", href: "/for/saas" }, { name: "Manufacturers", href: "/for/manufacturers" }],
  },
  {
    slug: "berlin-germany",
    kind: "city",
    country: "Germany",
    name: "Berlin",
    region: "Germany",
    stateName: "Germany",
    title: "Lead Generation Agency in Berlin | QualifiedLeadsX",
    description: "Lead generation for Berlin startups, software and service firms: Meta ads, qualified leads and booked sales calls from a remote, English-speaking team.",
    h1: "Lead Generation Agency in Berlin",
    keywords: ["lead generation agency berlin", "lead generation berlin", "b2b lead generation berlin"],
    intro:
      "QualifiedLeadsX works remotely with Berlin companies that sell on a call or a demo: startups, software firms, agencies, consultants and coaches. We run Meta ads, qualify every lead with your questions, reply quickly and book calls in Central European Time. Our site and strategy calls are in English. We have no Berlin office and no published Berlin case study; the results below are from US campaigns.",
    marketIntro:
      "Berlin is Germany's largest city and its startup capital, with an unusually international workforce. Many Berlin companies sell abroad from day one, which is why English-language campaigns are more common here than elsewhere in Germany.",
    facts: [
      { value: "3,700,577", label: "people living in Berlin at the end of 2025", source: "Statistical Office for Berlin-Brandenburg, population update 2025", sourceUrl: "https://www.statistik-berlin-brandenburg.de/presse/2026/73-bevoelkerungsfortschreibung-2025-berlin/" },
      { value: "188,834", label: "legal units based in Berlin in the business register, reporting year 2024", source: "Statistical Office for Berlin-Brandenburg, business register", sourceUrl: "https://www.statistik-berlin-brandenburg.de/d-ii-1-j/" },
    ],
    proofIntro: proofIntro("Berlin"),
    proof: [P.medSpa, P.luxuryRE],
    servicesIntro: "What Berlin companies ask us for:",
    whoFor:
      "Most Berlin enquiries come from software and service startups that need demo calls or sales calls in the US, the UK or across Europe, and from agencies and consultants selling to the same markets. For these, the campaign runs in English in the target country and Berlin is only where the team sits. Local Berlin businesses selling to German-speaking residents should raise the language question on the call.",
    services: [S.saas, S.agencies, S.b2b, S.highTicket],
    rules: RULES.de,
    rulesNote: NOTE,
    pricing: price("Berlin", "euros"),
    faqs: [
      { q: "Can you book demo calls in the US for a Berlin startup?", a: "Yes. Ads and follow-up run in English in the market you choose, and calls are booked at times that work for both your team in Berlin and the buyer's time zone." },
      { q: "Are you based in Berlin?", a: "No. We work remotely and have no Berlin office. Calls are held online." },
      { q: "Do you work in German?", a: "Our site and strategy calls are in English. For German-language campaigns, ask on the call and we will say plainly whether we are the right fit." },
      { q: "Do you have Berlin results?", a: "Not published yet. We show US results from the same system and start with a small test budget." },
    ],
    nearby: "All twelve Berlin districts, plus Potsdam and Brandenburg.",
    parent: { name: "Lead generation agency in Germany", href: L("germany") },
    siblings: [{ name: "Munich", href: L("munich-germany") }, { name: "London", href: L("london-uk") }, { name: "Dubai", href: L("dubai-uae") }],
    industries: [{ name: "SaaS", href: "/for/saas" }, { name: "Agencies", href: "/for/agencies" }],
  },
  {
    slug: "munich-germany",
    kind: "city",
    country: "Germany",
    name: "Munich",
    region: "Germany",
    stateName: "Germany",
    title: "Lead Generation Agency in Munich | QualifiedLeadsX",
    description: "Lead generation for Munich B2B, software and industrial firms: Meta ads, qualified leads and booked sales calls from a remote, English-speaking team.",
    h1: "Lead Generation Agency in Munich",
    keywords: ["lead generation agency munich", "lead generation munich", "b2b lead generation munich"],
    intro:
      "QualifiedLeadsX works remotely with Munich companies that sell on a call or a demo: B2B service firms, software companies, industrial suppliers and consultants. We run Meta ads, qualify every lead with your questions, reply quickly and book calls in Central European Time. Our site and strategy calls are in English. We have no Munich office and no published Munich case study; the results below are from US campaigns.",
    marketIntro:
      "Munich is the capital of Bavaria and Germany's third largest city, known for engineering, automotive, insurance and software. Deals here tend to be large and slow, so the quality of each booked call matters more than the number of leads.",
    facts: [
      { value: "1,608,040", label: "people with their main residence in Munich on 31 October 2026 (city register)", source: "City of Munich Statistical Office", sourceUrl: "https://stadt.muenchen.de/infos/statistik-bevoelkerung.html" },
    ],
    proofIntro: proofIntro("Munich"),
    proof: [P.luxuryRE, P.medSpa],
    servicesIntro: "What Munich companies ask us for:",
    whoFor:
      "Munich enquiries are mostly B2B: suppliers to industry, software and IT service firms, and specialist consultancies. Their buyers are a small number of decision makers, so the form asks about company size, role and project timing before a call is offered. As in Berlin, campaigns aimed at English-speaking export markets are the closest match to our published work; German-language campaigns should be discussed on the call.",
    services: [S.b2b, S.manufacturers, S.saas, S.appt],
    rules: RULES.de,
    rulesNote: NOTE,
    pricing: price("Munich", "euros"),
    faqs: [
      { q: "Do you work with industrial and manufacturing firms?", a: "Yes. Leads are asked about company size, role and project timing before a call is booked, so sales engineers speak only with qualified buyers." },
      { q: "Are you based in Munich?", a: "No. We work remotely and have no Munich office. Calls are held online." },
      { q: "Do you work in German?", a: "Our site and strategy calls are in English. For German-language campaigns, ask on the call and we will say plainly whether we are the right fit." },
      { q: "Do you have Munich results?", a: "Not published yet. We show US results from the same system and start with a small test budget." },
    ],
    nearby: "Munich and its surrounding districts, plus Augsburg, Ingolstadt, Nuremberg and the rest of Bavaria.",
    parent: { name: "Lead generation agency in Germany", href: L("germany") },
    siblings: [{ name: "Berlin", href: L("berlin-germany") }, { name: "Abu Dhabi", href: L("abu-dhabi-uae") }, { name: "Vancouver", href: L("vancouver-canada") }],
    industries: [{ name: "Manufacturers", href: "/for/manufacturers" }, { name: "B2B service firms", href: "/for/b2b-services" }],
  },

  /* ------------------------------------ UAE ------------------------------------ */
  {
    slug: "united-arab-emirates",
    kind: "country",
    country: "United Arab Emirates",
    name: "United Arab Emirates",
    inName: "the UAE",
    region: "UAE",
    stateName: "United Arab Emirates",
    title: "Lead Generation Agency in the UAE | QualifiedLeadsX",
    description: "Lead generation agency for UAE businesses: Meta ads, qualified leads and booked appointments, planned around the UAE's 2024 telemarketing rules.",
    h1: "Lead Generation Agency in the UAE",
    keywords: ["lead generation agency uae", "lead generation companies uae", "b2b lead generation uae", "lead generation dubai"],
    intro:
      "QualifiedLeadsX is a done-for-you lead generation agency that works remotely with UAE businesses that sell on a call, a viewing or a consultation: real estate brokerages, clinics, consultancies, business setup firms and B2B service companies. We run Meta ads in your ad account, qualify each lead with your questions, make contact quickly and book appointments in Gulf Standard Time. We have no UAE office and no published UAE case study; the results on this page are from US campaigns.",
    marketIntro:
      "The UAE's population grew by 5.7% in 2024, and the Ministry of Economy and Tourism reports more than 1.4 million companies by the end of 2025. Since August 2024 the country has also had specific rules on marketing calls, which changed how leads can be followed up.",
    facts: [
      { value: "11.29 million", label: "people living in the UAE in 2024 (approximate official figure)", source: "Federal Competitiveness and Statistics Centre, Unified UAE Numbers", sourceUrl: "https://fcsc.gov.ae/wp-content/uploads/2025/12/UAE-Unified-Numbers-En.pdf" },
      { value: "1.4 million+", label: "companies in the UAE by the end of 2025, as stated by the Ministry of Economy and Tourism", source: "UAE Ministry of Economy and Tourism", sourceUrl: "https://www.moet.gov.ae/en/-/ministry-of-economy-and-tourism-reviews-new-amendments-to-the-commercial-companies-law-and-their-pivotal-role-in-enhancing-competitiveness-of-the-uae-s-business-environment" },
    ],
    proofIntro: proofIntro("the UAE"),
    proof: [P.luxuryRE, P.medSpa],
    servicesIntro: "What UAE businesses ask us for:",
    whoFor:
      "The UAE fits our model where the sale is high in value and starts with a conversation: property, private healthcare and aesthetics, business setup and professional services. Buyers are residents from many countries plus overseas investors, so campaigns are often split by audience and sometimes by language. The telemarketing rules make inbound leads, where the person asks to be contacted, the safer base for follow-up. Tell us on the call if you need Arabic ads or callers and we will say plainly whether we are the right fit.",
    services: [S.realEstate, S.medSpas, S.b2b, S.highTicket],
    rules: RULES.ae,
    rulesNote: NOTE,
    pricing: price("the UAE", "UAE dirhams or US dollars"),
    faqs: [
      { q: "Do you have an office in the UAE?", a: "No. QualifiedLeadsX works remotely, with a registered address in Wyoming, USA and a team in New Delhi, India. India Standard Time is 1 hour 30 minutes ahead of the UAE, so our working days almost match." },
      { q: "Do you have UAE case studies?", a: "Not published yet. The results shown are from US campaigns using the same system. A UAE campaign starts with a small test budget so the real local cost is known before scaling." },
      { q: "How do the UAE telemarketing rules affect follow-up?", a: "Cabinet Resolution No. 56 of 2024 requires prior approval for marketing calls, bars calls to numbers on the DNCR opt-out register and limits marketing calls to 9:00 am to 6:00 pm. How your leads are contacted is agreed with you before launch, and your own licensing position is yours to confirm." },
      { q: "Can you target overseas property investors?", a: "Yes. Campaigns can target buyers in other countries as well as UAE residents, with separate ad sets so each audience's cost per appointment is visible." },
      { q: "Which emirates do you cover?", a: "All seven: Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain." },
    ],
    nearby: "Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain.",
    parent: HUB,
    siblings: [{ name: "the UK", href: L("united-kingdom") }, { name: "Australia", href: L("australia") }, { name: "Canada", href: L("canada") }, { name: "Germany", href: L("germany") }],
    children: [{ name: "Dubai", href: L("dubai-uae") }, { name: "Abu Dhabi", href: L("abu-dhabi-uae") }],
    industries: [{ name: "Med spas", href: "/for/med-spas" }, { name: "Consultants", href: "/for/consultants" }, { name: "B2B service firms", href: "/for/b2b-services" }],
  },
  {
    slug: "dubai-uae",
    kind: "city",
    country: "United Arab Emirates",
    name: "Dubai",
    region: "UAE",
    stateName: "United Arab Emirates",
    title: "Lead Generation Agency in Dubai | QualifiedLeadsX",
    description: "Lead generation for Dubai real estate, clinics and service firms: Meta ads, qualified leads and booked appointments from a remote team.",
    h1: "Lead Generation Agency in Dubai",
    keywords: ["lead generation agency dubai", "lead generation companies in dubai", "lead generation dubai", "real estate lead generation dubai"],
    intro:
      "QualifiedLeadsX works remotely with Dubai businesses that sell on a call, a viewing or a consultation: real estate brokerages and developers, aesthetics and dental clinics, business setup firms and consultancies. We run Meta ads, qualify every lead with your questions, reply quickly and book appointments in Dubai time. We have no Dubai office and no published Dubai case study; the results below are from US campaigns.",
    marketIntro:
      "Dubai's resident population passed 4.5 million in 2025 after growing 7.5% in a year, and the Dubai Chamber of Commerce counted more than 71,000 new member companies in the same year. Few markets add customers and competitors this quickly.",
    facts: [
      { value: "4.58 million", label: "residents of Dubai at the end of 2025, up 7.5% in a year", source: "Dubai Data and Statistics Establishment", sourceUrl: "https://www.wam.ae/en/article/c1hd5qo-dubai-population-tops-4580-million-end-2025" },
      { value: "292,486", label: "active member companies of the Dubai Chamber of Commerce at the end of 2025", source: "Dubai Chambers", sourceUrl: "https://www.dubaichambers.com/en/w/indian-businesses-top-list-of-foreign-new-companies-joining-dubai-chamber-of-commerce-during-2025-with-more-than-18-000-companies-registered-reflecting-11-growth" },
    ],
    proofIntro: proofIntro("Dubai"),
    proof: [P.luxuryRE, P.medSpa],
    servicesIntro: "What Dubai businesses ask us for:",
    whoFor:
      "Property is the largest category. Brokerages and developers want buyers and investors who have stated a budget, a purpose and a timeline before an agent calls, and many of those buyers live abroad. Clinics in areas such as Jumeirah, Downtown and Dubai Marina want booked consultations. Business setup and advisory firms want founders who are ready to move. In each case the form does the filtering, so your team spends its time on serious enquiries.",
    services: [S.realEstate, S.medSpas, S.highTicket, S.appt],
    rules: RULES.ae,
    rulesNote: NOTE,
    pricing: price("Dubai", "UAE dirhams or US dollars"),
    faqs: [
      { q: "Do you generate real estate leads in Dubai?", a: "Yes. Leads are asked about budget, purpose, property type and timeline before a call or viewing is booked. Our closest published result is 10 luxury buyer appointments in 24 hours in a US campaign." },
      { q: "Are you based in Dubai?", a: "No. We work remotely and have no Dubai office. Our team's working day is 1 hour 30 minutes ahead of Dubai time." },
      { q: "Can you target investors outside the UAE?", a: "Yes. Separate ad sets can target buyers in other countries, so you can compare the cost per appointment for residents and overseas investors." },
      { q: "Do you have Dubai results?", a: "Not published yet. We show US results from the same system and start with a small test budget to find the real local cost." },
    ],
    nearby: "Downtown Dubai, Business Bay, Dubai Marina, Jumeirah, Deira, Al Barsha and Dubai South, plus Sharjah and Ajman.",
    parent: { name: "Lead generation agency in the UAE", href: L("united-arab-emirates") },
    siblings: [{ name: "Abu Dhabi", href: L("abu-dhabi-uae") }, { name: "London", href: L("london-uk") }, { name: "Berlin", href: L("berlin-germany") }],
    industries: [{ name: "Real estate investors", href: "/for/real-estate-investors" }, { name: "Med spas", href: "/for/med-spas" }],
  },
  {
    slug: "abu-dhabi-uae",
    kind: "city",
    country: "United Arab Emirates",
    name: "Abu Dhabi",
    region: "UAE",
    stateName: "United Arab Emirates",
    title: "Lead Generation Agency in Abu Dhabi | QualifiedLeadsX",
    description: "Lead generation for Abu Dhabi service businesses: Meta ads, qualified leads and booked appointments in Gulf Standard Time, from a remote team.",
    h1: "Lead Generation Agency in Abu Dhabi",
    keywords: ["lead generation agency abu dhabi", "lead generation abu dhabi", "b2b lead generation abu dhabi"],
    intro:
      "QualifiedLeadsX works remotely with Abu Dhabi businesses that sell on a call, a viewing or a consultation: professional and B2B service firms, clinics, property companies and consultancies. We run Meta ads, qualify every lead with your questions, reply quickly and book appointments in Gulf Standard Time. We have no Abu Dhabi office and no published Abu Dhabi case study; the results below are from US campaigns.",
    marketIntro:
      "Abu Dhabi is the capital and the largest emirate by area. About two thirds of its residents live in the Abu Dhabi region itself, with the rest in Al Ain and Al Dhafra, so one emirate is really three separate markets.",
    facts: [
      { value: "4,135,985", label: "people living in the emirate of Abu Dhabi in 2024, up 7.5% in a year", source: "Statistics Centre Abu Dhabi", sourceUrl: "https://scad.gov.ae/web/guest/w/abu-dhabi-population-in-2024-grows-7-5-to-reach-4-14m" },
      { value: "986,910", label: "of them live in the Al Ain region", source: "Statistics Centre Abu Dhabi", sourceUrl: "https://scad.gov.ae/web/guest/w/abu-dhabi-population-in-2024-grows-7-5-to-reach-4-14m" },
    ],
    proofIntro: proofIntro("Abu Dhabi"),
    proof: [P.medSpa, P.luxuryRE],
    servicesIntro: "What Abu Dhabi businesses ask us for:",
    whoFor:
      "Abu Dhabi's economy leans toward government, energy, finance and large contractors, so more of the demand here is B2B than in Dubai. Service firms want meetings with procurement and department heads; clinics and property companies on Abu Dhabi island, Al Reem, Saadiyat and Yas want booked consultations and viewings. Campaigns for Al Ain are run separately, because its audience and costs differ from the capital's.",
    services: [S.b2b, S.medSpas, S.realEstate, S.appt],
    rules: RULES.ae,
    rulesNote: NOTE,
    pricing: price("Abu Dhabi", "UAE dirhams or US dollars"),
    faqs: [
      { q: "Do you cover Al Ain as well as Abu Dhabi city?", a: "Yes. Abu Dhabi city, Al Ain and Al Dhafra are run as separate ad sets, because each has a different audience and cost per appointment." },
      { q: "Are you based in Abu Dhabi?", a: "No. We work remotely and have no Abu Dhabi office. Our team's working day is 1 hour 30 minutes ahead of UAE time." },
      { q: "Can one campaign cover Abu Dhabi and Dubai?", a: "Yes. The two cities are about an hour and a half apart by road, and many firms serve both. Each gets its own ad set so results can be compared." },
      { q: "Do you have Abu Dhabi results?", a: "Not published yet. We show US results from the same system and start with a small test budget." },
    ],
    nearby: "Abu Dhabi island, Al Reem, Saadiyat, Yas, Khalifa City and Mussafah, plus Al Ain and Al Dhafra.",
    parent: { name: "Lead generation agency in the UAE", href: L("united-arab-emirates") },
    siblings: [{ name: "Dubai", href: L("dubai-uae") }, { name: "Munich", href: L("munich-germany") }, { name: "Sydney", href: L("sydney-australia") }],
    industries: [{ name: "B2B service firms", href: "/for/b2b-services" }, { name: "Consultants", href: "/for/consultants" }],
  },
  /* ------------------- 11 Dec 2026: second batch of cities ------------------- */
  {
    slug: "birmingham-uk",
    kind: "city",
    country: "United Kingdom",
    name: "Birmingham",
    region: "UK",
    stateName: "United Kingdom",
    title: "Lead Generation Agency in Birmingham UK | QualifiedLeadsX",
    description: "Lead generation for Birmingham and West Midlands businesses: Meta ads, qualified leads and booked appointments, with every lead exclusive to you.",
    h1: "Lead Generation Agency in Birmingham",
    keywords: ["lead generation agency birmingham", "lead generation birmingham uk", "b2b lead generation birmingham"],
    intro:
      "QualifiedLeadsX works with businesses in Birmingham and the wider West Midlands that sell on a call or a visit: trades and home improvement firms, professional practices, clinics, manufacturers and B2B service companies. We run Meta ads, qualify every lead with your questions, reply within minutes and book appointments in UK time. We work online and have no published Birmingham case study; the results below are from US campaigns.",
    marketIntro:
      "Birmingham is home to more than 1.1 million people and sits at the centre of a region of more than six million people. The official figures:",
    facts: [
      { value: "1,176,960", label: "people living in Birmingham at mid-2025", source: "Office for National Statistics, local statistics for Birmingham", sourceUrl: "https://www.ons.gov.uk/explore-local-statistics/areas/E08000025-birmingham/indicators" },
      { value: "6,205,854", label: "people living in the West Midlands region at mid-2025", source: "Office for National Statistics, local statistics for the West Midlands region", sourceUrl: "https://www.ons.gov.uk/explore-local-statistics/areas/E12000005-west-midlands/indicators" },
    ],
    proofIntro: proofIntro("Birmingham"),
    proof: [P.remodel, P.hvac],
    servicesIntro: "What Birmingham businesses ask us for:",
    whoFor:
      "Birmingham businesses rarely stop at the city boundary. Trades and home improvement firms usually cover Solihull, Sandwell, Dudley and Walsall as well, and choose the postcodes their vans can reach in a working day. Professional and B2B firms around the city centre, the Jewellery Quarter and Edgbaston often sell across the Midlands or the whole UK. Manufacturers and engineering suppliers in the wider region need enquiries from buyers and distributors, qualified on order size. The system is the same for each; the targeting and the questions change.",
    services: [S.home, S.b2b, S.manufacturers, S.appt],
    rules: RULES.uk,
    rulesNote: NOTE,
    pricing: price("Birmingham", "pounds sterling"),
    faqs: [
      { q: "Do you cover Solihull, Wolverhampton and the Black Country?", a: "Yes. Campaigns can target Birmingham only or include Solihull, Sandwell, Dudley, Walsall, Wolverhampton and Coventry, with a separate ad set for each area you serve." },
      { q: "Are you based in Birmingham?", a: "No. We work online and have no Birmingham office. Calls are held by video and appointments are booked in UK time." },
      { q: "Do you have Birmingham results?", a: "Not published yet. We show US results from the same system and start with a small test budget so you see real local costs first." },
      { q: "Can you generate leads for Midlands manufacturers?", a: "Yes. Enquiries are qualified on company type, order size and timing before a call is booked, so your sales team speaks to buyers rather than students and suppliers." },
    ],
    nearby: "Birmingham city centre, the Jewellery Quarter, Edgbaston, Harborne, Sutton Coldfield, Solihull, West Bromwich, Dudley, Walsall, Wolverhampton and Coventry.",
    parent: { name: "Lead generation agency in the UK", href: L("united-kingdom") },
    siblings: [{ name: "London", href: L("london-uk") }, { name: "Manchester", href: L("manchester-uk") }, { name: "Edinburgh", href: L("edinburgh-uk") }],
    industries: [{ name: "Home improvement", href: "/for/home-improvement" }, { name: "Manufacturers", href: "/for/manufacturers" }],
  },
  {
    slug: "edinburgh-uk",
    kind: "city",
    country: "United Kingdom",
    name: "Edinburgh",
    region: "UK",
    stateName: "United Kingdom",
    title: "Lead Generation Agency in Edinburgh | QualifiedLeadsX",
    description: "Lead generation for Edinburgh and Lothian businesses: Meta ads, qualified leads and booked appointments for financial, professional and trade firms.",
    h1: "Lead Generation Agency in Edinburgh",
    keywords: ["lead generation agency edinburgh", "lead generation edinburgh", "lead generation scotland"],
    intro:
      "QualifiedLeadsX works with businesses in Edinburgh and the Lothians that sell on a call or a consultation: financial planners, professional practices, software firms, clinics and home improvement companies. We run Meta ads, qualify every lead, reply within minutes and book appointments in UK time. We work online and have no published Edinburgh case study; the results below are from US campaigns.",
    marketIntro:
      "Edinburgh is Scotland's capital and its second largest council area by population. The official figure:",
    facts: [
      { value: "531,370", label: "people living in the City of Edinburgh council area at 30 June 2025", source: "National Records of Scotland, council area profile for City of Edinburgh", sourceUrl: "https://www.nrscotland.gov.uk/statistics-and-data/council-area-profiles/edinburgh-city" },
    ],
    proofIntro: proofIntro("Edinburgh"),
    proof: [P.medSpa, P.remodel],
    servicesIntro: "What Edinburgh businesses ask us for:",
    whoFor:
      "Edinburgh has a large financial and professional services community for a city of its size, so many of the firms we speak to are planners, advisers and consultancies that need prospects who meet a minimum. For them the survey asks about assets, role or budget before any call is offered. Trades and home improvement firms work differently: they target the neighbourhoods they serve, from Leith and Portobello to Morningside and Corstorphine, and often East Lothian, Midlothian and West Lothian too.",
    services: [S.b2b, S.highTicket, S.home, S.appt],
    rules: RULES.uk,
    rulesNote: NOTE,
    pricing: price("Edinburgh", "pounds sterling"),
    faqs: [
      { q: "Do you cover the Lothians and Fife?", a: "Yes. Campaigns can target Edinburgh only or include Musselburgh, Dalkeith, Livingston and towns in Fife across the Forth, with a separate ad set for each area." },
      { q: "Can an Edinburgh firm run a Scotland-wide campaign?", a: "Yes. Targeting is set by where your clients are. One campaign can cover Edinburgh, Glasgow, Aberdeen and Dundee with separate ad sets, so you see the cost per appointment in each." },
      { q: "Are you based in Edinburgh?", a: "No. We work online and have no Edinburgh office. Calls are held by video and appointments are booked in UK time." },
      { q: "Do you have Edinburgh results?", a: "Not published yet. We show US results from the same system and start with a small test budget so you see real local costs first." },
    ],
    nearby: "The Old Town and New Town, Leith, Stockbridge, Morningside, Corstorphine, Portobello and South Queensferry, plus Musselburgh, Dalkeith and Livingston.",
    parent: { name: "Lead generation agency in the UK", href: L("united-kingdom") },
    siblings: [{ name: "London", href: L("london-uk") }, { name: "Manchester", href: L("manchester-uk") }, { name: "Birmingham", href: L("birmingham-uk") }],
    industries: [{ name: "Financial advisors", href: "/for/financial-advisors" }, { name: "Consultants", href: "/for/consultants" }],
  },
  {
    slug: "brisbane-australia",
    kind: "city",
    country: "Australia",
    name: "Brisbane",
    region: "Australia",
    stateName: "Australia",
    title: "Lead Generation Agency in Brisbane | QualifiedLeadsX",
    description: "Lead generation for Brisbane and South East Queensland businesses: Meta ads, qualified leads and booked appointments, exclusive to your business.",
    h1: "Lead Generation Agency in Brisbane",
    keywords: ["lead generation agency brisbane", "lead generation brisbane", "b2b lead generation brisbane"],
    intro:
      "QualifiedLeadsX works with businesses in Brisbane and South East Queensland that sell on a call or a site visit: builders and renovation firms, solar and air conditioning companies, clinics, coaches and B2B service firms. We run Meta ads, qualify every lead, reply within minutes and book appointments in Brisbane time. We work online and have no published Brisbane case study; the results below are from US campaigns.",
    marketIntro:
      "Greater Brisbane grew by more than 58,000 people in the year to June 2025. The official figures:",
    facts: [
      { value: "2,833,524", label: "people living in Greater Brisbane at 30 June 2025 (preliminary estimate)", source: "Australian Bureau of Statistics, Regional population, 2024-25", sourceUrl: "https://www.abs.gov.au/statistics/people/population/regional-population/latest-release" },
      { value: "1,375,301", label: "people living in the Brisbane City Council area at 30 June 2025 (preliminary estimate)", source: "Australian Bureau of Statistics, Regional population, 2024-25 data cube", sourceUrl: "https://www.abs.gov.au/statistics/people/population/regional-population/2024-25/32180DS0002_2024-25.xlsx" },
    ],
    proofIntro: proofIntro("Brisbane"),
    proof: [P.hvac, P.remodel],
    servicesIntro: "What Brisbane businesses ask us for:",
    whoFor:
      "A growing population means steady demand for building, renovation, cooling and solar, and those trades make up many of our Brisbane conversations. They want homeowners booked for a quote in the suburbs they serve, north or south of the river, and often in Moreton Bay, Logan, Ipswich and Redland as well. Clinics, coaches and B2B firms use the same system with different questions. Queensland does not observe daylight saving, so appointment times and reminders are set in Brisbane time all year.",
    services: [S.home, S.hvac, S.medSpas, S.appt],
    rules: RULES.au,
    rulesNote: NOTE,
    pricing: price("Brisbane", "Australian dollars"),
    faqs: [
      { q: "Do you cover the Gold Coast and Sunshine Coast?", a: "Yes. Campaigns can target Brisbane only or include Moreton Bay, Logan, Ipswich, Redland, the Gold Coast and the Sunshine Coast, with a separate ad set for each area." },
      { q: "Are you based in Brisbane?", a: "No. We work online and have no Brisbane office. Calls are held by video and appointments are booked in Brisbane time." },
      { q: "Do you have Brisbane results?", a: "Not published yet. We show US results from the same system and start with a small test budget so you see real local costs first." },
      { q: "Can you book quotes for Brisbane trades?", a: "Yes. Homeowners answer questions about the job, ownership and timing in the form and are booked for a site visit, with reminders to protect the show rate." },
    ],
    nearby: "The CBD, Fortitude Valley, South Brisbane, Toowong, Indooroopilly, Chermside and Carindale, plus Moreton Bay, Logan, Ipswich and Redland.",
    parent: { name: "Lead generation agency in Australia", href: L("australia") },
    siblings: [{ name: "Sydney", href: L("sydney-australia") }, { name: "Melbourne", href: L("melbourne-australia") }, { name: "Perth", href: L("perth-australia") }],
    industries: [{ name: "Home improvement", href: "/for/home-improvement" }, { name: "HVAC", href: "/for/hvac" }],
  },
  {
    slug: "perth-australia",
    kind: "city",
    country: "Australia",
    name: "Perth",
    region: "Australia",
    stateName: "Australia",
    title: "Lead Generation Agency in Perth | QualifiedLeadsX",
    description: "Lead generation for Perth and Western Australia businesses: Meta ads, qualified leads and booked appointments, exclusive to your business.",
    h1: "Lead Generation Agency in Perth",
    keywords: ["lead generation agency perth", "lead generation perth", "b2b lead generation perth"],
    intro:
      "QualifiedLeadsX works with businesses in Perth and Western Australia that sell on a call or a site visit: builders and renovation firms, solar and air conditioning companies, clinics, and B2B and industrial service firms. We run Meta ads, qualify every lead, reply within minutes and book appointments in Perth time. We work online and have no published Perth case study; the results below are from US campaigns.",
    marketIntro:
      "Greater Perth added about 58,000 people in the year to June 2025, a rise of 2.4%. The official figure:",
    facts: [
      { value: "2,452,765", label: "people living in Greater Perth at 30 June 2025 (preliminary estimate), up 2.4% in a year", source: "Australian Bureau of Statistics, Regional population, 2024-25", sourceUrl: "https://www.abs.gov.au/statistics/people/population/regional-population/latest-release" },
    ],
    proofIntro: proofIntro("Perth"),
    proof: [P.remodel, P.hvac],
    servicesIntro: "What Perth businesses ask us for:",
    whoFor:
      "Perth stretches a long way north and south along the coast, from Joondalup to Rockingham and Mandurah, so service-area targeting matters more here than in a compact city. Builders, renovators and solar installers pick the corridors they can reach and run a separate ad set for each. B2B and industrial service firms usually sell across Western Australia or nationally, and their campaigns are targeted by role and company type. Perth is two to three hours behind the east coast, and all bookings are made in Perth time.",
    services: [S.home, S.hvac, S.b2b, S.appt],
    rules: RULES.au,
    rulesNote: NOTE,
    pricing: price("Perth", "Australian dollars"),
    faqs: [
      { q: "Do you cover Fremantle, Joondalup and Mandurah?", a: "Yes. Campaigns can target any part of Greater Perth, including Fremantle, Joondalup, Stirling, Midland, Armadale, Rockingham and Mandurah, with a separate ad set per area." },
      { q: "Are you based in Perth?", a: "No. We work online and have no Perth office. Calls are held by video and appointments are booked in Perth time." },
      { q: "Do you have Perth results?", a: "Not published yet. We show US results from the same system and start with a small test budget so you see real local costs first." },
      { q: "Can a Perth business run a national campaign?", a: "Yes. Targeting is set by where your customers are. One account can run Perth, Sydney, Melbourne and Brisbane as separate ad sets, each with its own cost per appointment." },
    ],
    nearby: "The CBD, Northbridge, Subiaco, South Perth, Victoria Park, Fremantle, Joondalup, Stirling, Midland, Armadale, Rockingham and Mandurah.",
    parent: { name: "Lead generation agency in Australia", href: L("australia") },
    siblings: [{ name: "Sydney", href: L("sydney-australia") }, { name: "Melbourne", href: L("melbourne-australia") }, { name: "Brisbane", href: L("brisbane-australia") }],
    industries: [{ name: "Home improvement", href: "/for/home-improvement" }, { name: "B2B services", href: "/for/b2b-services" }],
  },
  {
    slug: "calgary-canada",
    kind: "city",
    country: "Canada",
    name: "Calgary",
    region: "Canada",
    stateName: "Canada",
    title: "Lead Generation Agency in Calgary | QualifiedLeadsX",
    description: "Lead generation for Calgary and southern Alberta businesses: Meta ads, qualified leads and booked appointments, exclusive to your business.",
    h1: "Lead Generation Agency in Calgary",
    keywords: ["lead generation agency calgary", "lead generation calgary", "b2b lead generation calgary"],
    intro:
      "QualifiedLeadsX works with businesses in Calgary and southern Alberta that sell on a call or a visit: home service and renovation companies, real estate teams, financial advisors and B2B service firms. We run Meta ads, qualify every lead, reply within minutes and book appointments in Mountain Time. We work online and have no published Calgary case study; the results below are from US campaigns.",
    marketIntro:
      "Calgary is the largest city in Alberta. The official census figures:",
    facts: [
      { value: "1,306,784", label: "people living in the city of Calgary at the 2021 Census", source: "Statistics Canada, Census Profile, 2021 Census of Population", sourceUrl: "https://www12.statcan.gc.ca/census-recensement/2021/dp-pd/prof/details/page.cfm?Lang=E&SearchText=calgary&GENDERlist=1&STATISTIClist=1&DGUIDlist=2021A00054806016&HEADERlist=0" },
      { value: "1,481,806", label: "people living in the Calgary census metropolitan area at the 2021 Census, up 6.4% from 2016", source: "Statistics Canada, Focus on Geography Series, 2021 Census", sourceUrl: "https://www12.statcan.gc.ca/census-recensement/2021/as-sa/fogs-spg/page.cfm?lang=E&topic=1&dguid=2021S0503825" },
    ],
    proofIntro: proofIntro("Calgary"),
    proof: [P.hvac, P.luxuryRE],
    servicesIntro: "What Calgary businesses ask us for:",
    whoFor:
      "Calgary is organised by quadrant, and most home service companies describe their territory that way: the northwest and southwest, or everything south of the river. Furnace, air conditioning and renovation firms want homeowners booked for a visit in those areas and in Airdrie, Cochrane, Chestermere and Okotoks. Real estate teams want buyers and sellers qualified on timeline. Advisors and B2B firms want meetings with people who meet a minimum, and the survey screens for that before a call is offered.",
    services: [S.hvac, S.home, S.realEstate, S.appt],
    rules: RULES.ca,
    rulesNote: NOTE,
    pricing: price("Calgary", "Canadian dollars"),
    faqs: [
      { q: "Do you cover Airdrie, Cochrane and Okotoks?", a: "Yes. Campaigns can target Calgary only, single quadrants, or the wider region including Airdrie, Cochrane, Chestermere and Okotoks, with a separate ad set per area." },
      { q: "Are you based in Calgary?", a: "No. We work online and have no Calgary office. Calls are held by video and appointments are booked in Mountain Time." },
      { q: "Do you have Calgary results?", a: "Not published yet. We show US results from the same system and start with a small test budget so you see real local costs first." },
      { q: "Can one campaign cover Calgary and Edmonton?", a: "Yes. One account can run each city as its own ad set, so you see cost per appointment in Calgary and Edmonton separately and can move budget between them." },
    ],
    nearby: "Downtown, the Beltline, Kensington and all four quadrants, plus Airdrie, Cochrane, Chestermere and Okotoks.",
    parent: { name: "Lead generation agency in Canada", href: L("canada") },
    siblings: [{ name: "Toronto", href: L("toronto-canada") }, { name: "Vancouver", href: L("vancouver-canada") }, { name: "Montreal", href: L("montreal-canada") }],
    industries: [{ name: "HVAC", href: "/for/hvac" }, { name: "Home improvement", href: "/for/home-improvement" }],
  },
  {
    slug: "montreal-canada",
    kind: "city",
    country: "Canada",
    name: "Montreal",
    region: "Canada",
    stateName: "Canada",
    title: "Lead Generation Agency in Montreal | QualifiedLeadsX",
    description: "Lead generation for Montreal businesses: Meta ads, qualified leads and booked appointments for B2B, software, clinic and home service firms.",
    h1: "Lead Generation Agency in Montreal",
    keywords: ["lead generation agency montreal", "lead generation montreal", "b2b lead generation montreal"],
    intro:
      "QualifiedLeadsX works with businesses in Montreal and its suburbs that sell on a call or a consultation: software and B2B service firms, clinics, real estate teams and home service companies. We run Meta ads, qualify every lead, reply within minutes and book appointments in Eastern Time. We work online and have no published Montreal case study; the results below are from US campaigns.",
    marketIntro:
      "Montreal is the second largest metropolitan area in Canada. The official census figures:",
    facts: [
      { value: "1,762,949", label: "people living in the city of Montreal at the 2021 Census", source: "Statistics Canada, Census Profile, 2021 Census of Population", sourceUrl: "https://www12.statcan.gc.ca/census-recensement/2021/dp-pd/prof/details/page.cfm?Lang=E&SearchText=montreal&DGUIDlist=2021A00052466023%2C2021S051224662229&GENDERlist=1&STATISTIClist=1&HEADERlist=0" },
      { value: "4,291,732", label: "people living in the Montreal census metropolitan area at the 2021 Census, up 4.6% from 2016", source: "Statistics Canada, Focus on Geography Series, 2021 Census", sourceUrl: "https://www12.statcan.gc.ca/census-recensement/2021/as-sa/fogs-spg/Page.cfm?lang=e&topic=1&dguid=2021S0503462" },
    ],
    proofIntro: proofIntro("Montreal"),
    proof: [P.medSpa, P.luxuryRE],
    servicesIntro: "What Montreal businesses ask us for:",
    whoFor:
      "Language is the first decision in a Montreal campaign. Our site and strategy calls are in English, and the work closest to our published results is English-language: software and B2B companies with clients across Canada and the United States, and local businesses serving English-speaking customers in areas such as the West Island and Westmount. If your customers expect French ads and French follow-up, raise it on the call and we will tell you plainly whether we can serve the campaign well.",
    services: [S.saas, S.b2b, S.medSpas, S.appt],
    rules: RULES.ca,
    rulesNote: NOTE,
    pricing: price("Montreal", "Canadian dollars"),
    faqs: [
      { q: "Do you run campaigns in French?", a: "Our site and strategy calls are in English. If your customers are French speaking, raise it on the call and we will tell you plainly whether we can serve the campaign well." },
      { q: "Do you cover Laval, Longueuil and the West Island?", a: "Yes. Campaigns can target Montreal only or include Laval, Longueuil, Brossard, Terrebonne and the West Island, with a separate ad set per area." },
      { q: "Are you based in Montreal?", a: "No. We work online and have no Montreal office. Calls are held by video and appointments are booked in Eastern Time." },
      { q: "Do you have Montreal results?", a: "Not published yet. We show US results from the same system and start with a small test budget so you see real local costs first." },
    ],
    nearby: "Downtown (Ville-Marie), the Plateau, Rosemont, Verdun, Saint-Laurent and Westmount, plus Laval, Longueuil, Brossard and the West Island.",
    parent: { name: "Lead generation agency in Canada", href: L("canada") },
    siblings: [{ name: "Toronto", href: L("toronto-canada") }, { name: "Vancouver", href: L("vancouver-canada") }, { name: "Calgary", href: L("calgary-canada") }],
    industries: [{ name: "SaaS", href: "/for/saas" }, { name: "B2B services", href: "/for/b2b-services" }],
  },
  {
    slug: "hamburg-germany",
    kind: "city",
    country: "Germany",
    name: "Hamburg",
    region: "Germany",
    stateName: "Germany",
    title: "Lead Generation Agency in Hamburg | QualifiedLeadsX",
    description: "Lead generation for Hamburg companies selling in English: Meta ads, qualified leads and booked sales meetings for B2B, software and export firms.",
    h1: "Lead Generation Agency in Hamburg",
    keywords: ["lead generation agency hamburg", "lead generation hamburg", "b2b lead generation hamburg"],
    intro:
      "QualifiedLeadsX works with Hamburg companies that sell on a call or a demo and whose buyers can be reached in English: software firms, B2B service companies, consultancies and exporters. We run Meta ads, qualify every lead, reply within minutes and book meetings in Central European Time. We work online and have no published Hamburg case study; the results below are from US campaigns.",
    marketIntro:
      "Hamburg is Germany's second largest city and a federal state in its own right. The official figure:",
    facts: [
      { value: "1,869,473", label: "people living in Hamburg at 31 December 2025 (population update based on the 2022 census)", source: "Statistikamt Nord, Bevoelkerung in Hamburg 2025", sourceUrl: "https://www.statistik-nord.de/presse-veroeffentlichungen/presseinformationen/dokumentenansicht/bevoelkerung-in-hamburg-2025-67900" },
    ],
    proofIntro: proofIntro("Hamburg"),
    proof: [P.medSpa, P.luxuryRE],
    servicesIntro: "What Hamburg companies ask us for:",
    whoFor:
      "Hamburg is a trading city, and many of the firms that contact us sell outside Germany: logistics and trade service companies, software firms and consultancies with clients in the UK, the United States or the Gulf. Campaigns aimed at English-speaking export markets are the closest match to our published work. A campaign aimed at German-speaking consumers in Hamburg's seven districts should be discussed on the call, and we will say plainly whether we are the right fit.",
    services: [S.b2b, S.saas, S.highTicket, S.appt],
    rules: RULES.de,
    rulesNote: NOTE,
    pricing: price("Hamburg", "euros"),
    faqs: [
      { q: "Do you run campaigns in German?", a: "Our site and strategy calls are in English. For German-language campaigns, ask on the call and we will say plainly whether we are the right fit." },
      { q: "Can a Hamburg company use you to win clients abroad?", a: "Yes. That is the most common request. The campaign is targeted at the country and the buyer role you want, and meetings are booked in your Hamburg calendar." },
      { q: "Are you based in Hamburg?", a: "No. We work online and have no Hamburg office. Calls are held by video and appointments are booked in Central European Time." },
      { q: "Do you have Hamburg results?", a: "Not published yet. We show US results from the same system and start with a small test budget so you see real costs first." },
    ],
    nearby: "Hamburg-Mitte, Altona, Eimsbuettel, Hamburg-Nord, Wandsbek, Bergedorf and Harburg, plus Norderstedt, Pinneberg and Ahrensburg.",
    parent: { name: "Lead generation agency in Germany", href: L("germany") },
    siblings: [{ name: "Berlin", href: L("berlin-germany") }, { name: "Munich", href: L("munich-germany") }, { name: "Frankfurt", href: L("frankfurt-germany") }],
    industries: [{ name: "B2B services", href: "/for/b2b-services" }, { name: "SaaS", href: "/for/saas" }],
  },
  {
    slug: "frankfurt-germany",
    kind: "city",
    country: "Germany",
    name: "Frankfurt",
    region: "Germany",
    stateName: "Germany",
    title: "Lead Generation Agency in Frankfurt | QualifiedLeadsX",
    description: "Lead generation for Frankfurt companies selling in English: Meta ads, qualified leads and booked meetings for financial, consulting and B2B firms.",
    h1: "Lead Generation Agency in Frankfurt",
    keywords: ["lead generation agency frankfurt", "lead generation frankfurt", "b2b lead generation frankfurt"],
    intro:
      "QualifiedLeadsX works with Frankfurt companies that sell on a call or a consultation and whose buyers can be reached in English: financial and consulting firms, software companies and B2B service providers. We run Meta ads, qualify every lead, reply within minutes and book meetings in Central European Time. We work online and have no published Frankfurt case study; the results below are from US campaigns.",
    marketIntro:
      "Frankfurt am Main is the largest city in the state of Hesse and the centre of the Rhine-Main region. The official figure:",
    facts: [
      { value: "756,021", label: "people living in Frankfurt am Main at 31 December 2024 (population update based on the 2022 census)", source: "Federal Statistical Office (Destatis), cities by area, population and density at 31 December 2024", sourceUrl: "https://www.destatis.de/DE/Themen/Laender-Regionen/Regionales/Gemeindeverzeichnis/Administrativ/05-staedte.html" },
    ],
    proofIntro: proofIntro("Frankfurt"),
    proof: [P.luxuryRE, P.medSpa],
    servicesIntro: "What Frankfurt companies ask us for:",
    whoFor:
      "Frankfurt is a finance and professional services city with a large international workforce, so English-language campaigns reach more of the local audience here than in most German cities. Consultancies, advisory firms and software companies use us for qualified meetings, often with buyers elsewhere in Europe or in the United States. The survey screens for role, company size and budget before a call is offered. Campaigns for German-speaking consumers across the Rhine-Main region should be discussed on the call.",
    services: [S.b2b, S.highTicket, S.saas, S.appt],
    rules: RULES.de,
    rulesNote: NOTE,
    pricing: price("Frankfurt", "euros"),
    faqs: [
      { q: "Do you run campaigns in German?", a: "Our site and strategy calls are in English. For German-language campaigns, ask on the call and we will say plainly whether we are the right fit." },
      { q: "Do you cover the Rhine-Main region?", a: "Yes. Campaigns can target Frankfurt only or include Offenbach, Eschborn, Bad Homburg, Darmstadt, Wiesbaden and Mainz, with a separate ad set per area." },
      { q: "Are you based in Frankfurt?", a: "No. We work online and have no Frankfurt office. Calls are held by video and appointments are booked in Central European Time." },
      { q: "Do you have Frankfurt results?", a: "Not published yet. We show US results from the same system and start with a small test budget so you see real costs first." },
    ],
    nearby: "The Innenstadt, Westend, Nordend, Sachsenhausen, Bockenheim and Hoechst, plus Offenbach, Eschborn, Bad Homburg, Darmstadt, Wiesbaden and Mainz.",
    parent: { name: "Lead generation agency in Germany", href: L("germany") },
    siblings: [{ name: "Berlin", href: L("berlin-germany") }, { name: "Munich", href: L("munich-germany") }, { name: "Hamburg", href: L("hamburg-germany") }],
    industries: [{ name: "Consultants", href: "/for/consultants" }, { name: "B2B services", href: "/for/b2b-services" }],
  },
];
