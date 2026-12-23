import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  HeartHandshake,
  Wallet,
  Stethoscope,
  PiggyBank,
  CheckCircle2,
  ShieldAlert,
  PlayCircle,
  ChevronDown,
} from "lucide-react";
import { site, defaultOgImage } from "@/lib/site";
import { founder, publisherOrg, imageObject, youtubeVideo, faqPage, webPageNode, WEBSITE_ID } from "@/lib/schema";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ShortAnswer } from "@/components/seo/ShortAnswer";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { FaqAccordion } from "@/components/sections/FAQ";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { YouTubeChapters, SeekButton, type VideoChapter } from "@/components/ui/YouTubeChapters";
import Image from "next/image";
import { NichePlaybook, type PlaybookNiche } from "@/components/mastermind/NichePlaybook";
import { Testimonials } from "@/components/sections/Testimonials";
import { findCaseStudyPage } from "@/lib/case-study-pages";

/*
 * Written from the transcript of the live training (YouTube nUZb06mQW9U).
 * Scripts, interests, form questions and follow-up steps are the ones said in
 * the video, tidied for reading. No results or metrics are added.
 */

const PATH = "/mastermind/insurance-lead-generation-meta-ads";
const VIDEO_ID = "nUZb06mQW9U";
const VIDEO_NAME = "The Insurance Lead Generation System We Run With Meta Ads (Full Training)";
const TITLE = "Insurance Lead Generation With Meta Ads: Full Training";
const DESCRIPTION =
  "Free 83-minute training on Meta ads for final expense, life insurance, Medicare and annuity leads: audiences, ad scripts, form questions and AI follow-up.";
// Page published 21 Dec 2026. The live date of the video is not confirmed, so the page date is used.
const PUBLISHED = "2026-12-21";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "insurance lead generation",
    "meta ads for insurance agents",
    "facebook ads for insurance leads",
    "final expense leads facebook ads",
    "life insurance leads meta ads",
    "medicare leads facebook ads",
    "annuity leads facebook ads",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    images: [defaultOgImage],
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    type: "article",
  },
  twitter: {
    images: [defaultOgImage.url],
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const chapters: VideoChapter[] = [
  { time: "0:00", seconds: 0, title: "What the training covers" },
  { time: "5:54", seconds: 354, title: "Final expense audiences" },
  { time: "7:16", seconds: 436, title: "Life insurance audiences and when to go broad" },
  { time: "8:49", seconds: 529, title: "Medicare audiences and why interests disappear" },
  { time: "10:57", seconds: 657, title: "Annuity audiences" },
  { time: "13:22", seconds: 802, title: "The four sample video ads, played and explained" },
  { time: "22:39", seconds: 1359, title: "Final expense: three angles with scripts" },
  { time: "31:26", seconds: 1886, title: "Life insurance: three angles with scripts" },
  { time: "38:37", seconds: 2317, title: "Medicare: three angles with scripts" },
  { time: "45:05", seconds: 2705, title: "Annuities: three angles with scripts" },
  { time: "54:55", seconds: 3295, title: "Ad copy for each niche" },
  { time: "1:03:34", seconds: 3814, title: "Qualifying leads: the form questions" },
  { time: "1:09:11", seconds: 4151, title: "After the lead: CRM, AI call, SMS and email" },
  { time: "1:14:27", seconds: 4467, title: "Human handoff, booked calls and no-shows" },
  { time: "1:17:59", seconds: 4679, title: "The KPIs to track" },
  { time: "1:20:41", seconds: 4841, title: "Recap and next steps" },
];

const stats = [
  { value: "4", label: "Insurance niches", sub: "Final expense, life, Medicare, annuities" },
  { value: "12", label: "Ad angles", sub: "Each with a hook and a script" },
  { value: "3 to 4", label: "Form questions", sub: "Then name, email and phone" },
  { value: "1h 23m", label: "Full training", sub: "Free to watch" },
];

const audiences = [
  {
    icon: HeartHandshake,
    niche: "Final expense",
    age: "Older market, roughly 55 to 60 and above",
    interests: ["Life insurance", "Funeral", "Funeral home", "Burial", "Estate planning", "Retirement planning", "Retirement", "Social Security", "AARP", "Medicare"],
    note: "Research each interest on its own and build separate audiences. Do not stack them all into one ad set.",
  },
  {
    icon: Wallet,
    niche: "Life insurance",
    age: "Roughly 40 to 45 and above, including parents",
    interests: ["Life insurance", "Insurance", "Financial planning", "Personal finance", "Financial services", "Estate planning", "Mortgage loans", "Home ownership", "Investing", "Retirement planning", "Parents with children"],
    note: "Parents are worth testing as their own audience, both those with older children and those with young ones.",
  },
  {
    icon: Stethoscope,
    niche: "Medicare",
    age: "Approaching 65, tested from 55 and above",
    interests: ["Medicare", "Medicare Advantage", "Health insurance", "Large insurance brands", "Healthcare", "Social Security", "Retirement", "Retirement planning", "AARP"],
    note: "Check every term live in Ads Manager before you plan around it. Not every interest will be available on the day.",
  },
  {
    icon: PiggyBank,
    niche: "Annuities",
    age: "45 and above, close to or in retirement",
    interests: ["Annuity", "Retirement planning", "Retirement", "Financial planning", "Financial services", "Investment", "Wealth management", "Personal finance", "Estate planning", "Mutual funds"],
    note: "Lean on retirement and financial planning interests. Do not rely on the single interest \"annuity\".",
  },
];

const creativeRules = [
  "Keep the video to about 20 seconds, and make the whole message clear in the first 10.",
  "Use a spokesperson who looks and sounds like a real person. An AI avatar is fine when a client will not film, as long as it looks real.",
  "Film in a natural home setting. In the final expense sample, a family photo sits on the table behind the speaker.",
  "Keep the background music quiet and matched to the subject.",
  "Do not sell the policy. Sell the emotion or the problem the policy protects against.",
  "No funeral imagery. Gaurav warns that Meta rejects these ads, and the subject is already uncomfortable.",
  "Close with a soft call to action such as \"Tap below to see what options may be available\".",
  "A new background, headline or spokesperson is not a new angle. A new angle is a new psychological trigger.",
];

type Angle = { name: string; trigger: string; hook: string; script: string };
type NicheBlock = {
  id: string;
  niche: string;
  lever: string;
  intro: string;
  at: string;
  seconds: number;
  sample: { at: string; seconds: number; script: string };
  angles: Angle[];
};

const niches: NicheBlock[] = [
  {
    id: "final-expense",
    niche: "Final expense",
    lever: "Family responsibility",
    intro:
      "The product is tied to an uncomfortable subject, so the ad never opens with \"get final expense insurance today\". It gives the viewer a reason to care first: not leaving the family with the bill.",
    at: "22:39",
    seconds: 1359,
    sample: {
      at: "13:41",
      seconds: 821,
      script:
        "Your family could inherit your final bills before they've even had time to grieve. Funeral and final expenses can add up quickly. Final expense coverage can help your loved ones prepare for those costs. Tap below and see what coverage options may be available.",
    },
    angles: [
      {
        name: "The family burden",
        trigger: "Emotion",
        hook: "If something happened tomorrow, who would handle the funeral costs?",
        script:
          "Most people don't like talking about what happens after they are gone, but here is something worth thinking about. If something happened tomorrow, who would handle the funeral cost and other final expenses? For many families those expenses become an unexpected financial burden. That is exactly what final expense coverage is designed to help with. If you have been thinking about putting something in place for your family, tap below and see what options may be available.",
      },
      {
        name: "Cost curiosity",
        trigger: "Curiosity",
        hook: "How much does a funeral actually cost?",
        script:
          "Quick question. Do you actually know how much a funeral can cost today? Most people don't think about that number until their family is suddenly responsible for it. That is one of the reasons final expense coverage exists. It is designed to help with funeral and other end of life expenses. Instead of leaving your family to figure everything out later, you can explore your options now. Tap below to learn more.",
      },
      {
        name: "Before you buy",
        trigger: "Education",
        hook: "Before choosing final expense coverage, know these three things.",
        script:
          "Before choosing a final expense policy, there are three things I would look at. One, how much coverage do you actually need? Two, what would the monthly premium look like? Three, what are the eligibility requirements? Don't choose a policy just because an ad showed you a great looking number. If you would like to explore your options, answer a few questions below and we will take it from there.",
      },
    ],
  },
  {
    id: "life-insurance",
    niche: "Life insurance",
    lever: "Income replacement",
    intro:
      "Gaurav does not reuse the final expense psychology here. The lever is money: if my income disappeared, who pays for everything my family relies on? The ad sells the importance of what the policy protects, not the policy.",
    at: "31:26",
    seconds: 1886,
    sample: {
      at: "15:03",
      seconds: 903,
      script:
        "Your family doesn't just depend on you. They depend on your paycheck. The mortgage, bills and everyday expenses don't disappear if that income does. That's what life insurance is designed to help protect. Tap below to explore your options.",
    },
    angles: [
      {
        name: "The missing paycheck",
        trigger: "Protection",
        hook: "Forget the policy for a second. Think about your paycheck.",
        script:
          "There is a better way to think about life insurance. Forget the policy for a second and think about your paycheck. That income may be paying the mortgage, the grocery bills, school expenses and everything else your family relies on. Now imagine that income suddenly was not there. That is the financial problem life insurance is designed to help protect against. If you are considering coverage, tap below and explore what options may fit your situation.",
      },
      {
        name: "How much coverage do you need?",
        trigger: "Curiosity",
        hook: "$100,000? $250,000? $500,000? $1 million?",
        script:
          "How much life insurance do you actually need? $100,000 might be plenty for one household and nowhere near enough for another. I would look at income first, then the mortgage, outstanding debt, your children and how many years your family may need financial support. That is why I wouldn't pick a coverage number at random online. Start with your actual situation. Tap below to explore your options.",
      },
      {
        name: "I thought it would cost more",
        trigger: "Objection",
        hook: "I thought life insurance was expensive.",
        script:
          "I have spoken to plenty of people who put off looking at life insurance for one simple reason: they assumed it was expensive. But there is no single price for life insurance. Your age, your coverage amount, your policy type and other factors can all affect the cost. So don't make the decision based on what you think it costs. Find out what is actually available. Tap below to get started.",
      },
    ],
  },
  {
    id: "medicare",
    niche: "Medicare",
    lever: "Confusion",
    intro:
      "No fear-based opening. The viewer already has questions about Part A, B, C and D, so the confusion itself becomes the creative. Keep the visual very simple and point to a licensed agent who can explain the options.",
    at: "38:37",
    seconds: 2317,
    sample: {
      at: "16:39",
      seconds: 999,
      script:
        "Part A, Part B, Part C, Part D. Confused already? Medicare can get complicated fast. Instead of guessing which options fit your needs, speak with a licensed insurance agent who can help you understand them. Tap below to learn more.",
    },
    angles: [
      {
        name: "A, B, C, D",
        trigger: "Confusion",
        hook: "Part A, Part B, Part C, Part D. Confused already?",
        script:
          "Medicare Part A, Part B, Part C, Part D. It sounds simple until you actually start trying to understand what each one does. What does it cover? What about prescriptions? Which options should you compare? Instead of trying to figure everything out on your own, you can speak with a licensed insurance agent and understand the options available to you. Tap below to get started.",
      },
      {
        name: "The turning 65 checklist",
        trigger: "Timing",
        hook: "Approaching 65? Know these first.",
        script:
          "If Medicare is coming up for you, here are three things worth understanding before making a decision. One, what Original Medicare actually covers. Two, how your prescription coverage works. Three, what additional coverage options may be available. You do not need to become a Medicare expert, but you should understand what you are choosing. Tap below if you would like help reviewing your options.",
      },
      {
        name: "Don't compare only the premium",
        trigger: "Decision making",
        hook: "Comparing Medicare options on the monthly premium alone?",
        script:
          "If you are comparing Medicare options based only on the monthly premium, you are potentially missing half the picture. I would also look at the doctors, the hospitals, the prescription coverage, the out of pocket costs and the healthcare needs you are actually trying to cover. The cheapest looking option is not automatically the right option. Want help understanding the differences? Tap below to speak with a licensed agent.",
      },
    ],
  },
  {
    id: "annuities",
    niche: "Annuities",
    lever: "Retirement income",
    intro:
      "If the first line is \"looking for an annuity?\", the opening is wasted. The ad sells the retirement problem an annuity may help solve, and only then names the product as one option worth understanding.",
    at: "45:05",
    seconds: 2705,
    sample: {
      at: "18:38",
      seconds: 1118,
      script:
        "Saving for retirement is only half the problem. The bigger question is, how do you make that money support you for 20, 25, maybe even 30 years? That's where retirement income planning matters. Annuities may be one option worth understanding. Tap below to learn more.",
    },
    angles: [
      {
        name: "Accumulation versus distribution",
        trigger: "Reframe",
        hook: "Most retirement advice focuses on one thing: how much can you accumulate?",
        script:
          "Most retirement advice focuses on one thing: how much money can you accumulate? But retirement creates a completely different question. How do you turn what you have accumulated into income that can support you over time? Those are two different problems. Depending on your goals, an annuity may be one tool worth understanding as part of that strategy. Tap below to learn more.",
      },
      {
        name: "The 30-year retirement",
        trigger: "Longevity",
        hook: "What if retirement lasts 30 years?",
        script:
          "Here is a retirement question people don't talk about enough. What if you live 25 or 30 years after you retire? Saving enough money is one challenge. Making that money support you throughout retirement is another. That is why retirement income planning matters. If you are exploring ways to structure income during retirement, tap below and learn more about the options available.",
      },
      {
        name: "Market volatility",
        trigger: "Risk",
        hook: "A market drop feels different when retirement is close.",
        script:
          "When you are in your 30s, a market drop is one thing. A market drop close to retirement can feel very different, because once you are depending on those assets for income, protecting your retirement strategy becomes increasingly important. That is where understanding different retirement income tools can help. Depending on your goals, an annuity may be one option worth exploring. Tap below to learn how it works.",
      },
    ],
  },
];

const adCopies = [
  {
    niche: "Final expense",
    angle: "Family burden",
    first: "Your family could inherit your final bills before they have even had time to grieve.",
    rest: "Funeral and other final expenses can create a financial burden at the worst possible time. Final expense coverage is designed to help your loved ones handle those costs. A little planning today can make a difficult day easier financially tomorrow. Tap below to explore the coverage options that may be available.",
  },
  {
    niche: "Life insurance",
    angle: "The missing paycheck",
    first: "Your family doesn't just depend on you. They depend on the paycheck you bring home.",
    rest: "The mortgage doesn't disappear. The bills don't disappear. Everyday expenses don't disappear. Life insurance is designed to help protect the financial life your income supports. Tap below to explore coverage options that may fit your needs.",
  },
  {
    niche: "Medicare",
    angle: "A, B, C, D",
    first: "A, B, C, D. Four letters that can make Medicare unnecessarily confusing.",
    rest: "What is covered? What about prescriptions? What about additional coverage options? You don't need to become a Medicare expert to make a more informed decision. Speak with an experienced licensed insurance agent and understand the options available to you. Tap below to learn more.",
  },
  {
    niche: "Annuities",
    angle: "Half the retirement problem",
    first: "Saving enough for retirement is only half the problem.",
    rest: "The other half is figuring out how those savings may support you for 20, 25 or even 30 years. Accumulating money and creating retirement income are different challenges. Depending on your goals, an annuity may be one option worth understanding as part of a broader retirement strategy. Tap below to learn more.",
  },
];

const qualification = [
  {
    niche: "Final expense",
    questions: [
      "What is your age range?",
      "How much coverage are you looking for?",
      "Do you currently have final expense or life insurance coverage?",
      "How soon are you looking for this coverage?",
    ],
  },
  {
    niche: "Life insurance",
    questions: [
      "What is your age range?",
      "How much coverage are you looking for?",
      "Do you currently have life insurance?",
      "When are you looking to get coverage?",
    ],
  },
  {
    niche: "Medicare",
    questions: [
      "What is your age range?",
      "Are you currently enrolled in Medicare?",
      "What type of Medicare coverage or options are you looking for?",
      "Would you like to speak with a licensed agent about your options?",
    ],
  },
  {
    niche: "Annuities",
    questions: [
      "What is your age range?",
      "Are you currently retired or approaching retirement?",
      "Approximately how much are you considering for your retirement strategy?",
      "What is your primary goal?",
    ],
  },
];

const flow = [
  {
    title: "The Meta lead form syncs to the CRM",
    body: "The moment someone submits the form, the lead is pushed into GoHighLevel with their name, email, phone number and qualification answers. Nobody downloads leads by hand or waits for someone to check Facebook. Pipeline stages and KPIs are set up from day one.",
  },
  {
    title: "AI follow-up starts immediately",
    body: "Gaurav describes the AI calling the prospect almost immediately, in about 30 seconds, while intent is high. An SMS and an email go out at the same time, so the system never relies on one channel. Disqualification rules in the back end stop poor-fit leads from moving forward.",
  },
  {
    title: "The AI holds a real conversation",
    body: "It is not a recorded message. The AI is trained on the client's offer, the qualification criteria, the common objections prospects raise and the conversation flow, so it can keep qualifying while it talks.",
  },
  {
    title: "A human takes over when needed",
    body: "When the prospect asks something the sales team should handle, the AI hands the call to a senior associate. Call platforms such as Ringba or RingCentral handle the transfer.",
  },
  {
    title: "No answer does not mean a bad lead",
    body: "If the first call is missed, the lead is not written off. More call attempts, SMS and email follow-ups keep creating chances for the prospect to respond.",
  },
  {
    title: "The appointment is booked in the conversation",
    body: "Once the prospect is qualified and ready, the call goes on the calendar during the conversation and the lead moves to the booked stage of the pipeline automatically.",
  },
  {
    title: "Confirmations and reminders lift the show rate",
    body: "A confirmation SMS and email go out, followed by reminders before the scheduled call. Booking an appointment is not enough. The person has to show up.",
  },
  {
    title: "No-shows get a recovery workflow",
    body: "Anyone who misses the call enters a no-show sequence by SMS, email and another call, with a way to reschedule. The ads, the system and the creatives were all paid for, so the opportunity is not left to disappear.",
  },
];

const funnelCounts = ["Leads in", "Contacted", "Conversations", "Qualified", "Appointments booked", "Showed up", "Customers"];
const costMetrics = ["Cost per lead", "Cost per qualified lead", "Cost per conversation", "Cost per booked appointment", "Cost per show", "Cost per acquisition"];

const related = [
  { href: "/final-expense-leads", label: "Final expense leads", desc: "Exclusive final expense leads generated for your agency." },
  { href: "/life-insurance-leads", label: "Life insurance leads", desc: "Life insurance lead generation in your own ad account." },
  { href: "/for/insurance-agencies", label: "Lead generation for insurance agents", desc: "How we work with insurance agents and agencies." },
  { href: "/speed-to-lead", label: "Speed to lead", desc: "Why the first minutes after a form fill decide the sale." },
  { href: "/crm-automation", label: "CRM automation", desc: "Pipelines, reminders and no-show recovery, built for you." },
  { href: "/mastermind/hidden-facebook-interest", label: "Audience research mastermind", desc: "The longer program on hidden interests and segmentation." },
];

const faqs = [
  {
    q: "Which insurance niches does the training cover?",
    a: "Four: final expense, life insurance, Medicare and annuities. For each one Gaurav Kapoor covers the audiences to test, three creative angles with scripts, one written ad, and the lead form questions. The follow-up system after the lead comes in is the same for all four.",
  },
  {
    q: "Which Meta interests does the training suggest for final expense leads?",
    a: "Life insurance, funeral, funeral home, burial, estate planning, retirement planning, retirement, Social Security, AARP and Medicare. Each interest is researched and built as its own audience, not stacked into one ad set. Interests change often, so check each one in Ads Manager before you build around it.",
  },
  {
    q: "When should I test broad targeting for insurance ads?",
    a: "In the training, Gaurav does not recommend broad targeting at the start. He suggests testing broad ad sets only after the pixel has recorded about 150 to 200 conversions, because by then it has been trained on who converts.",
  },
  {
    q: "How long should an insurance video ad be?",
    a: "The four sample ads in the training are about 20 seconds each, and the whole message is clear within the first 10 seconds. They use a real-looking spokesperson in a home setting, quiet background music, and a soft call to action. They do not open by naming the policy.",
  },
  {
    q: "How many questions should an insurance lead form ask?",
    a: "Three to four qualification questions, followed by full name, email and phone number. Gaurav's rule is that every extra question adds friction, so a question stays only if the answer helps qualify the prospect or helps the sales team have a better conversation.",
  },
  {
    q: "What happens after an insurance lead comes in?",
    a: "The lead syncs from the Meta form into the CRM, an AI call, SMS and email go out right away, the AI qualifies the prospect and hands over to a human when needed, the appointment is booked, reminders are sent, and no-shows enter a recovery sequence. Every stage is tracked.",
  },
  {
    q: "Can I get the four sample ads shown in the video?",
    a: "Yes. In the training Gaurav offers the four sample creatives free and without a watermark to anyone who asks. Message us on WhatsApp or through the contact page and mention the insurance training.",
  },
  {
    q: "Can QualifiedLeadsX build this system for my agency?",
    a: "Yes. If you would prefer not to build it yourself, book a call. Gaurav says in the training that he takes these calls himself and that it is not a high pressure sales call: the aim is to see whether there is a fit.",
  },
];

const playbook: PlaybookNiche[] = niches.map((n, i) => ({
  id: n.id,
  niche: n.niche,
  lever: n.lever,
  intro: n.intro,
  at: n.at,
  seconds: n.seconds,
  age: audiences[i].age,
  interests: audiences[i].interests,
  angles: n.angles,
  sample: n.sample,
  copy: { angle: adCopies[i].angle, first: adCopies[i].first, rest: adCopies[i].rest },
  questions: qualification[i].questions,
}));

// Published insurance case studies (figures come from the case study pages).
const proof = [
  { slug: "final-expense-leads-2440-at-7-79", tag: "Final expense", img: "/case-studies/images/Dd9D3rnSCMT.jpg" },
  { slug: "life-insurance-55-leads-in-14-days", tag: "Life insurance", img: "/case-studies/videos/DJFKW2si8E7.jpg" },
].map((p) => {
  const cs = findCaseStudyPage(p.slug)!;
  return { ...p, title: cs.title, stats: cs.stats.slice(-3) };
});

export default function InsuranceLeadGenerationTrainingPage() {
  const pageUrl = `${site.url}${PATH}`;
  const webPage = webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, speakable: true, dateModified: PUBLISHED });
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${pageUrl}#article`,
    headline: TITLE,
    description: DESCRIPTION,
    url: pageUrl,
    mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "en-US",
    articleSection: "Free Training",
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    author: founder,
    publisher: publisherOrg,
    image: [imageObject("/opengraph-image")],
    video: {
      ...youtubeVideo({ videoId: VIDEO_ID, name: VIDEO_NAME, description: DESCRIPTION, pageUrl, uploadDate: PUBLISHED }),
      duration: "PT1H23M",
      hasPart: chapters.map((c) => ({
        "@type": "Clip",
        name: c.title,
        startOffset: c.seconds,
        url: `${pageUrl}?t=${c.seconds}`,
      })),
    },
  };

  return (
    <main id="main" className="flex min-h-screen flex-col bg-[#040c07] text-white selection:bg-lime/30 selection:text-lime">
      <Nav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage(`${pageUrl}#faq`, faqs)) }} />
      <BreadcrumbJsonLd
        items={[
          { name: "Mastermind", url: "/mastermind" },
          { name: "Insurance Lead Generation With Meta Ads", url: PATH },
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-12 sm:pt-40 sm:pb-16">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/4 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.08] blur-[160px]" />
        </div>
        <div className="container-x relative z-10 text-center">
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-lime">
              <PlayCircle className="h-3.5 w-3.5" />
              Free live training · 1h 23m
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mx-auto max-w-5xl text-balance text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Insurance Lead Generation With Meta Ads:{" "}
              <em className="font-bold not-italic text-lime">The Full System</em>
            </h1>
            <ShortAnswer>
              In this free 83-minute training, Gaurav Kapoor of QualifiedLeadsX shows how he runs Meta ads for final
              expense, life insurance, Medicare and annuity leads: which audiences to test, 12 ad angles with scripts,
              the three to four questions on each lead form, and the AI follow-up that turns a lead into a booked
              appointment.
            </ShortAnswer>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Button href="#watch" variant="primary" size="lg">
                Watch the training
              </Button>
              <Button href={site.bookCallUrl} variant="outline" size="lg" icon="up-right">
                Have us build it for you
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-[#07120a] px-4 py-6 text-center">
                  <div className="text-2xl font-extrabold text-lime sm:text-3xl">{s.value}</div>
                  <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-widest text-white">{s.label}</div>
                  <div className="mt-1 text-[11px] leading-snug text-slate-400">{s.sub}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Video */}
      <section id="watch" className="relative scroll-mt-24 pb-14 sm:pb-20">
        <div className="container-x">
          <div className="mx-auto max-w-6xl">
            <YouTubeChapters videoId={VIDEO_ID} title={VIDEO_NAME} duration="1 hr 23 min" chapters={chapters} />
<p className="mx-auto mt-4 max-w-3xl text-center text-sm text-slate-400">
              Pick a chapter to jump straight to that part.
            </p>
          </div>
        </div>
      </section>

      {/* Results */}
      <Section id="results" className="border-t border-line bg-[#050e08]">
        <SectionHeading
          eyebrow="Proof"
          title={
            <>
              Insurance results from{" "}
              <em className="font-semibold not-italic text-lime">our own campaigns.</em>
            </>
          }
          subtitle="Two published insurance case studies, each with the numbers from the ad account."
        />
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          {proof.map((p) => (
            <Reveal key={p.slug}>
              <Link
                href={`/case-studies/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#07120a] transition-colors duration-300 hover:border-lime/40"
              >
                <span className="relative block aspect-[16/10] overflow-hidden bg-black">
                  <Image
                    src={p.img}
                    alt={`${p.title}: campaign result`}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-lime/40 bg-black/75 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-lime">
                    {p.tag}
                  </span>
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="text-xl font-bold leading-snug text-white group-hover:text-lime">{p.title}</span>
                  <span className="mt-4 grid grid-cols-3 gap-2">
                    {p.stats.map((st) => (
                      <span key={st.label} className="rounded-xl border border-line bg-black/50 px-3 py-2.5">
                        <span className="block font-mono text-base font-bold text-lime sm:text-lg">{st.value}</span>
                        <span className="mt-0.5 block text-[10px] uppercase tracking-wider text-slate-400">{st.label}</span>
                      </span>
                    ))}
                  </span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-lime">
                    See the full case study
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Playbook by niche */}
      <Section id="playbook" className="border-t border-line bg-[#040c07]">
        <SectionHeading
          eyebrow="The playbook"
          title={
            <>
              Pick your niche,{" "}
              <em className="font-semibold not-italic text-lime">get the whole setup.</em>
            </>
          }
          subtitle="Audiences, form questions, three ad angles with scripts and the ad copy, exactly as given in the training."
        />
        <NichePlaybook niches={playbook} />
      </Section>

      {/* Creative rules */}
      <Section id="creatives" className="border-t border-line bg-[#050e08]">
        <SectionHeading
          eyebrow="Rules for every niche"
          title={
            <>
              What all four sample ads{" "}
              <em className="font-semibold not-italic text-lime">have in common.</em>
            </>
          }
        />
        <div className="mx-auto max-w-5xl">
          <ul className="grid gap-3 sm:grid-cols-2">
            {creativeRules.map((r) => (
              <li key={r} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/40 p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-lime" />
                <span className="text-sm leading-relaxed text-white">{r}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-center">
            <SeekButton seconds={802} label="Watch the four sample ads from 13:22" />
          </div>
        </div>
      </Section>

      {/* After the lead */}
      <Section id="follow-up" className="border-t border-line bg-[#050e08]">
        <SectionHeading
          eyebrow="Step 6 · After the lead"
          title={
            <>
              From form fill to{" "}
              <em className="font-semibold not-italic text-lime">booked appointment.</em>
            </>
          }
          subtitle="Eight steps. Tap any step for the detail."
        />
        <ol className="mx-auto grid max-w-6xl gap-3 md:grid-cols-2">
          {flow.map((f, i) => (
            <li key={f.title}>
              <details className="group/step h-full rounded-2xl border border-white/10 bg-black/40 open:border-lime/30">
                <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-lime/30 bg-lime/10 font-mono text-xs font-bold text-lime">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="min-w-0 flex-1 text-base font-bold leading-snug text-white">{f.title}</h3>
                  <ChevronDown className="h-4 w-4 shrink-0 text-lime transition-transform duration-300 group-open/step:rotate-180" />
                </summary>
                <p className="border-t border-line px-5 py-4 text-sm leading-relaxed text-slate-300">{f.body}</p>
              </details>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex justify-center">
          <SeekButton seconds={4151} label="Watch the follow-up system from 1:09:11" />
        </div>

        {/* KPIs */}
        <div className="mx-auto mt-8 max-w-6xl rounded-3xl border border-lime/20 bg-lime/[0.03] p-7 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="flex items-center gap-2.5 text-xl font-bold text-white">
              <BarChart3 className="h-5 w-5 text-lime" />
              The numbers to track, not only cost per lead
            </h3>
            <SeekButton seconds={4679} label="Watch from 1:17:59" />
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-lime">Count at each stage</p>
              <ul className="mt-3 flex flex-wrap items-center gap-2">
                {funnelCounts.map((c, i) => (
                  <li key={c} className="flex items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-xs font-medium text-white">{c}</span>
                    {i < funnelCounts.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-lime/60" />}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-lime">Cost at each stage</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {costMetrics.map((c) => (
                  <li key={c} className="rounded-full border border-lime/25 bg-lime/[0.06] px-3 py-1.5 text-xs font-medium text-white">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-slate-300">
            Cost per acquisition is the number that matters to the business. The stages in between show where leads
            are being lost. To work out your own figures, use the{" "}
            <Link href="/tools/cost-per-booked-call-calculator" className="font-semibold text-lime underline decoration-lime/40 underline-offset-4 hover:decoration-lime">
              cost per booked call calculator
            </Link>{" "}
            and the{" "}
            <Link href="/tools/show-rate-calculator" className="font-semibold text-lime underline decoration-lime/40 underline-offset-4 hover:decoration-lime">
              show rate calculator
            </Link>
            .
          </p>
        </div>

        {/* Compliance note */}
        <div className="mx-auto mt-6 flex max-w-6xl items-start gap-4 rounded-3xl border border-amber/30 bg-amber/[0.04] p-6 sm:p-7">
          <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-amber" />
          <div>
            <h3 className="text-base font-bold text-white">Check the rules before you launch</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Insurance advertising is regulated. Before you run these ads, check Meta&apos;s current advertising
              policies for insurance and financial products, including any limits on targeting in your ad account,
              the marketing rules that apply to Medicare plans, and the licensing rules in the states you sell in.
              The scripts above avoid promises on price and eligibility for that reason: they say “may be available”,
              not “you qualify”.
            </p>
          </div>
        </div>
      </Section>

      <Testimonials />

      {/* Related */}
      <Section className="border-t border-line bg-[#040c07]">
        <SectionHeading
          eyebrow="Go further"
          title={
            <>
              Related pages for{" "}
              <em className="font-semibold not-italic text-lime">insurance agents.</em>
            </>
          }
        />
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#07120a] p-6 transition-colors duration-300 hover:border-lime/40"
            >
              <span className="min-w-0">
                <span className="block text-base font-bold text-white group-hover:text-lime">{r.label}</span>
                <span className="mt-1.5 block text-sm leading-relaxed text-slate-300">{r.desc}</span>
              </span>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-lime transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </Section>

      <FaqAccordion
        items={faqs}
        title={
          <>
            Questions about the{" "}
            <em className="font-semibold not-italic text-lime">insurance training.</em>
          </>
        }
        subtitle="Short answers to what agents ask most after watching."
      />

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-line bg-[#040c07] py-20 sm:py-24">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.06] blur-[140px]" />
        <div className="container-x relative z-10 text-center">
          <Reveal>
            <h2 className="mx-auto max-w-3xl text-balance text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Want this system built for your agency{" "}
              <span className="text-lime">instead of building it yourself?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Book a call and talk through what you are running now. As Gaurav says in the training, it is not a high
              pressure sales call. It is a conversation to see whether there is a fit.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Button href={site.bookCallUrl} variant="primary" size="lg" icon="up-right">
                Book your free strategy call
              </Button>
              <WhatsAppLink
                placement="insurance-training-cta"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:border-lime hover:text-lime"
              >
                Ask for the four sample ads on WhatsApp
              </WhatsAppLink>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
