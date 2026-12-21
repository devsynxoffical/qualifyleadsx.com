/**
 * 29 Nov 2026 (AEO/GEO landing page upgrade): question-led answer blocks for the main landing
 * pages, rendered by components/seo/AnswerSection.tsx. Rules: answer in the first sentence,
 * 40 to 70 words, no em dashes, and only figures already published on the site
 * (lib/case-studies-data.ts source posts, lib/brand-facts.ts). Pricing is custom quoted.
 */
export type AnswerContent = {
  eyebrow: string;
  intro?: string;
  items: { q: string; a: string; more?: string[] }[];
  table?: { title: string; head: string[]; rows: string[][]; source?: string };
};

const SRC = "Source: published campaigns on this site, each with the ad spend shown in the original post. Results vary by offer, market and budget.";

const appointmentTable = {
  title: "Published cost per booked appointment",
  head: ["Campaign", "Ad spend", "Booked appointments", "Cost per appointment"],
  rows: [
    ["Kitchen remodeling, New York (19 days)", "$1,621", "337", "$4.81"],
    ["HVAC company, New Jersey", "$1,956", "140", "$13.97"],
    ["Luxury real estate (24 hours)", "$172.90", "10", "$17.29"],
    ["Med spa, 3 New York clinics", "$10,387", "453", "$22.93"],
    ["HVAC company, Florida", "$5,628", "125", "$45"],
  ],
  source: SRC,
};

export const answerContent: Record<string, AnswerContent> = {
  "/appointment-setting": {
    eyebrow: "Appointment setting: direct answers",
    items: [
      {
        q: "What does an appointment setting service do?",
        a: "An appointment setting service contacts every new lead, asks the qualifying questions you set, and books the people who qualify into your calendar with reminders. You speak only to prospects who have already answered budget, timing and fit questions.",
        more: ["Our system reaches new leads in under 3 minutes by call, SMS and WhatsApp, and every booking gets an instant confirmation plus reminders."],
      },
      {
        q: "How much does a booked appointment cost?",
        a: "In our published campaigns, booked appointments cost between $4.81 and $45 each, depending on the industry, offer and location. Pricing for the service itself is custom quoted on your niche, ad budget and funnel scope; there is no public price list.",
      },
      {
        q: "What show rate do booked appointments have?",
        a: "Our appointment setting system averages an 88.3% call show-up rate. For a med spa with three New York clinics, 453 booked appointments led to 303 visits (67%) and 247 paying clients, with $74,100 in revenue.",
        more: ["See the [full med spa case study](/case-studies/nyc-med-spa-rf-microneedling-74k) and how to [increase your show rate](/blog/how-to-increase-show-rate)."],
      },
      {
        q: "Is appointment setting better than cold calling?",
        a: "For most service businesses, yes. Appointment setting follows up with people who asked to be contacted, while cold calling starts with strangers. Cold calling can still suit B2B sellers with a short, known list of buyers. Read the full [appointment setting vs cold calling](/blog/appointment-setting-vs-cold-calling) comparison.",
      },
    ],
    table: appointmentTable,
  },
  "/pay-per-appointment": {
    eyebrow: "Pay per appointment: direct answers",
    items: [
      {
        q: "How does pay per appointment lead generation work?",
        a: "The campaign is judged on booked, qualified sales appointments instead of raw leads. We run the ads, qualify every lead on your questions, contact them within minutes and book them into your calendar, then report cost per appointment, per show and per sale.",
      },
      {
        q: "Is pay per appointment better than pay per lead?",
        a: "Pay per lead suits businesses with their own fast sales team that can call every lead within minutes. Pay per appointment suits owners who want calls on the calendar without chasing leads. Compare both on cost per closed client, not cost per unit.",
        more: ["Bought leads are often shared; see [buy qualified leads vs generating your own](/blog/buy-qualified-leads-vs-generating-your-own)."],
      },
      {
        q: "Which businesses suit pay per appointment?",
        a: "Businesses that sell on a call or a visit and earn $1,000 or more per client: home services such as HVAC and remodeling, med spas, real estate, insurance and high-ticket coaching. Published results in these niches range from $4.81 to $45 per booked appointment.",
      },
    ],
    table: appointmentTable,
  },
  "/for/insurance-agencies": {
    eyebrow: "Insurance leads: direct answers",
    items: [
      {
        q: "What are the best leads for insurance agents?",
        a: "Exclusive, recent and verified leads contacted within minutes. They cost more per lead than shared or aged leads but usually less per policy written, because more answer the phone and fewer have spoken to another agent. Read our full guide to the [best leads for insurance agents](/blog/best-leads-for-insurance-agents).",
      },
      {
        q: "How much do final expense leads cost?",
        a: "In one published campaign, $19,011.31 in Meta ads produced 2,440 exclusive final expense leads for a pay-per-lead client in a month, $7.79 per lead. Prices vary by state, age band and season.",
        more: ["See the [2,440 final expense leads case study](/case-studies/final-expense-leads-2440-at-7-79) or our [final expense leads](/final-expense-leads) page."],
      },
      {
        q: "How much do life insurance leads cost?",
        a: "In a published 14-day campaign for life insurance agents, $990 in ads produced 55 qualified life insurance leads, about $18 each. See [life insurance leads](/life-insurance-leads).",
      },
      {
        q: "How do I generate life insurance leads myself?",
        a: "Run Meta ads in your own ad account to a short qualifying form, verify the phone number, and call or message each lead within minutes. Your own campaign keeps every lead exclusive and lets you set the questions. We set this up and run it for agents and agencies.",
      },
    ],
    table: {
      title: "Published insurance lead campaigns",
      head: ["Campaign", "Ad spend", "Leads", "Cost per lead"],
      rows: [
        ["Final expense, pay-per-lead client (one month)", "$19,011.31", "2,440", "$7.79"],
        ["Life insurance agents (14 days)", "$990", "55", "About $18"],
      ],
      source: SRC,
    },
  },
  "/hvac-leads": {
    eyebrow: "HVAC leads: direct answers",
    items: [
      {
        q: "How much do HVAC leads cost?",
        a: "In our published HVAC campaigns, verified leads cost from $4.68 to $23.09 each. One campaign produced 630 OTP-verified HVAC leads from $14,548 ($23.09 each); another produced 326 leads in 26 days at $4.68 in a competitive local market.",
        more: ["See the full breakdown in [how much do HVAC leads cost](/blog/how-much-do-hvac-leads-cost)."],
      },
      {
        q: "Do Facebook ads work for HVAC companies?",
        a: "Yes, when the ads lead to a qualifying form and fast follow-up. A New Jersey HVAC company booked 140 appointments from $1,956 in ads, made 12 installs and earned $38,400. A Florida HVAC company booked 125 appointments from $5,628 and collected $65,872 net.",
        more: ["Read the [Florida HVAC case study](/case-studies/florida-hvac-65k-cash-collected) and our guide to [Facebook ads for HVAC companies](/blog/facebook-ads-for-hvac-companies)."],
      },
      {
        q: "Are these HVAC leads exclusive?",
        a: "Yes. Every lead comes from a campaign run for your company in your own ad account, so it is never sold to another contractor.",
      },
    ],
    table: {
      title: "Published HVAC campaigns",
      head: ["Campaign", "Ad spend", "Result", "Cost"],
      rows: [
        ["HVAC company, New Jersey", "$1,956", "140 booked appointments, 12 installs, $38,400", "$13.97 per appointment"],
        ["HVAC company, Florida", "$5,628", "125 booked appointments, $65,872 net", "$45 per appointment"],
        ["HVAC client", "$14,548", "630 OTP-verified leads", "$23.09 per lead"],
        ["Competitive local market (26 days)", "Not stated", "326 leads", "$4.68 per lead"],
        ["New HVAC client (5 days)", "$606", "55 qualified leads", "$11.02 per lead"],
      ],
      source: SRC,
    },
  },
  "/mortgage-leads": {
    eyebrow: "Mortgage leads: direct answers",
    items: [
      {
        q: "How much do mortgage leads cost?",
        a: "In our published mortgage campaigns, leads cost from $4.31 to $25.48 each. A Texas lender received 823 OTP-verified mortgage leads from $19,725 ($23.97 each), and a refinance company received 154 verified refinance leads in 9 days at $14.58.",
      },
      {
        q: "Do Facebook mortgage leads close?",
        a: "They can when they are verified and called fast. In one published campaign, 208 leads from $5,300 in ads became 37 closings in 21 days, with $9.2M funded.",
      },
      {
        q: "What makes a mortgage lead qualified?",
        a: "A verified phone number (we use one-time codes), a stated loan purpose such as purchase or refinance, the property state, and a timeline. Leads that answer these before the call waste far less loan officer time.",
      },
    ],
    table: {
      title: "Published mortgage campaigns",
      head: ["Campaign", "Ad spend", "Leads", "Cost per lead"],
      rows: [
        ["Mortgage lender, Texas", "$19,725", "823 OTP-verified", "$23.97"],
        ["Mortgage client (21 days)", "$5,300", "208 (37 closings, $9.2M funded)", "$25.48"],
        ["Refinance company (9 days)", "Not stated", "154 OTP-verified", "$14.58"],
        ["Mortgage client (19 days)", "$2,573", "492 registrations", "$5.23"],
        ["Mortgage lender, Texas (11-day test)", "$612", "142 qualified", "$4.31"],
      ],
      source: SRC,
    },
  },
  "/for/coaches": {
    eyebrow: "Coaching clients: direct answers",
    items: [
      {
        q: "How do coaches get clients with Meta ads?",
        a: "Run ads to an offer people can say yes to quickly, collect answers on budget and timing, then book discovery calls or sell a front-end product that leads to a high-ticket offer. Contact every lead within minutes so interest does not cool.",
        more: ["Read [how to get coaching clients](/blog/how-to-get-coaching-clients) for the six methods we use."],
      },
      {
        q: "What results have coaching funnels produced?",
        a: "A fitness coaching funnel collected $203,941 in 11 days from 1,566 memberships, 246 one-time offers and 35 mastermind clients. A $97-a-month coaching community added 537 paying members in 19 days, collecting $57,577 from $22,774 in ads (2.53 ROAS).",
      },
      {
        q: "Should coaches use low-ticket offers first?",
        a: "Often, yes. A low-ticket or monthly offer pays back ad spend early and builds a list of buyers to offer coaching to. The 537-member community above had no sales calls in month one.",
      },
    ],
    table: {
      title: "Published coaching campaigns",
      head: ["Campaign", "Result", "Revenue", "Return"],
      rows: [
        ["Fitness coaching funnel (11 days)", "1,566 memberships, 246 OTOs, 35 mastermind clients", "$203,941", "Not stated"],
        ["Online course (8 days)", "Course sales", "$69,652", "3.65x"],
        ["Coaching community at $97 a month (19 days)", "537 paying members", "$57,577", "2.53 ROAS"],
        ["Course funnel", "696 courses sold", "$70,673", "3.24 ROAS"],
      ],
      source: SRC,
    },
  },
  "/for/consultants": {
    eyebrow: "Consulting clients: direct answers",
    items: [
      {
        q: "How do consultants get clients consistently?",
        a: "Pair a clear, specific offer with ads that reach decision makers, a short application that asks about budget and timing, and fast follow-up that books qualified calls. Retargeting with case studies and objection-handling content warms prospects before they apply.",
      },
      {
        q: "What results have consulting funnels produced?",
        a: "An executive consulting funnel collected $150,348 in five days from 2,063 memberships, 183 bundle upsells and 30 high-ticket done-for-you programs. An agency consulting client reached an $85K month, tracking toward $95K+, after we rebuilt its retargeting.",
        more: ["See the [$150K executive consulting case study](/case-studies/executive-consulting-150k) and the [strategic consulting case study](/case-studies/strategic-consulting-85k)."],
      },
      {
        q: "Do Facebook ads work for B2B consultants?",
        a: "Yes, when targeting is broad, the creative speaks to a specific business problem and the form filters for fit. See [Facebook ads for consultants](/meta-ads-for-consultants) and [Meta ads vs Google ads for high-ticket offers](/compare/meta-ads-vs-google-ads-high-ticket).",
      },
    ],
  },
  "/for/med-spas": {
    eyebrow: "Med spa marketing: direct answers",
    items: [
      {
        q: "How much does a med spa appointment cost from Meta ads?",
        a: "For a med spa with three New York clinics, $10,387 in Meta ads booked 453 appointments at $22.93 each. 303 people showed up (67%), 247 became paying clients and revenue reached $74,100.",
        more: ["Read the [full med spa case study](/case-studies/nyc-med-spa-rf-microneedling-74k)."],
      },
      {
        q: "Why do med spa leads not show up?",
        a: "Most no-shows come from slow follow-up and no reminders. Booking within minutes, confirming instantly and sending SMS and WhatsApp reminders protects the show rate; our appointment setting system averages an 88.3% call show-up rate.",
      },
      {
        q: "Do discount ads work for med spas?",
        a: "Deep discounts fill the calendar with bargain hunters who rarely come back. Treatment-led offers with clear outcomes and a qualifying form attract patients who book higher-value treatments.",
      },
    ],
  },
  "/for/financial-advisors": {
    eyebrow: "Financial advisor leads: direct answers",
    items: [
      {
        q: "How do financial advisors get qualified leads?",
        a: "Run educational, compliance-reviewed ads to a short survey that asks about investable assets, goals and timing, then book only prospects above your minimum. Advisors spend their time on meetings with people who fit, not on screening calls.",
      },
      {
        q: "Are Facebook ads compliant for financial advisors?",
        a: "They can be. We write educational ads with no performance promises, send every ad to your compliance team for review before launch, and keep the ad account in your name.",
      },
      {
        q: "How fast should an advisor follow up on a new lead?",
        a: "Within minutes. Our system contacts new leads in under 3 minutes by call, SMS and email, books the meeting and sends reminders before it.",
      },
    ],
  },
  "/meta-ads-agency": {
    eyebrow: "Meta ads agency: direct answers",
    items: [
      {
        q: "What does a Meta ads agency do?",
        a: "A Meta ads agency plans, builds and runs Facebook and Instagram campaigns: creative, audiences, tracking with the Conversions API and daily optimisation. We go further and run the funnel, lead qualification and follow-up, so ads are judged on booked calls rather than cheap clicks.",
      },
      {
        q: "Is a Meta ads agency better than an in-house media buyer?",
        a: "An agency is usually cheaper below a large monthly ad spend because you get a team, tested creative and tools without a full-time salary. Read the full comparison: [Facebook ads agency vs hiring an in-house media buyer](/blog/facebook-ads-agency-vs-in-house-media-buyer).",
      },
      {
        q: "What results can Meta ads produce?",
        a: "Published campaigns on this site booked appointments from $4.81 to $45 each, including 337 remodeling appointments in 19 days and 453 med spa appointments that became 247 paying clients. QualifiedLeadsX has managed $50M+ in Meta ads.",
      },
    ],
    table: appointmentTable,
  },
  "/b2b-lead-generation": {
    eyebrow: "B2B lead generation: direct answers",
    items: [
      {
        q: "What is B2B lead generation?",
        a: "B2B lead generation finds businesses that may buy from you and turns them into qualified sales conversations. For service firms we run Meta ads, a qualifying form and fast follow-up, so decision makers book calls on your calendar.",
      },
      {
        q: "How do you get qualified B2B leads?",
        a: "Ask qualifying questions before the call, such as company size, role, budget and timeline, and only book prospects who match. Read [how to qualify leads](/blog/how-to-qualify-leads) for the method and the [B2B ROAS benchmarks](/blog/b2b-roas-benchmarks-qualified-appointment-generation) guide.",
      },
      {
        q: "Does Meta work for B2B lead generation?",
        a: "Yes, for many B2B service and software offers. A published AI SaaS campaign added 320 customers and $71,934 in 24 days at a 2.78 ROAS. See the [B2B technology agency case study](/case-studies/b2b-technology-agency-71k).",
      },
    ],
  },
  "/lead-generation-agency": {
    eyebrow: "Lead generation agency: direct answers",
    items: [
      {
        q: "What does a lead generation agency do?",
        a: "A lead generation agency brings you new prospects who are interested in what you sell. We run the ads, landing pages, qualification and follow-up, then book qualified prospects into your calendar, in an ad account you own so every lead is exclusive.",
      },
      {
        q: "How much does a lead generation agency cost?",
        a: "Most agencies charge a monthly fee, a fee per lead or appointment, or both, plus ad spend. Ours is custom quoted on your niche, monthly ad budget, funnel scope and number of offers. Published campaigns booked appointments from $4.81 to $45 each. See [how much a lead generation agency costs](/blog/how-much-does-a-lead-generation-agency-cost).",
      },
      {
        q: "How do I choose a lead generation agency?",
        a: "Ask for published results with the ad spend shown, check who owns the ad account and data, ask how fast leads are contacted, and compare on cost per booked appointment and per sale. Every engagement with us carries a 90-day written guarantee.",
      },
    ],
    table: appointmentTable,
  },
  "/final-expense-leads": {
    eyebrow: "Final expense leads: direct answers",
    items: [
      {
        q: "How much do final expense leads cost?",
        a: "In one published campaign, $19,011.31 in Meta ads produced 2,440 exclusive final expense leads for a pay-per-lead client in a month, $7.79 per lead. Prices vary by state, age band and season, so judge every source on cost per policy, not cost per lead.",
      },
      {
        q: "Are exclusive final expense leads better than shared leads?",
        a: "Usually, yes. Shared leads are sold to several agents, so the first caller wins and the rest waste dials. Exclusive leads from your own campaign go to you only, which raises contact and close rates. Read our guide to the [best leads for insurance agents](/blog/best-leads-for-insurance-agents).",
      },
      {
        q: "How fast should I call a final expense lead?",
        a: "Within minutes. Final expense prospects often fill in more than one form, so speed decides who gets the conversation. Our system contacts new leads in under 3 minutes by call, SMS and WhatsApp.",
      },
    ],
    table: {
      title: "Published insurance lead campaigns",
      head: ["Campaign", "Ad spend", "Leads", "Cost per lead"],
      rows: [
        ["Final expense, pay-per-lead client (one month)", "$19,011.31", "2,440", "$7.79"],
        ["Life insurance agents (14 days)", "$990", "55", "About $18"],
      ],
      source: SRC,
    },
  },
  "/for/agencies": {
    eyebrow: "Agency client acquisition: direct answers",
    items: [
      {
        q: "How do marketing agencies get more clients?",
        a: "Pair one clear offer for one niche with ads that show real client results, a short application that filters for budget, and fast follow-up that books strategy calls. Retargeting with case studies warms prospects before they apply.",
      },
      {
        q: "What results have agency acquisition systems produced?",
        a: "A B2B agency tracked $846,000 in 2025 revenue from 235 clients closed at an average deal of $3,600. A med spa marketing agency closed 178 clients and $639,000 in sales in two months. See the [$846K agency case study](/case-studies/b2b-agency-scaling-846k).",
      },
      {
        q: "Should an agency outsource appointment setting?",
        a: "Often, yes, once lead flow is steady. A setter who contacts every lead within minutes and books qualified calls frees the founder to close. See [appointment setting for agencies](/appointment-setting-for-agencies).",
      },
    ],
    table: {
      title: "Published agency and info-business results",
      head: ["Case study", "Result", "Revenue", "Period"],
      rows: [
        ["[B2B agency](/case-studies/b2b-agency-scaling-846k)", "235 clients, $3,600 average deal", "$846,000", "2025"],
        ["[Med spa marketing agency](/case-studies/med-spa-marketing-agency-639k)", "178 clients closed", "$639,000", "2 months"],
        ["[Digital media agency](/case-studies/digital-media-agency-157k)", "1,202 low-ticket offers, 28 mastermind enrollments", "$157,184", "Not stated"],
      ],
      source: SRC,
    },
  },
  "/high-ticket-lead-generation": {
    eyebrow: "High-ticket lead generation: direct answers",
    items: [
      {
        q: "What is high-ticket lead generation?",
        a: "High-ticket lead generation finds and qualifies buyers for offers of roughly $3,000 to $25,000, then books them onto sales calls. Because each sale is large, the system filters hard on budget and fit before a call is booked.",
      },
      {
        q: "How do you get high-ticket clients?",
        a: "Use ads or content that show real results, a short application that asks about budget and timeline, fast follow-up, and a sales call with someone who has already seen proof. Read [how to get high-ticket clients](/blog/high-ticket-sales-how-to-get-high-ticket-clients).",
      },
      {
        q: "What results have high-ticket funnels produced?",
        a: "An executive consulting funnel collected $150,348 in five days, including 30 high-ticket done-for-you programs worth $65,600. A fitness coaching funnel collected $203,941 in 11 days, including 35 mastermind clients worth $89,000.",
      },
    ],
    table: {
      title: "Published high-ticket funnel results",
      head: ["Case study", "High-ticket sales", "Total revenue", "Period"],
      rows: [
        ["[Executive consulting](/case-studies/executive-consulting-150k)", "30 done-for-you programs ($65,600)", "$150,348", "5 days"],
        ["[Fitness coaching](/case-studies/high-ticket-coaching-203k)", "35 mastermind clients ($89,000)", "$203,941", "11 days"],
        ["[Digital media agency](/case-studies/digital-media-agency-157k)", "28 mastermind enrollments ($68,292)", "$157,184", "Not stated"],
      ],
      source: SRC,
    },
  },
  "/speed-to-lead": {
    eyebrow: "Speed to lead: direct answers",
    items: [
      {
        q: "What is speed to lead?",
        a: "Speed to lead is the time between a person submitting a form and your first contact with them. The shorter it is, the more leads you reach while they still remember asking. Our system makes first contact in under 3 minutes by call, SMS and WhatsApp.",
      },
      {
        q: "Why does speed to lead matter?",
        a: "Interest fades fast, and many people fill in more than one form, so the first business to respond usually gets the conversation. Read our [speed to lead statistics](/blog/speed-to-lead-statistics-response-time) for the research.",
      },
      {
        q: "How does speed to lead affect show rates?",
        a: "Fast contact plus instant confirmation and reminders keeps booked calls on the calendar. Our appointment setting system averages an 88.3% call show-up rate.",
      },
    ],
  },
  "/outsourced-sales-closers": {
    eyebrow: "Outsourced sales closers: direct answers",
    items: [
      {
        q: "What does an outsourced sales closer do?",
        a: "An outsourced closer takes your booked sales calls, runs the conversation and closes the deal on your behalf, usually on commission or a base plus commission. They work best when calls are pre-qualified so they spend their time on buyers.",
      },
      {
        q: "How do I know if my calls are ready for a closer?",
        a: "Check your show rate and close rate first. If booked calls do not show up or are not qualified, fix lead quality and follow-up before adding a closer. See our [close rate benchmarks](/benchmarks/close-rate).",
      },
      {
        q: "What does a good booked-call funnel look like?",
        a: "For a med spa with three New York clinics, 453 booked appointments led to 303 attended visits and 247 paying clients, with $74,100 in revenue. That is the kind of pipeline a closer can convert.",
      },
    ],
  },
  "/for/real-estate-investors": {
    eyebrow: "Real estate investor leads: direct answers",
    items: [
      {
        q: "How much do motivated seller leads cost?",
        a: "In one published campaign, $4,397 in Meta ads produced 157 motivated home seller leads in 7 days, $28 per lead. Offers such as a cash offer in 24 hours or selling as-is drove the response.",
      },
      {
        q: "Do Facebook ads work for luxury real estate?",
        a: "In published campaigns, a luxury condo client received 69 qualified leads in 5 days from $798 ($11.57 each), and another campaign booked 10 qualified buyer appointments in 24 hours from $172.90.",
      },
    ],
    table: {
      title: "Published real estate campaigns",
      head: ["Campaign", "Ad spend", "Result", "Cost"],
      rows: [
        ["Motivated home sellers (7 days)", "$4,397", "157 seller leads", "$28 per lead"],
        ["Texas real estate (3 months)", "$49,888", "2,279 OTP-verified leads", "About $22 per lead"],
        ["Luxury condos (5 days)", "$798", "69 qualified leads", "$11.57 per lead"],
        ["Real estate client (14 days)", "$860", "71 qualified leads", "$12.12 per lead"],
        ["Luxury real estate (24 hours)", "$172.90", "10 buyer appointments", "$17.29 per appointment"],
      ],
      source: SRC,
    },
  },
  "/for/home-improvement": {
    eyebrow: "Home improvement leads: direct answers",
    items: [
      {
        q: "How much do home improvement leads cost?",
        a: "In our published campaigns, home improvement leads cost $5.10 to $23.82 each. A New York garage door and kitchen remodeling client got 361 pre-qualified inquiries for $1,840, and a Texas remodeler got 542 leads in 30 days for $12,911.",
      },
      {
        q: "Can Meta ads book remodeling appointments?",
        a: "Yes. A New York kitchen remodeling campaign booked 337 appointments in 19 days from $1,621 in ads, $4.81 per appointment, from cold traffic with tested ad angles.",
      },
      {
        q: "Are these leads shared with other contractors?",
        a: "No. Every lead comes from a campaign run in your own ad account, so it is never sold to a competing contractor.",
      },
    ],
    table: {
      title: "Published home improvement campaigns",
      head: ["Campaign", "Ad spend", "Result", "Cost"],
      rows: [
        ["Kitchen remodeling, New York (19 days)", "$1,621", "337 booked appointments", "$4.81 per appointment"],
        ["Garage doors and kitchens, New York", "$1,840", "361 pre-qualified inquiries", "$5.10 per lead"],
        ["Remodeler, Texas (30 days)", "$12,911", "542 leads", "$23.82 per lead"],
      ],
      source: SRC,
    },
  },
  "/for/solar-companies": {
    eyebrow: "Solar leads: direct answers",
    items: [
      {
        q: "How do you qualify solar leads?",
        a: "Ask about home ownership, roof and electricity bill before booking, and verify the phone number with a one-time code. Only homeowners who fit are booked for a consultation.",
      },
      {
        q: "Do you use free solar or government handout ads?",
        a: "No. Misleading offers attract people who do not qualify and can get ad accounts restricted. We use clear, accurate offers aimed at homeowners actively looking at solar.",
      },
    ],
    table: {
      title: "Published solar campaigns",
      head: ["Campaign", "Ad spend", "Leads", "Cost per lead"],
      rows: [
        ["Solar, California and Texas (5 days)", "$3,642.68", "353 OTP-verified", "$10.32"],
        ["Solar client (15 days)", "About $6,000", "232 qualified homeowners", "About $26"],
      ],
      source: SRC,
    },
  },
  "/tools/cac-calculator": {
    eyebrow: "CAC calculator: formula, example and how to improve",
    items: [
      {
        q: "What is the CAC formula?",
        a: "Blended CAC = (ad spend + tools + team costs + fees) divided by new clients won in the same period. Media CAC = ad spend divided by new clients. Use blended CAC to decide what you can afford, and media CAC to judge the ads themselves.",
      },
      {
        q: "Worked example: what does one client cost?",
        a: "Say you spend $5,000 on ads, $500 on tools and $2,000 on setter and closer time in a month, and win 8 clients at $4,500 each. Total cost is $7,500, so blended CAC is $938 and media CAC is $625. Revenue is $36,000, a 7.2 ROAS on ad spend, leaving $28,500 after acquisition costs.",
      },
      {
        q: "How do you lower CAC without cutting ad spend?",
        a: "Raise the share of leads that become clients. Contact every lead within minutes, qualify before booking, send reminders so calls show up and move budget to the ads that produce clients. See how we do this in our [appointment setting services](/appointment-setting), or work backwards from your offer with the [cost per booked call calculator](/tools/cost-per-booked-call-calculator).",
        more: ["Compare CAC with lifetime value in the [LTV to CAC ratio calculator](/tools/ltv-cac-calculator), work out lead costs with the [cost per lead calculator](/tools/cost-per-lead-calculator), and see how we quote in [lead generation pricing](/pricing)."],
      },
    ],
    table: {
      title: "Published campaigns: ad spend per client",
      head: ["Campaign", "Ad spend", "Clients or jobs", "Ad spend per client"],
      rows: [
        ["Med spa, 3 New York clinics", "$10,387", "247 paying clients", "About $42"],
        ["HVAC company, New Jersey", "$1,956", "12 installs", "About $163"],
      ],
      source: SRC,
    },
  },
  "/tools/cost-per-booked-call-calculator": {
    eyebrow: "Cost per booked call: formula, example and how to improve",
    items: [
      {
        q: "What is the cost per booked call formula?",
        a: "Cost per booked call = ad spend divided by qualified sales calls booked. Value of a booked call = offer price multiplied by show rate and close rate. Your break-even cost per call is the value of a booked call; your target is that value minus the margin you want to keep.",
      },
      {
        q: "Worked example: how much can I pay per call?",
        a: "With a $5,000 offer, an 80% show rate and a 25% close rate, each booked call is worth $5,000 x 0.8 x 0.25 = $1,000 in expected revenue. If you want to keep 70% of revenue after acquisition costs, your target cost per booked call is $300 and your break-even is $1,000.",
      },
      {
        q: "How do you lower your cost per booked call?",
        a: "Reach new leads within minutes, ask the qualifying questions in the form, book on the first conversation and confirm instantly. Our system makes first contact in under 3 minutes. If you want calls booked for you, see [pay per appointment lead generation](/pay-per-appointment) and our [appointment setting services](/appointment-setting).",
        more: ["See how booked calls convert in the [show rate calculator](/tools/show-rate-calculator) and the [cost per booked call benchmarks](/benchmarks/cost-per-booked-call). Deciding how to buy? Read [pay per lead vs pay per appointment](/compare/pay-per-lead-vs-pay-per-appointment)."],
      },
    ],
    table: appointmentTable,
  },
  "/tools/mer-calculator": {
    eyebrow: "MER calculator: formula, example and how to improve",
    items: [
      {
        q: "What is the marketing efficiency ratio formula?",
        a: "MER = total revenue divided by total marketing spend for the same period. Break-even MER = 1 divided by gross margin. If your MER is above break-even, marketing as a whole is paying for itself before fixed costs.",
      },
      {
        q: "Worked example: is my marketing profitable?",
        a: "A business collects $120,000 in a month and spends $28,000 on ads, agency fees and marketing tools. MER is 120,000 divided by 28,000, or 4.29. With a 70% gross margin, break-even MER is 1 divided by 0.7, or 1.43, so marketing returns about three times what it needs to break even.",
      },
      {
        q: "How do you improve MER?",
        a: "Cut spend that does not lead to sales, move budget to the offers and ads that bring paying clients, and add follow-up so more leads convert. Compare channel results with the [ROAS calculator](/tools/roas-calculator) and see what a client costs with the [CAC calculator](/tools/cac-calculator). For a done-for-you system, see our [Meta ads agency](/meta-ads-agency) page and published [lead generation statistics](/benchmarks/lead-generation-statistics).",
      },
    ],
    table: {
      title: "Published campaigns: revenue per ad dollar (ad spend only)",
      head: ["Campaign", "Ad spend", "Revenue or cash collected", "Return on ad spend"],
      rows: [
        ["HVAC company, New Jersey", "$1,956", "$38,400", "19.63"],
        ["HVAC company, Florida", "$5,628", "$65,872 net", "12.70"],
        ["Coaching community at $97 a month (19 days)", "$22,774", "$57,577", "2.53"],
      ],
      source: "Source: published campaigns on this site. These figures count ad spend only; MER also includes fees and tools, so your MER will be lower than ROAS on the same campaign.",
    },
  },
  "/tools/meta-ads-bid-strategy-calculator": {
    eyebrow: "Bid strategy calculator: formula, example and how to improve",
    items: [
      {
        q: "How is the Meta ads cost cap calculated?",
        a: "Start from what one client is worth: offer price multiplied by gross margin. Divide by your close rate to get the most you can pay per showed call, then multiply by show rate for the most per booked call. Enter a cost cap near your target, below break-even, so profit is left over.",
      },
      {
        q: "Worked example: what cost cap should I set?",
        a: "A $5,000 offer at a 60% margin leaves $3,000 per client. With a 25% close rate you can pay up to $750 per showed call, and with an 80% show rate up to $600 per booked call. If you want to keep half of that, set a target of about $300 per booked call.",
      },
      {
        q: "How do you get more results from the same budget?",
        a: "Give Meta enough conversions to learn, about 50 per ad set per week, by optimizing for an earlier event such as a lead when budgets are small. Test new creative often, and improve follow-up so more leads become booked calls. See our [Meta ads agency](/meta-ads-agency), the [Meta ads budget calculator](/tools/meta-ads-budget-calculator) and the [cost per lead calculator](/tools/cost-per-lead-calculator).",
      },
    ],
    table: appointmentTable,
  },
  "/tools/cost-per-lead-calculator": {
    eyebrow: "Cost per lead: formula, example and how to improve",
    items: [
      {
        q: "What is the cost per lead formula?",
        a: "Cost per lead = ad spend divided by leads. Cost per booked appointment = ad spend divided by booked calls. Cost per client = ad spend divided by new paying clients. Use the same date range for every number so the ratios line up.",
      },
      {
        q: "Worked example: what do leads, calls and clients cost?",
        a: "A campaign spends $3,000, brings 150 leads, books 30 calls and wins 6 clients. Cost per lead is $20, cost per booked appointment is $100 and cost per client is $500. That means 20% of leads booked a call and 4% became clients.",
      },
      {
        q: "How do you improve cost per lead without losing quality?",
        a: "Test several ad angles, write a specific offer, keep the form short but ask the questions that matter, and verify phone numbers. Then contact every lead within minutes so the leads you pay for turn into calls. See [exclusive vs shared leads](/compare/exclusive-vs-shared-leads), our [lead generation statistics](/benchmarks/lead-generation-statistics) and the [cost per lead by industry](/benchmarks/cost-per-lead-by-industry) benchmarks.",
        more: ["Want leads built and booked for you? See our [lead generation agency](/lead-generation-agency), [pay per appointment](/pay-per-appointment) and [real estate leads](/real-estate-leads) pages, or how we quote in [lead generation pricing](/pricing)."],
      },
    ],
    table: {
      title: "Published cost per lead by campaign",
      head: ["Campaign", "Ad spend", "Leads", "Cost per lead"],
      rows: [
        ["Final expense insurance (one month)", "$19,011.31", "2,440", "$7.79"],
        ["Solar, California and Texas (5 days)", "$3,642.68", "353 OTP-verified", "$10.32"],
        ["Luxury condos (5 days)", "$798", "69 qualified", "$11.57"],
        ["HVAC client", "$14,548", "630 OTP-verified", "$23.09"],
        ["Mortgage lender, Texas", "$19,725", "823 OTP-verified", "$23.97"],
        ["Motivated home sellers (7 days)", "$4,397", "157", "$28"],
      ],
      source: SRC,
    },
  },
};
