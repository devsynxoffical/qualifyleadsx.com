import type { Metadata } from "next";
import { AnswerSection } from "@/components/seo/AnswerSection";
import { answerContent } from "@/lib/answer-content";
import { ShortAnswer } from "@/components/seo/ShortAnswer";
import Image from "next/image";
import Link from "next/link";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { FurtherReading } from "@/components/sections/FurtherReading";
import { DeepDive } from "@/components/sections/DeepDive";
import { consultantsDeepDive } from "@/lib/deep-dive-content";
import { CTABanner } from "@/components/ui/CTABanner";
import { Button } from "@/components/ui/Button";
import { site, defaultOgImage } from "@/lib/site";
import { serviceExtras, webPageNode } from "@/lib/schema";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import {
  CheckCircle2,
  XCircle,
  Briefcase,
  TrendingUp,
  ShieldCheck,
  Building2,
  Sparkles,
  HelpCircle,
  BarChart3,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Lead Generation for Consultants: B2B Client Acquisition",
  description:
    "Lead generation for strategy, operations and management consultants: a predictable pipeline of vetted discovery calls with senior B2B decision-makers.",
  keywords: [
    "lead generation for consultants",
    "client acquisition for consultants",
    "b2b consulting lead generation",
    "sales pipeline for consultants",
    "consulting client acquisition funnel",
    "consulting business growth",
    "executive appointment setting",
  ],
  alternates: {
    canonical: "/for/consultants",
  },
  openGraph: {
    images: [defaultOgImage],
    title: "Lead Generation for Consultants: B2B Client Acquisition",
    description:
      "Lead generation for strategy, operations and management consultants: a predictable pipeline of vetted discovery calls with senior B2B decision-makers.",
    url: "/for/consultants",
    type: "website",
  },
};

const consultantChannels = [
  ["Referrals and repeat work", "Warm introductions that close easily", "You cannot turn the volume up when the pipeline is thin"],
  ["Outbound email and LinkedIn", "Direct reach to named decision makers", "Low reply rates; needs daily effort and careful targeting"],
  ["Content and search", "Inbound interest that builds over time", "Slow to start; months before it produces steady calls"],
  ["Paid ads with an application and booked calls", "Calls with vetted buyers on a schedule you control", "Needs ad spend, proof to show and fast follow-up"],
];

const consultantFaqs = [
  {
    q: "What is consultant lead generation?",
    a: "Consultant lead generation is the work of creating conversations with people who can approve a consulting engagement. The main channels are referrals, outbound email and LinkedIn, content and search, and paid ads with an application and booked calls. Most firms combine them so the pipeline does not depend on referrals alone.",
  },
  {
    q: "Can high-ticket corporate consulting really be sold via paid acquisition funnels?",
    a: "Yes. Enterprise executives, VP of Operations, and founders spend significant personal time on digital channels. By positioning your advisory framework with authoritative, data-backed VSLs, you pre-sell corporate buyers before they even speak with your team.",
  },
  {
    q: "How do you ensure discovery calls are booked with actual decision-makers and not junior researchers?",
    a: "Our multi-step qualification architecture explicitly screens for title, company headcount, annual revenue, and purchasing authority. Anyone lacking direct decision-making power is automatically filtered into alternative nurturing sequences.",
  },
  {
    q: "How does this compare to hiring a traditional B2B appointment-setting agency?",
    a: "Traditional SDR agencies rely on spamming thousands of unvetted cold emails from burn domains, damaging your corporate brand and booking defensive, unprimed calls. Our inbound system positions you as the recognized authority, so prospects apply to consult with you.",
  },
  {
    q: "What retainer or project size does this system best support?",
    a: "The QualifiedLeadsX™ consulting engine is engineered for advisory retainers and project engagements ranging from $10,000 to $100,000+.",
  },
  ...consultantsDeepDive.faqs,
];

export default function ConsultantsLandingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    ...serviceExtras("/for/consultants", "B2B consultants and advisory firms replacing referrals and cold outreach with inbound qualified pipeline."),
    name: "B2B Consulting Client Acquisition System",
    serviceType: "B2B Pipeline & Client Acquisition Funnels",
    description:
      "Automated client acquisition funnels and executive appointment booking for high-ticket consultants and advisory firms.",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: consultantFaqs.map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageNode({ path: "/for/consultants", name: jsonLd.name, description: jsonLd.description })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Industries", url: "/#different" },
          { name: "Consultants", url: "/for/consultants" },
        ]}
      />

      <AnnouncementBar />
      <Nav />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-44 sm:pb-28 overflow-hidden bg-ink">
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[550px] w-[850px] rounded-full bg-lime/10 blur-[150px]" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.2em] text-lime mb-6">
            <Building2 className="w-4 h-4 text-lime" />
            <span>Built For B2B & Advisory Consultants</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-heading tracking-tight text-fog max-w-4xl mx-auto leading-[1.1]">
            Client Acquisition for Consultants:{" "}
            <span className="text-gradient-lime font-extrabold">A Predictable Pipeline of Decision-Makers</span>
          </h1>
          <ShortAnswer>
            Consultants are hired on trust, so the system leads with proof, filters prospects with a short application and books only fit buyers. QualifiedLeadsX runs the Meta ads, funnel, qualification and booking. One consulting funnel sold 2,063 memberships, 183 bundle upsells and 30 done-for-you programs: $150,348 in five days.
          </ShortAnswer>

          <p className="mt-6 text-lg sm:text-2xl text-mist max-w-3xl mx-auto leading-relaxed">
            Break free from erratic referral cycles. We install a done-for-you client acquisition pipeline that books 20 to 40 vetted discovery meetings with C-level executives every month.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/book-your-call#book" variant="primary" size="xl">
              Book Executive Pipeline Strategy Call
            </Button>
            <Button href="/case-studies" variant="outline" size="xl">
              Explore Consultant Case Studies
            </Button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="rounded-2xl border border-line bg-panel/70 p-5 backdrop-blur-md">
              <div className="font-mono text-3xl sm:text-4xl font-bold text-lime">20 to 40</div>
              <div className="text-xs text-mist mt-1 uppercase font-mono">C-Level Calls / Mo</div>
            </div>
            <div className="rounded-2xl border border-line bg-panel/70 p-5 backdrop-blur-md">
              <div className="font-mono text-3xl sm:text-4xl font-bold text-fog">25 to 35%</div>
              <div className="text-xs text-mist mt-1 uppercase font-mono">Close Rate</div>
            </div>
            <div className="rounded-2xl border border-line bg-panel/70 p-5 backdrop-blur-md">
              <div className="font-mono text-3xl sm:text-4xl font-bold text-lime">$10K to $100K</div>
              <div className="text-xs text-mist mt-1 uppercase font-mono">Engagement Value</div>
            </div>
            <div className="rounded-2xl border border-line bg-panel/70 p-5 backdrop-blur-md">
              <div className="font-mono text-3xl sm:text-4xl font-bold text-fog">0 Cold Emails</div>
              <div className="text-xs text-mist mt-1 uppercase font-mono">100% Inbound Intent</div>
            </div>
          </div>

          {/* Enterprise Consulting Funnel Architecture Visual */}
          <div className="mt-14 relative mx-auto max-w-5xl rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 via-panel/60 to-transparent p-2 sm:p-4 shadow-[0_25px_70px_rgba(0,0,0,0.85)] backdrop-blur-xl text-left">
            <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="ml-2 text-xs font-mono text-mist/70 hidden sm:inline-block">b2b-enterprise-consulting-dossier.v2</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-lime font-semibold">
                <span className="w-2 h-2 rounded-full bg-lime animate-ping" />
                <span>C-LEVEL PIPELINE ACTIVE</span>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 relative aspect-[16/9] shadow-inner group">
              <Image
                src="/images2/showreel/shot_09_ad_telemetry.webp"
                alt="B2B consulting client acquisition telemetry and enterprise decision-maker pipeline"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                priority
                sizes="(max-width: 1024px) 100vw, 1100px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 bg-base/60 border-t border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-lime mb-3">
              Strategic Comparison
            </h2>
            <h3 className="text-3xl sm:text-5xl font-bold font-heading text-fog">
              The Referral Rollercoaster vs. An Enterprise Acquisition Funnel
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="rounded-3xl border border-rose/30 bg-panel/80 p-8 sm:p-10">
              <div className="flex items-center gap-3 text-rose font-mono text-sm uppercase tracking-wider font-bold mb-6">
                <XCircle className="w-5 h-5" />
                <span>The Traditional Consulting Trap</span>
              </div>
              <ul className="space-y-4 text-sm sm:text-base text-mist">
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose shrink-0 mt-0.5" />
                  <span>Relying 100% on word-of-mouth referrals with zero predictable control over pipeline.</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose shrink-0 mt-0.5" />
                  <span>Suffering 3-month dry spells between major advisory projects.</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose shrink-0 mt-0.5" />
                  <span>Pitching to junior managers who lack budget sign-off authority.</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose shrink-0 mt-0.5" />
                  <span>Giving away free consulting advice on 60-minute calls that never close.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border-2 border-lime/50 bg-panel p-8 sm:p-10 shadow-[0_0_60px_-15px_rgba(201,242,107,0.12)]">
              <div className="flex items-center gap-3 text-lime font-mono text-sm uppercase tracking-wider font-bold mb-6">
                <CheckCircle2 className="w-5 h-5" />
                <span>The QualifiedLeadsX™ Pipeline</span>
              </div>
              <ul className="space-y-4 text-sm sm:text-base text-fog">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-lime shrink-0 mt-0.5" />
                  <span>High-authority VSL framing your advisory thesis before prospects book.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-lime shrink-0 mt-0.5" />
                  <span>Rigorous qualification checking company size, budget, and decision rights.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-lime shrink-0 mt-0.5" />
                  <span>Executives show up informed, respectful, and prepared to pay premium fees.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-lime shrink-0 mt-0.5" />
                  <span>Predictable revenue scaling to $100K to $250K/month with absolute clarity.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Consulting Architecture */}
      <section className="py-20 bg-ink border-t border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-lime mb-3">
              Consulting Pipeline Components
            </h2>
            <h3 className="text-3xl sm:text-5xl font-bold font-heading text-fog">
              Engineered For High-Dollar Corporate Engagements
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-panel p-6 overflow-hidden group hover:border-lime/40 transition-all">
              <div className="relative aspect-video rounded-xl overflow-hidden border border-line/60 mb-5 bg-ink/90">
                <Image
                  src="/images2/showreel/shot_06_vsl_player.webp"
                  alt="Enterprise authority video presentation and whitepaper"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-2 text-[10px] font-mono text-lime font-bold px-2 py-0.5 rounded bg-ink/80 border border-lime/30">
                  AUTHORITY ASSET
                </span>
              </div>
              <BarChart3 className="w-7 h-7 text-lime mb-3" />
              <h4 className="text-xl font-bold text-fog mb-2">Authority VSL & Whitepaper</h4>
              <p className="text-sm text-mist leading-relaxed">
                We craft an executive-grade 12-minute strategic presentation that breaks down your proprietary corporate solution and financial impact.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-panel p-6 overflow-hidden group hover:border-lime/40 transition-all">
              <div className="relative aspect-video rounded-xl overflow-hidden border border-line/60 mb-5 bg-ink/90">
                <Image
                  src="/images2/showreel/shot_18_heimdall.webp"
                  alt="Enterprise lead screening gate"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-2 text-[10px] font-mono text-lime font-bold px-2 py-0.5 rounded bg-ink/80 border border-lime/30">
                  DECISION-MAKER GATE
                </span>
              </div>
              <ShieldCheck className="w-7 h-7 text-lime mb-3" />
              <h4 className="text-xl font-bold text-fog mb-2">Enterprise Lead Gate</h4>
              <p className="text-sm text-mist leading-relaxed">
                Filter applicants by annual turnover ($1M to $50M+), team size, and immediate readiness to deploy advisory budgets.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-panel p-6 overflow-hidden group hover:border-lime/40 transition-all">
              <div className="relative aspect-video rounded-xl overflow-hidden border border-line/60 mb-5 bg-ink/90">
                <Image
                  src="/images2/showreel/shot_17_meridian.webp"
                  alt="Pre-call proof dossier and CRM synchronization"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-2 text-[10px] font-mono text-lime font-bold px-2 py-0.5 rounded bg-ink/80 border border-lime/30">
                  PROOF DOSSIER
                </span>
              </div>
              <TrendingUp className="w-7 h-7 text-lime mb-3" />
              <h4 className="text-xl font-bold text-fog mb-2">Pre-Call Proof Dossier</h4>
              <p className="text-sm text-mist leading-relaxed">
                Automated multi-channel briefings sent via WhatsApp and email that educate stakeholders and compress the sales cycle from months to days.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Enterprise Consulting Pipeline Snapshot Gallery */}
      <section className="py-20 bg-base/40 border-t border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-lime font-bold">
              VERIFIED ENTERPRISE ENGAGEMENTS
            </span>
            <h3 className="mt-3 text-3xl sm:text-4xl font-bold font-heading text-fog">
              Real Advisory Pipelines. Measurable Enterprise Retainers.
            </h3>
            <p className="mt-3 text-base text-mist">
              Direct pipeline snapshots from management, operations, and financial consultants scaling with QualifiedLeadsX™.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group rounded-2xl border border-white/10 bg-panel/70 p-3 hover:border-lime/40 transition-all shadow-lg">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/5 bg-ink">
                <Image
                  src="/images/client success/15-1.webp"
                  alt="Enterprise consulting high ticket contract acquisition"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 300px"
                />
              </div>
              <div className="mt-3 px-2">
                <div className="text-xs font-mono text-lime font-bold">STRATEGY ADVISORY</div>
                <div className="text-sm font-semibold text-white mt-0.5">$180,000 Annual Retainer</div>
                <div className="text-xs text-mist/70 mt-1">Direct Enterprise Inbound Call</div>
              </div>
            </div>

            <div className="group rounded-2xl border border-white/10 bg-panel/70 p-3 hover:border-lime/40 transition-all shadow-lg">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/5 bg-ink">
                <Image
                  src="/images/client success/17.webp"
                  alt="Operations consulting pipeline booking confirmation"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 300px"
                />
              </div>
              <div className="mt-3 px-2">
                <div className="text-xs font-mono text-lime font-bold">OPERATIONS CONSULTING</div>
                <div className="text-sm font-semibold text-white mt-0.5">28 C-Level Meetings / Mo</div>
                <div className="text-xs text-mist/70 mt-1">Screened for $5M+ Revenue</div>
              </div>
            </div>

            <div className="group rounded-2xl border border-white/10 bg-panel/70 p-3 hover:border-lime/40 transition-all shadow-lg">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/5 bg-ink">
                <Image
                  src="/images/client success/20.webp"
                  alt="B2B marketing consulting closed sales proof"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 300px"
                />
              </div>
              <div className="mt-3 px-2">
                <div className="text-xs font-mono text-lime font-bold">TECH CONSULTING</div>
                <div className="text-sm font-semibold text-white mt-0.5">34% Discovery Close Rate</div>
                <div className="text-xs text-mist/70 mt-1">Pre-Framed Methodology via VSL</div>
              </div>
            </div>

            <div className="group rounded-2xl border border-white/10 bg-panel/70 p-3 hover:border-lime/40 transition-all shadow-lg">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/5 bg-ink">
                <Image
                  src="/images/client success/12-1.webp"
                  alt="Corporate advisory high ticket client growth"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 300px"
                />
              </div>
              <div className="mt-3 px-2">
                <div className="text-xs font-mono text-lime font-bold">FINANCIAL ADVISORY</div>
                <div className="text-sm font-semibold text-white mt-0.5">5.1x ROI on Media Spend</div>
                <div className="text-xs text-mist/70 mt-1">Zero Cold Outreach Dependence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DeepDive content={consultantsDeepDive} />

      <section className="py-16 border-t border-line">
        <div className="container-x max-w-4xl">
          <h2 className="text-2xl font-bold text-fog sm:text-3xl">Consultant lead generation: four channels compared</h2>
          <p className="mt-4 leading-relaxed text-slate-300">
            Consulting lead generation means creating a steady flow of conversations with people who can approve an engagement. Most firms use a mix of four channels. The table shows what each gives you and where it falls short.
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-line bg-panel text-fog">
                <tr>
                  <th scope="col" className="p-4 font-semibold">Channel</th>
                  <th scope="col" className="p-4 font-semibold">What you get</th>
                  <th scope="col" className="p-4 font-semibold">Main limit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {consultantChannels.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row" className="p-4 font-medium text-fog">{r[0]}</th>
                    <td className="p-4 text-slate-300">{r[1]}</td>
                    <td className="p-4 text-slate-300">{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 leading-relaxed text-slate-300">
            We run the fourth channel. A published example is the <Link href="/case-studies/executive-consulting-150k" className="text-lime underline underline-offset-2">executive consulting funnel that collected $150,348 in five days</Link>. For budgeting, our benchmarks put executive consulting at $45 to $95 per lead: see <Link href="/benchmarks/cost-per-lead-by-industry" className="text-lime underline underline-offset-2">cost per lead by industry</Link>. If you only need the calls booked, read about <Link href="/b2b-appointment-setting" className="text-lime underline underline-offset-2">B2B appointment setting</Link>, and compare <Link href="/compare/done-for-you-vs-done-with-you-lead-generation" className="text-lime underline underline-offset-2">done for you and done with you lead generation</Link> before you choose.
          </p>
        </div>
      </section>

      <AnswerSection content={answerContent["/for/consultants"]} />
      {/* FAQ */}
      <section className="py-20 bg-base/50 border-t border-line">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-lime mb-3">
              <HelpCircle className="w-4 h-4 text-lime" />
              <span>Consultant FAQs</span>
            </div>
            <h3 className="text-3xl font-bold font-heading text-fog">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-4">
            {consultantFaqs.map((faq, i) => (
              <div key={i} className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
                <h4 className="text-lg font-semibold text-fog mb-2">{faq.q}</h4>
                <p className="text-sm sm:text-base text-mist leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FurtherReading
        title="Guides for B2B consultants"
        slugs={["cold-outreach-vs-paid-traffic-high-ticket-b2b", "b2b-client-acquisition-cost-cac-benchmarks-2026", "b2b-appointment-setting-vs-in-house-sdr-teams", "the-2026-vsl-funnel-blueprint-high-ticket-client-acquisition"]}
      />
      <CTABanner
        eyebrow="Consulting Growth Engine"
        title={
          <>
            Ready to secure enterprise retainers on demand?{" "}
            <em className="font-semibold not-italic text-lime">Book your consultation session.</em>
          </>
        }
      />

      <Footer />
    </main>
  );
}
