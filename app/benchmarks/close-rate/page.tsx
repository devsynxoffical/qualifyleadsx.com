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

export const metadata: Metadata = {
  title: "Close Rate Benchmarks 2026: 24 to 31% on Qualified Calls",
  description:
    "Sales close rate benchmarks for 2026: qualified calls close at 24 to 31%, unvetted bookings at 9 to 14%. See the table by offer price and compare yours.",
  alternates: {
    canonical: `${site.url}/benchmarks/close-rate`,
  },
  openGraph: {
    images: [defaultOgImage],
    title: "Close Rate Benchmarks 2026: 24 to 31% on Qualified Calls",
    description:
      "Sales close rate benchmarks for 2026: qualified calls close at 24 to 31%, unvetted bookings at 9 to 14%. See the table by offer price and compare yours.",
    url: `${site.url}/benchmarks/close-rate`,
    siteName: site.name,
    type: "article",
  },
};

const closeRateData = [
  { tier: "$3,000 to $5,000", coldLead: "12% to 16%", setterQualified: "28% to 36%", topPerformer: "42%" },
  { tier: "$5,000 to $10,000", coldLead: "9% to 14%", setterQualified: "24% to 31%", topPerformer: "38%" },
  { tier: "$10,000 to $25,000", coldLead: "6% to 10%", setterQualified: "19% to 26%", topPerformer: "32%" },
  { tier: "$25,000+ Enterprise", coldLead: "4% to 7%", setterQualified: "15% to 22%", topPerformer: "28%" },
];

const goodCloseRate = [
  ["$3,000 to $5,000", "Under 28%", "28% to 36%", "About 42%"],
  ["$5,000 to $10,000", "Under 24%", "24% to 31%", "About 38%"],
  ["$10,000 to $25,000", "Under 19%", "19% to 26%", "About 32%"],
  ["$25,000 and above", "Under 15%", "15% to 22%", "About 28%"],
];

const faqs = [
  {
    q: "Is close rate the same as win rate?",
    a: "Not quite. Close rate is deals closed divided by sales calls attended. Win rate is deals won divided by all opportunities that reached a decision, and is used more in longer B2B sales with proposals. Lead to close ratio divides deals by all leads, so it is always the lowest of the three.",
  },
  {
    q: "How do you calculate close rate?",
    a: "Close rate is deals closed divided by sales calls attended, multiplied by 100. Count only calls that took place, so no-shows are measured separately as show rate. Example from a published campaign: 247 paying clients from 303 attended appointments is a close rate of about 82%.",
  },
  {
    q: "What is the average close rate for sales calls?",
    a: "In our 2026 benchmarks the average close rate depends on price and on how the call was booked. Setter-qualified calls close at 28% to 36% on $3,000 to $5,000 offers and 15% to 22% on offers above $25,000. Unvetted bookings close at 12% to 16% and 4% to 7% on the same tiers.",
  },
  {
    q: "What is a good close rate for high-ticket sales calls?",
    a: "On pre-qualified sales calls (where budget, decision-maker status, and timeline are verified by a setter), a healthy closing rate is 22% to 28%. When taking unvetted calendar bookings, close rates drop below 10-12% due to unqualified prospects and no-shows.",
  },
  {
    q: "How does pre-call qualification increase closing percentages?",
    a: "Setter qualification filters out uncapitalized leads before they touch the closer's calendar and delivers targeted pre-call assets (VSL, case studies, proof decks). Prospects enter the call already sold on the mechanism.",
  },
  {
    q: "How many sales calls does a high-ticket closer need to take per day?",
    a: "Full-time closers perform best at 3 to 5 qualified 45-minute calls per day (15 to 25 calls/week). Exceeding 5 calls leads to decision fatigue, diminished empathy, and reduced closing conversion.",
  },
  {
    q: "What is the single biggest cause of low high-ticket close rates?",
    a: "The number one cause is selling on the first call to someone who has never consumed your proof content. Requiring prospects to watch a 10-minute VSL before booking increases close rates by up to 12 percentage points.",
  },
  {
    q: "What close rates do published campaigns show?",
    a: "Two published examples: a New York med spa turned 303 attended appointments into 247 paying clients (about 82% of those who showed), and a New Jersey HVAC company turned 140 booked appointments into 12 installs worth $38,400. Close rate depends heavily on the offer, price and how the call is run.",
  },
];

export default function HighTicketCloseRatePage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dataset",
        "@id": `${site.url}/benchmarks/close-rate#dataset`,
        name: "High Ticket Sales Close Rate Benchmarks 2026",
        description:
          "Empirical study comparing cold calendar leads versus setter-qualified discovery calls across multiple deal sizes from $3K to $25K+.",
        creator: {
          "@type": "Organization",
          name: site.name,
          url: site.url,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/benchmarks/close-rate#faq`,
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
          { name: "Close Rate", url: "/benchmarks/close-rate" },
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
              Sales Performance Analytics
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-paper mt-3 mb-6">
              Close Rate Benchmarks for High-Ticket Sales (2026)
            </h1>
            <PageByline path={"/benchmarks/close-rate"} className="mb-6" />

            {/* AEO Direct Answer */}
            <div className="p-5 rounded-xl border border-lime/30 bg-lime/[0.04] mb-8">
              <span className="text-xs font-mono text-lime uppercase tracking-wider block mb-1">
                Quick answer
              </span>
              <p className="text-base sm:text-lg text-paper leading-relaxed">
                The <strong>average high-ticket close rate for setter-qualified calls is 24% to 31%</strong> on offers between $3,000 and $10,000. In contrast, unvetted calendar bookings close at only 9% to 14%. Pre-call qualification and VSL homework double closing efficiency and save over 15 hours of closer time weekly.
              </p>
            </div>

            <p className="mt-6 text-sm text-fog leading-relaxed">
              To see what a close rate is worth, compare lifetime value with acquisition cost in the <Link href="/tools/ltv-cac-calculator" className="text-lime underline-offset-2 hover:underline">LTV to CAC ratio calculator</Link>.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/outsourced-sales-closers"
                className="bg-lime text-ink font-semibold px-6 py-3 rounded-lg hover:bg-lime/90 transition"
              >
                Hire Vetted Sales Closers
              </Link>
              <Link
                href="/tools/cost-per-booked-call-calculator"
                className="border border-line hover:border-paper/40 px-6 py-3 rounded-lg text-paper transition"
              >
                Model Close Rate Economics →
              </Link>
            </div>
          </div>
        </section>

        {/* Benchmarks Table */}
        <section className="py-16 border-b border-line">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-paper mb-6">
              Close Rates by Offer Tier: Cold vs Setter-Qualified
            </h2>
            <div className="overflow-x-auto border border-line rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-paper/5 text-paper border-b border-line">
                  <tr>
                    <th className="p-4 font-semibold">Offer Price Tier</th>
                    <th className="p-4 font-semibold">Unvetted Cold Leads</th>
                    <th className="p-4 font-semibold text-lime">Setter-Qualified Calls</th>
                    <th className="p-4 font-semibold">Top Decile Closers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {closeRateData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-paper/[0.02] transition">
                      <td className="p-4 font-medium text-paper">{row.tier}</td>
                      <td className="p-4 text-fog font-mono">{row.coldLead}</td>
                      <td className="p-4 text-lime font-mono font-bold">{row.setterQualified}</td>
                      <td className="p-4 text-paper font-mono">{row.topPerformer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* How to calculate */}
        <section className="py-16 border-b border-line">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-paper mb-4">How to Calculate Your Close Rate</h2>
            <p className="text-slate-300 leading-relaxed max-w-3xl">
              Close rate is the share of attended sales calls that end in a paid deal. Divide deals closed by calls attended and multiply by 100. Leave no-shows out of the count: they belong to <Link href="/benchmarks/show-rate" className="text-lime underline-offset-2 hover:underline">show rate</Link>, which is measured on its own.
            </p>
            <div className="mt-6 rounded-xl border border-line bg-paper/[0.03] p-5 font-mono text-sm sm:text-base text-paper">
              Close rate = (deals closed / sales calls attended) x 100
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-line bg-paper/[0.02] p-5">
                <h3 className="font-semibold text-paper">Worked example</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  A published New York med spa campaign turned 303 attended appointments into 247 paying clients. 247 divided by 303 is a close rate of about 82%.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-paper/[0.02] p-5">
                <h3 className="font-semibold text-paper">Compare like with like</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Find your offer price in the table above, then read across. A 12% close rate is normal for unvetted bookings on a $5,000 offer and low for setter-qualified calls.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-paper/[0.02] p-5">
                <h3 className="font-semibold text-paper">Track it with show rate</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Booked calls x show rate x close rate gives deals. Model the full chain in the <Link href="/tools/show-rate-calculator" className="text-lime underline-offset-2 hover:underline">show rate calculator</Link> and the <Link href="/tools/lead-conversion-rate-calculator" className="text-lime underline-offset-2 hover:underline">lead conversion rate calculator</Link>.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 border-b border-line">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-paper mb-4">What Is a Good Close Rate for Sales?</h2>
            <p className="text-slate-300 leading-relaxed max-w-3xl">
              A good close rate depends on the price of the offer and on whether the call was qualified first. Use the table to judge your own number: find your price tier, then see which band your close rate falls in. The bands come from the benchmark table above.
            </p>
            <div className="mt-6 overflow-x-auto border border-line rounded-xl">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead className="bg-paper/5 text-paper border-b border-line">
                  <tr>
                    <th scope="col" className="p-4 font-semibold">Offer price</th>
                    <th scope="col" className="p-4 font-semibold">Needs work</th>
                    <th scope="col" className="p-4 font-semibold text-lime">Good</th>
                    <th scope="col" className="p-4 font-semibold">Excellent</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {goodCloseRate.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row" className="p-4 font-medium text-paper">{r[0]}</th>
                      <td className="p-4 text-fog font-mono">{r[1]}</td>
                      <td className="p-4 text-lime font-mono font-bold">{r[2]}</td>
                      <td className="p-4 text-paper font-mono">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="mt-10 text-xl font-semibold text-paper">Close rate, win rate and lead to close ratio</h3>
            <ul className="mt-4 space-y-3 text-slate-300 leading-relaxed max-w-3xl">
              <li><strong className="text-paper">Close rate:</strong> deals closed divided by sales calls attended. This page measures it this way.</li>
              <li><strong className="text-paper">Win rate:</strong> deals won divided by all opportunities that reached a decision, won or lost. Common in longer B2B sales with proposals.</li>
              <li><strong className="text-paper">Lead to close ratio:</strong> deals closed divided by all leads. It is always lower than close rate, because it also counts leads who never booked or never showed.</li>
            </ul>
            <p className="mt-6 text-slate-300 leading-relaxed max-w-3xl">
              To raise the number, start before the call: see <Link href="/appointment-setting" className="text-lime underline-offset-2 hover:underline">appointment setting</Link> for how calls are qualified, <Link href="/outsourced-sales-closers" className="text-lime underline-offset-2 hover:underline">outsourced sales closers</Link> for who takes them, and the <Link href="/benchmarks/cost-per-booked-call" className="text-lime underline-offset-2 hover:underline">cost per booked call benchmarks</Link> for what each call costs.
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
