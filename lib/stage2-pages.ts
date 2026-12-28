import type { DeepDiveContent } from "@/lib/deep-dive-content";

/**
 * 1 Dec 2026: Stage 2 of the High-Volume Keyword Plan (new Tier A pages with difficulty under 25).
 * Every figure comes from a campaign published on this site (lib/case-studies-data.ts) or from
 * lib/brand-facts.ts. Where an industry has no published case study, the page says so and shows
 * the closest published result, labelled as such. No em or en dashes. No compliance, privacy or
 * outcome claims on medical, financial or legal-adjacent pages.
 */
export type Stage2Page = {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  shortAnswer: string;
  stats?: { value: string; label: string }[];
  breadcrumb: { name: string; url: string }[];
  service: { name: string; description: string; audience: string };
  content: DeepDiveContent;
  faqTitle: string;
  cta: string;
};

const SRC = "Figures from campaigns QualifiedLeadsX ran and published, each with the ad spend shown in the original post. Results vary by offer, market and budget. See all [case studies](/case-studies).";
const IND = { name: "Industries", url: "/for" };
const SVC = { name: "Services", url: "/services" };

const homeServicesTable = {
  head: ["Campaign (closest published results)", "Ad spend", "Result", "Cost"],
  rows: [
    ["Kitchen remodeling, New York (19 days)", "$1,621", "337 booked appointments", "$4.81 per appointment"],
    ["HVAC company, New Jersey", "$1,956", "140 appointments, 12 installs, $38,400", "$13.97 per appointment"],
    ["HVAC company, Florida", "$5,628", "125 appointments, $65,872 net", "$45 per appointment"],
    ["Remodeler, Texas (30 days)", "$12,911", "542 leads", "$23.82 per lead"],
  ],
};

const clinicTable = {
  head: ["Campaign (closest published result)", "Ad spend", "Result", "Cost"],
  rows: [["Med spa, 3 New York clinics", "$10,387", "453 appointments, 303 visits, 247 paying clients, $74,100 revenue", "$22.93 per appointment"]],
};

export const stage2Pages: Stage2Page[] = [
  // ---------------- HVAC marketing agency ----------------
  {
    path: "/for/hvac",
    title: "HVAC Marketing Agency: Booked Installs From Meta Ads",
    description: "HVAC marketing agency running Meta ads, qualification and booking. Published: 140 appointments from $1,956 led to 12 installs and $38,400.",
    keywords: ["hvac marketing agency", "hvac marketing", "hvac advertising"],
    eyebrow: "For HVAC companies",
    h1: "HVAC Marketing Agency for Booked Installs",
    shortAnswer: "QualifiedLeadsX is an HVAC marketing agency that runs Meta ads in your own account, qualifies homeowners on service area and job type, contacts each lead within minutes and books estimates into your calendar. For a New Jersey HVAC company, $1,956 in ads booked 140 appointments that led to 12 installs worth $38,400.",
    stats: [{ value: "140", label: "Booked appointments, NJ" }, { value: "$38,400", label: "Install revenue from $1,956" }, { value: "19.63", label: "Return on ad spend, NJ" }, { value: "$65,872", label: "Net collected, Florida" }],
    breadcrumb: [IND, { name: "HVAC marketing agency", url: "/for/hvac" }],
    service: { name: "HVAC marketing agency", description: "Meta ads, qualification, speed to lead and booked estimates for HVAC companies, run in the company's own ad account.", audience: "HVAC companies and heating and cooling contractors" },
    cta: "Book an HVAC marketing call",
    faqTitle: "HVAC marketing agency: FAQ",
    content: {
      intro: {
        eyebrow: "HVAC marketing",
        title: "What an HVAC marketing agency should deliver",
        paragraphs: [
          "Most HVAC marketing is judged on clicks or leads. Owners care about booked estimates and installs. We build the whole path: Meta ads with seasonal offers, a short form that checks service area, job type and home ownership, follow-up within minutes, and booking into your dispatch calendar.",
          "If you want leads without the agency side, see our [HVAC leads](/hvac-leads) page and the full cost breakdown in [how much do HVAC leads cost](/blog/how-much-do-hvac-leads-cost).",
        ],
      },
      sections: [
        { eyebrow: "Published results", title: "HVAC campaigns we have published", items: [], table: { head: ["Campaign", "Ad spend", "Result", "Cost"], rows: [["HVAC company, New Jersey", "$1,956", "140 appointments, 12 installs, $38,400", "$13.97 per appointment"], ["HVAC company, Florida", "$5,628", "125 appointments, $65,872 net (12.70 ROAS)", "$45 per appointment"], ["HVAC client", "$14,548", "630 OTP-verified leads", "$23.09 per lead"], ["Competitive local market (26 days)", "Not stated", "326 leads", "$4.68 per lead"]] }, note: SRC + " Read the [Florida HVAC case study](/case-studies/florida-hvac-65k-cash-collected)." },
        {
          eyebrow: "How it works",
          title: "How does our HVAC marketing work?",
          numbered: true,
          items: [
            { title: "Seasonal offers", text: "Ads built around what homeowners need now: AC tune-ups before summer, furnace checks before winter, replacement quotes for older systems." },
            { title: "Service-area targeting", text: "Campaigns limited to the ZIP codes your trucks cover, so you do not pay for calls you cannot run." },
            { title: "Qualifying form", text: "Questions on job type (repair, maintenance, replacement), system age, home ownership and timing." },
            { title: "Calls within minutes", text: "Every lead is contacted in under 3 minutes by call, SMS and WhatsApp, before the homeowner calls a competitor." },
            { title: "Booked estimates", text: "Qualified homeowners are booked into your calendar with reminders, and results are reported per install." },
          ],
        },
        {
          eyebrow: "Agency vs lead vendor",
          title: "HVAC marketing agency or HVAC lead vendor?",
          items: [],
          table: { head: ["", "Our HVAC marketing", "Shared lead vendor"], rows: [["Who gets the lead", "Only your company", "Often several contractors"], ["Ad account and data", "Yours", "The vendor's"], ["Follow-up", "Done for you within minutes", "Your office staff"], ["Measured on", "Booked estimates and installs", "Leads delivered"]] },
        },
      ],
      faqs: [
        { q: "What does an HVAC marketing agency do?", a: "An HVAC marketing agency brings in homeowners who need heating or cooling work and turns them into booked estimates. We run Meta ads in your own account, qualify each lead on service area and job type, contact them within minutes and book them into your calendar, then report cost per install." },
        { q: "How much does HVAC marketing cost?", a: "Our work is custom quoted on your market, monthly ad budget and scope, and ad spend is paid directly to Meta. For results, published HVAC campaigns booked appointments for $13.97 and $45 each, and one New Jersey campaign turned $1,956 in ads into $38,400 in installs." },
        { q: "Do Facebook ads work for HVAC companies?", a: "Yes, when the ads lead to a qualifying form and fast follow-up. A Florida HVAC company booked 125 appointments from $5,628 in ads and collected $65,872 net. Our guide to Facebook ads for HVAC companies covers creative, targeting and offers in detail." },
        { q: "Are the leads shared with other HVAC companies?", a: "No. Every lead comes from ads run in your own ad account for your company only, so no competitor receives the same homeowner. You keep the ad account, the audiences and the data if you stop working with us." },
        { q: "How fast can an HVAC campaign start booking jobs?", a: "Campaigns start after the offer, ads, form and follow-up are set up and approved. Published HVAC results include 55 qualified leads in the first 5 days for a new client, from $606 in ads, though every market and season is different." },
      ],
    },
  },
  // ---------------- Pest control ----------------
  {
    path: "/for/pest-control",
    title: "Pest Control Marketing: Booked Service Calls",
    description: "Pest control marketing with Meta ads, fast follow-up and booking. Built from our published home services campaigns; no pest control case study yet.",
    keywords: ["pest control marketing", "pest control advertising", "pest control leads"],
    eyebrow: "For pest control companies",
    h1: "Pest Control Marketing That Books Service Calls",
    shortAnswer: "Our pest control marketing runs Meta ads in your own account for the pests and seasons your market cares about, qualifies homeowners on pest type and location, calls each lead within minutes and books inspections into your calendar. We have not published a pest control case study yet; our closest results are home services campaigns, shown below.",
    breadcrumb: [IND, { name: "Pest control marketing", url: "/for/pest-control" }],
    service: { name: "Pest control marketing", description: "Meta ads, qualification and booked inspections for pest control companies, run in the company's own ad account.", audience: "Pest control and termite companies" },
    cta: "Book a pest control marketing call",
    faqTitle: "Pest control marketing: FAQ",
    content: {
      intro: {
        eyebrow: "Pest control marketing",
        title: "Why pest control leads go cold fast",
        paragraphs: [
          "Someone who just found ants, termites or rodents wants the problem gone today. They fill in a form or call the first company they see, and they book whoever answers first. That makes speed and service-area targeting the two things that decide whether your ad spend turns into jobs.",
          "We run the ads, qualify by pest type, property and ZIP code, contact every lead within minutes and book an inspection or treatment slot, so your techs drive to real jobs.",
        ],
      },
      sections: [
        {
          eyebrow: "How it works",
          title: "How does our pest control marketing work?",
          numbered: true,
          items: [
            { title: "Seasonal pest offers", text: "Ads matched to what is active in your area each season, such as termite swarms in spring or rodents in autumn." },
            { title: "ZIP code targeting", text: "Campaigns limited to the routes your techs already drive, so new stops fit the schedule." },
            { title: "Qualifying form", text: "Pest type, property type, home ownership and how urgent the problem is." },
            { title: "Follow-up within minutes", text: "Every lead is contacted in under 3 minutes by call, SMS and WhatsApp." },
            { title: "Booked inspections", text: "Qualified homeowners are booked straight into your schedule with reminders." },
          ],
        },
        {
          eyebrow: "Recurring revenue",
          title: "How do you turn one-time pest jobs into plans?",
          items: [
            { title: "Ask about prevention on the first call", text: "The setter notes whether the homeowner wants a one-time treatment or ongoing protection, so your tech arrives knowing the opportunity." },
            { title: "Follow up after the job", text: "Automated SMS and email after the first visit keep your company in front of the customer when the next season starts." },
            { title: "Measure cost per plan", text: "Report what each recurring customer cost to win, not just cost per lead." },
          ],
        },
        { eyebrow: "Closest published results", title: "What have home services campaigns produced?", items: [], table: homeServicesTable, note: SRC + " These are HVAC and remodeling campaigns, not pest control. See [home services results](/for/home-improvement) and [HVAC marketing](/for/hvac)." },
      ],
      faqs: [
        { q: "What is pest control marketing?", a: "Pest control marketing brings in homeowners and businesses who need pest treatment and turns them into booked inspections. We run Meta ads in your own account, qualify leads by pest type and location, contact each one within minutes and book them into your schedule, so your techs spend their time on real jobs." },
        { q: "Do you have pest control case studies?", a: "Not yet. We have not published a pest control campaign, so we do not quote pest control numbers. Our closest published results are home services campaigns, such as 337 remodeling appointments in New York at $4.81 each and 140 HVAC appointments in New Jersey at $13.97 each." },
        { q: "How do you stop leads from booking a competitor?", a: "By calling first. Pest problems feel urgent, so homeowners book whoever answers. Our system contacts every new lead in under 3 minutes by call, SMS and WhatsApp, qualifies them and books the inspection on the first conversation." },
        { q: "Are pest control leads exclusive?", a: "Yes. Every lead comes from ads run in your own ad account for your company only, so no other pest control company receives it. You keep the ad account, the audiences and the data." },
        { q: "How much does pest control marketing cost?", a: "Our work is custom quoted on your market, monthly ad budget and scope, and ad spend is paid directly to Meta. There is no public price list. Book a free strategy call to get a quote for your service area." },
      ],
    },
  },
  // ---------------- Chiropractors ----------------
  {
    path: "/for/chiropractors",
    title: "Chiropractic Marketing: New Patient Appointments",
    description: "Chiropractic marketing with Meta ads, fast follow-up and booking. Based on our published clinic campaigns; no chiropractic case study yet.",
    keywords: ["chiropractic marketing", "chiropractor marketing", "chiropractic patient leads"],
    eyebrow: "For chiropractic clinics",
    h1: "Chiropractic Marketing for New Patient Appointments",
    shortAnswer: "Our chiropractic marketing runs Meta ads in your own account for the conditions you treat, asks new patients a few questions about their pain and location, contacts each one within minutes and books a first visit into your schedule. We have not published a chiropractic case study yet; our closest published result is a multi-clinic med spa campaign.",
    breadcrumb: [IND, { name: "Chiropractic marketing", url: "/for/chiropractors" }],
    service: { name: "Chiropractic marketing", description: "Meta ads, patient qualification and booked first visits for chiropractic clinics, run in the clinic's own ad account.", audience: "Chiropractors and chiropractic clinics" },
    cta: "Book a chiropractic marketing call",
    faqTitle: "Chiropractic marketing: FAQ",
    content: {
      intro: {
        eyebrow: "Chiropractic marketing",
        title: "What makes chiropractic marketing work",
        paragraphs: [
          "People looking for a chiropractor usually have a specific problem: back pain, neck pain, headaches or an old injury. Ads that speak to that problem, in plain words, get more replies than generic clinic ads. The harder part is getting the patient to the first visit, because many people book and then do not show up.",
          "We run the ads, collect a few answers about the complaint and location, contact each new patient within minutes and book the first visit with reminders. Your front desk sees a schedule, not a list of names to chase.",
        ],
      },
      sections: [
        {
          eyebrow: "How it works",
          title: "How does our chiropractic marketing work?",
          numbered: true,
          items: [
            { title: "Condition-led ads", text: "Separate ads for the problems you treat most, written in the patient's words and reviewed by you before launch." },
            { title: "Local targeting", text: "Ads shown only to people within driving distance of each clinic." },
            { title: "Short intake form", text: "Main complaint, how long it has lasted, preferred clinic and best time to visit." },
            { title: "Contact within minutes", text: "Every new patient is contacted in under 3 minutes by call, SMS and WhatsApp." },
            { title: "Booked first visits", text: "Patients are booked into your schedule with reminders before the visit, and you see cost per new patient." },
          ],
        },
        {
          eyebrow: "Show rate",
          title: "How do you get new patients to show up?",
          items: [
            { title: "Book while they are still interested", text: "The first call happens minutes after the form, not the next day." },
            { title: "Confirm and remind", text: "Instant confirmation plus SMS and WhatsApp reminders. Our appointment setting system averages an 88.3% call show-up rate." },
            { title: "Make rescheduling easy", text: "Reminders include a simple way to move the visit instead of missing it." },
          ],
        },
        { eyebrow: "Closest published result", title: "What has a clinic campaign produced?", items: [], table: clinicTable, note: SRC + " This is a med spa campaign, not chiropractic. See [med spa marketing](/for/med-spas) and [medical practice marketing](/for/medical-practices)." },
      ],
      faqs: [
        { q: "What is chiropractic marketing?", a: "Chiropractic marketing brings new patients to your clinic. We run Meta ads in your own account that speak to the conditions you treat, collect a few intake answers, contact each person within minutes and book a first visit with reminders, so your schedule fills with people who have already been reached." },
        { q: "Do you have chiropractic case studies?", a: "Not yet. We have not published a chiropractic campaign, so we do not quote chiropractic numbers. Our closest published result is a med spa with three New York clinics: $10,387 in ads booked 453 appointments, 303 people visited and 247 became paying clients." },
        { q: "Who writes the ad claims?", a: "We draft the ads in plain language and you approve every one before launch, so the wording matches what your clinic is comfortable saying. We avoid promises about outcomes and focus on the problems patients describe and how to book a visit." },
        { q: "How do you reduce no-shows?", a: "We book while the patient is still interested, send an instant confirmation and add SMS and WhatsApp reminders before the visit. Our appointment setting system averages an 88.3% call show-up rate across the calls it books." },
        { q: "How much does chiropractic marketing cost?", a: "Our work is custom quoted on your number of clinics, monthly ad budget and scope, and ad spend is paid directly to Meta from your own account. There is no public price list; book a free strategy call to get a quote." },
      ],
    },
  },
  // ---------------- Home care ----------------
  {
    path: "/for/home-care",
    title: "Home Care Marketing: Client Inquiries and Assessments",
    description: "Home care marketing with Meta ads aimed at adult children, fast follow-up and booked assessments. No home care case study published yet.",
    keywords: ["home care marketing", "home care agency marketing", "home care leads"],
    eyebrow: "For home care agencies",
    h1: "Home Care Marketing for Booked Assessments",
    shortAnswer: "Our home care marketing runs Meta ads in your own account aimed at the adult children and spouses who arrange care, asks a few questions about the care needed and the location, contacts each family within minutes and books an in-home assessment. We have not published a home care case study yet, so this page shows how the system works rather than home care numbers.",
    breadcrumb: [IND, { name: "Home care marketing", url: "/for/home-care" }],
    service: { name: "Home care marketing", description: "Meta ads, family inquiry qualification and booked care assessments for home care agencies, run in the agency's own ad account.", audience: "Non-medical home care and in-home care agencies" },
    cta: "Book a home care marketing call",
    faqTitle: "Home care marketing: FAQ",
    content: {
      intro: {
        eyebrow: "Home care marketing",
        title: "Who home care marketing really talks to",
        paragraphs: [
          "The person who needs care is rarely the person searching. It is usually an adult son or daughter, or a spouse, often after a fall or a hospital stay, trying to arrange help quickly. Marketing that works speaks to that family member, answers their first questions and makes it easy to talk to someone the same day.",
          "We run the ads, ask about the type of care, hours needed and location, call the family within minutes and book an in-home assessment with your care coordinator.",
        ],
      },
      sections: [
        {
          eyebrow: "How it works",
          title: "How does our home care marketing work?",
          numbered: true,
          items: [
            { title: "Ads for the family", text: "Ads written for adult children and spouses, in plain language about help at home, and approved by you." },
            { title: "Service-area targeting", text: "Ads shown only where your caregivers can travel." },
            { title: "Care questions", text: "Type of help needed, hours per week, start date and location." },
            { title: "Same-day contact", text: "Every inquiry is contacted in under 3 minutes by call, SMS and WhatsApp." },
            { title: "Booked assessments", text: "Qualified families are booked for an in-home or phone assessment with reminders." },
          ],
        },
        {
          eyebrow: "What families ask",
          title: "What do families want to know before they call?",
          items: [
            { title: "What help is included", text: "Personal care, companionship, meals, errands: a clear list answers the first question." },
            { title: "How fast care can start", text: "Families often need help this week; say how quickly an assessment can happen." },
            { title: "How it is paid for", text: "Explain your payment options in plain words, without promising coverage you do not offer." },
          ],
        },
        {
          eyebrow: "Published proof",
          title: "What results can we show?",
          items: [
            { title: "Speed to lead", text: "Our follow-up system makes first contact with new leads in under 3 minutes by call, SMS and WhatsApp." },
            { title: "Show rate", text: "Our appointment setting system averages an 88.3% call show-up rate." },
            { title: "No home care case study yet", text: "We have not published a home care campaign. See other published results on the [case studies page](/case-studies) and our [lead generation statistics](/benchmarks/lead-generation-statistics)." },
          ],
        },
      ],
      faqs: [
        { q: "What is home care marketing?", a: "Home care marketing brings families who need in-home help to your agency. We run Meta ads in your own account aimed at the adult children and spouses who arrange care, collect a few answers about the help needed, contact each family within minutes and book an assessment with your care coordinator." },
        { q: "Do you have home care case studies?", a: "Not yet. We have not published a home care campaign, so we do not quote home care numbers. What we can show is how the system works: first contact in under 3 minutes and an 88.3% average show-up rate on calls our appointment setting system books." },
        { q: "Who do home care ads target?", a: "Mostly adult children and spouses in your service area, because they usually find and arrange care. The ads and questions are written for them, in plain words, and you approve every ad before it runs." },
        { q: "How do you qualify home care inquiries?", a: "The form asks about the type of help needed, hours per week, start date and location. That lets your coordinator see which families fit your services and caregiver availability before the assessment is booked." },
        { q: "How much does home care marketing cost?", a: "Our work is custom quoted on your service area, monthly ad budget and scope, and ad spend is paid directly to Meta from your own account. There is no public price list. Book a free strategy call for a quote." },
      ],
    },
  },
  // ---------------- Orthodontists ----------------
  {
    path: "/for/orthodontists",
    title: "Orthodontic Marketing: Booked Consultations",
    description: "Orthodontic marketing with Meta ads for parents and adults, fast follow-up and booked consultations. No orthodontic case study published yet.",
    keywords: ["orthodontic marketing", "orthodontist marketing", "orthodontic patient leads"],
    eyebrow: "For orthodontic practices",
    h1: "Orthodontic Marketing for Booked Consultations",
    shortAnswer: "Our orthodontic marketing runs Meta ads in your own account for parents of children and teens and for adults considering treatment, asks a few questions about who needs treatment and the preferred office, contacts each lead within minutes and books a consultation. We have not published an orthodontic case study yet; our closest published result is a multi-clinic med spa campaign.",
    breadcrumb: [IND, { name: "Orthodontic marketing", url: "/for/orthodontists" }],
    service: { name: "Orthodontic marketing", description: "Meta ads, patient qualification and booked consultations for orthodontic practices, run in the practice's own ad account.", audience: "Orthodontists and orthodontic practices" },
    cta: "Book an orthodontic marketing call",
    faqTitle: "Orthodontic marketing: FAQ",
    content: {
      intro: {
        eyebrow: "Orthodontic marketing",
        title: "Two audiences, two kinds of ads",
        paragraphs: [
          "Orthodontic practices sell to two very different people: parents deciding for a child or teen, and adults deciding for themselves. Parents want to know about timing, cost and the treatment process; adults often care about how visible treatment will be and how long it takes. One ad cannot speak to both.",
          "We run separate campaigns for each group, collect a few answers before the call, contact every lead within minutes and book the consultation into the right office with reminders.",
        ],
      },
      sections: [
        {
          eyebrow: "How it works",
          title: "How does our orthodontic marketing work?",
          numbered: true,
          items: [
            { title: "Parent and adult campaigns", text: "Separate ads and forms for parents and for adult patients, approved by you before launch." },
            { title: "Office-level targeting", text: "Ads shown within a practical drive of each office, with the office chosen in the form." },
            { title: "Short consultation form", text: "Who needs treatment, age group, main concern and preferred office." },
            { title: "Contact within minutes", text: "Every lead is reached in under 3 minutes by call, SMS and WhatsApp." },
            { title: "Booked consultations", text: "Leads are booked into your consultation schedule with confirmation and reminders." },
          ],
        },
        {
          eyebrow: "Consult to start",
          title: "How do more consultations turn into starts?",
          items: [
            { title: "Book the decision maker", text: "For children and teens, the form confirms a parent or guardian will attend." },
            { title: "Keep the slot", text: "Reminders by SMS and WhatsApp protect the consultation; our system averages an 88.3% call show-up rate." },
            { title: "Track cost per start", text: "Report cost per consultation and per treatment start, not just cost per lead." },
          ],
        },
        { eyebrow: "Closest published result", title: "What has a clinic campaign produced?", items: [], table: clinicTable, note: SRC + " This is a med spa campaign, not orthodontics. See [dental and medical practice marketing](/for/medical-practices)." },
      ],
      faqs: [
        { q: "What is orthodontic marketing?", a: "Orthodontic marketing brings new consultation bookings to your practice. We run separate Meta ad campaigns for parents and for adult patients in your own ad account, collect a few answers, contact each lead within minutes and book consultations into the right office with reminders." },
        { q: "Do you have orthodontic case studies?", a: "Not yet. We have not published an orthodontic campaign, so we do not quote orthodontic numbers. Our closest published result is a med spa with three New York clinics, where $10,387 in ads booked 453 appointments and 247 people became paying clients." },
        { q: "Should orthodontists advertise to parents or adults?", a: "Usually both, in separate campaigns. Parents and adults ask different questions and respond to different messages, so each group gets its own ads, form questions and follow-up script, and you can see which group books more starts." },
        { q: "How do you reduce missed consultations?", a: "We book within minutes of the form, confirm instantly and send SMS and WhatsApp reminders before the visit. For children and teens, the form confirms a parent will attend. Our appointment setting system averages an 88.3% call show-up rate." },
        { q: "How much does orthodontic marketing cost?", a: "Our work is custom quoted on your number of offices, monthly ad budget and scope, with ad spend paid directly to Meta from your own account. There is no public price list. Book a free strategy call for a quote." },
      ],
    },
  },
  // ---------------- Medical practices ----------------
  {
    path: "/for/medical-practices",
    title: "Medical Marketing Agency: New Patient Bookings",
    description: "Medical marketing agency for private practices: Meta ads, patient intake questions, fast follow-up and booked appointments. Clinic result: 453 bookings.",
    keywords: ["medical marketing agency", "medical practice marketing", "healthcare marketing agency"],
    eyebrow: "For private medical practices",
    h1: "Medical Marketing Agency for Private Practices",
    shortAnswer: "QualifiedLeadsX is a medical marketing agency for private, self-pay and elective practices. We run Meta ads in your own account, ask new patients a few intake questions, contact each one within minutes and book appointments with reminders. Our published clinic result: a med spa with three New York clinics booked 453 appointments from $10,387 in ads.",
    stats: [{ value: "453", label: "Clinic appointments booked" }, { value: "$22.93", label: "Per booked appointment" }, { value: "247", label: "Became paying clients" }, { value: "Under 3 min", label: "First contact" }],
    breadcrumb: [IND, { name: "Medical marketing agency", url: "/for/medical-practices" }],
    service: { name: "Medical marketing agency", description: "Meta ads, patient intake questions, fast follow-up and booked appointments for private medical practices, run in the practice's own ad account.", audience: "Private, self-pay and elective medical practices" },
    cta: "Book a medical marketing call",
    faqTitle: "Medical marketing agency: FAQ",
    content: {
      intro: {
        eyebrow: "Medical marketing",
        title: "What a medical marketing agency should handle",
        paragraphs: [
          "Private practices lose most new patients between the first click and the first visit: slow callbacks, forms nobody answers and booked slots that go empty. A medical marketing agency should handle that whole path, not just the ads.",
          "We run Meta ads that your team approves, ask a few intake questions, contact every new patient within minutes and book appointments with reminders. Your practice reviews all ad wording and handles anything clinical; we handle reach, follow-up and booking.",
        ],
      },
      sections: [
        { eyebrow: "Published result", title: "What has a clinic campaign produced?", items: [], table: clinicTable, note: SRC + " Read the [med spa case study](/case-studies/nyc-med-spa-rf-microneedling-74k)." },
        {
          eyebrow: "How it works",
          title: "How does our medical marketing work?",
          numbered: true,
          items: [
            { title: "Service-led ads", text: "Ads for the services you want more of, written in plain language and approved by your practice before launch." },
            { title: "Local targeting", text: "Ads shown near each location, with the location chosen in the form." },
            { title: "Intake questions", text: "A few non-clinical questions such as service of interest, preferred location and best time to visit." },
            { title: "Contact within minutes", text: "Every new patient is reached in under 3 minutes by call, SMS and WhatsApp." },
            { title: "Booked appointments", text: "Patients are booked with confirmation and reminders, and you see cost per appointment and per new patient." },
          ],
        },
        {
          eyebrow: "Who it fits",
          title: "Which practices is this for?",
          items: [
            { title: "Self-pay and elective services", text: "Practices where patients choose and book services themselves, such as aesthetics, wellness and elective treatments." },
            { title: "Multi-location practices", text: "Groups that need bookings spread across several clinics." },
            { title: "Related pages", text: "See [chiropractic marketing](/for/chiropractors), [orthodontic marketing](/for/orthodontists) and [med spa marketing](/for/med-spas)." },
          ],
        },
      ],
      faqs: [
        { q: "What does a medical marketing agency do?", a: "A medical marketing agency brings new patients to a practice and helps turn inquiries into visits. We run Meta ads your team approves, ask a few intake questions, contact each new patient within minutes and book appointments with reminders, then report cost per appointment and per new patient." },
        { q: "What results have you published for clinics?", a: "For a med spa with three New York clinics, $10,387 in Meta ads booked 453 appointments at $22.93 each. 303 people visited and 247 became paying clients, producing $74,100 in revenue. We have not published results for other medical specialties yet." },
        { q: "Who approves the ads?", a: "Your practice approves every ad and form question before launch. We write in plain language and avoid promises about clinical outcomes, and anything clinical is handled by your team, not ours." },
        { q: "Which practices do you work with?", a: "Mainly private, self-pay and elective practices where patients book services themselves, including aesthetics, wellness and multi-location clinics. Book a strategy call to check whether your services and market are a fit." },
        { q: "How much does medical marketing cost?", a: "Our work is custom quoted on your number of locations, monthly ad budget and scope, with ad spend paid directly to Meta from your own account. There is no public price list; book a free strategy call to get a quote." },
      ],
    },
  },
  // ---------------- Construction ----------------
  {
    path: "/for/construction",
    title: "Construction Marketing: Booked Estimates From Meta Ads",
    description: "Construction marketing with Meta ads and fast follow-up. Published: 337 remodeling appointments at $4.81 and 542 Texas remodeling leads at $23.82.",
    keywords: ["construction marketing", "construction leads", "construction company marketing"],
    eyebrow: "For construction and remodeling companies",
    h1: "Construction Marketing for Booked Estimates",
    shortAnswer: "Our construction marketing runs Meta ads in your own account for the projects you want, qualifies homeowners on project type, budget and timeline, contacts each one within minutes and books estimates into your calendar. A New York kitchen remodeling campaign booked 337 appointments in 19 days from $1,621, and a Texas remodeler received 542 leads in 30 days.",
    stats: [{ value: "337", label: "Remodeling appointments, 19 days" }, { value: "$4.81", label: "Per booked appointment" }, { value: "542", label: "Texas remodeling leads" }, { value: "361", label: "Inquiries at $5.10" }],
    breadcrumb: [IND, { name: "Construction marketing", url: "/for/construction" }],
    service: { name: "Construction marketing", description: "Meta ads, project qualification and booked estimates for residential construction and remodeling companies, run in the company's own ad account.", audience: "Residential construction, remodeling and renovation companies" },
    cta: "Book a construction marketing call",
    faqTitle: "Construction marketing: FAQ",
    content: {
      intro: {
        eyebrow: "Construction marketing",
        title: "Construction leads are only as good as the estimate they book",
        paragraphs: [
          "A construction company does not need more names; it needs homeowners with a real project, a budget and a timeline who will be home when the estimator arrives. Our construction marketing is built around that booked estimate.",
          "We run Meta ads for the project types you want, ask about scope, budget and timing, contact each homeowner within minutes and book estimates into your calendar. For home improvement buyers looking for leads only, see [home improvement leads](/for/home-improvement).",
        ],
      },
      sections: [
        { eyebrow: "Published results", title: "Construction and remodeling campaigns we have published", items: [], table: { head: ["Campaign", "Ad spend", "Result", "Cost"], rows: [["Kitchen remodeling, New York (19 days)", "$1,621", "337 booked appointments", "$4.81 per appointment"], ["Garage doors and kitchens, New York", "$1,840", "361 pre-qualified inquiries", "$5.10 per lead"], ["Remodeler, Texas (30 days)", "$12,911", "542 leads", "$23.82 per lead"]] }, note: SRC },
        {
          eyebrow: "How it works",
          title: "How does our construction marketing work?",
          numbered: true,
          items: [
            { title: "Project-specific ads", text: "Separate ads for kitchens, bathrooms, additions or whatever you want more of, tested with several angles." },
            { title: "Qualifying questions", text: "Project type, rough budget, timeline, home ownership and ZIP code." },
            { title: "Contact within minutes", text: "Every lead is reached in under 3 minutes by call, SMS and WhatsApp." },
            { title: "Booked estimates", text: "Qualified homeowners are booked into your estimate calendar with reminders." },
            { title: "Reported per job", text: "You see cost per lead, per booked estimate and per signed job." },
          ],
        },
        {
          eyebrow: "Ad angles",
          title: "Why do ad angles matter so much in construction?",
          items: [
            { title: "Generic ads cost more", text: "\"Free estimate\" ads look like every competitor. The 337-appointment campaign tested several angles fast and let the data pick the winners." },
            { title: "Show the result", text: "Before and after photos of your own projects, with the project type named, outperform stock images." },
            { title: "Match the season", text: "Time offers to when homeowners plan projects in your market." },
          ],
        },
      ],
      faqs: [
        { q: "What is construction marketing?", a: "Construction marketing brings homeowners with real projects to your company and turns them into booked estimates. We run Meta ads in your own account for the project types you want, qualify on budget and timeline, contact each homeowner within minutes and book estimates with reminders." },
        { q: "How much do construction leads cost?", a: "In published campaigns, a New York garage door and kitchen client got 361 inquiries at $5.10 each, and a Texas remodeler got 542 leads in 30 days at $23.82 each. A New York kitchen remodeling campaign booked 337 appointments at $4.81 each. Costs vary by market and project type." },
        { q: "Do Facebook ads work for construction companies?", a: "Yes, for residential projects where homeowners decide. The key is specific ad angles, a qualifying form and fast follow-up. Our 337-appointment remodeling campaign came from cold traffic, with several angles tested and the winners scaled." },
        { q: "Are construction leads shared with other contractors?", a: "No. Every lead comes from ads run in your own ad account for your company only, so no competing contractor receives it. You keep the ad account, the audiences and the data." },
        { q: "How much does construction marketing cost?", a: "Our work is custom quoted on your market, monthly ad budget and scope, with ad spend paid directly to Meta from your own account. There is no public price list. Book a free strategy call to get a quote." },
      ],
    },
  },
  // ---------------- Manufacturers ----------------
  {
    path: "/for/manufacturers",
    title: "Manufacturing Marketing: Qualified Buyer Meetings",
    description: "Manufacturing marketing that books meetings with qualified B2B buyers using Meta ads and appointment setting. No manufacturing case study yet.",
    keywords: ["manufacturing marketing", "industrial marketing", "manufacturing lead generation"],
    eyebrow: "For manufacturers and industrial companies",
    h1: "Manufacturing Marketing for Qualified Buyer Meetings",
    shortAnswer: "Our manufacturing marketing runs Meta ads in your own account to reach the job titles and industries that buy from you, asks qualifying questions about volume, timeline and role, contacts each lead within minutes and books meetings with your sales team. We have not published a manufacturing case study yet; our closest published results are B2B campaigns.",
    breadcrumb: [IND, { name: "Manufacturing marketing", url: "/for/manufacturers" }],
    service: { name: "Manufacturing marketing", description: "B2B lead generation and booked buyer meetings for manufacturers and industrial companies, using Meta ads and appointment setting.", audience: "Manufacturers, fabricators and industrial suppliers" },
    cta: "Book a manufacturing marketing call",
    faqTitle: "Manufacturing marketing: FAQ",
    content: {
      intro: {
        eyebrow: "Manufacturing marketing",
        title: "Industrial buyers still need a first conversation",
        paragraphs: [
          "Manufacturers usually sell through trade shows, referrals and a few distributors. That works until the pipeline depends on two or three relationships. Industrial marketing that books meetings with new buyers spreads that risk.",
          "We run Meta ads aimed at the roles and industries that buy what you make, ask about volume, timeline and decision role, contact each lead within minutes and book qualified meetings with your sales team. We do not publish claims about industries we have not run campaigns for, so this page shows how it works and our closest B2B results.",
        ],
      },
      sections: [
        {
          eyebrow: "How it works",
          title: "How does our manufacturing marketing work?",
          numbered: true,
          items: [
            { title: "Define the buyer", text: "Job titles, industries and company sizes that buy from you, and the problems your product solves for them." },
            { title: "Problem-led ads", text: "Ads about lead times, quality, minimum order or cost, written with your team and approved before launch." },
            { title: "Qualifying form", text: "Company, role, product interest, expected volume and timeline." },
            { title: "Contact within minutes", text: "Every lead is reached in under 3 minutes, then qualified on the call." },
            { title: "Booked meetings", text: "Qualified buyers are booked with your sales team, with reminders and CRM notes." },
          ],
        },
        {
          eyebrow: "Closest published results",
          title: "What have B2B campaigns produced?",
          items: [
            { title: "B2B agency", text: "Tracked $846,000 in revenue from 235 clients in 2025, at an average deal of $3,600. [Case study](/case-studies/b2b-agency-scaling-846k)." },
            { title: "B2B technology", text: "An AI SaaS campaign added 320 customers and $71,934 in 24 days at a 2.78 ROAS. [Case study](/case-studies/b2b-technology-agency-71k)." },
            { title: "No manufacturing case study yet", text: "These are B2B results, not manufacturing. See [B2B appointment setting](/b2b-appointment-setting) and [qualified B2B leads](/b2b-lead-generation)." },
          ],
        },
      ],
      faqs: [
        { q: "What is manufacturing marketing?", a: "Manufacturing marketing brings new buyers to a manufacturer and turns them into sales conversations. We run Meta ads aimed at the roles and industries that buy from you, ask qualifying questions about volume and timeline, contact each lead within minutes and book meetings with your sales team." },
        { q: "Do Meta ads work for industrial buyers?", a: "They can, because buyers and engineers use Facebook and Instagram too, and broad targeting with specific creative finds them. We have not published a manufacturing campaign yet, so we test with a modest budget and judge it on qualified meetings before scaling." },
        { q: "Do you have manufacturing case studies?", a: "Not yet. Our closest published results are B2B: an agency that tracked $846,000 from 235 clients in 2025, and an AI SaaS campaign that added 320 customers and $71,934 in 24 days. We do not quote manufacturing numbers we have not produced." },
        { q: "How do you qualify industrial leads?", a: "The form and the first call ask about company, role, product interest, expected volume and timeline. Only buyers who match the criteria you set are booked with your sales team, and the answers go into your CRM before the meeting." },
        { q: "How much does manufacturing marketing cost?", a: "Our work is custom quoted on your market, monthly ad budget and scope, with ad spend paid directly to Meta from your own account. There is no public price list. Book a free strategy call to get a quote." },
      ],
    },
  },
  // ---------------- Electricians ----------------
  {
    path: "/for/electricians",
    title: "Electrician Marketing: Booked Jobs From Meta Ads",
    description: "Electrician marketing with Meta ads, fast follow-up and booked service calls. Built from our home services campaigns; no electrician case study yet.",
    keywords: ["electrician marketing", "electrical contractor marketing", "electrician leads"],
    eyebrow: "For electricians and electrical contractors",
    h1: "Electrician Marketing That Books Jobs",
    shortAnswer: "Our electrician marketing runs Meta ads in your own account for the jobs you want, such as panel upgrades, EV chargers or rewiring, qualifies homeowners on job type and location, contacts each lead within minutes and books visits into your schedule. We have not published an electrician case study yet; our closest results are home services campaigns.",
    breadcrumb: [IND, { name: "Electrician marketing", url: "/for/electricians" }],
    service: { name: "Electrician marketing", description: "Meta ads, job qualification and booked service visits for electricians and electrical contractors, run in the company's own ad account.", audience: "Residential electricians and electrical contractors" },
    cta: "Book an electrician marketing call",
    faqTitle: "Electrician marketing: FAQ",
    content: {
      intro: {
        eyebrow: "Electrician marketing",
        title: "Market the jobs you actually want",
        paragraphs: [
          "Electricians get plenty of small calls. The jobs that grow the business are larger ones: panel upgrades, EV charger installs, whole-home rewiring and generator hookups. Electrician marketing works best when each of those has its own ad, its own questions and its own booking slot.",
          "We run the ads, ask about job type, home age and location, contact every homeowner within minutes and book the visit, so your electricians drive to jobs worth the trip.",
        ],
      },
      sections: [
        {
          eyebrow: "How it works",
          title: "How does our electrician marketing work?",
          numbered: true,
          items: [
            { title: "Job-specific ads", text: "Separate campaigns for panel upgrades, EV chargers, rewiring or the work you want more of." },
            { title: "Service-area targeting", text: "Ads shown only where your vans travel." },
            { title: "Qualifying questions", text: "Job type, home age, home ownership, timing and ZIP code." },
            { title: "Contact within minutes", text: "Every lead is reached in under 3 minutes by call, SMS and WhatsApp." },
            { title: "Booked visits", text: "Qualified homeowners are booked into your schedule with reminders." },
          ],
        },
        { eyebrow: "Closest published results", title: "What have home services campaigns produced?", items: [], table: homeServicesTable, note: SRC + " These are HVAC and remodeling campaigns, not electrical work. See [HVAC marketing](/for/hvac) and [construction marketing](/for/construction)." },
      ],
      faqs: [
        { q: "What is electrician marketing?", a: "Electrician marketing brings homeowners who need electrical work to your company and turns them into booked visits. We run Meta ads in your own account for the job types you want, qualify by job type and location, contact each lead within minutes and book them into your schedule." },
        { q: "Do you have electrician case studies?", a: "Not yet. We have not published an electrical campaign, so we do not quote electrician numbers. Our closest published results are home services: 140 HVAC appointments in New Jersey from $1,956, leading to 12 installs and $38,400 in revenue." },
        { q: "Which electrical jobs should I advertise?", a: "The ones with the best margin that homeowners plan ahead for, such as panel upgrades, EV charger installs, rewiring and generator hookups. Each gets its own ad and questions, so you can see the cost per booked job for each type." },
        { q: "Are electrician leads exclusive?", a: "Yes. Every lead comes from ads in your own ad account for your company only, so no other electrician receives it. You keep the ad account, the audiences and the data." },
        { q: "How much does electrician marketing cost?", a: "Our work is custom quoted on your market, monthly ad budget and scope, with ad spend paid directly to Meta from your own account. There is no public price list. Book a free strategy call to get a quote." },
      ],
    },
  },
  // ---------------- Auto dealers ----------------
  {
    path: "/for/auto-dealers",
    title: "Automotive Marketing: Booked Test Drives and Appointments",
    description: "Automotive marketing for dealerships: Meta ads, fast follow-up and booked showroom appointments. No automotive case study published yet.",
    keywords: ["automotive marketing", "car dealership marketing", "auto dealer leads"],
    eyebrow: "For car dealerships",
    h1: "Automotive Marketing for Booked Showroom Appointments",
    shortAnswer: "Our automotive marketing runs Meta ads in your own account for the vehicles and offers you want to move, asks a few questions about the vehicle, budget and trade-in, contacts each shopper within minutes and books a showroom or test drive appointment. We have not published an automotive case study yet, so this page shows the system rather than dealership numbers.",
    breadcrumb: [IND, { name: "Automotive marketing", url: "/for/auto-dealers" }],
    service: { name: "Automotive marketing", description: "Meta ads, shopper qualification and booked showroom appointments for car dealerships, run in the dealership's own ad account.", audience: "New and used car dealerships" },
    cta: "Book an automotive marketing call",
    faqTitle: "Automotive marketing: FAQ",
    content: {
      intro: {
        eyebrow: "Automotive marketing",
        title: "From online shopper to showroom visit",
        paragraphs: [
          "Car shoppers compare online for weeks, then contact a few dealers when they are ready. The dealer who answers quickly, with the right vehicle and a clear next step, usually gets the visit. Automotive marketing should be measured on appointments that show, not on form fills.",
          "We run Meta ads for the vehicles and offers you choose, ask about model, budget and trade-in, contact every shopper within minutes and book a showroom visit or test drive with reminders.",
        ],
      },
      sections: [
        {
          eyebrow: "How it works",
          title: "How does our automotive marketing work?",
          numbered: true,
          items: [
            { title: "Inventory-led ads", text: "Ads for the models and offers you want to move, approved by your team before launch." },
            { title: "Local targeting", text: "Ads shown to shoppers within driving distance of the dealership." },
            { title: "Shopper questions", text: "Vehicle of interest, budget range, trade-in and purchase timing." },
            { title: "Contact within minutes", text: "Every shopper is reached in under 3 minutes by call, SMS and WhatsApp." },
            { title: "Booked appointments", text: "Shoppers are booked for a showroom visit or test drive with reminders." },
          ],
        },
        {
          eyebrow: "Published proof",
          title: "What can we show today?",
          items: [
            { title: "Speed to lead", text: "Our system makes first contact with new leads in under 3 minutes by call, SMS and WhatsApp." },
            { title: "Show rate", text: "Our appointment setting system averages an 88.3% call show-up rate." },
            { title: "No automotive case study yet", text: "We have not published a dealership campaign. See our [lead generation statistics](/benchmarks/lead-generation-statistics) for published results in other industries." },
          ],
        },
      ],
      faqs: [
        { q: "What is automotive marketing?", a: "Automotive marketing brings car shoppers to your dealership and turns them into showroom visits. We run Meta ads in your own account for the vehicles and offers you choose, ask about model, budget and trade-in, contact each shopper within minutes and book an appointment with reminders." },
        { q: "Do you have automotive case studies?", a: "Not yet. We have not published a dealership campaign, so we do not quote automotive numbers. We can show how the system performs on follow-up: first contact in under 3 minutes and an 88.3% average show-up rate on calls our appointment setting system books." },
        { q: "Why does speed matter for car shoppers?", a: "Shoppers contact several dealers when they are ready to buy, and the first useful reply often wins the visit. Contacting each lead within minutes, with the vehicle they asked about and an appointment time, keeps your dealership first in line." },
        { q: "Who approves the ads and offers?", a: "Your dealership approves every ad, offer and form question before launch, so pricing and offer wording stay under your control. We do not publish prices or offers you have not approved." },
        { q: "How much does automotive marketing cost?", a: "Our work is custom quoted on your market, monthly ad budget and scope, with ad spend paid directly to Meta from your own account. There is no public price list. Book a free strategy call to get a quote." },
      ],
    },
  },
  // ---------------- Sales outsourcing ----------------
  {
    path: "/sales-outsourcing",
    title: "Sales Outsourcing: Setters and Closers, Done for You",
    description: "Sales outsourcing for service businesses: appointment setters who book qualified calls and closers who run them. 88.3% call show-up rate.",
    keywords: ["sales outsourcing", "outsourced sales", "outsourced sales team"],
    eyebrow: "Sales outsourcing",
    h1: "Sales Outsourcing for Service Businesses",
    shortAnswer: "Sales outsourcing means hiring an outside team to handle part or all of your selling. QualifiedLeadsX provides appointment setters who contact and qualify every lead within minutes and book calls, plus outsourced closers who run those calls. Our appointment setting system averages an 88.3% call show-up rate.",
    stats: [{ value: "Under 3 min", label: "First contact with new leads" }, { value: "88.3%", label: "Call show-up rate" }, { value: "247", label: "Clients from 453 med spa bookings" }, { value: "Custom", label: "Quoted per engagement" }],
    breadcrumb: [SVC, { name: "Sales outsourcing", url: "/sales-outsourcing" }],
    service: { name: "Sales outsourcing", description: "Outsourced appointment setting and closing for service businesses: leads contacted within minutes, qualified, booked and closed.", audience: "Coaches, consultants, agencies and service businesses" },
    cta: "Book a sales outsourcing call",
    faqTitle: "Sales outsourcing: FAQ",
    content: {
      intro: {
        eyebrow: "Sales outsourcing",
        title: "What you can outsource and what you should keep",
        paragraphs: [
          "Sales has three jobs: reaching new leads, qualifying and booking them, and closing the call. Most owners are good at closing and bad at the first two, because leads arrive at all hours and need an answer in minutes. That is the part we take over first.",
          "Our setters contact every lead within minutes, qualify on your criteria and book calls with reminders. If you also want calls closed for you, our [outsourced sales closers](/outsourced-sales-closers) take booked calls and report every outcome.",
        ],
      },
      sections: [
        {
          eyebrow: "Options",
          title: "Which parts of sales can you outsource?",
          items: [],
          table: { head: ["Part of sales", "What we do", "What you keep"], rows: [["Lead follow-up", "Contact every lead in under 3 minutes by call, SMS and WhatsApp", "Your offer and qualifying rules"], ["Appointment setting", "Qualify and book calls with reminders", "Your calendar and availability"], ["Closing", "Outsourced closers run the booked calls", "Pricing, terms and final approval"], ["Reporting", "Cost per booked call, show rate and close rate", "The CRM and all the data"]] },
        },
        {
          eyebrow: "How it works",
          title: "How does our sales outsourcing work?",
          numbered: true,
          items: [
            { title: "Agree the rules", text: "Who qualifies, what the call is for and what your closers can offer." },
            { title: "Connect lead sources", text: "Your ads, forms and inbound channels feed one pipeline in your CRM." },
            { title: "Contact and qualify", text: "Every lead is reached within minutes and asked your qualifying questions." },
            { title: "Book and remind", text: "Qualified prospects are booked with SMS and WhatsApp reminders." },
            { title: "Close and report", text: "Calls are run by your team or our closers, and every outcome is logged." },
          ],
        },
        {
          eyebrow: "Published result",
          title: "What does a booked-call pipeline look like?",
          items: [
            { title: "Med spa, 3 New York clinics", text: "$10,387 in ads booked 453 appointments; 303 people showed up and 247 became paying clients, producing $74,100. [Case study](/case-studies/nyc-med-spa-rf-microneedling-74k)." },
            { title: "Compare options", text: "See [appointment setting services](/appointment-setting), [B2B appointment setting](/b2b-appointment-setting) and [in-house SDR vs outsourced setting](/blog/b2b-appointment-setting-vs-in-house-sdr-teams)." },
          ],
        },
      ],
      faqs: [
        { q: "What is sales outsourcing?", a: "Sales outsourcing means an outside team handles part or all of your selling, usually lead follow-up, appointment setting and sometimes closing. You keep your offer, pricing and data, and the outsourced team works to your rules and reports every outcome." },
        { q: "What does QualifiedLeadsX handle?", a: "Our setters contact every lead within minutes by call, SMS and WhatsApp, qualify them on your criteria and book calls with reminders. If you want, our outsourced closers also run the booked calls. Our appointment setting system averages an 88.3% call show-up rate." },
        { q: "Is outsourced sales better than hiring in-house?", a: "An outsourced team starts faster and covers evenings and weekends without hiring, training or turnover. An in-house team makes sense once your volume is steady and your process is proven. Many businesses outsource lead follow-up and keep closing in-house." },
        { q: "Who owns the leads and the CRM?", a: "You do. Leads, call notes and pipeline data stay in a CRM you own, and the ad account stays in your name. If you stop working with us, everything stays with you." },
        { q: "How much does sales outsourcing cost?", a: "Our work is custom quoted on your lead volume, scope and whether you need closers as well as setters. There is no public price list. Book a free strategy call and we will quote for your setup." },
      ],
    },
  },
  // ---------------- Paid media / paid social ----------------
  {
    path: "/paid-social-agency",
    title: "Paid Media Agency for Paid Social on Facebook and Instagram",
    description: "Paid media agency focused on paid social: Facebook and Instagram ads judged on booked calls. Published: $4.81 to $45 per booked appointment.",
    keywords: ["paid media agency", "paid social agency", "paid social advertising"],
    eyebrow: "Paid media agency",
    h1: "Paid Media Agency for Paid Social Advertising",
    shortAnswer: "QualifiedLeadsX is a paid media agency that specializes in paid social: Facebook and Instagram ads built to produce booked sales calls, not just clicks. We plan, create and run the ads in your own account and connect them to qualification and follow-up. Published campaigns booked appointments for $4.81 to $45 each.",
    stats: [{ value: "$50M+", label: "Meta ad spend managed" }, { value: "$4.81", label: "Lowest cost per booked appointment" }, { value: "19.63", label: "Best published return on ad spend" }, { value: "40 to 100+", label: "Creatives on Full-Service Growth" }],
    breadcrumb: [SVC, { name: "Paid media agency", url: "/paid-social-agency" }],
    service: { name: "Paid media agency (paid social)", description: "Paid social media buying on Facebook and Instagram, connected to lead qualification and follow-up and judged on booked sales calls.", audience: "Service businesses, coaches, consultants and agencies" },
    cta: "Book a paid media call",
    faqTitle: "Paid media agency: FAQ",
    content: {
      intro: {
        eyebrow: "Paid media",
        title: "What paid media covers, and what we focus on",
        paragraphs: [
          "Paid media is any advertising you pay for: paid search, paid social, display and video. QualifiedLeadsX focuses on paid social on Facebook and Instagram, where we have managed $50M+ in ad spend, and does not run Google Ads. If you need paid search, pair us with a search specialist.",
          "Our difference is what happens after the click. Every campaign connects to a qualifying form, follow-up within minutes and booking, so we report cost per booked call and per sale. For the Meta side in detail, see our [Meta ads agency](/meta-ads-agency) page.",
        ],
      },
      sections: [
        {
          eyebrow: "Paid social vs paid search",
          title: "When is paid social the right paid media channel?",
          items: [],
          table: { head: ["", "Paid social (what we run)", "Paid search"], rows: [["How people find you", "Ads shown to people who match your buyer", "Ads shown when someone searches"], ["Best for", "Creating demand, offers sold on a call", "Capturing people already searching"], ["Creative", "Video and image ads, tested often", "Text ads and keywords"], ["What we report", "Cost per booked call and per sale", "Not offered by QualifiedLeadsX"]] },
          note: "Read more in [Meta ads vs Google ads for high-ticket offers](/compare/meta-ads-vs-google-ads-high-ticket).",
        },
        {
          eyebrow: "How it works",
          title: "How do we run paid social?",
          numbered: true,
          items: [
            { title: "Offer and audience", text: "Agree the offer, the buyer and what a qualified call looks like." },
            { title: "Creative testing", text: "New ad angles tested every week; Full-Service Growth includes 40 to 100+ creatives." },
            { title: "Tracking", text: "Pixel and Conversions API set up so Meta optimizes for real leads." },
            { title: "Qualification and follow-up", text: "Leads qualified in the form and contacted within minutes." },
            { title: "Reporting", text: "Cost per lead, per booked call and per sale, every week." },
          ],
        },
        { eyebrow: "Published results", title: "What have our paid social campaigns produced?", items: [], table: { head: ["Campaign", "Ad spend", "Result", "Cost"], rows: [["Kitchen remodeling, New York", "$1,621", "337 booked appointments", "$4.81 per appointment"], ["HVAC company, New Jersey", "$1,956", "140 appointments, $38,400 in installs", "$13.97 per appointment"], ["Med spa, 3 New York clinics", "$10,387", "453 appointments, 247 clients", "$22.93 per appointment"], ["Final expense insurance", "$19,011.31", "2,440 leads", "$7.79 per lead"]] }, note: SRC },
      ],
      faqs: [
        { q: "What is a paid media agency?", a: "A paid media agency plans, buys and manages paid advertising for a business. QualifiedLeadsX specializes in paid social on Facebook and Instagram and connects every campaign to lead qualification and follow-up, so results are measured on booked sales calls and sales rather than clicks." },
        { q: "What is the difference between paid media and paid social?", a: "Paid media covers all paid advertising, including search, social, display and video. Paid social is the part that runs on social platforms such as Facebook and Instagram. QualifiedLeadsX runs paid social only and does not offer Google Ads management." },
        { q: "What results has your paid social work produced?", a: "Published campaigns booked appointments for $4.81 to $45 each, including 337 remodeling appointments in New York and 453 med spa appointments that became 247 paying clients. A final expense campaign produced 2,440 leads at $7.79 each." },
        { q: "Do I keep my ad account?", a: "Yes. Campaigns run in your own Meta ad account, and you keep the account, pixel, audiences, creative and data if you stop working with us." },
        { q: "How much does a paid media agency cost?", a: "Our work is custom quoted on your niche, monthly ad budget and scope, with ad spend paid directly to Meta. There is no public price list. See our lead generation pricing page for how quotes are built, or book a free strategy call." },
      ],
    },
  },
  // ---------------- B2B appointment setting ----------------
  {
    path: "/b2b-appointment-setting",
    title: "B2B Appointment Setting: Request a Free Quote | QLX",
    description: "Request a free B2B appointment setting quote. Inbound leads contacted in under 3 minutes, decision makers qualified and sales meetings booked for you.",
    keywords: ["b2b appointment setting", "b2b appointment setting services", "b2b appointment setter"],
    eyebrow: "B2B appointment setting",
    h1: "B2B Appointment Setting for Qualified Sales Meetings",
    shortAnswer: "B2B appointment setting books qualified sales meetings with business decision makers. QualifiedLeadsX contacts every inbound B2B lead within minutes, qualifies on company, role, budget and timeline, and books meetings with your team with reminders. Our appointment setting system averages an 88.3% call show-up rate.",
    stats: [{ value: "Under 3 min", label: "First contact" }, { value: "88.3%", label: "Call show-up rate" }, { value: "235", label: "Clients for one B2B agency in 2025" }, { value: "320", label: "SaaS customers in 24 days" }],
    breadcrumb: [SVC, { name: "B2B appointment setting", url: "/b2b-appointment-setting" }],
    service: { name: "B2B appointment setting", description: "Inbound B2B lead follow-up, qualification and booked sales meetings with decision makers, with reminders and CRM notes.", audience: "B2B service firms, agencies, consultants and SaaS companies" },
    cta: "Request a B2B appointment setting quote",
    faqTitle: "B2B appointment setting: FAQ",
    content: {
      intro: {
        eyebrow: "B2B appointment setting",
        title: "Inbound first, then qualified meetings",
        paragraphs: [
          "Many B2B appointment setting firms cold call lists. We work differently: we generate interest with ads, then follow up with people who asked to be contacted. The first call is a follow-up, not an interruption, and the meeting your team takes is with someone who has already answered qualifying questions.",
          "For the general service across industries, see [appointment setting services](/appointment-setting). For the economics of building this in-house, read [B2B appointment setting vs in-house SDR teams](/blog/b2b-appointment-setting-vs-in-house-sdr-teams).",
        ],
      },
      sections: [
        {
          eyebrow: "How it works",
          title: "How does our B2B appointment setting work?",
          numbered: true,
          items: [
            { title: "Define the meeting", text: "Agree the company size, roles, budget and timeline that make a meeting worth your team's time." },
            { title: "Generate inbound interest", text: "Meta ads and forms bring decision makers who ask to be contacted. See [qualified B2B leads](/b2b-lead-generation)." },
            { title: "Contact within minutes", text: "Every lead is reached in under 3 minutes by call, SMS, WhatsApp and email." },
            { title: "Qualify and book", text: "Setters confirm fit on your criteria and book the meeting into your team's calendar." },
            { title: "Remind and report", text: "Reminders protect the meeting; you see cost per meeting, show rate and outcomes in your CRM." },
          ],
        },
        {
          eyebrow: "Compared",
          title: "Inbound B2B appointment setting vs cold calling",
          items: [],
          table: { head: ["", "Inbound setting (our model)", "Cold calling lists"], rows: [["Who is contacted", "People who asked to hear from you", "People who did not ask"], ["Qualification", "Answers collected before the call", "Done live on the call"], ["Best fit", "Offers that can be explained in an ad", "Narrow lists of known accounts"]] },
          note: "Read [appointment setting vs cold calling](/blog/appointment-setting-vs-cold-calling).",
        },
        {
          eyebrow: "Your quote",
          title: "What goes into a B2B appointment setting quote?",
          items: [],
          table: { head: ["What we ask", "Why it changes the quote"], rows: [["Monthly lead volume", "More leads need more setter time and follow-up"], ["Deal size", "Larger deals justify stricter qualification"], ["Qualifying rules", "Company size, role, budget and timeline set how many leads become meetings"], ["Follow-up scope", "Calls only, or calls plus SMS, WhatsApp and email"], ["Number of offers and markets", "Each offer needs its own script and booking flow"]] },
          note: "There is no public price list. See how quotes work on the [pricing page](/pricing), compare [pay per lead vs pay per appointment](/compare/pay-per-lead-vs-pay-per-appointment) and set a target with the [cost per booked call calculator](/tools/cost-per-booked-call-calculator).",
        },
        {
          eyebrow: "Published B2B results",
          title: "What have B2B pipelines produced?",
          items: [
            { title: "B2B agency", text: "Tracked $846,000 in revenue from 235 clients in 2025, average deal $3,600. [Case study](/case-studies/b2b-agency-scaling-846k)." },
            { title: "B2B technology", text: "An AI SaaS campaign added 320 customers and $71,934 in 24 days at a 2.78 ROAS. [Case study](/case-studies/b2b-technology-agency-71k)." },
            { title: "Executive consulting", text: "A consulting funnel collected $150,348 in five days, including 30 done-for-you programs. [Case study](/case-studies/executive-consulting-150k)." },
          ],
        },
      ],
      faqs: [
        { q: "How do I get a B2B appointment setting quote?", a: "Book a free 30-minute strategy call. We look at your monthly lead volume, deal size, qualifying rules and how much of the follow-up you want us to run, then send a custom quote. There is no public price list, because the fee depends on that scope." },
        { q: "What is B2B appointment setting?", a: "B2B appointment setting is booking qualified sales meetings between your team and business decision makers. A setter contacts each lead, confirms fit on company, role, budget and timeline, and books the meeting with reminders, so your salespeople spend their time selling instead of chasing." },
        { q: "Do you cold call for B2B appointments?", a: "No. We follow up with people who asked to be contacted after seeing an ad or filling in a form. Every call is a follow-up, which makes conversations shorter and more likely to end in a qualified meeting." },
        { q: "What show rate do B2B meetings have?", a: "Our appointment setting system averages an 88.3% call show-up rate, using instant confirmation and SMS, WhatsApp and email reminders. Show rate depends on how quickly leads are contacted and how well they are qualified before booking." },
        { q: "What B2B results have you published?", a: "A B2B agency tracked $846,000 in revenue from 235 clients in 2025, an AI SaaS campaign added 320 customers and $71,934 in 24 days, and an executive consulting funnel collected $150,348 in five days. Each case study links to the original post." },
        { q: "How do I get a quote for B2B appointment setting?", a: "Book a free strategy call. Every engagement is custom quoted on your market, lead volume, funnel scope and number of offers, and there is no public price list. Ad spend, if we run your ads, is paid directly to the platform." },
      ],
    },
  },
  // ---------------- Life insurance leads ----------------
  {
    path: "/life-insurance-leads",
    title: "Exclusive Life Insurance Leads for Agents | QualifiedLeadsX",
    description: "Exclusive life insurance leads from Meta ads in your own account, phone verified and called within minutes. Published: 55 leads at about $18. Get a quote.",
    keywords: ["life insurance leads", "exclusive life insurance leads", "life insurance leads for agents"],
    eyebrow: "For life insurance agents and agencies",
    h1: "Exclusive Life Insurance Leads for Agents",
    shortAnswer: "We generate exclusive life insurance leads from Meta ads in your own ad account, ask a few qualifying questions, verify phone numbers and contact each lead within minutes. In a published 14-day campaign for life insurance agents, $990 in ads produced 55 qualified leads, about $18 each.",
    stats: [{ value: "55", label: "Qualified life insurance leads" }, { value: "About $18", label: "Per lead" }, { value: "14 days", label: "Campaign length" }, { value: "2,440", label: "Final expense leads at $7.79" }],
    breadcrumb: [{ name: "Leads by industry", url: "/for" }, { name: "Life insurance leads", url: "/life-insurance-leads" }],
    service: { name: "Life insurance lead generation", description: "Exclusive life insurance leads from Meta ads run in the agent's own ad account, with qualifying questions and follow-up within minutes.", audience: "Life insurance agents, agencies and IMOs" },
    cta: "Book a life insurance leads call",
    faqTitle: "Life insurance leads: FAQ",
    content: {
      intro: {
        eyebrow: "Life insurance leads",
        title: "Life insurance leads that are yours alone",
        paragraphs: [
          "Most life insurance leads are sold by vendors to several agents at once, often hours after the person asked for a quote. By the time you call, they have heard from three other agents. Leads from your own campaign go only to you, minutes after the form.",
          "We build the Meta ads, the qualifying form and the follow-up in your own ad account. For final expense and burial policies specifically, see [final expense leads](/final-expense-leads); for all lines, see [lead generation for insurance agents](/for/insurance-agencies). Other financial lead types: [mortgage leads](/mortgage-leads) and [MCA leads](/mca-leads).",
        ],
      },
      sections: [
        { eyebrow: "Published results", title: "Insurance lead campaigns we have published", items: [], table: { head: ["Campaign", "Ad spend", "Leads", "Cost per lead"], rows: [["Life insurance agents (14 days)", "$990", "55 qualified", "About $18"], ["Final expense, pay-per-lead client (one month)", "$19,011.31", "2,440", "$7.79"]] }, note: SRC },
        {
          eyebrow: "How it works",
          title: "How do we generate life insurance leads?",
          numbered: true,
          items: [
            { title: "Ads by life stage", text: "Separate ads for new parents, homeowners and people planning for family, approved by you." },
            { title: "Qualifying form", text: "Age band, state, coverage amount wanted, health basics you choose to ask, and best time to call." },
            { title: "Phone verification", text: "Optional one-time-code checks remove fake and mistyped numbers." },
            { title: "Contact within minutes", text: "Every lead is called or messaged in under 3 minutes." },
            { title: "Booked appointments", text: "Qualified leads can be booked into your calendar with reminders." },
          ],
        },
        {
          eyebrow: "Compared",
          title: "Exclusive vs shared life insurance leads",
          items: [],
          table: { head: ["", "Your own campaign", "Shared vendor leads"], rows: [["Who receives the lead", "Only you", "Several agents"], ["Time to first call", "Minutes", "Often hours"], ["Questions asked", "Set by you", "Set by the vendor"], ["Data", "Yours", "The vendor's"]] },
          note: "Read the [best leads for insurance agents](/blog/best-leads-for-insurance-agents) and [exclusive vs shared leads](/compare/exclusive-vs-shared-leads).",
        },
        {
          eyebrow: "Lead types",
          title: "Types of life insurance leads compared",
          items: [],
          table: { head: ["Lead type", "What it is", "Exclusive to you", "How fresh"], rows: [["Exclusive leads from your own campaign", "A person who answered your ad and your questions", "Yes", "Minutes old"], ["Shared vendor leads", "One quote request sold to several agents", "No", "Minutes to hours old"], ["Aged leads", "Older quote requests resold at a lower price", "No", "Weeks or months old"], ["Live transfers", "A caller passed to you by a call center", "Depends on the vendor", "Live on the phone"]] },
          note: "We only run the first type. To compare what you pay for, see [pay per lead vs pay per appointment](/compare/pay-per-lead-vs-pay-per-appointment), work out your numbers with the [cost per lead calculator](/tools/cost-per-lead-calculator) and see how calls get booked in [appointment setting](/appointment-setting).",
        },
      ],
      faqs: [
        { q: "What are exclusive life insurance leads?", a: "Exclusive life insurance leads are quote requests that go to one agent only. With us they come from Meta ads run in your own ad account, so nobody else receives the contact, and you call while the person still remembers filling in the form." },
        { q: "Can I buy life insurance leads from you?", a: "We do not sell leads from a list or a shared pool. We build and run a campaign in your own ad account that produces leads for your agency only. Ad spend is paid directly to Meta and our work is custom quoted." },
        { q: "How much do life insurance leads cost?", a: "In a published 14-day campaign for life insurance agents, $990 in Meta ads produced 55 qualified life insurance leads, about $18 each. Costs depend on the state, age band, coverage type and how strictly leads are verified." },
        { q: "Are your life insurance leads exclusive?", a: "Yes. Every lead comes from ads run in your own ad account for your agency only, so no other agent receives it. You also keep the ad account, the audiences and the data." },
        { q: "How fast should I call a life insurance lead?", a: "Within minutes. Many people request quotes from more than one place, and the first agent to call usually gets the conversation. Our system contacts new leads in under 3 minutes by call, SMS and WhatsApp." },
        { q: "What is the difference between life insurance and final expense leads?", a: "Final expense leads come from older adults looking for a small policy to cover funeral and end-of-life costs. Life insurance leads cover a wider range of ages and coverage amounts. We have published both: 55 life leads at about $18 and 2,440 final expense leads at $7.79." },
        { q: "How much does it cost to work with you?", a: "Our work is custom quoted on your states, monthly ad budget and scope, with ad spend paid directly to Meta from your own account. There is no public price list. Book a free strategy call to get a quote." },
      ],
    },
  },
  // ---------------- MCA leads ----------------
  {
    path: "/mca-leads",
    title: "MCA Leads: Exclusive Merchant Cash Advance Leads",
    description: "Run your own MCA lead generation campaign: exclusive merchant cash advance leads from Meta ads, phone verified, contacted in minutes and booked for a call.",
    keywords: ["mca leads", "merchant cash advance leads", "mca live transfers"],
    eyebrow: "For MCA brokers and funders",
    h1: "MCA Leads From Your Own Campaign",
    shortAnswer: "We generate exclusive MCA (merchant cash advance) leads from Meta ads in your own ad account, ask business owners about monthly revenue, time in business and funding need, verify phone numbers and contact each lead within minutes. We have not published an MCA case study yet; our closest published results are financial lead campaigns.",
    breadcrumb: [{ name: "Leads by industry", url: "/for" }, { name: "MCA leads", url: "/mca-leads" }],
    service: { name: "MCA lead generation", description: "Exclusive merchant cash advance leads from Meta ads run in the broker's own ad account, qualified on revenue, time in business and funding need.", audience: "MCA brokers, ISOs and funders" },
    cta: "Book an MCA leads call",
    faqTitle: "MCA leads: FAQ",
    content: {
      intro: {
        eyebrow: "MCA leads",
        title: "Why MCA brokers move to their own campaigns",
        paragraphs: [
          "MCA leads bought from data vendors are often aged, recycled or sold to many brokers, so merchants have been called many times before you reach them. A campaign in your own ad account produces fresh inquiries from business owners who asked about funding today, and nobody else gets them.",
          "We run the ads, ask about revenue, time in business and how much is needed, verify the phone number and contact each merchant within minutes, so your underwriters see files worth working.",
        ],
      },
      sections: [
        {
          eyebrow: "How it works",
          title: "How do we generate MCA leads?",
          numbered: true,
          items: [
            { title: "Business-owner ads", text: "Ads aimed at owners who need working capital, approved by you before launch, with no promises about approval or rates." },
            { title: "Qualifying form", text: "Monthly revenue, time in business, industry, amount needed and how soon." },
            { title: "Phone verification", text: "One-time-code checks remove fake numbers before leads reach your team." },
            { title: "Contact within minutes", text: "Every merchant is reached in under 3 minutes by call, SMS and WhatsApp." },
            { title: "Handoff or booking", text: "Qualified merchants are passed to your team live or booked for a call." },
          ],
        },
        { eyebrow: "Closest published results", title: "What have financial lead campaigns produced?", items: [], table: { head: ["Campaign (closest published results)", "Ad spend", "Leads", "Cost per lead"], rows: [["Mortgage lender, Texas", "$19,725", "823 OTP-verified", "$23.97"], ["Refinance company (9 days)", "Not stated", "154 OTP-verified", "$14.58"], ["Final expense insurance (one month)", "$19,011.31", "2,440", "$7.79"]] }, note: SRC + " These are mortgage and insurance campaigns, not MCA. See [mortgage leads](/mortgage-leads)." },
        {
          eyebrow: "Compared",
          title: "Your own MCA campaign vs bought MCA data",
          items: [],
          table: { head: ["", "Your own campaign", "Bought MCA data"], rows: [["Freshness", "Merchant asked minutes ago", "Often aged or recycled"], ["Exclusivity", "Only you", "Often sold to many brokers"], ["Qualifying answers", "Collected in the form", "Varies by vendor"]] },
        },
        {
          eyebrow: "Lead types",
          title: "Types of MCA leads compared",
          items: [],
          table: {
            head: ["Type of MCA lead", "What it is", "Trade-off"],
            rows: [
              ["Exclusive leads from your own campaign", "Business owners who filled in your form after seeing ads run in your ad account", "Fresh and yours alone; you fund the ads"],
              ["Live transfers", "A merchant on the phone, passed to your team by a call center", "An immediate conversation; quality depends on the vendor's screening"],
              ["Shared web leads", "One inquiry sold to several brokers at the same time", "Lower price per lead; a race to call first"],
              ["Aged leads", "Older inquiries resold at a discount", "Cheapest per lead; many merchants have already been called or funded"],
            ],
          },
          note: "QualifiedLeadsX runs the first type only. For the general comparison, see [exclusive vs shared leads](/compare/exclusive-vs-shared-leads), and work out what a funded deal costs you with the [cost per lead calculator](/tools/cost-per-lead-calculator).",
        },
      ],
      faqs: [
        { q: "What are MCA leads?", a: "MCA leads are business owners interested in a merchant cash advance, a form of working capital repaid from future sales. Brokers and funders use them to find merchants who need funding. Leads from your own ad campaign are fresh and exclusive, unlike recycled data lists." },
        { q: "Do you have MCA case studies?", a: "Not yet. We have not published an MCA campaign, so we do not quote MCA numbers. Our closest published results are financial campaigns, such as 823 verified mortgage leads at $23.97 and 154 verified refinance leads at $14.58." },
        { q: "How do you qualify merchant cash advance leads?", a: "The form asks about monthly revenue, time in business, industry, amount needed and how soon, and the phone number is verified with a one-time code. You set the minimums, so only merchants who fit your funding criteria reach your team." },
        { q: "Are your MCA leads exclusive?", a: "Yes. Every lead comes from ads run in your own ad account for your brokerage only, so no other broker receives it. You keep the ad account, audiences and data." },
        { q: "Do you book MCA appointments or only send leads?", a: "Both are possible. After the phone number is verified and the merchant is contacted, qualified merchants are either passed to your team live or booked for a call on your calendar. You choose the handoff that fits how your brokerage works, so your team spends its time on merchant cash advance appointment leads who have already answered the qualifying questions." },
        { q: "What does an MCA lead generation campaign include?", a: "An MCA lead generation campaign has five parts: ads aimed at business owners who need working capital, a qualifying form (monthly revenue, time in business, industry, amount needed and how soon), one-time-code phone verification, contact within minutes by call, SMS and WhatsApp, and a live handoff or booked call. It runs in your own ad account, so the leads are yours alone." },
        { q: "How much do MCA leads cost?", a: "We have not published an MCA campaign, so we do not quote an MCA cost per lead. In our closest published financial campaigns, verified leads cost $7.79 for final expense insurance, $14.58 for refinance and $23.97 for mortgage. Your own cost depends on the industries you fund, your market and how strict the qualifying questions are." },
        { q: "What are aged MCA leads?", a: "Aged MCA leads are older merchant inquiries that a vendor resells at a discount, often weeks or months after the business owner first asked about funding. They are the cheapest per lead, but many of those merchants have already been called by other brokers or funded elsewhere. Leads from your own campaign are contacted within minutes of the inquiry." },
        { q: "How much does MCA lead generation cost?", a: "Our work is custom quoted on your target industries, monthly ad budget and scope, with ad spend paid directly to Meta from your own account. There is no public price list. Book a free strategy call to get a quote." },
      ],
    },
  },
];

export const stage2ByPath = (path: string) => stage2Pages.find((p) => p.path === path);
