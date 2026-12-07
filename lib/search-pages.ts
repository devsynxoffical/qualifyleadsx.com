import type { Stage2Page } from "@/lib/stage2-pages";

/**
 * 7 Dec 2026: SEO, AEO and GEO expert service pages.
 * Rules: no client results are claimed, because no SEO, AEO or GEO client case study is published
 * yet. The only proof used is work that anyone can check on qualifiedleadsx.com itself. No ranking,
 * traffic or citation guarantees. No em or en dashes.
 */
const SVC = { name: "Services", url: "/services" };

const OWN_SITE =
  "We have not published client case studies for this service yet, so we do not quote client rankings or traffic here. What you can check today is our own site: it serves every page as server-rendered HTML, publishes [llms.txt](/llms.txt) and a Markdown version of each page for AI agents, and marks up its services, FAQs and articles with structured data. Our published client results are from paid campaigns and are listed in the [case studies](/case-studies).";

export const searchPages: Stage2Page[] = [
  {
    path: "/seo-experts",
    title: "SEO Experts for Service Businesses | QualifiedLeadsX",
    description: "SEO experts for service businesses: technical audit, pages matched to search intent, structured data and authority building, judged on booked calls.",
    keywords: ["seo experts", "seo expert services", "hire seo experts", "seo consultants", "seo specialists"],
    eyebrow: "SEO experts",
    h1: "SEO Experts for Service Businesses",
    shortAnswer:
      "SEO experts make a website easier for search engines to crawl, understand and trust, so it shows up when buyers search for what you sell. QualifiedLeadsX runs SEO for service businesses in four parts: a technical audit, pages matched to what people actually search, structured data, and authority from real reviews and mentions. Work is judged on enquiries and booked calls, and pricing is quoted after a strategy call.",
    breadcrumb: [SVC, { name: "SEO experts", url: "/seo-experts" }],
    service: { name: "SEO services", description: "Search engine optimization for service businesses: technical audit, search-intent pages, structured data and authority building.", audience: "Service businesses, agencies, coaches, consultants and B2B firms" },
    cta: "Book an SEO strategy call",
    faqTitle: "SEO experts: FAQ",
    content: {
      intro: {
        eyebrow: "SEO experts",
        title: "What an SEO expert actually does",
        paragraphs: [
          "Search engine optimization is the work of earning unpaid visits from Google and Bing. It has three layers. The technical layer decides whether search engines can crawl and index your pages. The content layer decides whether a page answers the search better than the pages already ranking. The authority layer decides whether other sites, reviews and mentions back up what you say about yourself.",
          "Most service businesses we look at are weakest on the third layer and spend their budget on the second. We start with an audit so the money goes where the problem is. SEO also feeds the two newer channels, [answer engine optimization](/aeo-experts) and [generative engine optimization](/geo-experts), because AI answers are built from pages that search engines can already find.",
        ],
      },
      sections: [
        {
          eyebrow: "Scope",
          title: "What is included in our SEO service?",
          items: [],
          table: {
            head: ["Area", "What we do", "What you get"],
            rows: [
              ["Technical audit", "Crawl every page; check status codes, canonicals, redirects, sitemaps, robots rules, rendering and page speed", "A prioritized fix list with the evidence for each item"],
              ["Search intent and keywords", "Check what ranks for each target search: a service page, a guide, a list or a tool", "A map of one target search per page, so pages do not compete"],
              ["On-page work", "Titles, descriptions, headings, internal links and answer-first copy", "Pages rewritten or built to match the search"],
              ["Structured data", "Organization, Service, FAQ, Article and Breadcrumb markup that matches the visible page", "Valid JSON-LD, tested before it ships"],
              ["Authority", "Review collection, directory profiles with consistent facts, and outreach for real mentions", "A monthly log of reviews and links earned"],
              ["Reporting", "Search Console impressions, clicks and positions per page, plus enquiries", "One monthly report in plain language"],
            ],
          },
        },
        {
          eyebrow: "How it works",
          title: "How does an SEO engagement run?",
          numbered: true,
          items: [
            { title: "Audit", text: "We crawl the site and review Search Console, then rank every problem by how much it holds the site back." },
            { title: "Fix the technical base", text: "Indexing, canonicals, redirects, speed and structured data are fixed first, because content cannot rank on a site search engines struggle to read." },
            { title: "Map searches to pages", text: "Each target search gets one page of the type that already ranks for it. Overlapping pages are merged." },
            { title: "Write and improve pages", text: "Pages open with a direct answer, cover the questions buyers ask and link to the next step." },
            { title: "Build authority", text: "Reviews, accurate directory profiles and mentions on sites your buyers already read. We do not buy link packages." },
            { title: "Measure and adjust", text: "Each change is logged with its date so results can be traced to the work that caused them." },
          ],
        },
        {
          eyebrow: "Proof",
          title: "What can you verify before hiring us?",
          items: [
            { title: "Our own site is the reference", text: OWN_SITE },
            { title: "No ranking guarantees", text: "Nobody controls where Google ranks a page, so we do not promise positions. We commit to the work, the timeline and honest reporting, including the months when numbers do not move." },
            { title: "Paid and organic together", text: "SEO takes months. If you need booked calls sooner, our [lead generation agency](/lead-generation-agency) service runs paid campaigns while organic visibility builds, and [appointment setting](/appointment-setting) turns enquiries from both into calls." },
          ],
        },
      ],
      faqs: [
        { q: "What does an SEO expert do?", a: "An SEO expert finds what stops a website from ranking and fixes it. That covers technical problems such as indexing and page speed, pages that do not match what people search, missing structured data, and weak authority from few reviews or links." },
        { q: "How long does SEO take to work?", a: "Technical fixes can show in Search Console within weeks. Rankings for competitive searches usually take several months, because authority from reviews and links builds slowly. We report monthly so you can see leading signs such as impressions before clicks arrive." },
        { q: "How much do SEO experts charge?", a: "Pricing depends on the size of the site, how competitive the market is and how much content and authority work is needed. QualifiedLeadsX quotes a custom monthly fee after a strategy call. There is no public price list." },
        { q: "Do you guarantee first page rankings?", a: "No. Search engines decide rankings and no agency controls them. We guarantee the scope of work, a dated log of every change and plain reporting. Be careful with any provider that promises a position." },
        { q: "What is the difference between SEO, AEO and GEO?", a: "SEO earns visits from search results. Answer engine optimization (AEO) earns the direct answer in featured snippets, voice results and AI summaries. Generative engine optimization (GEO) earns mentions and citations inside AI assistants such as ChatGPT, Gemini and Perplexity. All three rest on the same technical base." },
        { q: "Do you buy backlinks?", a: "No. Bought link packages are ignored or penalized by search engines. We build authority through client reviews, accurate directory profiles and content that other sites have a reason to cite." },
      ],
    },
  },
  {
    path: "/aeo-experts",
    title: "AEO Experts: Answer Engine Optimization Services",
    description: "AEO experts for service businesses: answer-first pages, question research and structured data so search and AI assistants can quote your answers.",
    keywords: ["aeo experts", "answer engine optimization", "answer engine optimization services", "aeo agency", "aeo services"],
    eyebrow: "AEO experts",
    h1: "AEO Experts: Answer Engine Optimization",
    shortAnswer:
      "Answer engine optimization (AEO) is the work of making your pages the source of the direct answer shown in featured snippets, People Also Ask boxes, voice results and AI summaries. QualifiedLeadsX finds the questions your buyers ask, writes short answers that can be quoted on their own, and marks them up so machines can read them. Nobody can guarantee an answer box, so we report which questions you appear for each month.",
    breadcrumb: [SVC, { name: "AEO experts", url: "/aeo-experts" }],
    service: { name: "Answer engine optimization (AEO)", description: "Answer engine optimization for service businesses: question research, answer-first content and structured data.", audience: "Service businesses, agencies, coaches, consultants and B2B firms" },
    cta: "Book an AEO strategy call",
    faqTitle: "Answer engine optimization: FAQ",
    content: {
      intro: {
        eyebrow: "Answer engine optimization",
        title: "Why answers matter more than links on many searches",
        paragraphs: [
          "A growing share of searches now end with an answer on the results page: a featured snippet, a People Also Ask box, a voice reply or an AI summary. The business quoted in that answer gets the attention, even when nobody clicks. AEO is how a page earns that quote.",
          "It is not a separate trick. An answer engine picks a passage that states the answer clearly, comes from a page it can crawl, and is backed by a source it trusts. So AEO sits on top of sound [SEO](/seo-experts) and overlaps with [generative engine optimization](/geo-experts), which covers AI assistants.",
        ],
      },
      sections: [
        {
          eyebrow: "Scope",
          title: "What does AEO work include?",
          items: [
            { title: "Question research", text: "We collect the questions buyers ask from Search Console, People Also Ask boxes, autocomplete, sales calls and forums, then group them by the page that should answer each one." },
            { title: "Answer-first writing", text: "Each page opens with a 40 to 60 word answer that makes sense on its own, followed by the detail. Definitions, steps, comparisons and prices are written in the format the answer box uses." },
            { title: "Structured data", text: "FAQ, HowTo-style steps, Article and Organization markup that matches the visible text word for word. Markup that says something the page does not is removed." },
            { title: "Entity clarity", text: "One consistent description of who you are, what you do and where you work, repeated on the site and on your public profiles, so answer engines do not mix you up with a similar name." },
            { title: "Facts with sources", text: "Figures are stated once, with the period and the source. Answer engines avoid pages that give different numbers for the same thing." },
            { title: "Monthly answer check", text: "A fixed list of questions is tested each month and the result is logged: who was quoted, and whether it was you." },
          ],
        },
        {
          eyebrow: "Formats",
          title: "Which answer format fits which question?",
          items: [],
          table: {
            head: ["Question type", "Example", "Format that gets quoted"],
            rows: [
              ["Definition", "What is appointment setting?", "One or two sentences that start with the term"],
              ["Process", "How does pay per appointment work?", "A numbered list of short steps"],
              ["Comparison", "Pay per lead or pay per appointment?", "A table with one row per factor"],
              ["Cost", "How much do HVAC leads cost?", "A range with what moves it up or down, and the source"],
              ["Best for", "Which leads are best for insurance agents?", "A short list with the reason for each item"],
            ],
          },
        },
        {
          eyebrow: "Proof",
          title: "What can you verify before hiring us?",
          items: [
            { title: "Our own site is the reference", text: OWN_SITE },
            { title: "See the format in use", text: "Our pages open with a short answer and end with FAQs that match their markup. Examples: [pay per lead vs pay per appointment](/compare/pay-per-lead-vs-pay-per-appointment), [lead generation statistics](/benchmarks/lead-generation-statistics) and the [glossary](/glossary)." },
            { title: "No answer box guarantees", text: "Search engines and AI systems choose their own sources and change them often. We commit to the work and to a dated record of what was tested." },
          ],
        },
      ],
      faqs: [
        { q: "What is answer engine optimization?", a: "Answer engine optimization (AEO) is the practice of structuring content so search engines and AI systems can lift a direct answer from it. It targets featured snippets, People Also Ask boxes, voice assistants and AI summaries instead of the list of blue links." },
        { q: "How is AEO different from SEO?", a: "SEO aims to rank a page in the results. AEO aims to have a passage from that page shown as the answer. AEO depends on SEO, because an answer engine can only quote a page it has crawled and trusts." },
        { q: "What does an AEO expert do?", a: "An AEO expert researches the questions buyers ask, rewrites pages so each one opens with a quotable answer, adds structured data that matches the text, keeps facts consistent across the site and tests each month which questions the business is quoted for." },
        { q: "Can you guarantee a featured snippet or AI answer?", a: "No. Google and AI assistants choose their own sources. We guarantee the scope of work and a monthly record of which questions were tested and who was quoted." },
        { q: "How long does AEO take?", a: "Pages that already rank on the first page can gain an answer box within weeks of being restructured. Pages that do not rank yet need SEO and authority work first, which takes months." },
        { q: "How much does AEO cost?", a: "It depends on how many pages and questions are in scope and whether technical SEO work is needed first. QualifiedLeadsX quotes a custom fee after a strategy call." },
      ],
    },
  },
  {
    path: "/geo-experts",
    title: "GEO Experts: Generative Engine Optimization Services",
    description: "GEO experts for service businesses: get named and cited by ChatGPT, Gemini, Perplexity and AI Overviews through crawl access, clear facts and proof.",
    keywords: ["geo experts", "generative engine optimization", "generative engine optimization services", "geo agency", "ai search optimization"],
    eyebrow: "GEO experts",
    h1: "GEO Experts: Generative Engine Optimization",
    shortAnswer:
      "Generative engine optimization (GEO) is the work of getting a business named and cited in answers from AI assistants such as ChatGPT, Gemini, Perplexity and Google AI Overviews. QualifiedLeadsX checks that AI crawlers can reach your site, makes your facts consistent and easy to quote, and builds the third-party reviews and mentions these systems rely on. AI answers change often and cannot be guaranteed, so we test a fixed set of prompts every month.",
    breadcrumb: [SVC, { name: "GEO experts", url: "/geo-experts" }],
    service: { name: "Generative engine optimization (GEO)", description: "Generative engine optimization for service businesses: AI crawler access, citable content, consistent entity facts and third-party proof.", audience: "Service businesses, agencies, coaches, consultants and B2B firms" },
    cta: "Book a GEO strategy call",
    faqTitle: "Generative engine optimization: FAQ",
    content: {
      intro: {
        eyebrow: "Generative engine optimization",
        title: "How AI assistants decide which businesses to name",
        paragraphs: [
          "When someone asks an AI assistant to recommend a provider, the answer is assembled from two places: what the model learned in training, and what it retrieves live from search indexes. In both, a business is named when many independent sources describe it the same way: its own site, review platforms, directories, articles and lists.",
          "That makes GEO mostly a consistency and proof problem. A site the crawlers cannot reach, facts that differ from page to page, or a brand with no reviews gives an assistant nothing safe to repeat. GEO builds on [SEO](/seo-experts) and shares its content methods with [answer engine optimization](/aeo-experts).",
        ],
      },
      sections: [
        {
          eyebrow: "Scope",
          title: "What does GEO work include?",
          items: [],
          table: {
            head: ["Area", "What we check and fix", "Why it matters"],
            rows: [
              ["AI crawler access", "robots.txt rules and firewall treatment of GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Bingbot and Google-Extended", "A blocked crawler cannot read or cite the site"],
              ["Bing and Google indexing", "Index coverage in both engines", "Assistants retrieve live results from these indexes"],
              ["Citable passages", "Short, self-contained answers with the figure, the period and the source", "Models quote passages that stand on their own"],
              ["Entity facts", "One name, description, location, founder and service list across the site and public profiles", "Conflicting facts make an assistant skip the brand"],
              ["Third-party proof", "Reviews, directory listings and inclusion in lists that already rank", "Assistants lean on independent sources more than on your own claims"],
              ["Agent readiness", "llms.txt, Markdown versions of pages and structured data", "Makes pages cheap and unambiguous for agents to read"],
              ["Prompt testing", "A fixed set of brand and category prompts, run monthly", "Shows whether mentions are rising, and what was said"],
            ],
          },
        },
        {
          eyebrow: "How it works",
          title: "How does a GEO engagement run?",
          numbered: true,
          items: [
            { title: "Baseline", text: "We run brand and category prompts across the main assistants and record who is named, which sources are cited and any wrong facts about you." },
            { title: "Open the doors", text: "Crawler blocks, rate limits and indexing gaps are fixed first." },
            { title: "Make the facts consistent", text: "Every figure and claim is reconciled to one value with a source, on the site and on outside profiles." },
            { title: "Rewrite for citation", text: "Key pages get answer-first passages, comparison tables and dated statistics." },
            { title: "Earn outside proof", text: "Client reviews, corrected directory profiles and outreach to the lists and articles assistants already cite." },
            { title: "Retest monthly", text: "The same prompts are run again and compared with the baseline." },
          ],
        },
        {
          eyebrow: "Proof",
          title: "What can you verify before hiring us?",
          items: [
            { title: "Our own site is the reference", text: OWN_SITE },
            { title: "What is honest to expect", text: "Files such as llms.txt help agents read a site, but they do not make an assistant recommend it. Recommendations follow reviews, mentions and consistent facts, which take months to build. We say this before you sign, not after." },
            { title: "Need calls sooner?", text: "AI visibility is a long game. Our [lead generation agency](/lead-generation-agency) service books calls from paid campaigns in the meantime." },
          ],
        },
      ],
      faqs: [
        { q: "What is generative engine optimization?", a: "Generative engine optimization (GEO) is the practice of improving how often and how accurately AI assistants such as ChatGPT, Gemini, Perplexity and Google AI Overviews mention and cite a business. It covers crawler access, citable content, consistent facts and third-party proof." },
        { q: "How is GEO different from SEO and AEO?", a: "SEO targets rankings in search results. AEO targets the direct answer on a results page. GEO targets the answers AI assistants write, where there may be no results page at all. GEO relies on the same crawlable, trustworthy pages that SEO builds." },
        { q: "Can you guarantee ChatGPT will recommend my business?", a: "No. No one can. AI answers vary by model, wording, location and day. We guarantee the scope of work and a monthly record of the same prompts tested against a baseline." },
        { q: "Does llms.txt improve AI visibility?", a: "It helps AI agents find and read your key pages, and it costs little to add. It is not a ranking signal, and Google has said its search systems do not use it. Mentions come mainly from reviews, independent coverage and consistent facts." },
        { q: "How do you measure GEO?", a: "With a fixed list of brand and category prompts run monthly on the main assistants. We log whether the business was named, which sources were cited and whether the facts were right, alongside referral visits from AI tools in analytics." },
        { q: "How much do GEO services cost?", a: "It depends on the state of the site, how many profiles and pages need correcting and how much outreach is in scope. QualifiedLeadsX quotes a custom fee after a strategy call." },
      ],
    },
  },
];

export const searchPageByPath = (path: string) => searchPages.find((p) => p.path === path);
