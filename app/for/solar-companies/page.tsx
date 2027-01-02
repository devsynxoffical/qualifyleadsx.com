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
import { solarDeepDive } from "@/lib/deep-dive-content";

export const metadata: Metadata = {
  title: "Solar Appointment Setting: Exclusive, Pre-Qualified Leads",
  description:
    "Exclusive, preset solar appointments with verified homeowners: 650+ credit, $150+ monthly electric bill, booked on your calendar. Book a strategy call.",
  alternates: {
    canonical: `${site.url}/for/solar-companies`,
  },
  openGraph: {
    images: [defaultOgImage],
    title: "Solar Appointment Setting: Exclusive, Pre-Qualified Leads",
    description:
      "Exclusive, preset solar appointments with verified homeowners: 650+ credit, $150+ monthly electric bill, booked on your calendar. Book a strategy call.",
    url: `${site.url}/for/solar-companies`,
    siteName: site.name,
    type: "website",
  },
};

const faqs = [
  {
    q: "How do you pre-qualify solar prospects before booking appointments?",
    a: "Every homeowner is screened on three mandatory criteria: single-family homeownership (verified via county records API), average electric bill exceeding $150/month, and estimated credit score of 650+ for PPA/loan financing approval.",
  },
  {
    q: "Do you use misleading 'Free Solar / Government Handout' ads?",
    a: "Never. Misleading bait ads attract low-income renters, ruin brand reputation, and produce 20% sit rates. We market truthful utility bill reduction, inflation hedges, and net metering savings to attract creditworthy, proud homeowners.",
  },
  {
    q: "What is your average appointment sit rate for solar sales reps?",
    a: "Our setter-confirmed sit rate averages 76% to 82%, supported by pre-appointment satellite roof layout photos and automated 2-hour dispatch confirmation calls.",
  },
  {
    q: "What is the typical cost per qualified solar sit?",
    a: "Depending on utility territory and net metering policy (NEM 3.0 vs 1-to-1 credit states), cost per qualified sit-down ranges from $120 to $220.",
  },
  {
    q: "How much do solar leads cost on Meta ads?",
    a: "In a published campaign for a solar company serving California and Texas, $3,642.68 in ads produced 353 OTP-verified leads in 5 days, about $10.32 per lead. Another solar client received 232 qualified homeowner leads in 15 days from about $6,000 in spend.",
  },
  {
    q: "What are preset solar appointments?",
    a: "A preset solar appointment is a consultation that has already been booked with a homeowner before it reaches your sales rep. The homeowner has answered the qualifying questions, agreed a day and time, and expects the call or visit. Your rep starts with a conversation, not a cold lead.",
  },
  {
    q: "What is the difference between exclusive and shared solar appointments?",
    a: "An exclusive solar appointment is booked for one company only. A shared appointment or lead is sold to several installers, who then race to reach the same homeowner. We run the ads in your own ad account for your company only, so every appointment we book is exclusive to you.",
  },
  {
    q: "Can I buy solar appointments in bulk?",
    a: "We do not sell appointments from a list. We run Meta ads in your own ad account, qualify each homeowner and book the consultation on your calendar. That way the appointment is exclusive and you keep the lead data. Book a strategy call for a quote for your territory.",
  },
  {
    q: "Do you offer guaranteed solar appointments?",
    a: "We do not promise a fixed number of appointments, because that depends on your market and ad budget. What we put in writing is a 90-day guarantee: if the agreed milestones are not met by day 90, there is no management fee until they are. Each appointment is booked only after checks on home ownership, electric bill and credit.",
  },
  ...solarDeepDive.faqs,
];

export default function SolarCompaniesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${site.url}/for/solar-companies#service`,
        name: "Residential Solar Appointment Setting",
        description:
          "Exclusive homeowner appointment generation for residential solar EPCs, dealers, and installation teams across tier-1 utility markets.",
        provider: {
          "@type": "Organization",
          name: site.name,
          url: site.url,
        },
        serviceType: "Solar Appointment Setting",
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/for/solar-companies#faq`,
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
          { name: "Solar Companies", url: "/for/solar-companies" },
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
              Residential Clean Energy Sales Infrastructure
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-paper mt-3 mb-6">
              Solar Appointment Setting
            </h1>

            {/* AEO Direct Answer */}
            <div className="p-5 rounded-xl border border-lime/30 bg-lime/[0.04] mb-8">
              <span className="text-xs font-mono text-lime uppercase tracking-wider block mb-1">
                Quick answer
              </span>
              <p className="text-base sm:text-lg text-paper leading-relaxed">
                <strong>Solar appointment setting</strong> pairs honest utility rate hedge advertising with strict qualification (credit 650+, electric bill \$150+/mo, single-family homeowner) before booking in-home or virtual consultations. This eliminates wasted rep drive-time and maintains sit rates above 78%.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-lime font-mono">79.4%</div>
                <div className="text-xs text-fog mt-1">Confirmed Sit Rate</div>
              </div>
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-paper font-mono">$150+/mo</div>
                <div className="text-xs text-fog mt-1">Min Electric Bill Filter</div>
              </div>
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-lime font-mono">650+</div>
                <div className="text-xs text-fog mt-1">Homeowner FICO Pre-Check</div>
              </div>
              <div className="border border-line rounded-lg p-4 bg-paper/5">
                <div className="text-2xl font-bold text-paper font-mono">100%</div>
                <div className="text-xs text-fog mt-1">Exclusive To Your Territory</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/book-your-call#book"
                className="bg-lime text-ink font-semibold px-6 py-3 rounded-lg hover:bg-lime/90 transition"
              >
                Scale Your Solar Sales Team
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

        <DeepDive content={solarDeepDive} />

        <section className="py-16 border-b border-line">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-paper">
              Exclusive, preset and shared solar appointments compared
            </h2>
            <p className="mt-4 text-slate-300 leading-relaxed max-w-3xl">
              Solar appointments are sold under several names. The differences that matter are who else receives the homeowner and how much has been checked before your rep shows up.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead className="border-b border-line bg-panel text-paper">
                  <tr>
                    <th scope="col" className="p-4 font-semibold">Type</th>
                    <th scope="col" className="p-4 font-semibold">What it means</th>
                    <th scope="col" className="p-4 font-semibold">Who else gets the homeowner</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {[
                    ["Shared solar lead", "Contact details sold to several installers. Nothing is booked.", "Several companies"],
                    ["Exclusive solar lead", "Contact details sent to one company. You still have to reach and book the homeowner.", "Nobody"],
                    ["Preset solar appointment", "A consultation already booked for a set day and time. Check whether it is exclusive and how it was qualified.", "Depends on the seller"],
                    ["Exclusive, pre-qualified appointment (how we work)", "Booked on your calendar after checks on home ownership, electric bill and credit, from ads in your own ad account.", "Nobody"],
                  ].map((r) => (
                    <tr key={r[0]}>
                      <th scope="row" className="p-4 font-medium text-paper">{r[0]}</th>
                      <td className="p-4 text-slate-300">{r[1]}</td>
                      <td className="p-4 text-slate-300">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-slate-300 leading-relaxed max-w-3xl">
              See the full comparison in <Link href="/compare/exclusive-vs-shared-leads" className="text-lime underline underline-offset-2">exclusive vs shared leads</Link>, how billing models differ in <Link href="/compare/pay-per-lead-vs-pay-per-appointment" className="text-lime underline underline-offset-2">pay per lead vs pay per appointment</Link>, and what a homeowner lead costs in our <Link href="/benchmarks/cost-per-lead-by-industry" className="text-lime underline underline-offset-2">cost per lead by industry</Link> benchmarks.
            </p>
          </div>
        </section>

        <ProofStack variant="full" />

        <AnswerSection content={answerContent["/for/solar-companies"]} />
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

