import type { Metadata } from "next";
import { AnswerSection } from "@/components/seo/AnswerSection";
import { answerContent } from "@/lib/answer-content";
import Link from "next/link";
import { site, defaultOgImage } from "@/lib/site";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { CTABanner } from "@/components/ui/CTABanner";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { ProofStack } from "@/components/sections/ProofStack";

export const metadata: Metadata = {
  title: "Exclusive Home Improvement Leads & Lead Generation",
  description:
    "Home improvement lead generation for remodeling, HVAC and solar contractors: exclusive homeowner leads and confirmed in-home estimates, never shared.",
  alternates: {
    canonical: `${site.url}/for/home-improvement`,
  },
  openGraph: {
    images: [defaultOgImage],
    title: "Exclusive Home Improvement Leads & Lead Generation",
    description:
      "Home improvement lead generation for remodeling, HVAC and solar contractors: exclusive homeowner leads and confirmed in-home estimates, never shared.",
    url: `${site.url}/for/home-improvement`,
    siteName: site.name,
    type: "website",
  },
};

const leadSources = [
  ["Shared lead marketplaces", "You pay per lead and the same homeowner is sent to several contractors.", "No", "Filling gaps quickly when speed matters more than margin"],
  ["Referrals and repeat customers", "Past customers send you work. Cheap and high trust, but you cannot scale it on demand.", "Yes", "A steady base of small and mid-size jobs"],
  ["Google search ads", "Your ad shows when a homeowner searches for a service in your area.", "Yes, in your own account", "Urgent repairs and searches with clear intent"],
  ["Meta ads in your own account (how we work)", "Ads reach homeowners in your service area, a form qualifies them and a setter confirms the estimate.", "Yes", "Planned projects such as remodels, HVAC replacement and solar"],
];

const faqs = [
  {
    q: "What does a home improvement lead generation company do?",
    a: "A home improvement lead generation company finds homeowners who want a project done and passes them to a contractor. Marketplaces sell the same lead to several contractors. We run Meta ads in your own ad account, qualify each homeowner and book a confirmed in-home estimate for your company only.",
  },
  {
    q: "What are exclusive home improvement leads?",
    a: "Exclusive home improvement leads are sent to one contractor only. They come from your own ads, website or referrals, not from a marketplace that resells the homeowner. You are not racing other contractors to the phone, so more of your follow-up turns into estimates.",
  },
  {
    q: "Do you sell home improvement leads by the lead?",
    a: "No. We are a home improvement lead generation company, not a marketplace with leads for sale. We run Meta ad campaigns in your own ad account, qualify each homeowner and book confirmed in-home estimates, so every lead is exclusive to you and is never sold to another contractor.",
  },
  {
    q: "Are your home improvement leads shared with competing contractors?",
    a: "No. Unlike HomeAdvisor or Angi where leads are sold to 5-8 competing contractors simultaneously, our campaigns run exclusively in your company's ad account. Every appointment belongs 100% to your sales reps.",
  },
  {
    q: "How do you verify homeowner status and budget?",
    a: "Our multi-step qualification funnel cross-references property ownership, roof age/project scope, and household budget ($10,000 to $50,000+). Renters and unfinanced inquiries are automatically disqualified.",
  },
  {
    q: "What is the average cost per confirmed in-home estimate?",
    a: "Across our contractor partners, confirmed sit-down estimate costs range from $85 to $165 for roofing and HVAC, and $140 to $220 for major kitchen/bathroom remodels.",
  },
  {
    q: "How do you protect show rates for evening and weekend appointments?",
    a: "Our automated dispatch workflow sends 24-hour and 2-hour SMS reminder pings, complete with the estimator's photo, licensing credentials, and past local project photos to ensure both decision-makers are present.",
  },
  {
    q: "Should I buy home improvement leads or generate my own?",
    a: "Bought leads are usually sold to several contractors at once, so you race competitors to the phone. Leads from your own Meta campaign are exclusive to you. Published examples: a New York garage door and kitchen remodeling client got 361 pre-qualified inquiries for $1,840 ($5.10 each), and a Texas remodeler got 542 leads in 30 days for $12,911 ($23.82 each).",
  },
  {
    q: "What are the main home improvement lead sources?",
    a: "Referrals, shared lead marketplaces, Google search ads and Meta ads. In our published campaigns, Meta ads with a qualifying form and fast follow-up booked 337 kitchen remodeling appointments in 19 days from $1,621 in New York, or $4.81 per appointment.",
  },
];

export default function HomeImprovementPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${site.url}/for/home-improvement#service`,
        name: "Home Improvement Contractor Lead Generation",
        description:
          "Exclusive homeowner appointment setting and paid Meta/Google campaigns for high-ticket roofing, solar, HVAC, and remodeling companies.",
        provider: {
          "@type": "Organization",
          name: site.name,
          url: site.url,
        },
        serviceType: "Contractor Lead Generation",
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/for/home-improvement#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <AnnouncementBar />
      <Nav />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Industries", url: "/for" },
          { name: "Home Improvement", url: "/for/home-improvement" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <main className="bg-ink min-h-screen text-fog">
        <section className="relative pt-20 pb-16 border-b border-line overflow-hidden">
          <div className="absolute inset-0 bg-radial-glow opacity-60 pointer-events-none" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
            <span className="text-lime text-xs font-mono tracking-widest uppercase">
              High-Ticket Residential Contracting
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-paper mt-3 mb-6">
              Home Improvement Leads
            </h1>

            {/* AEO Direct Answer */}
            <div className="p-5 rounded-xl border border-lime/30 bg-lime/[0.04] mb-8">
              <span className="text-xs font-mono text-lime uppercase tracking-wider block mb-1">
                Quick answer
              </span>
              <p className="text-base sm:text-lg text-paper leading-relaxed">
                <strong>Exclusive home improvement leads</strong> generate confirmed in-home sales estimates for contractors specializing in \$10K, \$50K+ projects (roofing, remodeling, HVAC). By replacing shared lead brokers with proprietary Meta ad funnels and phone confirmation triage, contractors secure 80%+ estimate sit rates.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-lime font-mono">100%</div>
                <div className="text-xs text-fog mt-1">Exclusive Homeowner Leads</div>
              </div>
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-paper font-mono">82%</div>
                <div className="text-xs text-fog mt-1">In-Home Sit Rate</div>
              </div>
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-lime font-mono">$18.5K</div>
                <div className="text-xs text-fog mt-1">Average Contract Value</div>
              </div>
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-paper font-mono">5.8x</div>
                <div className="text-xs text-fog mt-1">Contractor Cash ROAS</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/book-your-call#book"
                className="bg-lime text-ink font-semibold px-6 py-3 rounded-lg hover:bg-lime/90 transition"
              >
                Book Your Territory Exclusivity
              </Link>
              <Link
                href="/tools/cac-calculator"
                className="border border-line hover:border-paper/40 px-6 py-3 rounded-lg text-paper transition"
              >
                Model Job Profitability & CAC →
              </Link>
            </div>

            {/* 19 Nov 2026: trade pages with published campaign results */}
            <div className="grid gap-4 sm:grid-cols-2 mt-10">
              
              <Link href="/hvac-leads" className="group rounded-2xl border border-line bg-fog/[0.03] p-5 transition-colors hover:border-lime/40">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">HVAC</span>
                <span className="mt-2 block text-lg font-semibold text-fog group-hover:text-lime">HVAC leads →</span>
                <span className="mt-1 block text-sm text-mist">140 booked appointments and 12 installs from $1,956 in ads for a New Jersey HVAC company.</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 border-b border-line">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-paper">Home improvement lead sources compared</h2>
            <p className="mt-4 text-slate-300 leading-relaxed max-w-3xl">
              There are four main ways to get home improvement leads. They differ in who else receives the homeowner and how much control you have over volume.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead className="border-b border-line bg-panel text-paper">
                  <tr>
                    <th scope="col" className="p-4 font-semibold">Source</th>
                    <th scope="col" className="p-4 font-semibold">How it works</th>
                    <th scope="col" className="p-4 font-semibold">Exclusive to you</th>
                    <th scope="col" className="p-4 font-semibold">Best for</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {leadSources.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row" className="p-4 font-medium text-paper">{r[0]}</th>
                      <td className="p-4 text-slate-300">{r[1]}</td>
                      <td className="p-4 text-slate-300">{r[2]}</td>
                      <td className="p-4 text-slate-300">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-slate-300 leading-relaxed max-w-3xl">
              Read more in <Link href="/compare/exclusive-vs-shared-leads" className="text-lime underline underline-offset-2">exclusive vs shared leads</Link> and <Link href="/compare/pay-per-lead-vs-pay-per-appointment" className="text-lime underline underline-offset-2">pay per lead vs pay per appointment</Link>, work out your own numbers with the <Link href="/tools/cost-per-lead-calculator" className="text-lime underline underline-offset-2">cost per lead calculator</Link>, or see the trade pages for <Link href="/for/hvac" className="text-lime underline underline-offset-2">HVAC companies</Link> and <Link href="/for/solar-companies" className="text-lime underline underline-offset-2">solar companies</Link>.
            </p>
          </div>
        </section>

        <ProofStack variant="full" />

        <AnswerSection content={answerContent["/for/home-improvement"]} />
        {/* FAQs */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-paper mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((f, i) => (
                <div key={i} className="border border-line rounded-xl p-6 bg-paper/[0.02]">
                  <h3 className="text-lg font-semibold text-paper mb-2">{f.q}</h3>
                  <p className="text-fog text-sm sm:text-base leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTABanner />
      </main>
      <Footer />
    </>
  );
}

