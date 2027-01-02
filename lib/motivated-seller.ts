import type { Stage2Page } from "@/lib/stage2-pages";

/**
 * 9 Dec 2026: /motivated-seller-leads (SEO Fix Plan of 9 Dec 2026, content brief).
 * Every figure is from a campaign already published on this site (see /for/real-estate-investors
 * and lib/deep-dive-content.ts). No per-lead price list is claimed: pricing is a custom fee plus
 * ad spend, as in lib/brand-facts.ts. No em or en dashes.
 */
export const motivatedSellerPage: Stage2Page = {
  path: "/motivated-seller-leads",
  title: "Motivated Seller Leads: Exclusive, From $16.48 | QLX",
  description: "Exclusive motivated seller leads for real estate investors from your own Meta ads. Published: 157 seller leads in 7 days at $28 each. Get a quote.",
  keywords: ["motivated seller leads", "buy motivated seller leads", "real estate seller leads", "motivated seller leads for investors", "exclusive motivated seller leads"],
  eyebrow: "For real estate investors and wholesalers",
  h1: "Motivated Seller Leads for Real Estate Investors",
  shortAnswer:
    "Motivated seller leads are homeowners who want to sell quickly and will consider a cash or as-is offer. QualifiedLeadsX generates them for real estate investors and wholesalers from Meta ads in your own ad account, so every lead is exclusive to you. Sellers answer questions about the property, timeline and reason for selling, and are contacted within minutes. Published campaigns produced seller leads at $16.48 to $28 each.",
  stats: [
    { value: "157", label: "Seller leads in 7 days" },
    { value: "$28", label: "Per lead in that campaign" },
    { value: "2,279", label: "Phone-verified leads in 3 months, Texas" },
    { value: "$16.48 to $22.78", label: "Cost per lead while scaling" },
  ],
  breadcrumb: [{ name: "Leads by industry", url: "/for" }, { name: "Motivated seller leads", url: "/motivated-seller-leads" }],
  service: { name: "Motivated seller lead generation", description: "Exclusive motivated seller leads for real estate investors and wholesalers from Meta ads run in the investor's own ad account, qualified and contacted within minutes.", audience: "Real estate investors, wholesalers and home buying companies" },
  cta: "Get a motivated seller leads quote",
  faqTitle: "Motivated seller leads: FAQ",
  content: {
    intro: {
      eyebrow: "Motivated seller leads",
      title: "What a motivated seller lead is and how we find them",
      paragraphs: [
        "A motivated seller is a homeowner with a reason to sell soon and a reason to accept less than full retail price in exchange for speed or certainty. The house may need repairs they cannot fund. They may have inherited it, be relocating, be behind on payments or be tired of managing tenants. What makes the lead valuable is not the address. It is the situation, and whether the owner has told you about it.",
        "Most investors meet these sellers in one of two ways. They buy leads from a broker, where the same seller is often sold to several buyers, or they pull lists and cold call, text or mail owners who never asked to hear from them. We do neither. We run Facebook and Instagram ads in your own ad account with offers a motivated owner responds to, such as a cash offer in 24 hours, selling as-is with no repairs, or no agent fees. The owner fills in a form, answers your qualifying questions and asks to be contacted.",
        "Because the campaign, the form and the ad account are yours, the lead goes to you and nobody else. This page is for investors and wholesalers who buy houses directly. Agents and brokers looking for listings should see [real estate leads for agents](/real-estate-leads), and the wider service for investors, including buyer and private lender campaigns, is on [lead generation for real estate investors](/for/real-estate-investors).",
      ],
    },
    sections: [
      {
        eyebrow: "Lead types",
        title: "Lead types: probate, pre-foreclosure, tired landlord and distressed property",
        lead: "Seller ads fall under Meta's Housing Special Ad Category, which does not allow targeting by age, gender or ZIP code and does not allow uploading a probate or foreclosure list to target those owners. So we do not target situations. We write offers that speak to each situation, and the sellers identify themselves when they respond and answer the form.",
        items: [],
        table: {
          head: ["Seller situation", "Offer that speaks to it", "What the form asks"],
          rows: [
            ["Inherited or probate property", "Sell an inherited house as-is, without clearing it out", "Whether they have authority to sell, the property condition and the timeline"],
            ["Behind on payments or pre-foreclosure", "A fast, certain sale with a closing date you choose", "How soon they need to sell and whether there is a deadline"],
            ["Tired landlord", "Sell a rental with tenants in place", "Whether it is occupied, the rent and the reason for selling"],
            ["Distressed property", "No repairs, no cleaning, no agent fees", "Repairs needed, property type and asking expectations"],
            ["Relocation or life change", "Cash offer in 24 hours", "Move date and whether the house is listed with an agent"],
          ],
        },
        note: "Leads from each offer are tagged in your CRM, so you can see which situations turn into contracts in your market and move budget toward them.",
      },
      {
        eyebrow: "Pricing",
        title: "Pricing per lead and exclusivity",
        items: [
          { title: "What a lead has cost in published campaigns", text: "Between $16.48 and $28 per motivated seller lead. One campaign produced 157 seller leads in 7 days at $28 each. A Texas real estate business paid between $16.48 and $22.78 per phone-verified lead across three months. These are ad costs per lead, paid by you to Meta, not a price list." },
          { title: "What you pay us", text: "A monthly management fee, quoted after a strategy call, plus your own ad spend. The fee depends on the number of markets, the monthly budget and how much of the follow-up we run. See how quotes work on our [lead generation pricing](/pricing) page." },
          { title: "Why the leads are exclusive", text: "The ads run in your ad account and the form sends leads to your CRM. No lead is resold, because there is no shared pool to sell from. Compare the two models in [exclusive vs shared leads](/compare/exclusive-vs-shared-leads)." },
          { title: "What moves the cost", text: "The market, the offer and how strict the form is. More qualifying questions and phone verification raise the cost per lead and lower the cost per contract, because your acquisitions team stops calling owners who were only curious." },
        ],
        table: {
          head: ["", "Bought from a lead broker", "Your own seller campaign"],
          rows: [
            ["Exclusivity", "Often sold to several investors", "Exclusive: your account, your form, your CRM"],
            ["Qualification", "Decided by the broker", "Your questions on property, timeline and reason"],
            ["Speed of first contact", "After the broker passes it on", "Within minutes of the form being submitted"],
            ["What you keep", "The leads you bought", "The ad account, audiences, creative and data"],
            ["Cost", "A set price per lead", "Ad spend plus a management fee; $16.48 to $28 per lead in published campaigns"],
          ],
        },
        note: "Still weighing the two? Read [buying leads vs generating your own](/blog/buy-qualified-leads-vs-generating-your-own).",
      },
      {
        eyebrow: "Where to buy",
        title: "Where to buy motivated seller leads: five sources compared",
        lead: "Investors buy or generate seller leads in five main ways. They differ in who else gets the lead and in how much the seller has told you before the first call.",
        items: [],
        table: {
          head: ["Source", "What you get", "Exclusive?"],
          rows: [
            ["Pay per lead vendors", "A seller who filled in the vendor's form, at a set price per lead", "Depends on the vendor; many sell the same lead to several investors"],
            ["Property lists with skip tracing", "Owner names and phone numbers; the owner has not asked to sell", "No; the same list is open to anyone who buys it"],
            ["Direct mail", "Calls from owners who received your letter or postcard", "Yes, but replies depend on the list and the mailing volume"],
            ["Search ads", "Sellers searching for a cash buyer right now", "Yes, when you run the ads yourself"],
            ["Your own Meta campaign", "Sellers who answered your questions on property, timeline and reason", "Yes; your account, your form, your CRM"],
          ],
        },
        note: "QualifiedLeadsX runs the last one. To compare any two sources fairly, work out what one signed contract costs with the [cost per lead calculator](/tools/cost-per-lead-calculator).",
      },
      {
        eyebrow: "Results",
        title: "Results for investors, in numbers",
        items: [
          { title: "157 motivated seller leads in 7 days", text: "$4,397 in ad spend, $28 per lead, from cold traffic. Offers built around a cash offer in 24 hours and selling as-is drove the response." },
          { title: "2,279 phone-verified leads in 3 months, Texas", text: "Ad spend scaled from $4,069 in the first month to over $22,000 a month. Cost per lead stayed between $16.48 and $22.78, and $49,888 in total produced 2,279 phone-verified, pre-qualified leads." },
          { title: "What these numbers do not show", text: "Contracts and assignment fees. Those depend on your offer prices and your acquisitions team, so we report cost per lead and cost per booked seller call, and you report back which leads closed so the campaign can be tuned toward them." },
        ],
        table: {
          head: ["Campaign", "Ad spend", "Leads", "Cost per lead"],
          rows: [
            ["Motivated home sellers, 7 days", "$4,397", "157", "$28.00"],
            ["Texas real estate business, first month", "$4,069", "247", "$16.48"],
            ["Texas real estate business, 3 months in total", "$49,888", "2,279 phone-verified", "$16.48 to $22.78"],
          ],
        },
        note: "Figures are from campaigns QualifiedLeadsX ran and published, with the ad spend shown. Results vary by market, offer and budget. More on the [lead generation for real estate investors](/for/real-estate-investors) page and in the [case studies](/case-studies).",
      },
      {
        eyebrow: "How to start",
        title: "How to start",
        numbered: true,
        items: [
          { title: "Book a strategy call", text: "We go through your markets, your buy box, your monthly budget and how your team follows up today. You get a quote after the call." },
          { title: "Agree the buy box and the questions", text: "Property types, condition, price range, timeline and the reasons for selling you want to hear. These become the form questions that filter every lead." },
          { title: "Build the campaign in your account", text: "Seller offers, ad creative and the lead form are built inside your own Meta ad account, within the Housing Special Ad Category rules." },
          { title: "Connect follow-up", text: "Each lead is phone-verified, sent to your CRM and contacted within minutes by call, SMS and WhatsApp. See [AI speed to lead](/speed-to-lead) and our [appointment setting services](/appointment-setting)." },
          { title: "Test, then scale", text: "The first weeks test offers against each other with a small budget. Spend moves to the offers and areas that produce sellers who fit your buy box." },
          { title: "Report on contracts, not clicks", text: "You see cost per lead and cost per booked seller call every week, and your closed deals are fed back so the campaign learns which sellers are worth more." },
        ],
      },
    ],
    faqs: [
      { q: "What are motivated house seller leads?", a: "Motivated house seller leads, also called motivated home seller leads or distressed seller leads, are homeowners with a reason to sell soon and to accept less than full retail price for speed or certainty. Common situations are a house that needs repairs, an inherited property, a relocation, missed payments or tired landlords. Ours come from ads in your own ad account, so each seller asked to be contacted." },
      { q: "How much do motivated seller leads cost?", a: "In our published investor campaigns, motivated seller leads cost between $16.48 and $28 each in ad spend. One campaign produced 157 seller leads in 7 days at $28 per lead from $4,397. On top of ad spend you pay a monthly management fee, quoted after a strategy call." },
      { q: "Are the leads exclusive?", a: "Yes. The ads run in your own Meta ad account and the lead form sends each seller straight to your CRM. We do not resell leads or keep a shared pool, so no other investor receives the same seller from your campaign." },
      { q: "Which markets do you cover?", a: "Anywhere in the United States that Meta ads reach. Campaigns are set by city, county or a radius, within Meta's housing ad rules, which do not allow ZIP code targeting. Our largest published seller campaign ran in Texas. Each market gets its own ad set so costs can be compared." },
      { q: "How fast do leads arrive?", a: "Leads arrive in your CRM the moment a seller submits the form, and each one is contacted within minutes. Once ads are live, volume builds quickly: one published campaign produced 157 motivated seller leads in its first 7 days. Setup comes first, covering offers, creative, the form and follow-up." },
      { q: "Should I buy motivated seller leads or generate my own?", a: "Buying from a broker is faster to start, but the same seller is often sold to several investors and you cannot see how they were qualified. Your own campaign takes setup, gives you exclusive sellers who answered your questions, and leaves you owning the ad account and the data." },
      { q: "Where can I buy motivated seller leads?", a: "From pay per lead vendors, list providers with skip tracing, direct mail, search ads or your own Meta campaign. Vendors and lists are the fastest to start, but the same seller is often sold to several investors. Leads from a campaign in your own ad account go to you only." },
      { q: "What is the cheapest way to get motivated seller leads?", a: "The lowest price per lead is rarely the lowest cost per contract. Lists and shared leads cost less up front, but many owners never asked to sell or have already heard from other buyers. In our published campaigns, exclusive seller leads cost $16.48 to $28 each in ad spend." },
      { q: "What do motivated seller ads look like?", a: "A motivated seller ad on Facebook or Instagram makes one clear offer to a homeowner in one situation, such as selling an inherited house as-is, a cash offer in 24 hours, or a sale with no repairs and no agent fees. It leads to a short form that asks about the property, its condition and the timeline. The ads run under Meta's housing rules, so they are set by city, county or radius and not by age, gender or ZIP code." },
      { q: "Can you target probate or pre-foreclosure owners directly?", a: "Not on Meta. Housing ads cannot be targeted with uploaded lists or by age, gender or ZIP code. We reach those owners with offers written for their situation, such as selling an inherited house as-is, and the form asks about it so you know before you call." },
    ],
  },
};
