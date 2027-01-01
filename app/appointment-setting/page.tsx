import type { Metadata } from "next";
import { AnswerSection } from "@/components/seo/AnswerSection";
import { answerContent } from "@/lib/answer-content";
import { ShortAnswer } from "@/components/seo/ShortAnswer";
import Link from "next/link";
import Image from "next/image";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { FurtherReading } from "@/components/sections/FurtherReading";
import { LinkGroups } from "@/components/sections/LinkGroups";
import { appointmentSettingIndustryLinks, industryPages } from "@/lib/industry-links";
import { CTABanner } from "@/components/ui/CTABanner";
import { Button } from "@/components/ui/Button";
import { site, defaultOgImage } from "@/lib/site";
import { orgRef, serviceExtras, webPageNode } from "@/lib/schema";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import {
  CheckCircle2,
  XCircle,
  TrendingUp,
  ShieldCheck,
  Zap,
  Target,
  Sparkles,
  HelpCircle,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Clock,
  MessageSquare,
  Bot,
  Filter,
  Check,
  PhoneCall,
  Flame,
} from "lucide-react";
import { AppointmentRoiCalculator } from "@/components/sections/AppointmentRoiCalculator";
import { DeepDive } from "@/components/sections/DeepDive";
import { appointmentSettingDeepDive } from "@/lib/deep-dive-content";

export const metadata: Metadata = {
  title: {
    absolute: "Appointment Setting Services That Book Sales Calls | QLX",
  },
  description:
    "Appointment setting services for B2B and service businesses. Leads contacted in under 3 minutes; calls booked from $4.81 to $45 each. Get a free quote.",
  keywords: [
    "appointment setting services",
    "b2b appointment setting",
    "sales appointment setting",
    "qualified appointments",
    "appointment setting agency",
    "automated appointment setting",
    "speed to lead appointment setting",
    "cost per qualified meeting",
    "appointment setter agency",
    "ai appointment setting",
    "high ticket sales calls",
  ],
  alternates: {
    canonical: "/appointment-setting",
  },
  openGraph: {
    title: "Appointment Setting Services That Book Sales Calls | QLX",
    description:
      "Appointment setting services for B2B and service businesses. Leads contacted in under 3 minutes; calls booked from $4.81 to $45 each. Get a free quote.",
    url: `${site.url}/appointment-setting`,
    siteName: site.name,
    images: [
      {
        url: `${site.url}/images/blog/vsl-funnel-blueprint.jpg`,
        width: 1200,
        height: 630,
        alt: "Appointment setting services - QualifiedLeadsX",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    images: [defaultOgImage.url],
    card: "summary_large_image",
    title: "Appointment Setting Services That Book Sales Calls | QLX",
    description:
      "Appointment setting services for B2B and service businesses. Leads contacted in under 3 minutes; calls booked from $4.81 to $45 each. Get a free quote.",
  },
};

const leadGenVsSetting = [
  ["Lead generation only", "Names and contact details from ads or forms", "Calling, qualifying and booking every lead", "You have setters or a sales team with spare time"],
  ["Appointment setting only", "Your existing leads contacted, qualified and booked", "Producing a steady flow of new leads", "You already get leads but few turn into calls"],
  ["Both as one service", "Ads, funnel, follow-up in minutes and booked calls", "Taking the calls and closing", "You want booked sales calls without building either part"],
];

const appointmentFaqs = [
  {
    q: "Do you offer lead generation and appointment setting services together?",
    a: "Yes. Most clients use both as one service: we run the ads and funnel that produce the leads, contact each lead within minutes, qualify them on your questions and book the fit ones into your calendar. You can also use appointment setting alone on leads you already have.",
  },
  {
    q: "How much do appointment setting services cost?",
    a: "Most providers charge a monthly retainer, a fee per appointment, or both. With us you pay a management fee plus ad spend, and published campaigns have produced booked appointments from $4.81 to $45 each.",
  },
  {
    q: "What is the difference between appointment setting and lead generation?",
    a: "Lead generation gives you contact details. Appointment setting goes further: the lead is contacted, qualified and booked into your calendar before you ever speak to them.",
  },
  {
    q: "Is outsourced appointment setting better than hiring an in-house setter?",
    a: "An outsourced system responds 24/7 in under 3 minutes and has no salary, training or turnover cost. An in-house setter makes sense once volume is high and your process is proven.",
  },
  {
    q: "What show rate should I expect?",
    a: "Our appointment setting system averages an 88.3% call show-up rate thanks to instant confirmation and SMS and WhatsApp reminders.",
  },
  {
    q: "Do you do B2B appointment setting?",
    a: "Yes. We book calls for B2B service companies, agencies and consultants as well as local and consumer service businesses.",
  },
  {
    q: "How do I get a quote for B2B appointment setting?",
    a: "Book a free strategy call. Every engagement is custom quoted on your niche, monthly ad budget, funnel scope and number of offers, so there is no public price list. Published campaigns have booked appointments from $4.81 to $45 each.",
  },
  {
    q: "Which countries do you book appointments in?",
    a: "The US, UK, Canada and Australia, in the time zone of your sales team.",
  },
  {
    q: "What are the best appointment setting services?",
    a: "Look for five things: every lead contacted within minutes, qualification questions you agree on, booking straight into your calendar, SMS and WhatsApp reminders, and reporting on cost per booked appointment, per show and per sale. Ask for published results with the ad spend shown.",
  },
  {
    q: "Does appointment setting work?",
    a: "It works when booked calls show up and buy. For a med spa with three New York clinics, $10,387 in ads booked 453 appointments; 303 showed up and 247 became paying clients, with $74,100 in revenue.",
  },
];

const quoteInputs = [
  ["Your niche", "Who the buyers are and how hard they are to reach decides the cost of each conversation."],
  ["Monthly ad budget", "The budget sets how many leads come in, and so how many need contacting and booking."],
  ["Funnel scope", "Setting on an existing funnel is a smaller job than building the funnel as well."],
  ["Number of offers", "Each offer needs its own scripts, qualification questions and calendar."],
];

export default function AppointmentSettingPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    ...serviceExtras("/appointment-setting", "Sales teams that want qualified, pre-booked strategy calls with sub-5-minute follow-up instead of raw leads."),
    name: "Automated B2B Appointment Setting & Speed-to-Lead Follow-Up",
    serviceType: "B2B Appointment Setting & Automated Qualification",
    description:
      "Done-for-you automated appointment setting engine with sub-5-minute speed to lead, conditional qualification filtration, and pre-call video indoctrination.",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "High-Ticket Appointment Setting Infrastructure",
      itemListElement: [
        {
          "@type": "Offer",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: `${site.url}/book-your-call`,
          itemOffered: {
            "@type": "Service",
            name: "Sub-5-Minute Speed-to-Lead Automated Workflow",
            provider: orgRef,
          },
        },
        {
          "@type": "Offer",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: `${site.url}/book-your-call`,
          itemOffered: {
            "@type": "Service",
            name: "4-Tier Conditional Lead Qualification Gate",
            provider: orgRef,
          },
        },
        {
          "@type": "Offer",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: `${site.url}/book-your-call`,
          itemOffered: {
            "@type": "Service",
            name: "Omnichannel WhatsApp & SMS Indoctrination Architecture",
            provider: orgRef,
          },
        },
      ],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: appointmentFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <main id="main" className="min-h-screen bg-ink text-fog">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageNode({
              path: "/appointment-setting",
              name: serviceSchema.name,
              description: serviceSchema.description,
              speakable: true,
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Services", url: "/meta-ads-agency" },
          { name: "Appointment Setting", url: "/appointment-setting" },
        ]}
      />

      <AnnouncementBar />
      <Nav />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 sm:pt-44 sm:pb-24 overflow-hidden bg-ink">
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[550px] w-[850px] rounded-full bg-lime/10 blur-[150px]" />
        <div className="pointer-events-none absolute top-1/2 -right-40 h-[400px] w-[400px] rounded-full bg-mint/5 blur-[120px]" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.2em] text-lime mb-6">
            <Flame className="w-4 h-4 text-lime" />
            <span>High-Velocity Pipeline Automation</span>
          </div>

          {/* Primary Keyword H1 */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-heading tracking-tight text-white max-w-5xl mx-auto leading-[1.08]">
            <span className="text-lime">Appointment Setting Services</span> That Book Qualified Sales Calls
          </h1>
          <ShortAnswer>
            Appointment setting means replying to new leads within minutes, qualifying them on budget, authority and timeline, and booking only fit prospects into your sales calendar with reminders. QualifiedLeadsX combines sub-5-minute AI follow-up with human setters. With email-only confirmations the average show rate is 58.2% (Velocify), which is why reminders are built in.
          </ShortAnswer>

          {/* Subtitle with Secondary Keyword */}
          <p className="mt-6 text-lg sm:text-2xl text-mist max-w-3xl mx-auto leading-relaxed font-normal">
            Every new lead is contacted in under 3 minutes, qualified on your questions and booked into your calendar, with reminders until the call happens.
          </p>

          {/* CTAs */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href={site.bookCallUrl} variant="primary" size="lg" className="shadow-[0_0_40px_rgba(201,242,107,0.35)]">
              Book Architecture Walkthrough
              <ArrowUpRight className="w-4 h-4 ml-1.5" />
            </Button>
            <Button href="/case-studies" variant="outline" size="lg">
              View Verified Show-Up Benchmarks
            </Button>
          </div>

          {/* AEO Fast Answer Direct Summary Box */}
          <div className="mt-12 rounded-2xl border-2 border-lime/40 bg-panel/85 p-6 sm:p-8 backdrop-blur-md max-w-3xl mx-auto text-left shadow-[0_15px_40px_-15px_rgba(0,0,0,0.8)]">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-lime font-bold mb-3">
              <span className="h-2.5 w-2.5 rounded-full bg-lime animate-pulse" />
              <span>Summary: How It Works</span>
            </div>
            <p className="aeo-answer text-sm sm:text-base leading-relaxed text-mist">
              Pricing is a monthly management fee plus ad spend, agreed after a strategy call. We report cost per booked appointment, cost per show and cost per sale, so you can compare us directly against an in-house setter or a pay-per-lead vendor. Prefer to judge us only on booked calls? See{" "}
              <Link href="/pay-per-appointment" className="text-lime underline-offset-2 hover:underline">pay per appointment</Link>.
            </p>
          </div>

          {/* Visual Showcase: Real-Time Appointment Pipeline Dashboard */}
          <div className="mt-14 relative mx-auto max-w-5xl rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 via-panel/60 to-transparent p-2 sm:p-4 shadow-[0_25px_70px_rgba(0,0,0,0.85)] backdrop-blur-xl">
            <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="ml-2 text-xs font-mono text-mist/70 hidden sm:inline-block">qlx-pipeline-telemetry.system v4.2</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-lime font-semibold">
                <span className="w-2 h-2 rounded-full bg-lime animate-ping" />
                <span>LIVE DISPATCH ENGINE</span>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 relative aspect-[16/9] shadow-inner group">
              <Image
                src="/images/appointment-setting-hero.jpg"
                alt="QualifiedLeadsX Automated Speed to Lead Appointment Setting Dashboard"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                priority
                sizes="(max-width: 1024px) 100vw, 1100px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Telemetry Bar */}
      <section className="py-8 bg-panel border-y border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4 rounded-xl bg-ink/40 border border-line/40">
              <div className="font-mono text-2xl sm:text-3xl font-bold text-lime">&lt; 3 Min</div>
              <div className="mt-1 text-xs font-mono uppercase tracking-wider text-mist">Average Speed to Lead</div>
            </div>
            <div className="p-4 rounded-xl bg-ink/40 border border-line/40">
              <div className="font-mono text-2xl sm:text-3xl font-bold text-lime">88.3%</div>
              <div className="mt-1 text-xs font-mono uppercase tracking-wider text-mist">Call Show-Up Rate</div>
            </div>
            <div className="p-4 rounded-xl bg-ink/40 border border-line/40">
              <div className="font-mono text-2xl sm:text-3xl font-bold text-lime">58.1%</div>
              <div className="mt-1 text-xs font-mono uppercase tracking-wider text-mist">Lead Qualification Rate</div>
            </div>
            <div className="p-4 rounded-xl bg-ink/40 border border-line/40">
              <div className="font-mono text-2xl sm:text-3xl font-bold text-lime">$0</div>
              <div className="mt-1 text-xs font-mono uppercase tracking-wider text-mist">Human Setter Overhead</div>
            </div>
          </div>
        </div>
      </section>

      {/* 20 Nov 2026 (SEO Recovery Plan): answers for the appointment setting keyword cluster, with published numbers only. */}
      <section className="py-16 sm:py-24 bg-ink border-t border-line">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-lime font-bold">What you get</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight max-w-3xl">What our appointment setting services include</h2>
          <p className="mt-4 max-w-3xl text-mist">
            We contact every new lead within minutes by call, SMS and WhatsApp, ask your qualification questions, book the call into your calendar and send reminders until the appointment happens. You get the booking, the answers and the call notes in your CRM. It is the same system behind our{" "}
            <Link href="/" className="text-lime underline-offset-2 hover:underline">done-for-you lead generation</Link>{" "}
            and our{" "}
            <Link href="/for/insurance-agencies" className="text-lime underline-offset-2 hover:underline">lead generation for insurance agents</Link>.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h3 className="text-lg font-bold font-heading text-white">B2B appointment setting</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">For consultants, agencies and B2B service firms, leads are qualified on budget, decision-making authority and timeline before a call is booked, so your calendar only holds buyers. See <Link href="/for/consultants" className="text-lime hover:underline">lead generation for consultants</Link> and <Link href="/for/b2b-services" className="text-lime hover:underline">B2B service firms</Link>.</p>
            </div>
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h3 className="text-lg font-bold font-heading text-white">Sales appointment setting</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">Every inquiry gets a call, SMS or <Link href="/whatsapp-lead-nurture" className="text-lime hover:underline">WhatsApp</Link> message within minutes (<Link href="/speed-to-lead" className="text-lime hover:underline">speed to lead</Link>), then a booked slot and reminders. For a New Jersey HVAC company this produced 140 booked appointments from $1,956 in ads: $13.97 per booked appointment.</p>
            </div>
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h3 className="text-lg font-bold font-heading text-white">Qualified appointments</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">A qualified appointment is a booked call with someone who matches your criteria and confirmed the time. Published examples: 387 exclusive appointments in 24 days at $19.62 each, and 10 qualified buyer appointments in 24 hours from $172.90 for a luxury real estate client.</p>
            </div>
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h3 className="text-lg font-bold font-heading text-white">Appointment setting agency vs in-house setters</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">An agency brings the ads, scripts, automation and setters as one system; in-house setters need hiring, training and management. Compare costs in <Link href="/blog/b2b-appointment-setting-vs-in-house-sdr-teams" className="text-lime hover:underline">appointment setting vs in-house SDRs</Link> and <Link href="/blog/how-to-hire-an-appointment-setter" className="text-lime hover:underline">how to hire an appointment setter</Link>.</p>
            </div>
          </div>
          <div className="mt-8 rounded-2xl border border-lime/30 bg-lime/[0.05] p-6">
            <h3 className="text-lg font-bold font-heading text-white">Who we set appointments for</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">
              <Link href="/for/coaches" className="text-lime hover:underline">Coaches</Link>, <Link href="/for/consultants" className="text-lime hover:underline">consultants</Link>, <Link href="/for/financial-advisors" className="text-lime hover:underline">financial advisors</Link> and <Link href="/for/insurance-agencies" className="text-lime hover:underline">insurance agents</Link>, plus agencies and B2B service firms. Pricing is custom quoted; on the free strategy call we work out a realistic cost per booked appointment for your offer. Compare payment models in <Link href="/pay-per-appointment" className="text-lime hover:underline">pay per appointment lead generation</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Lead generation and appointment setting together */}
      <section className="py-16 sm:py-20 bg-ink border-t border-line">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight max-w-3xl">Lead generation and appointment setting services: how they fit together</h2>
          <p className="mt-4 max-w-3xl text-mist">
            Lead generation brings in the people; appointment setting turns them into booked sales calls. You can buy either one, or both as a single service. The table shows what each covers and what is left to you.
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-line bg-panel text-white">
                <tr>
                  <th scope="col" className="p-4 font-semibold">Service</th>
                  <th scope="col" className="p-4 font-semibold">What you get</th>
                  <th scope="col" className="p-4 font-semibold">What is left to you</th>
                  <th scope="col" className="p-4 font-semibold">Fits when</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {leadGenVsSetting.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row" className="p-4 font-medium text-white">{r[0]}</th>
                    <td className="p-4 text-mist">{r[1]}</td>
                    <td className="p-4 text-mist">{r[2]}</td>
                    <td className="p-4 text-mist">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-3xl text-mist">
            For the lead side, see <Link href="/b2b-lead-generation" className="text-lime underline-offset-2 hover:underline">B2B lead generation services</Link> and <Link href="/meta-ads-agency" className="text-lime underline-offset-2 hover:underline">Meta ads management</Link>. To compare ways of paying, read <Link href="/compare/pay-per-lead-vs-pay-per-appointment" className="text-lime underline-offset-2 hover:underline">pay per lead vs pay per appointment</Link>, and for who does the booking, <Link href="/compare/appointment-setter-vs-va" className="text-lime underline-offset-2 hover:underline">appointment setter vs virtual assistant</Link>.
          </p>
        </div>
      </section>

      {/* The Speed To Lead Reality Section */}
      <section className="py-16 sm:py-24 bg-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-lime font-bold">
              THE MATHEMATICS OF CONVERSION
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight">
              Why 5 Minutes Decides A $10,000+ High-Ticket Deal
            </h2>
            <p className="mt-3 text-base text-mist">
              Leads cool down fast. Research from Harvard Business Review on lead response shows that contacting a lead quickly makes a large difference to whether they ever talk to you. Our system reaches new leads in under 3 minutes, around the clock.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl border border-line bg-panel p-7 flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-xl bg-lime/10 border border-lime/30 flex items-center justify-center text-lime font-mono font-bold text-base mb-4">
                  21x
                </div>
                <h3 className="text-lg font-bold font-heading text-white mb-2">
                  Qualification Multiplier
                </h3>
                <p className="text-sm text-mist leading-relaxed font-normal">
                  Contacting a prospect within 5 minutes results in a 21x increase in lead qualification compared to waiting 30 minutes.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-line/50 text-xs font-mono text-lime font-medium">
                Harvard Business Review Benchmark
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-panel p-7 flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-xl bg-lime/10 border border-lime/30 flex items-center justify-center text-lime font-mono font-bold text-base mb-4">
                  391%
                </div>
                <h3 className="text-lg font-bold font-heading text-white mb-2">
                  Conversion Lift
                </h3>
                <p className="text-sm text-mist leading-relaxed font-normal">
                  Immediate sub-3-minute omnichannel follow-up delivers a 391% higher close rate compared to standard industry 24-hour response lag.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-line/50 text-xs font-mono text-lime font-medium">
                Velocify Lead Management Study
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-panel p-7 flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-xl bg-lime/10 border border-lime/30 flex items-center justify-center text-lime font-mono font-bold text-base mb-4">
                  88%+
                </div>
                <h3 className="text-lg font-bold font-heading text-white mb-2">
                  Show-Up Rate Lock
                </h3>
                <p className="text-sm text-mist leading-relaxed font-normal">
                  Our automated WhatsApp speed-to-lead protocol secures instant calendar confirmation, slashing sales call no-shows to under 12%.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-line/50 text-xs font-mono text-lime font-medium">
                QualifiedLeadsX™ Verified Client Average
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Tier Qualification Filter Breakdown */}
      <section className="py-16 sm:py-24 bg-panel border-t border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-lime font-bold">
              THE TIRE-KICKER ELIMINATOR
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight">
              The 4-Tier Conditional Lead Qualification Gate
            </h2>
            <p className="mt-3 text-base text-mist">
              How our appointment setting architecture protects your calendar from unqualified leads.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl border border-line bg-ink/60 p-5 flex flex-col justify-between overflow-hidden group hover:border-lime/40 transition-all">
              <div>
                <div className="relative aspect-video rounded-xl overflow-hidden border border-line/60 mb-4 bg-ink/90">
                  <Image
                    src="/images2/showreel/shot_14_ai_screener.webp"
                    alt="Tier 1 AI Revenue screener filter gate"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 300px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2 text-[10px] font-mono text-lime font-bold px-2 py-0.5 rounded bg-ink/80 border border-lime/30">
                    GATE 01 SCREENER
                  </span>
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-lime font-bold mb-2">Gate 01</div>
                <h3 className="text-lg font-bold font-heading text-white mb-2">
                  Tier 1: Intent
                </h3>
                <p className="text-sm text-mist leading-relaxed font-normal">
                  Did they ask for a call or just download something?
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-line/50 text-xs font-mono text-dim">
                Eliminates Hobbyists
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-ink/60 p-5 flex flex-col justify-between overflow-hidden group hover:border-lime/40 transition-all">
              <div>
                <div className="relative aspect-video rounded-xl overflow-hidden border border-line/60 mb-4 bg-ink/90">
                  <Image
                    src="/images2/showreel/shot_05_kanban.webp"
                    alt="Tier 2 Pipeline bottleneck audit gate"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 300px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2 text-[10px] font-mono text-lime font-bold px-2 py-0.5 rounded bg-ink/80 border border-lime/30">
                    GATE 02 AUDIT
                  </span>
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-lime font-bold mb-2">Gate 02</div>
                <h3 className="text-lg font-bold font-heading text-white mb-2">
                  Tier 2: Budget
                </h3>
                <p className="text-sm text-mist leading-relaxed font-normal">
                  Can they afford your service?
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-line/50 text-xs font-mono text-dim">
                Pre-Call Intelligence
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-ink/60 p-5 flex flex-col justify-between overflow-hidden group hover:border-lime/40 transition-all">
              <div>
                <div className="relative aspect-video rounded-xl overflow-hidden border border-line/60 mb-4 bg-ink/90">
                  <Image
                    src="/images2/showreel/shot_16_crm_nodes.webp"
                    alt="Tier 3 Liquid capital verification protocol"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 300px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2 text-[10px] font-mono text-lime font-bold px-2 py-0.5 rounded bg-ink/80 border border-lime/30">
                    GATE 03 CAPITAL
                  </span>
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-lime font-bold mb-2">Gate 03</div>
                <h3 className="text-lg font-bold font-heading text-white mb-2">
                  Tier 3: Timing
                </h3>
                <p className="text-sm text-mist leading-relaxed font-normal">
                  Are they buying in the next 30 to 90 days?
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-line/50 text-xs font-mono text-dim">
                Capital Verification
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-ink/60 p-5 flex flex-col justify-between overflow-hidden group hover:border-lime/40 transition-all">
              <div>
                <div className="relative aspect-video rounded-xl overflow-hidden border border-line/60 mb-4 bg-ink/90">
                  <Image
                    src="/images2/showreel/shot_15_calendar_booked.webp"
                    alt="Tier 4 Automated calendar routing protocol"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 300px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2 text-[10px] font-mono text-lime font-bold px-2 py-0.5 rounded bg-ink/80 border border-lime/30">
                    GATE 04 ROUTING
                  </span>
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-lime font-bold mb-2">Gate 04</div>
                <h3 className="text-lg font-bold font-heading text-white mb-2">
                  Tier 4: Authority
                </h3>
                <p className="text-sm text-mist leading-relaxed font-normal">
                  Are they the decision maker?
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-line/50 text-xs font-mono text-dim">
                Automatic Segmentation
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Pipeline ROI Calculator */}
      <AppointmentRoiCalculator />

      {/* Visual Proof Section: Verified Booking Pipeline Telemetry */}
      <section className="py-16 sm:py-20 bg-ink border-t border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-lime font-bold">
              VERIFIED CONVERSION METRICS
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight">
              Real Client Calendars. Real Pipeline Velocity.
            </h2>
            <p className="mt-3 text-base text-mist">
              Look at show rate and cost per appointment, not lead count. Our system averages an 88.3% call show-up rate. With email-only confirmations, show rates average 58.2% (Velocify), which is why SMS and WhatsApp reminders are built in.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group rounded-2xl border border-white/10 bg-panel/70 p-3 hover:border-lime/40 transition-all shadow-lg hover:shadow-lime/5">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/5 bg-ink">
                <Image
                  src="/images/client success/1-1-1-scaled.webp"
                  alt="Verified high ticket sales call calendar bookings"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 300px"
                />
              </div>
              <div className="mt-3 px-2">
                <div className="text-xs font-mono text-lime font-bold">B2B CONSULTING FIRM</div>
                <div className="text-sm font-semibold text-white mt-0.5">38 Qualified Meetings / Mo</div>
                <div className="text-xs text-mist/70 mt-1">91.2% Show-Up Rate Via WhatsApp SMS</div>
              </div>
            </div>

            <div className="group rounded-2xl border border-white/10 bg-panel/70 p-3 hover:border-lime/40 transition-all shadow-lg hover:shadow-lime/5">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/5 bg-ink">
                <Image
                  src="/images/client success/2.webp"
                  alt="Automated inbound lead qualification and CRM sync"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 300px"
                />
              </div>
              <div className="mt-3 px-2">
                <div className="text-xs font-mono text-lime font-bold">HIGH-TICKET MENTORSHIP</div>
                <div className="text-sm font-semibold text-white mt-0.5">52 Booked Strategy Sessions</div>
                <div className="text-xs text-mist/70 mt-1">Under 2.8 Min Response Time</div>
              </div>
            </div>

            <div className="group rounded-2xl border border-white/10 bg-panel/70 p-3 hover:border-lime/40 transition-all shadow-lg hover:shadow-lime/5">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/5 bg-ink">
                <Image
                  src="/images/client success/16.webp"
                  alt="Client acquisition revenue and closed won deal metrics"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 300px"
                />
              </div>
              <div className="mt-3 px-2">
                <div className="text-xs font-mono text-lime font-bold">GROWTH MARKETING AGENCY</div>
                <div className="text-sm font-semibold text-white mt-0.5">$148,000 In Closed Revenue</div>
                <div className="text-xs text-mist/70 mt-1">Zero Manual Cold Dialing Required</div>
              </div>
            </div>

            <div className="group rounded-2xl border border-white/10 bg-panel/70 p-3 hover:border-lime/40 transition-all shadow-lg hover:shadow-lime/5">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/5 bg-ink">
                <Image
                  src="/images/client success/5.webp"
                  alt="High volume appointment qualification pipeline"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 300px"
                />
              </div>
              <div className="mt-3 px-2">
                <div className="text-xs font-mono text-lime font-bold">SAAS ENTERPRISE</div>
                <div className="text-sm font-semibold text-white mt-0.5">4.3x Pipeline Expansion</div>
                <div className="text-xs text-mist/70 mt-1">Automated Two-Way Scheduling</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Internal SEO Interlink Banner */}
      <section className="py-12 bg-ink border-t border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-lime/30 bg-panel/70 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-lime font-bold">
                COMPATIBLE SERVICE
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white mt-1">
                Pair With Our Performance Meta Ads Agency Service
              </h3>
              <p className="text-sm text-mist mt-2 max-w-2xl">
                Drive high-intent executive traffic into your automated appointment setting engine with our broad Meta creative buying machine.
              </p>
            </div>
            <Link
              href="/meta-ads-agency"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-lime text-ink hover:brightness-110 transition-all shrink-0 shadow-[0_0_20px_rgba(201,242,107,0.3)]"
            >
              <span>Explore Meta Ads Agency</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Speed-to-Lead & Qualification Blueprints */}
      <section className="py-16 sm:py-20 bg-ink border-t border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-lime font-bold">
                AUTOMATION & CLOSING BLUEPRINTS
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white mt-1.5 tracking-tight">
                Recommended Qualification & Speed-to-Lead Guides
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-mono text-mist hover:text-lime transition-colors shrink-0"
            >
              <span>Explore All Guides</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Link
              href="/blog/ai-whatsapp-lead-nurture-pipeline-high-ticket"
              className="group flex flex-col justify-between rounded-2xl border border-line bg-panel p-6 transition-all duration-300 hover:border-lime/40 hover:bg-elevated hover:-translate-y-1"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-lime font-semibold">
                  Speed-To-Lead Architecture
                </span>
                <h3 className="text-base font-bold font-heading text-white mt-2 group-hover:text-lime transition-colors leading-snug">
                  Automated WhatsApp Nurture & Sub-60s Follow-Up
                </h3>
                <p className="text-xs text-mist mt-2 leading-relaxed line-clamp-3">
                  Why 98% open rates on WhatsApp outperform email follow-up and how automated touchpoints guarantee 85%+ show-up rates.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-line/40 flex items-center justify-between text-xs font-mono text-lime">
                <span>Read Protocol</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              href="/blog/automated-lead-qualification-system-high-ticket"
              className="group flex flex-col justify-between rounded-2xl border border-line bg-panel p-6 transition-all duration-300 hover:border-lime/40 hover:bg-elevated hover:-translate-y-1"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-lime font-semibold">
                  Lead Filtration
                </span>
                <h3 className="text-base font-bold font-heading text-white mt-2 group-hover:text-lime transition-colors leading-snug">
                  Automated Filters to Eliminate Unqualified Sales Calls
                </h3>
                <p className="text-xs text-mist mt-2 leading-relaxed line-clamp-3">
                  The exact conditional logic questions, deposit mechanisms, and pre-call sequences that protect your sales closers.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-line/40 flex items-center justify-between text-xs font-mono text-lime">
                <span>Read Blueprint</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              href="/blog/high-ticket-sales-training-framework"
              className="group flex flex-col justify-between rounded-2xl border border-line bg-panel p-6 transition-all duration-300 hover:border-lime/40 hover:bg-elevated hover:-translate-y-1"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-lime font-semibold">
                  Sales Conversion
                </span>
                <h3 className="text-base font-bold font-heading text-white mt-2 group-hover:text-lime transition-colors leading-snug">
                  The Closer & Qualification Framework That Doubles Win Rates
                </h3>
                <p className="text-xs text-mist mt-2 leading-relaxed line-clamp-3">
                  Discover the pre-call indoctrination architecture and objection handling matrix that turns booked calls into closed revenue.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-line/40 flex items-center justify-between text-xs font-mono text-lime">
                <span>Read Framework</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      <DeepDive content={appointmentSettingDeepDive} />

      {/* Quote section (facts from the FAQ on this page) */}
      <section id="quote" className="py-16 sm:py-20 bg-ink border-t border-line scroll-mt-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight">B2B Appointment Setting Quote: What Sets the Price</h2>
          <p className="mt-4 text-slate-300 leading-relaxed max-w-3xl">
            There is no public price list, because every engagement is quoted on four things. Bring these to a free strategy call and you get a quote for your offer.
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-left text-sm">
              <thead className="bg-panel text-white border-b border-line">
                <tr>
                  <th scope="col" className="p-4 font-semibold">What we ask</th>
                  <th scope="col" className="p-4 font-semibold text-lime">Why it changes the quote</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {quoteInputs.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row" className="p-4 font-medium text-white">{r[0]}</th>
                    <td className="p-4 text-slate-300">{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-slate-300 leading-relaxed max-w-3xl">
            For scale: published campaigns have booked appointments from $4.81 to $45 each. Work out what a booked call is worth to you with the <Link href="/tools/cost-per-booked-call-calculator" className="text-lime hover:underline">cost per booked call calculator</Link>, or compare <Link href="/compare/pay-per-lead-vs-pay-per-appointment" className="text-lime hover:underline">pay per lead with pay per appointment</Link> first.
          </p>
          <div className="mt-8">
            <Button href={site.bookCallUrl} variant="primary" size="lg">Get Your Quote on a Free Call</Button>
          </div>
        </div>
      </section>

      <AnswerSection content={answerContent["/appointment-setting"]} />
      {/* FAQ Section */}
      <section className="py-16 sm:py-24 bg-ink border-t border-line">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-lime mb-3">
              <HelpCircle className="w-4 h-4 text-lime" />
              <span>Questions & Answers</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight">
              Frequently Asked Questions About Appointment Setting
            </h2>
            <p className="mt-3 text-base text-mist">
              Insights into our speed-to-lead automation, qualification surveys, and calendar integration.
            </p>
          </div>

          <div className="space-y-4">
            {appointmentFaqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-2xl border border-line bg-panel p-6 sm:p-7 transition-colors hover:border-lime/40"
              >
                <h3 className="text-lg font-bold font-heading text-white mb-2.5">
                  {faq.q}
                </h3>
                <p className="text-sm sm:text-base text-mist leading-relaxed font-normal">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <LinkGroups
        id="by-industry"
        eyebrow="By industry"
        title="Appointment setting tuned to your industry"
        groups={[{ title: "Appointment setting by industry", links: appointmentSettingIndustryLinks }, { title: "Lead generation by industry", links: industryPages.slice(0, 8).map((p) => ({ href: `/for/${p.slug}`, label: p.label })) }]}
      />
      <FurtherReading
        title="Appointment setting and qualification guides"
        slugs={["b2b-appointment-setting-vs-in-house-sdr-teams", "ai-whatsapp-lead-nurture-pipeline-high-ticket", "automated-lead-qualification-system-high-ticket", "speed-to-lead-statistics-response-time"]}
      />
      <CTABanner
        eyebrow="Done-For-You Appointment Setting Installation"
        title={
          <>
            Ready to install a sub-5-minute{" "}
            <em className="font-semibold not-italic text-lime">appointment setting engine into your business?</em>
          </>
        }
      />

      <Footer />
    </main>
  );
}
