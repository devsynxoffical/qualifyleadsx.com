import type { DeepDiveContent } from "@/lib/deep-dive-content";

/**
 * 30 Nov 2026: content for five new pages (real estate leads, pricing, lead generation statistics,
 * pay per lead vs pay per appointment, exclusive vs shared leads). Every figure comes from a
 * campaign published on this site (lib/case-studies-data.ts) or from lib/brand-facts.ts.
 * No em dashes. Pricing is custom quoted; no prices are stated.
 */

const SRC_NOTE =
  "Figures from campaigns QualifiedLeadsX ran and published, each with the ad spend shown in the original post (listed as of November 2026). Results vary by offer, market and budget. See all [case studies](/case-studies).";

export const realEstateLeadsContent: DeepDiveContent = {
  intro: {
    eyebrow: "Real estate leads for agents and brokers",
    title: "Exclusive real estate buyer and seller leads from your own campaign",
    paragraphs: [
      "Most agents buy leads from portals and lead marketplaces, where the same buyer is often sent to several agents and the first to call wins. We build Meta ads, a qualifying form and fast follow-up in your own ad account, so every lead is exclusive to you and you keep the data.",
      "In published campaigns, a luxury condo client received 69 qualified leads in 5 days at $11.57 each, and 48% picked up on the first call. Another real estate client received 10 qualified buyer appointments in 24 hours from $172.90 in ads.",
    ],
  },
  sections: [
    {
      eyebrow: "Published results",
      title: "Real estate lead campaign results",
      items: [],
      table: {
        head: ["Campaign", "Ad spend", "Result", "Cost", "Window"],
        rows: [
          ["Luxury condos", "$798", "69 qualified leads, 48% picked up on the first call", "$11.57 per lead", "5 days"],
          ["Real estate client", "$860", "71 qualified leads", "$12.12 per lead", "14 days"],
          ["Luxury real estate", "$172.90", "10 qualified buyer appointments", "$17.29 per appointment", "24 hours"],
          ["Real estate business, Texas", "$49,888", "2,279 OTP-verified leads", "$16.48 to $22.78 per lead by month", "3 months"],
        ],
      },
      note: SRC_NOTE,
    },
    {
      eyebrow: "Who it is for",
      title: "Who are these real estate leads for?",
      items: [
        { title: "Buyer's agents", text: "Agents who want buyers already looking in their area, qualified on budget, timeline and pre-approval status before the first call." },
        { title: "Luxury and new development teams", text: "Teams selling condos or higher-priced homes, where one closing pays for months of ads and lead quality matters more than volume." },
        { title: "Brokerages", text: "Brokers who want a steady flow of exclusive leads to share across agents, with every lead in a CRM they own." },
      ],
    },
    {
      eyebrow: "How it works",
      title: "How do we generate real estate leads?",
      numbered: true,
      items: [
        { title: "Offer and ads", text: "Meta ads built around a specific offer, such as a new listing, a price range or a neighborhood, tested with several angles." },
        { title: "Qualifying form", text: "Questions on budget, area, timeline and financing, so agents call people who can act." },
        { title: "Phone verification", text: "Optional one-time-code checks remove fake and mistyped numbers, as in the Texas campaign's 2,279 OTP-verified leads." },
        { title: "Fast follow-up", text: "Every lead is contacted within minutes by call, SMS and WhatsApp, while the buyer is still looking at listings." },
        { title: "Booked appointments", text: "Qualified buyers are booked for a call or viewing in your calendar, with reminders before it." },
      ],
    },
    {
      eyebrow: "Compared",
      title: "Real estate leads from your own ads vs portal leads",
      items: [],
      table: {
        head: ["", "Your own Meta campaign", "Portal or marketplace leads"],
        rows: [
          ["Who gets the lead", "Only you", "Often several agents"],
          ["Qualifying questions", "Set by you", "Set by the vendor"],
          ["Data ownership", "Your ad account and CRM", "The vendor keeps the audience"],
          ["Speed to first call", "Within minutes, automated", "Depends on your team"],
        ],
      },
      note: "Read more in [exclusive vs shared leads](/compare/exclusive-vs-shared-leads) and see how quotes work in [lead generation pricing](/pricing). Investors looking for motivated sellers should see [motivated seller leads](/motivated-seller-leads). Follow-up runs on our [appointment setting services](/appointment-setting).",
    },
  ],
  faqs: [
    { q: "How much do real estate leads cost?", a: "In our published campaigns, real estate leads cost $11.57 to $22.78 each. A luxury condo client got 69 qualified leads in 5 days at $11.57, another client got 71 qualified leads in 14 days at $12.12, and a Texas campaign produced 2,279 OTP-verified leads over 3 months at $16.48 to $22.78 per lead by month." },
    { q: "Are these real estate leads exclusive?", a: "Yes. Every lead comes from ads run in your own ad account for your business only, so no other agent receives the same lead. That is the main difference from portal and marketplace leads, which are often shared with several agents who race to call first." },
    { q: "Do Facebook ads work for real estate agents?", a: "Yes, when the ads lead to a qualifying form and fast follow-up. In one published campaign, $172.90 in Meta ads booked 10 qualified buyer appointments in 24 hours. In another, 48% of 69 luxury condo leads picked up on the first call and booked viewings." },
    { q: "Can you book appointments as well as generate leads?", a: "Yes. Leads are contacted within minutes by call, SMS and WhatsApp, qualified on your questions and booked into your calendar with reminders. See our appointment setting services for how the follow-up works and what show rates to expect." },
    { q: "Is this the same as motivated seller leads for investors?", a: "No. This page covers buyer and seller leads for agents and brokers. Investors who buy houses directly and want motivated seller leads should see our motivated seller leads page, which covers that campaign type and its published results, such as 157 seller leads in 7 days at $28." },
    { q: "How is real estate lead generation priced?", a: "Every engagement is custom quoted on the market, monthly ad budget, funnel scope and number of offers, and ad spend is paid directly to the ad platform. There is no public price list. See our lead generation pricing page for how quotes are put together." },
  ],
};

export const pricingContent: DeepDiveContent = {
  intro: {
    eyebrow: "How we price lead generation",
    title: "What goes into a QualifiedLeadsX quote",
    paragraphs: [
      "QualifiedLeadsX does not publish a price list. Every engagement is custom quoted on four things: your niche, your monthly ad budget, the scope of the funnel and the number of offers. You pay a management fee to us and pay ad spend directly to the ad platform, so your ad account and data stay yours.",
      "This page explains the two plans, what changes a quote, what other pricing models cost you in practice, and what published campaigns have cost per lead and per booked appointment, so you can judge any quote on cost per client.",
    ],
  },
  sections: [
    {
      eyebrow: "Plans",
      title: "What are the two QualifiedLeadsX plans?",
      items: [
        { title: "Meta Ads Management", text: "Campaign management, ad creative, direct-response copy, audience targeting, daily creative testing, pixel and conversion tracking, and ROAS optimization. Custom quote." },
        { title: "Full-Service Growth", text: "Everything in Meta Ads Management, plus a 3 to 5 page funnel, AI follow-up workflows, email and SMS nurture, 40 to 100+ ad creatives, lead qualification, and CRM and calendar booking. Custom quote." },
      ],
      note: "Both plans carry a 90-day written guarantee: if the agreed milestones are not met by day 90, there is no management fee until they are.",
    },
    {
      eyebrow: "What changes the quote",
      title: "What changes the price of lead generation?",
      numbered: true,
      items: [
        { title: "Niche", text: "Some markets cost more to reach and need stricter qualification, such as insurance, mortgage or B2B services." },
        { title: "Monthly ad budget", text: "Larger budgets need more creative, testing and management time." },
        { title: "Funnel scope", text: "Ads only, or ads plus funnel, follow-up automation, appointment setting and CRM." },
        { title: "Number of offers", text: "Each offer needs its own ads, questions and follow-up." },
      ],
    },
    {
      eyebrow: "Pricing models compared",
      title: "Retainer, pay per lead or pay per appointment: how do they compare?",
      items: [],
      table: {
        head: ["Model", "What you pay for", "Watch out for"],
        rows: [
          ["Management fee plus ad spend (our model)", "The work, with ads paid to the platform in your account", "Judge it on cost per booked call and cost per client"],
          ["Pay per lead", "Each contact delivered", "Leads may be shared; you still have to reach and qualify them"],
          ["Pay per appointment", "Each booked appointment", "Agree what counts as qualified before launch"],
        ],
      },
      note: "See [pay per lead vs pay per appointment](/compare/pay-per-lead-vs-pay-per-appointment) and [exclusive vs shared leads](/compare/exclusive-vs-shared-leads) for the full comparisons, our published [lead generation statistics](/benchmarks/lead-generation-statistics), and industry pages such as [real estate leads](/real-estate-leads) and [HVAC leads](/hvac-leads).",
    },
    {
      eyebrow: "What results have cost",
      title: "What have published campaigns cost per lead and per appointment?",
      items: [],
      table: {
        head: ["Campaign", "Ad spend", "Result", "Cost"],
        rows: [
          ["Kitchen remodeling, New York (19 days)", "$1,621", "337 booked appointments", "$4.81 per appointment"],
          ["Final expense insurance (one month)", "$19,011.31", "2,440 leads", "$7.79 per lead"],
          ["Med spa, 3 New York clinics", "$10,387", "453 appointments, 247 clients", "$22.93 per appointment"],
          ["Mortgage lender, Texas", "$19,725", "823 OTP-verified leads", "$23.97 per lead"],
          ["HVAC company, Florida", "$5,628", "125 appointments, $65,872 net", "$45 per appointment"],
        ],
      },
      note: SRC_NOTE,
    },
  ],
  faqs: [
    { q: "How much does QualifiedLeadsX cost?", a: "Every engagement is custom quoted on your niche, monthly ad budget, funnel scope and number of offers, and there is no public price list. You pay a management fee to us and pay ad spend directly to Meta. Book a free strategy call to get a quote for your offer." },
    { q: "Is ad spend included in the price?", a: "No. Ad spend is paid directly to the ad platform from your own ad account, separate from the management fee. That keeps your account, audiences and data in your name, and lets you see exactly what was spent on ads versus management." },
    { q: "What is the difference between the two plans?", a: "Meta Ads Management covers campaigns, creative, copy, targeting, testing and tracking. Full-Service Growth adds a 3 to 5 page funnel, AI follow-up, email and SMS nurture, 40 to 100+ creatives, lead qualification and CRM and calendar booking. Both are custom quoted." },
    { q: "Do you offer a guarantee?", a: "Yes. Every engagement carries a 90-day written guarantee: if the agreed growth milestones are not met by day 90, there is no management fee until they are. The milestones are agreed in writing before work starts." },
    { q: "How should I compare lead generation quotes?", a: "Compare them on what you get per paying client, not the monthly fee alone. Ask each provider for published results with the ad spend shown, who owns the ad account and data, how fast leads are contacted, and what they report: cost per lead, per booked appointment, per show and per sale." },
    { q: "What does a booked appointment cost?", a: "In published campaigns on this site, booked appointments cost $4.81 to $45 each, depending on the industry, offer and market. Use the cost per booked call calculator to work out what you can afford from your own offer price, show rate and close rate." },
  ],
};

export const leadGenStatsContent: DeepDiveContent = {
  intro: {
    eyebrow: "Lead generation statistics from published campaigns",
    title: "Lead generation statistics you can quote, with sources",
    paragraphs: [
      "Most lead generation statistics online come from surveys or vendors without a named source. Every figure below comes from a campaign QualifiedLeadsX ran and published with the ad spend shown, as listed on this site in November 2026. Each statistic is written as one sentence you can quote, with its source.",
      "These are campaign results, not industry averages. They show what specific offers produced in specific markets; your results will depend on your offer, market and budget.",
    ],
  },
  sections: [
    {
      eyebrow: "Cost per lead",
      title: "What do leads cost by industry?",
      items: [
        { title: "Final expense insurance", text: "A final expense campaign produced 2,440 leads at $7.79 each from $19,011.31 in Meta ads in one month (QualifiedLeadsX published campaign, November 2026 listing). [Case study](/case-studies/final-expense-leads-2440-at-7-79)." },
        { title: "Solar", text: "A solar campaign in California and Texas produced 353 OTP-verified leads in 5 days at $10.32 each from $3,642.68 (QualifiedLeadsX published campaign, November 2026 listing)." },
        { title: "Luxury real estate", text: "A luxury condo campaign produced 69 qualified leads in 5 days at $11.57 each from $798, and 48% picked up on the first call (QualifiedLeadsX published campaign, November 2026 listing). See [real estate leads](/real-estate-leads)." },
        { title: "HVAC", text: "An HVAC campaign produced 630 OTP-verified leads at $23.09 each from $14,548 (QualifiedLeadsX published campaign, November 2026 listing)." },
        { title: "Mortgage", text: "A Texas mortgage lender received 823 OTP-verified leads at $23.97 each from $19,725 (QualifiedLeadsX published campaign, November 2026 listing)." },
        { title: "Motivated home sellers", text: "A real estate investor campaign produced 157 motivated seller leads in 7 days at $28 each from $4,397 (QualifiedLeadsX published campaign, November 2026 listing)." },
      ],
    },
    {
      eyebrow: "Cost per appointment",
      title: "What do booked appointments cost?",
      items: [],
      table: {
        head: ["Statistic", "Source"],
        rows: [
          ["A New York kitchen remodeling campaign booked 337 appointments in 19 days at $4.81 each from $1,621 in ads.", "QualifiedLeadsX published campaign, November 2026 listing"],
          ["A New Jersey HVAC campaign booked 140 appointments at $13.97 each from $1,956, leading to 12 installs and $38,400 in revenue.", "QualifiedLeadsX published campaign, November 2026 listing"],
          ["A luxury real estate campaign booked 10 qualified buyer appointments in 24 hours at $17.29 each.", "QualifiedLeadsX published campaign, November 2026 listing"],
          ["A med spa with three New York clinics booked 453 appointments at $22.93 each from $10,387.", "[Med spa case study](/case-studies/nyc-med-spa-rf-microneedling-74k), November 2026 listing"],
          ["A Florida HVAC campaign booked 125 appointments at $45 each from $5,628 and collected $65,872 net.", "[Florida HVAC case study](/case-studies/florida-hvac-65k-cash-collected), November 2026 listing"],
        ],
      },
    },
    {
      eyebrow: "From appointment to client",
      title: "How many booked appointments become clients?",
      items: [
        { title: "Show rate", text: "QualifiedLeadsX's appointment setting system averages an 88.3% call show-up rate, using instant confirmation plus SMS and WhatsApp reminders (QualifiedLeadsX, November 2026)." },
        { title: "Med spa visits", text: "Of 453 med spa appointments booked, 303 people showed up (67%) and 247 became paying clients, producing $74,100 in revenue (QualifiedLeadsX published campaign, November 2026 listing)." },
        { title: "Mortgage closings", text: "In one mortgage campaign, 208 leads from $5,300 in ads became 37 closings in 21 days, with $9.2M funded (QualifiedLeadsX published campaign, November 2026 listing)." },
        { title: "Speed to lead", text: "QualifiedLeadsX's follow-up system makes first contact with new leads in under 3 minutes by call, SMS and WhatsApp (QualifiedLeadsX, November 2026)." },
      ],
    },
    {
      eyebrow: "Revenue from ads",
      title: "What return have published campaigns produced?",
      items: [
        { title: "Executive consulting", text: "An executive consulting funnel collected $150,348 in five days, including 30 high-ticket done-for-you programs worth $65,600 (QualifiedLeadsX case study, November 2026 listing). [Case study](/case-studies/executive-consulting-150k)." },
        { title: "B2B agency", text: "A B2B agency tracked $846,000 in revenue from 235 clients in 2025, at an average deal of $3,600 (QualifiedLeadsX case study, November 2026 listing). [Case study](/case-studies/b2b-agency-scaling-846k)." },
        { title: "HVAC return on ad spend", text: "A New Jersey HVAC campaign returned 19.63 times its ad spend, and a Florida HVAC campaign 12.70 times (QualifiedLeadsX published campaigns, November 2026 listing)." },
      ],
      note: "Want these numbers for your own offer? Work them out with the [cost per lead calculator](/tools/cost-per-lead-calculator) and the [cost per booked call calculator](/tools/cost-per-booked-call-calculator), or see how we quote in [lead generation pricing](/pricing).",
    },
  ],
  faqs: [
    { q: "Where do these lead generation statistics come from?", a: "Every figure comes from a campaign QualifiedLeadsX ran and published with the ad spend shown, as listed on this site in November 2026. They are campaign results, not survey averages, so each one describes a specific offer in a specific market rather than a whole industry." },
    { q: "What is a good cost per lead?", a: "It depends on what a client is worth to you. In published campaigns, leads cost from $4.68 for HVAC in a competitive local market to $28 for motivated home sellers. Judge cost per lead against your cost per client, because cheaper leads that never answer can cost more in the end." },
    { q: "What is a good cost per booked appointment?", a: "Published campaigns on this site booked appointments for $4.81 to $45 each. Whether that is good depends on your offer price, show rate and close rate. The cost per booked call calculator works out the most you can pay from those three numbers." },
    { q: "What show rate should booked calls have?", a: "QualifiedLeadsX's appointment setting system averages an 88.3% call show-up rate with instant confirmation and SMS and WhatsApp reminders. In one med spa campaign, 67% of booked appointments showed up, and 82% of those who showed became paying clients." },
    { q: "Can I quote these statistics?", a: "Yes. Please cite QualifiedLeadsX and link to this page, and keep the context: each figure is a single published campaign result, with the period and ad spend stated, not an industry average. Results vary by offer, market and budget." },
  ],
};

export const payPerLeadVsAppointmentContent: DeepDiveContent = {
  intro: {
    eyebrow: "Pay per lead vs pay per appointment",
    title: "Which pricing model gets you more clients for the money?",
    paragraphs: [
      "Pay per lead means you pay for each contact delivered, whether or not you ever reach them. Pay per appointment means you pay for each booked, qualified sales appointment. The right choice depends on who does the follow-up, how fast they do it and what one client is worth.",
      "Compare both on the number that matters: cost per paying client. A lead that costs less but never answers the phone is not cheap.",
    ],
  },
  sections: [
    {
      eyebrow: "Side by side",
      title: "Pay per lead vs pay per appointment at a glance",
      items: [],
      table: {
        head: ["", "Pay per lead", "Pay per appointment"],
        rows: [
          ["What you pay for", "Each contact delivered", "Each booked, qualified appointment"],
          ["Who follows up", "Your team", "The provider contacts, qualifies and books"],
          ["Exclusivity", "Often sold to several buyers", "Usually exclusive to you"],
          ["Price per unit", "Lower", "Higher"],
          ["Best fit", "Businesses with a fast in-house sales team", "Owners who want calls on the calendar"],
        ],
      },
    },
    {
      eyebrow: "Real costs",
      title: "What do leads and appointments cost in published campaigns?",
      items: [],
      table: {
        head: ["Campaign", "Unit", "Cost"],
        rows: [
          ["Final expense insurance, 2,440 leads", "Per lead", "$7.79"],
          ["HVAC, 630 OTP-verified leads", "Per lead", "$23.09"],
          ["Kitchen remodeling, New York, 337 appointments", "Per booked appointment", "$4.81"],
          ["Med spa, 453 appointments", "Per booked appointment", "$22.93"],
          ["HVAC, Florida, 125 appointments", "Per booked appointment", "$45"],
        ],
      },
      note: SRC_NOTE,
    },
    {
      eyebrow: "How to choose",
      title: "Which model should you choose?",
      numbered: true,
      items: [
        { title: "Check your speed", text: "If your team can call every lead within minutes, day and night, pay per lead can work. If not, many leads go cold before anyone calls." },
        { title: "Check your close rate", text: "Work out what one booked call is worth: offer price times show rate times close rate. Use the cost per booked call calculator." },
        { title: "Ask about exclusivity", text: "Shared leads go to several businesses at once. Exclusive leads or appointments go to you only." },
        { title: "Agree what qualifies", text: "For pay per appointment, agree the qualifying rules (budget, area, timeline) in writing before launch." },
        { title: "Measure cost per client", text: "Run both for a few weeks if you can and compare total spend divided by paying clients, using the [cost per lead calculator](/tools/cost-per-lead-calculator). See also [exclusive vs shared leads](/compare/exclusive-vs-shared-leads) and how we quote in [lead generation pricing](/pricing)." },
      ],
    },
  ],
  faqs: [
    { q: "What is pay per appointment lead generation?", a: "Pay per appointment lead generation is a pricing model where you pay a fixed price for each booked, qualified sales appointment, not for each contact. The provider runs the ads, contacts and qualifies the lead and books the call. Agree in writing what counts as qualified before you start." },
    { q: "What is the difference between pay per lead and pay per appointment?", a: "Pay per lead charges for each contact delivered, and your team does all the follow-up. Pay per appointment charges for each booked, qualified sales appointment, so the provider contacts, qualifies and books the lead first. You pay more per unit with appointments but less of your own time." },
    { q: "Is pay per appointment better than pay per lead?", a: "For most owners without a fast sales team, yes, because each appointment has already been reached and qualified. Pay per lead suits businesses with setters who call every lead within minutes. Compare both on cost per paying client, not on the price per unit." },
    { q: "How much does a booked appointment cost?", a: "In published campaigns on this site, booked appointments cost $4.81 to $45 each, depending on the industry, offer and market. A New York remodeling campaign booked 337 appointments at $4.81, and a Florida HVAC campaign booked 125 at $45 that led to $65,872 net." },
    { q: "Are pay per lead leads exclusive?", a: "Not always. Many pay per lead companies sell the same contact to several businesses, so you race competitors to the phone. Ask every provider whether leads are exclusive. Leads from a campaign run in your own ad account are exclusive to you." },
    { q: "What should a pay per appointment agreement cover?", a: "Four points: the qualifying rules such as budget, area and timeline, what happens with no-shows and rescheduled calls, whether appointments are exclusive to you, and who owns the ad account and the lead data. Without these, a cheap price per appointment can hide weak appointments." },
    { q: "How does QualifiedLeadsX charge?", a: "We charge a custom-quoted management fee, and ad spend is paid directly to the ad platform from your own account. Campaigns are judged on booked, qualified appointments and reported as cost per appointment, per show and per sale. See our pricing page for how quotes work." },
  ],
};

export const exclusiveVsSharedContent: DeepDiveContent = {
  intro: {
    eyebrow: "Exclusive vs shared leads",
    title: "Why the same lead is worth less when three businesses get it",
    paragraphs: [
      "A shared lead is sold to several businesses at the same time, so each one races to call first. An exclusive lead goes to one business only. Shared leads cost less per lead; exclusive leads usually cost less per client because more of them answer and fewer have already spoken to a competitor.",
      "The most exclusive leads of all come from a campaign run in your own ad account, where no vendor can resell them and you keep the data.",
    ],
  },
  sections: [
    {
      eyebrow: "Side by side",
      title: "Exclusive vs shared leads compared",
      items: [],
      table: {
        head: ["", "Exclusive leads", "Shared leads"],
        rows: [
          ["Who receives the lead", "One business", "Several businesses at once"],
          ["Price per lead", "Higher", "Lower"],
          ["Contact rate", "Higher: no race to the phone", "Lower: the first caller usually wins"],
          ["Data ownership", "Yours if run in your ad account", "The vendor keeps the audience"],
          ["Best for", "Teams that judge cost per client", "Teams with spare calling time and very fast follow-up"],
        ],
      },
    },
    {
      eyebrow: "Definitions",
      title: "What counts as an exclusive lead?",
      items: [
        { title: "Exclusive", text: "Delivered to one business only. Nobody else receives that inquiry, now or later." },
        { title: "Semi-exclusive", text: "Sold to a small fixed number of buyers, often two or three. Ask for the number in writing." },
        { title: "Shared", text: "Sold to several businesses at the same moment, so the first to call usually wins." },
        { title: "Aged", text: "An older inquiry resold at a discount, days or weeks after the form was filled in. Usually shared as well." },
        { title: "Own campaign", text: "Generated by ads in your own ad account. Exclusive by design, because no vendor holds the lead to resell it." },
      ],
      note: "See how own-campaign leads work by type: [motivated seller leads](/motivated-seller-leads), [MCA leads](/mca-leads), [life insurance leads](/life-insurance-leads) and [mortgage leads](/mortgage-leads).",
    },
    {
      eyebrow: "Published costs",
      title: "What do exclusive leads cost?",
      items: [],
      table: {
        head: ["Campaign (exclusive, client's own campaign)", "Ad spend", "Leads", "Cost per lead"],
        rows: [
          ["Final expense insurance (one month)", "$19,011.31", "2,440", "$7.79"],
          ["Solar, California and Texas (5 days)", "$3,642.68", "353 OTP-verified", "$10.32"],
          ["Luxury condos (5 days)", "$798", "69 qualified", "$11.57"],
          ["Mortgage lender, Texas", "$19,725", "823 OTP-verified", "$23.97"],
        ],
      },
      note: SRC_NOTE,
    },
    {
      eyebrow: "How to judge any lead source",
      title: "How do you tell if leads are worth the price?",
      numbered: true,
      items: [
        { title: "Ask if leads are exclusive", text: "Get it in writing. Ask how many other buyers receive the same lead." },
        { title: "Check how fresh they are", text: "A lead called within minutes is worth far more than one called the next day. Our system makes first contact in under 3 minutes." },
        { title: "Check verification", text: "One-time-code phone checks remove fake and mistyped numbers before you pay your team to call them." },
        { title: "Measure cost per client", text: "Total spend divided by paying clients is the only fair comparison between sources." },
      ],
      note: "For insurance agents, see the [best leads for insurance agents](/blog/best-leads-for-insurance-agents). For agents and brokers, see [real estate leads](/real-estate-leads). Compare pricing models in [pay per lead vs pay per appointment](/compare/pay-per-lead-vs-pay-per-appointment) and work out your numbers with the [cost per lead calculator](/tools/cost-per-lead-calculator).",
    },
  ],
  faqs: [
    { q: "What is an exclusive lead?", a: "An exclusive lead is an inquiry delivered to one business only. No other company receives the same contact, so there is no race to call first. The strictest form is a lead from ads run in your own ad account, where no vendor holds the data to resell it." },
    { q: "What is exclusive lead marketing?", a: "Exclusive lead marketing means generating leads that only your business receives, usually by running ads in your own ad account instead of buying from a vendor's list. You choose the qualifying questions, own the audiences and data, and compare the result on cost per client." },
    { q: "What is the difference between exclusive and shared leads?", a: "An exclusive lead is sold to one business only. A shared lead is sold to several businesses at the same time, so each one races to call first. Shared leads cost less per lead, but contact and close rates are usually lower because the prospect hears from several companies." },
    { q: "Are exclusive leads worth the extra cost?", a: "Usually, yes, when you judge them on cost per client. More exclusive leads answer the phone and fewer have already spoken to a competitor. Shared leads can still work for teams with spare calling time and very fast follow-up, but compare both on total spend per paying client." },
    { q: "How can I get exclusive leads?", a: "Ask a vendor for exclusivity in writing, or run a campaign in your own ad account. Leads from your own Meta campaign go to you only, you set the qualifying questions and you keep the data. That is how every campaign QualifiedLeadsX runs is set up." },
    { q: "What do exclusive leads cost?", a: "In published campaigns run in clients' own ad accounts, exclusive leads cost $7.79 for final expense insurance, $10.32 for solar, $11.57 for luxury condos and $23.97 for mortgage. Costs depend on the industry, market, offer and how strictly leads are verified." },
    { q: "Are aged leads the same as shared leads?", a: "No. Aged leads are older inquiries sold at a discount, often days or weeks after the person filled in the form, and they are usually shared too. They are the cheapest per lead but have the lowest contact rates, because many people have already bought or lost interest." },
  ],
};
