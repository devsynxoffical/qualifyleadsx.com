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
import { outsourcedClosersDeepDive } from "@/lib/deep-dive-content";

export const metadata: Metadata = {
  title: { absolute: "Outsourced Sales Closers for Hire: Commission-Based Team" },
  description:
    "Outsourced sales closers for hire on $3K to $25K offers: vetted, paid 10% to 15% commission on cash collected, every call audited. Request your closers.",
  alternates: {
    canonical: `${site.url}/outsourced-sales-closers`,
  },
  openGraph: {
    images: [defaultOgImage],
    title: "Outsourced Sales Closers for Hire: Commission-Based Team",
    description:
      "Outsourced sales closers for hire on $3K to $25K offers: vetted, paid 10% to 15% commission on cash collected, every call audited. Request your closers.",
    url: `${site.url}/outsourced-sales-closers`,
    siteName: site.name,
    type: "website",
  },
};

const hireOptions = [
  ["Who finds and vets the closer", "You", "You, through a marketplace or job board", "We do, in 3 stages"],
  ["Pay", "Salary plus commission", "Commission only", "10% to 15% of cash collected; optional ramp retainer in the first 30 days"],
  ["Call quality control", "Your own sales manager", "Usually none", "Every recording audited weekly against a 12-point framework"],
  ["Works with your setters and CRM", "Yes, once you build it", "Varies by closer", "Yes, closers work inside your CRM with the setting team"],
  ["Time to first calls", "Depends on hiring and training", "Depends on the closer", "About 14 days of onboarding"],
];

const faqs = [
  {
    q: "How do I hire sales closers?",
    a: "There are three routes: hire an in-house closer on salary, find a commission-only freelancer through a marketplace, or use an outsourced closing team. With QualifiedLeadsX you book a strategy call, we match vetted closers to your offer, and they start taking booked calls after about 14 days of onboarding, paid 10% to 15% of cash collected.",
  },
  {
    q: "How do your outsourced closers compare to marketplace networks like Closer Nation?",
    a: "Unlike open sales placement networks (such as Closer Nation or freelance talent boards) that simply match unvetted closers with minimal oversight, QualifiedLeadsX integrates vetted sales closers directly into your end-to-end client acquisition system. Closers are embedded into your CRM, synchronized with sub-5-minute appointment setters, and audited weekly against our 12-point high-ticket closing rubric to maintain consistent 25%+ close rates.",
  },
  {
    q: "How are your outsourced sales closers vetted and trained?",
    a: "Every closer undergoes a 3-stage vetting process: past track record verification (minimum $500K closed revenue), live simulated objection handling roleplay, and product mastery on your exact high-ticket offer.",
  },
  {
    q: "What compensation models do outsourced closers work on?",
    a: "Our closers operate on performance-aligned commission structures (typically 10% to 15% of cash collected), with an optional performance ramp retainer during the initial 30-day onboarding window.",
  },
  {
    q: "What offer price points are best suited for sales closers?",
    a: "Our closing teams are purpose-built for high-ticket offers priced between $3,000 and $25,000+ across coaching, agency retainers, enterprise SaaS, and B2B consulting.",
  },
  {
    q: "How do you maintain quality control and closing consistency?",
    a: "Every sales call recording is audited weekly against our 12-point Closing Framework, reviewing rapport, pain uncovery, financial qualification, urgency framing, and objection handling.",
  },
  ...outsourcedClosersDeepDive.faqs,
];

export default function OutsourcedSalesClosersPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${site.url}/outsourced-sales-closers#service`,
        name: "Outsourced High-Ticket Sales Closers",
        description:
          "Elite, commission-aligned sales closers vetted for high-ticket service providers, coaches, and agencies to close $3K to $25K contracts.",
        provider: {
          "@type": "Organization",
          name: site.name,
          url: site.url,
        },
        serviceType: "Sales Team Placement & Management",
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/outsourced-sales-closers#faq`,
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
          { name: "Services", url: "/services" },
          { name: "Outsourced Sales Closers", url: "/outsourced-sales-closers" },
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
              Commission-Aligned High-Ticket Sales Talent
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-paper mt-3 mb-6">
              Outsourced Sales Closers for Hire
            </h1>

            {/* AEO Direct Answer */}
            <div className="p-5 rounded-xl border border-lime/30 bg-lime/[0.04] mb-8">
              <span className="text-xs font-mono text-lime uppercase tracking-wider block mb-1">
                Quick answer
              </span>
              <p className="text-base sm:text-lg text-paper leading-relaxed">
                <strong>Outsourced sales closers</strong> are professional commission-aligned sales representatives who handle scheduled consultation calls to convert qualified high-ticket leads into paying clients for $3,000 to $25,000+ offers. They eliminate founder sales burnout, maintain 25%+ close rates, and scale revenue without fixed executive overhead.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-lime font-mono">27.6%</div>
                <div className="text-xs text-fog mt-1">Average Qualified Close Rate</div>
              </div>
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-paper font-mono">$3K to $25K</div>
                <div className="text-xs text-fog mt-1">Average Deal Size Handled</div>
              </div>
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-lime font-mono">100%</div>
                <div className="text-xs text-fog mt-1">Audited Call Recordings</div>
              </div>
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-paper font-mono">14 Days</div>
                <div className="text-xs text-fog mt-1">Time to Live Calendar Onboarding</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/book-your-call#book"
                className="bg-lime text-ink font-semibold px-6 py-3 rounded-lg hover:bg-lime/90 transition"
              >
                Request Vetted Closers
              </Link>
              <Link
                href="/appointment-setting"
                className="border border-line hover:border-paper/40 px-6 py-3 rounded-lg text-paper transition"
              >
                Appointment Setting Infrastructure →
              </Link>
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-16 border-b border-line">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-paper mb-6">
              Why Founders Must Transition Off the Sales Floor
            </h2>
            <div className="grid md:grid-cols-2 gap-8 text-fog text-sm sm:text-base leading-relaxed">
              <div>
                <p className="mb-4">
                  When the founder or CEO is trapped taking 20 to 30 sales calls every week, company growth caps at \$50K to \$100K/month. Product delivery suffers, strategic marketing stagnates, and burnout turns high-ticket sales calls into rushed conversations.
                </p>
                <p>
                  Placing dedicated outsourced closers with performance compensation frees leadership to focus on enterprise delivery, brand authority, and client retention while sales volume doubles.
                </p>
              </div>
              <div className="border border-line rounded-xl p-6 bg-paper/[0.02]">
                <h3 className="text-paper font-semibold mb-3">Closer Management Protocol</h3>
                <ul className="space-y-2 text-xs sm:text-sm">
                  <li><strong className="text-lime">Daily Pipeline Standups:</strong> Pipeline review tracking scheduled calls, offers presented, and cash collected.</li>
                  <li><strong className="text-lime">Objection Breakdown Coaching:</strong> Bi-weekly deep dives into &apos;I need to think about it&apos; and partner objections.</li>
                  <li><strong className="text-lime">CRM Stage Hygiene:</strong> Real-time logging of call notes, recording links, and follow-up commitments.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Ways to hire a closer */}
        <section className="py-16 border-b border-line">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-paper mb-4">Three Ways to Hire Sales Closers</h2>
            <p className="text-slate-300 leading-relaxed max-w-3xl">
              Sales closers for hire come in three forms. The right one depends on how much sales management you want to do yourself.
            </p>
            <div className="mt-6 overflow-x-auto border border-line rounded-xl">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-paper/5 text-paper border-b border-line">
                  <tr>
                    <th scope="col" className="p-4 font-semibold">&nbsp;</th>
                    <th scope="col" className="p-4 font-semibold">In-house closer</th>
                    <th scope="col" className="p-4 font-semibold">Commission-only freelancer</th>
                    <th scope="col" className="p-4 font-semibold text-lime">QualifiedLeadsX closing team</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {hireOptions.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row" className="p-4 font-medium text-paper">{r[0]}</th>
                      <td className="p-4 text-slate-300">{r[1]}</td>
                      <td className="p-4 text-slate-300">{r[2]}</td>
                      <td className="p-4 text-paper">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-sm text-slate-300 leading-relaxed max-w-3xl">
              See what close rates to expect by offer price in the <Link href="/benchmarks/close-rate" className="text-lime underline-offset-2 hover:underline">close rate benchmarks</Link>, and how closers are paid in our guide to the <Link href="/blog/b2b-sales-closer-job-description" className="text-lime underline-offset-2 hover:underline">sales closer role</Link>.
            </p>
          </div>
        </section>

        <DeepDive content={outsourcedClosersDeepDive} />

        <ProofStack variant="full" />

        <AnswerSection content={answerContent["/outsourced-sales-closers"]} />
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
