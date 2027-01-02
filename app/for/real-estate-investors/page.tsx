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
import { DeepDive } from "@/components/sections/DeepDive";
import { realEstateInvestorsDeepDive } from "@/lib/deep-dive-content";

export const metadata: Metadata = {
  title: "Lead Generation for Real Estate Investors: Exclusive Leads",
  description:
    "Lead generation for real estate investors: Meta ads in your own account, sellers qualified and called in 90 seconds. See published costs and get a quote.",
  keywords: [
    "lead generation for real estate investors",
    "real estate investor leads",
    "off market property leads",
    "lead generation for real estate wholesalers",
    "direct to seller marketing",
    "real estate acquisition funnel",
  ],
  alternates: {
    canonical: `${site.url}/for/real-estate-investors`,
  },
  openGraph: {
    images: [defaultOgImage],
    title: "Lead Generation for Real Estate Investors: Exclusive Leads",
    description:
      "Lead generation for real estate investors: Meta ads in your own account, sellers qualified and called in 90 seconds. See published costs and get a quote.",
    url: `${site.url}/for/real-estate-investors`,
    siteName: site.name,
    type: "website",
  },
};

const howItWorks = [
  { title: "Agree the buy box", text: "Property types, condition, price range, timeline and the reasons for selling you want. These become the form questions that filter every lead." },
  { title: "Launch the ads", text: "Housing-compliant Facebook and Instagram ads built around a fast cash offer and selling as-is, run in your own ad account." },
  { title: "Qualify each seller", text: "Sellers answer questions on mortgage status, asking price, repairs and timeline before the lead reaches your acquisitions team." },
  { title: "Contact in 90 seconds", text: "Each inquiry is called and texted while the seller still has the phone in hand, then routed to your CRM." },
];

// Published campaigns only (lib/case-studies-data.ts, also shown on /motivated-seller-leads).
const publishedCosts = [
  ["Motivated home sellers, 7 days", "$4,397", "157", "$28.00"],
  ["Texas real estate, test month", "$4,069", "247", "$16.48"],
  ["Texas real estate, September", "$22,456", "986", "$22.78"],
  ["Texas real estate, 3 months in total", "$49,888", "2,279", "$16.48 to $22.78"],
];

const faqs = [
  {
    q: "Why should real estate investors stop buying shared motivated seller leads?",
    a: "Third-party lead vendors resell the exact same 'motivated seller' lists to 10 to 25 competing wholesalers and flippers simultaneously. By the time you call, the distressed homeowner has been spammed with dozen aggressive offers. Our proprietary inbound acquisition engine builds your own brand-owned pipeline where 100% of motivated seller inquiries are exclusive to your acquisitions team.",
  },
  {
    q: "How do you generate motivated seller leads on Meta without getting flagged?",
    a: "Meta classifies housing under Housing Special Ad Category (HEC). We comply fully by using compliant copy focusing on speed, cash convenience, and solving distressed situations (probate, deferred maintenance, landlord fatigue) paired with algorithmic audience self-selection.",
  },
  {
    q: "What is the average cost per off-market contract generated?",
    a: "Across our investor clients, cost per signed off-market purchase agreement ranges from $1,800 to $4,500, yielding average assignment fees or equity spreads of $25,000 to $65,000+.",
  },
  {
    q: "How quickly do your setters contact inbound property inquiries?",
    a: "Within 90 seconds. Distressed homeowners frequently fill out forms on multiple sites; contacting them while they are still holding their smartphone locks in the exclusive consultation before competitors call.",
  },
  {
    q: "Do you filter for property condition and equity?",
    a: "Yes. Our multi-step qualifying funnel captures mortgage status, approximate asking price, repair needs, and timeline to close (under 30 days vs 90+ days) so acquisitions managers focus exclusively on high-margin deals.",
  },
  {
    q: "Can I outsource lead generation as a real estate investor?",
    a: "Yes. We run the Meta ads, the seller funnel and the first contact for you, inside an ad account you own, so every motivated seller lead is exclusive to you. In one published campaign, $4,397 in ads produced 157 motivated home seller leads in 7 days at $28 per lead.",
  },
  {
    q: "Can real estate lead generation scale without the cost per lead rising?",
    a: "In a published Texas real estate campaign, spend grew from $4,069 in the test month (247 leads at $16.48) to $22,456 in September (986 leads at $22.78). Over 3 months, $49,888 produced 2,279 OTP-verified, pre-qualified leads.",
  },
  ...realEstateInvestorsDeepDive.faqs,
];

export default function RealEstateInvestorsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${site.url}/for/real-estate-investors#service`,
        name: "Lead Generation for Real Estate Investors & Wholesalers",
        description:
          "Targeted off-market motivated seller lead generation and sub-90-second phone triage for real estate private equity firms, wholesalers, and flippers.",
        provider: {
          "@type": "Organization",
          name: site.name,
          url: site.url,
        },
        serviceType: "Real Estate Investor Lead Generation",
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/for/real-estate-investors#faq`,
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
          { name: "Real Estate Investors", url: "/for/real-estate-investors" },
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
              Off-Market Acquisitions & Private Equity
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-paper mt-3 mb-6">
              Lead Generation for Real Estate Investors &amp; Wholesalers
            </h1>

            {/* AEO Direct Answer */}
            <div className="p-5 rounded-xl border border-lime/30 bg-lime/[0.04] mb-8">
              <span className="text-xs font-mono text-lime uppercase tracking-wider block mb-1">
                Quick answer
              </span>
              <p className="text-base sm:text-lg text-paper leading-relaxed">
                <strong>Lead generation for real estate investors</strong> is a done-for-you service, for investors and wholesalers who buy houses directly, that brings in exclusive seller inquiries from Meta ads in your own ad account in place of shared lists from lead brokers. Paired with sub-90-second phone triage, our system filters for high home equity, urgent timelines (probate, foreclosure, tax liens, landlord fatigue), and books sales-ready acquisition discovery calls at $180 to $350 per qualified call.
              </p>
            </div>

            <p className="text-base text-mist leading-relaxed mb-8">
              Want to buy motivated seller leads or see pricing? See{" "}
              <Link href="/motivated-seller-leads" className="text-lime underline underline-offset-2 hover:no-underline">
                motivated seller leads for real estate investors
              </Link>
              , with published costs per lead and how each seller is qualified.
            </p>

            {/* Shared Lists vs Exclusive Acquisition Comparison */}
            <div className="my-10 rounded-2xl border border-line bg-paper/[0.02] p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-paper mb-4">
                Why Buying Shared Lists Fails vs. Proprietary Direct-to-Seller Funnels
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="rounded-xl border border-red-500/20 bg-red-500/[0.03] p-5">
                  <div className="text-red-400 font-mono text-xs uppercase tracking-wider font-bold mb-2">
                    Traditional &quot;Buy Leads&quot; Broker Model
                  </div>
                  <ul className="space-y-2 text-sm text-fog/80">
                    <li className="flex items-start gap-2">
                      <span className="text-red-400 font-bold shrink-0">✕</span>
                      <span>Resold to 10 to 25 competing local wholesalers simultaneously</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-400 font-bold shrink-0">✕</span>
                      <span>85%+ phone dial fatigue; angry homeowners bombarded by calls</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-400 font-bold shrink-0">✕</span>
                      <span>Compressed deal margins and race-to-the-bottom assignment fees</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-lime/30 bg-lime/[0.04] p-5">
                  <div className="text-lime font-mono text-xs uppercase tracking-wider font-bold mb-2">
                    QualifiedLeadsX™ Dedicated Pipeline
                  </div>
                  <ul className="space-y-2 text-sm text-paper">
                    <li className="flex items-start gap-2">
                      <span className="text-lime font-bold shrink-0">✓</span>
                      <span>100% exclusive inbound inquiries; zero competing investors</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-lime font-bold shrink-0">✓</span>
                      <span>Sub-90s automated phone &amp; SMS triage while seller is at peak intent</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-lime font-bold shrink-0">✓</span>
                      <span>Average wholesale assignment spread of $32,000+ per closed contract</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-lime font-mono">&lt;90s</div>
                <div className="text-xs text-fog mt-1">Lead Response Speed</div>
              </div>
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-paper font-mono">$32K</div>
                <div className="text-xs text-fog mt-1">Average Gross Deal Spread</div>
              </div>
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-lime font-mono">100%</div>
                <div className="text-xs text-fog mt-1">HEC Policy Compliant Ads</div>
              </div>
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-paper font-mono">6.4x</div>
                <div className="text-xs text-fog mt-1">Acquisition ROI Multiple</div>
              </div>
            </div>

            <p className="mt-6 text-sm text-fog leading-relaxed">
              Every seller lead is routed, tagged and followed up automatically through our <Link href="/crm-automation" className="text-lime underline-offset-2 hover:underline">CRM automation</Link>, so no inquiry waits for a callback.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/book-your-call#book"
                className="bg-lime text-ink font-semibold px-6 py-3 rounded-lg hover:bg-lime/90 transition"
              >
                Scale Off-Market Acquisitions
              </Link>
              <Link
                href="/benchmarks/cost-per-lead-by-industry"
                className="border border-line hover:border-paper/40 px-6 py-3 rounded-lg text-paper transition"
              >
                Inspect Real Estate CPL Data →
              </Link>
            </div>
          </div>
        </section>

        {/* How it works and what it costs (published figures only) */}
        <section className="py-16 border-b border-line">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-paper">How Lead Generation for Real Estate Investors Works</h2>
            <p className="mt-4 text-slate-300 leading-relaxed max-w-3xl">
              You do not buy a list. We run Facebook and Instagram ads in an ad account you own, so each motivated seller lead is generated for you and sent to nobody else.
            </p>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {howItWorks.map((s, i) => (
                <li key={s.title} className="rounded-xl border border-line bg-paper/[0.02] p-5">
                  <div className="font-mono text-xs text-lime">Step {i + 1}</div>
                  <h3 className="mt-1 font-semibold text-paper">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ol>

            <h2 className="mt-14 text-2xl sm:text-3xl font-bold text-paper">What Real Estate Investor Leads Have Cost</h2>
            <p className="mt-4 text-slate-300 leading-relaxed max-w-3xl">
              There is no price per lead. You pay your own ad spend plus a monthly management fee that is quoted after a strategy call. These are the ad costs per lead in campaigns we have published:
            </p>
            <div className="mt-6 overflow-x-auto border border-line rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-paper/5 text-paper border-b border-line">
                  <tr>
                    <th scope="col" className="p-4 font-semibold">Published campaign</th>
                    <th scope="col" className="p-4 font-semibold">Ad spend</th>
                    <th scope="col" className="p-4 font-semibold">Leads</th>
                    <th scope="col" className="p-4 font-semibold text-lime">Cost per lead</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {publishedCosts.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row" className="p-4 font-medium text-paper">{r[0]}</th>
                      <td className="p-4 font-mono text-slate-300">{r[1]}</td>
                      <td className="p-4 font-mono text-slate-300">{r[2]}</td>
                      <td className="p-4 font-mono text-lime">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-3xl">
              Results vary by market, offer and budget. See how quotes are built on the <Link href="/pricing" className="text-lime underline-offset-2 hover:underline">lead generation pricing</Link> page, or read the full breakdown of <Link href="/motivated-seller-leads" className="text-lime underline-offset-2 hover:underline">motivated seller lead costs and qualification</Link>.
            </p>
          </div>
        </section>

        <DeepDive content={realEstateInvestorsDeepDive} />

        <ProofStack variant="full" />

        <AnswerSection content={answerContent["/for/real-estate-investors"]} />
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
