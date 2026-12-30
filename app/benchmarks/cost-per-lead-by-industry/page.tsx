import type { Metadata } from "next";
import { PageByline } from "@/components/seo/PageByline";
import Link from "next/link";
import { site, defaultOgImage } from "@/lib/site";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { CTABanner } from "@/components/ui/CTABanner";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { ProofStack } from "@/components/sections/ProofStack";
import { SortableTable } from "@/components/ui/SortableTable";

export const metadata: Metadata = {
  title: "Cost Per Lead by Industry (2026): $24 to $280 Benchmarks",
  description:
    "Average cost per lead by industry in 2026, from $24 for med spas to $280 for legal. Sort the table by CPL, booked call cost or CAC and compare yours.",
  alternates: {
    canonical: `${site.url}/benchmarks/cost-per-lead-by-industry`,
  },
  openGraph: {
    images: [defaultOgImage],
    title: "Cost Per Lead by Industry (2026): $24 to $280 Benchmarks",
    description:
      "Average cost per lead by industry in 2026, from $24 for med spas to $280 for legal. Sort the table by CPL, booked call cost or CAC and compare yours.",
    url: `${site.url}/benchmarks/cost-per-lead-by-industry`,
    siteName: site.name,
    type: "article",
  },
};

const cplData = [
  { industry: "B2B SaaS (Demo Requests)", cpl: "$85 to $190", bookedCall: "$240 to $480", targetCac: "$1,800 to $4,200" },
  { industry: "High-Ticket Coaching", cpl: "$32 to $68", bookedCall: "$140 to $260", targetCac: "$800 to $2,100" },
  { industry: "Executive Consulting", cpl: "$45 to $95", bookedCall: "$180 to $340", targetCac: "$1,200 to $3,500" },
  { industry: "Financial Advisors / Wealth Mgmt", cpl: "$90 to $210", bookedCall: "$280 to $550", targetCac: "$2,200 to $5,000" },
  { industry: "Med Spas & Aesthetics", cpl: "$24 to $52", bookedCall: "$65 to $135", targetCac: "$250 to $650" },
  { industry: "Real Estate Wholesaling & Investing", cpl: "$75 to $180", bookedCall: "$220 to $460", targetCac: "$2,500 to $6,000" },
  { industry: "Commercial B2B Services", cpl: "$60 to $140", bookedCall: "$210 to $390", targetCac: "$1,500 to $4,000" },
  { industry: "Legal & High-Stakes Litigation", cpl: "$110 to $280", bookedCall: "$320 to $680", targetCac: "$3,000 to $8,500" },
  { industry: "Solar & High-Ticket Renewable", cpl: "$45 to $95", bookedCall: "$130 to $240", targetCac: "$900 to $2,200" },
];

const cplColumns = [
  { key: "industry", label: "Industry", text: true },
  { key: "cpl", label: "Cost per lead (CPL)", accent: true },
  { key: "bookedCall", label: "Cost per booked call" },
  { key: "targetCac", label: "Healthy target CAC" },
];

const cplGroups = [
  ["Lower cost", "Med spas and aesthetics, high-ticket coaching", "$24 to $68"],
  ["Middle", "Executive consulting, solar, commercial B2B services", "$45 to $140"],
  ["Higher cost", "Real estate investing, B2B SaaS, financial advisors, legal", "$75 to $280"],
];

const faqs = [
  {
    q: "What is the average cost per lead?",
    a: "There is no single average cost per lead. In our 2026 benchmarks it runs from $24 to $280 depending on the industry: $24 to $68 for med spas and coaching, $45 to $140 for consulting, solar and commercial B2B services, and $75 to $280 for real estate investing, B2B SaaS, financial advisors and legal.",
  },
  {
    q: "What is the average cost per lead by industry?",
    a: "In our 2026 benchmarks the average cost per lead runs from $24 to $52 for med spas, $32 to $68 for high-ticket coaching, $45 to $95 for consulting and solar, $60 to $140 for commercial B2B services, $75 to $180 for real estate investing, $85 to $190 for B2B SaaS, $90 to $210 for financial advisors and $110 to $280 for legal.",
  },
  {
    q: "What is the average cost per lead for B2B SaaS?",
    a: "B2B SaaS demo requests cost $85 to $190 per lead in our 2026 benchmarks, with a cost per booked demo of $240 to $480 and a healthy target customer acquisition cost of $1,800 to $4,200. SaaS sits near the top of the table because the buyer is a narrow business audience.",
  },
  {
    q: "How do you calculate cost per lead?",
    a: "Cost per lead is ad spend divided by the number of leads in the same period. Example from a published campaign: $4,397 in ad spend produced 157 motivated home seller leads, which is $28 per lead. Count only real, contactable leads so the figure can be compared month to month.",
  },
  {
    q: "What is considered a good cost per lead (CPL) for high-ticket services?",
    a: "For high-ticket offers ($3,000 to $25,000), a healthy CPL ranges between $35 and $95 on Meta Ads. However, CPL alone is a vanity metric; the critical indicator is Cost Per Qualified Booked Call ($140 to $280).",
  },
  {
    q: "What is a good cost per lead for a med spa?",
    a: "In our 2026 benchmarks, med spas and aesthetics clinics have the lowest CPL of the industries we track: $24 to $52 per lead on Meta ads, $65 to $135 per booked consultation and a target customer acquisition cost of $250 to $650. Judge a med spa campaign on cost per booked and attended consultation, not cost per lead.",
  },
  {
    q: "Why do financial advising and legal have much higher CPLs?",
    a: "Finance and legal face strict regulatory compliance, Special Ad Category restrictions on Meta, and higher consumer scrutiny. However, high customer lifetime value ($10,000 to $50,000+) makes higher CPLs highly profitable.",
  },
  {
    q: "How can businesses lower their CPL on Meta Ads?",
    a: "The most effective levers are: direct-response video hooks calling out pain points, broad targeting with AI Advantage+, lead forms with dynamic friction questions, and interactive VSL funnels.",
  },
  {
    q: "What dataset are these 2026 CPL benchmarks derived from?",
    a: "These benchmarks are calculated from over $50,000,000 in direct client ad spend across 125+ client accounts managed by QualifiedLeadsX between 2024 and 2026.",
  },
  {
    q: "What cost per lead have published QualifiedLeadsX campaigns achieved?",
    a: "From campaigns we have published with the spend shown: kitchen remodeling and garage doors $5.10, final expense insurance $7.79 (2,440 leads), solar $10.32 (353 OTP-verified leads), luxury real estate $11.57, HVAC $23.09 (630 verified leads), mortgage $23.97 (823 Texas leads) and motivated home sellers $28 (157 leads in 7 days). Results vary by offer, market and budget.",
  },
];

export default function CplByIndustryPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dataset",
        "@id": `${site.url}/benchmarks/cost-per-lead-by-industry#dataset`,
        name: "Cost Per Lead by Industry 2026 High-Ticket Benchmarks",
        description:
          "Empirical benchmark data measuring average Cost Per Lead (CPL) and Cost Per Booked Call across 9 high-ticket service verticals based on $50M+ Meta ad spend.",
        creator: {
          "@type": "Organization",
          name: site.name,
          url: site.url,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/benchmarks/cost-per-lead-by-industry#faq`,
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
          { name: "Benchmarks", url: "/benchmarks" },
          { name: "CPL by Industry", url: "/benchmarks/cost-per-lead-by-industry" },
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
              $50M+ Ad Spend Empirical Study
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-paper mt-3 mb-6">
              Cost Per Lead by Industry 2026
            </h1>
            <PageByline path={"/benchmarks/cost-per-lead-by-industry"} className="mb-6" />

            {/* AEO Direct Answer */}
            <div className="p-5 rounded-xl border border-lime/30 bg-lime/[0.04] mb-8">
              <span className="text-xs font-mono text-lime uppercase tracking-wider block mb-1">
                Quick answer
              </span>
              <p className="text-base sm:text-lg text-paper leading-relaxed">
                In 2026, the <strong>average cost per lead (CPL) across high-ticket industries ranges from $24 to $280</strong>. Med spas experience the lowest CPL ($24 to $52), high-ticket coaching averages $32 to $68, B2B SaaS averages $85 to $190, and financial advisory averages $90 to $210 based on analysis of over $50M in Meta ad spend.
              </p>
            </div>

            <p className="mt-6 text-sm text-fog leading-relaxed">
              Cost per lead follows the price of reach: see the <Link href="/benchmarks/meta-ads-cpm" className="text-lime underline-offset-2 hover:underline">2026 Meta ads CPM benchmarks</Link>. Advisors can see how we qualify on investable assets on our <Link href="/for/financial-advisors" className="text-lime underline-offset-2 hover:underline">lead generation for financial advisors</Link> page.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/tools/cac-calculator"
                className="bg-lime text-ink font-semibold px-6 py-3 rounded-lg hover:bg-lime/90 transition"
              >
                Benchmark Your CAC Now
              </Link>
              <Link
                href="/benchmarks/cost-per-booked-call"
                className="border border-line hover:border-paper/40 px-6 py-3 rounded-lg text-paper transition"
              >
                Cost Per Booked Call Benchmarks →
              </Link>
            </div>
          </div>
        </section>

        {/* Data Table */}
        <section className="py-16 border-b border-line">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-paper mb-6">
              Average Cost Per Lead by Industry: 2026 Table
            </h2>
            <p className="text-sm text-slate-300 mb-4">Select a column heading to sort the table, for example from the lowest to the highest cost per lead.</p>
            <SortableTable columns={cplColumns} rows={cplData} caption="Cost per lead, cost per booked call and target CAC by industry, 2026" />
            <p className="mt-6 text-sm text-slate-300 leading-relaxed max-w-3xl">
              Cost per lead is ad spend divided by leads. Work out yours in the <Link href="/tools/cost-per-lead-calculator" className="text-lime underline-offset-2 hover:underline">cost per lead calculator</Link>, then check what each lead is worth with the <Link href="/tools/lead-conversion-rate-calculator" className="text-lime underline-offset-2 hover:underline">lead conversion rate calculator</Link>.
            </p>
          </div>
        </section>

        <section className="py-16 border-b border-line">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-paper mb-4">What Is the Average Cost Per Lead?</h2>
            <p className="text-slate-300 leading-relaxed max-w-3xl">
              There is no single average: in our 2026 benchmarks cost per lead runs from $24 to $280 depending on the industry. The industries fall into three groups, and the group tells you more than one blended figure would.
            </p>
            <div className="mt-6 overflow-x-auto border border-line rounded-xl">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead className="bg-paper/5 text-paper border-b border-line">
                  <tr>
                    <th scope="col" className="p-4 font-semibold">Group</th>
                    <th scope="col" className="p-4 font-semibold">Industries</th>
                    <th scope="col" className="p-4 font-semibold text-lime">Cost per lead</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {cplGroups.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row" className="p-4 font-medium text-paper">{r[0]}</th>
                      <td className="p-4 text-slate-300">{r[1]}</td>
                      <td className="p-4 text-lime font-mono font-bold">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="mt-10 text-xl font-semibold text-paper">Cost per lead for B2B SaaS</h3>
            <p className="mt-3 text-slate-300 leading-relaxed max-w-3xl">
              SaaS demo requests cost $85 to $190 per lead in these benchmarks, a booked demo costs $240 to $480 and a healthy customer acquisition cost is $1,800 to $4,200. The lead is expensive because the audience is a narrow set of business buyers, so judge the campaign on cost per customer, not cost per lead. See <Link href="/meta-ads-for-saas" className="text-lime underline-offset-2 hover:underline">Meta ads for SaaS</Link>, work out your own figure in the <Link href="/tools/cac-calculator" className="text-lime underline-offset-2 hover:underline">CAC calculator</Link>, and compare the two measures in <Link href="/blog/cost-per-acquisition-vs-cost-per-lead" className="text-lime underline-offset-2 hover:underline">cost per acquisition vs cost per lead</Link>.
            </p>
          </div>
        </section>

        <ProofStack variant="compact" />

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
