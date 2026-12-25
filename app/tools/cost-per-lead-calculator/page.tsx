"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { CTABanner } from "@/components/ui/CTABanner";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { PageByline } from "@/components/seo/PageByline";
import { AnswerSection } from "@/components/seo/AnswerSection";
import { answerContent } from "@/lib/answer-content";
import { site } from "@/lib/site";

/*
 * 30 Nov 2026: cost per lead calculator (new page). Formula, worked example and published
 * cost-per-lead figures only; no invented benchmarks.
 */
const PATH = "/tools/cost-per-lead-calculator";

const faqs = [
  {
    q: "How do you calculate cost per lead?",
    a: "Divide the total amount spent on a campaign by the number of leads it produced in the same period. If you spent $3,000 on ads and received 150 leads, your cost per lead is $3,000 divided by 150, or $20. Use the same date range for spend and leads, and count only real leads, not duplicates or test entries.",
  },
  {
    q: "What is a good cost per lead?",
    a: "A good cost per lead is one that still leaves profit after leads turn into clients. In published campaigns on this site, leads cost $7.79 for final expense insurance, $10.32 for solar, $23.09 for HVAC and $23.97 for mortgage. Compare your number with your own cost per client rather than another industry's average.",
  },
  {
    q: "What is the difference between cost per lead and cost per acquisition?",
    a: "Cost per lead divides spend by every lead, including people who never answer or buy. Cost per acquisition divides spend by paying clients only. A campaign can have a low cost per lead and a high cost per acquisition if few leads convert, so judge lead sources on what a client costs, not on cost per lead alone.",
  },
  {
    q: "Why do cheap leads sometimes cost more?",
    a: "Cheap leads often come from loose targeting, shared lead lists or forms with no qualifying questions, so fewer answer the phone or have budget. If only 2% of cheap leads buy and 10% of pricier leads buy, the pricier leads can produce clients for less. Track cost per booked call and cost per client alongside cost per lead.",
  },
  {
    q: "How can I lower my cost per lead?",
    a: "Test several ad angles and keep the winners, write a specific offer instead of a generic one, keep the form short but ask the questions that matter, and use broad targeting so the ad platform can find buyers. Then protect what you paid for each lead by contacting it within minutes; our system makes first contact in under 3 minutes.",
  },
  {
    q: "Should I include agency fees in cost per lead?",
    a: "Use ad spend only to judge the ads themselves, and include fees, tools and setter time when you work out what a client really costs. Many teams track both: media cost per lead for campaign decisions and fully loaded cost per client for budget decisions. Keep the same definition each month so trends are comparable.",
  },
];

function Field({ label, value, onChange, prefix }: { label: string; value: number; onChange: (n: number) => void; prefix?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-sm text-mist">{label}</span>
      <div className="flex items-center rounded-xl border border-line bg-ink px-4 py-3 focus-within:border-lime/60">
        {prefix ? <span className="mr-1 text-mist">{prefix}</span> : null}
        <input
          type="number"
          inputMode="decimal"
          min={0}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value)))}
          className="w-full bg-transparent font-mono text-lg text-fog outline-none"
        />
      </div>
    </label>
  );
}

const money = (n: number) => (Number.isFinite(n) && n > 0 ? `$${n.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 })}` : "n/a");
const pct = (n: number) => (Number.isFinite(n) && n > 0 ? `${n.toFixed(1)}%` : "n/a");

export default function CostPerLeadCalculatorPage() {
  const [spend, setSpend] = useState(3000);
  const [leads, setLeads] = useState(150);
  const [booked, setBooked] = useState(30);
  const [clients, setClients] = useState(6);

  const cpl = leads > 0 ? spend / leads : NaN;
  const cpa = booked > 0 ? spend / booked : NaN;
  const cac = clients > 0 ? spend / clients : NaN;
  const leadToCall = leads > 0 ? (booked / leads) * 100 : NaN;
  const leadToClient = leads > 0 ? (clients / leads) * 100 : NaN;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${site.url}${PATH}#app`,
        name: "Cost Per Lead Calculator",
        url: `${site.url}${PATH}`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "All",
        description: "Calculates cost per lead, cost per booked appointment and cost per client from ad spend, leads, booked calls and clients.",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        provider: { "@id": `${site.url}/#organization` },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}${PATH}#faq`,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <main id="main" className="min-h-screen bg-ink text-fog">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <BreadcrumbJsonLd
        items={[
          { name: "Tools", url: "/tools" },
          { name: "Cost Per Lead Calculator", url: PATH },
        ]}
      />
      <AnnouncementBar />
      <Nav />

      <section className="relative overflow-hidden bg-ink pb-12 pt-32 sm:pb-16 sm:pt-40">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-lime/10 blur-[140px]" />
        <div className="container-x relative z-10 mx-auto max-w-4xl text-center">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-lime">
            Free tool
          </p>
          <h1 className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-fog sm:text-5xl">
            Cost Per Lead Calculator <span className="text-gradient-lime">with Cost per Client</span>
          </h1>
          <PageByline path={PATH} className="mt-3 text-center" />
          <div className="short-answer mt-8 rounded-2xl border border-lime/30 bg-elevated/80 p-6 text-left backdrop-blur-md">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-lime">Quick answer</span>
            <h2 className="mt-1 text-lg font-bold text-fog">How do you calculate cost per lead?</h2>
            <p className="aeo-answer mt-2 font-sans text-sm leading-relaxed text-mist">
              Cost per lead (CPL) is total ad spend divided by the number of leads it produced in the same period. $3,000 in ads that brings 150 leads is a $20 cost per lead. Add booked calls and clients to see what an appointment and a paying client really cost.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/book-your-call#book" className="rounded-lg bg-lime px-6 py-3 font-semibold text-ink transition hover:bg-lime/90">
              Get a free strategy call
            </Link>
            <Link href="/tools" className="rounded-lg border border-line px-6 py-3 font-semibold text-fog transition hover:border-lime/40">
              All free tools
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-panel/30 py-12 sm:py-16">
        <div className="container-x max-w-5xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-5 rounded-2xl border border-line bg-ink/80 p-6 sm:p-8 lg:col-span-7">
              <h2 className="flex items-center gap-2 text-xl font-bold text-fog">
                <Calculator className="h-5 w-5 text-lime" /> Enter your campaign numbers
              </h2>
              <Field label="Ad spend for the period" prefix="$" value={spend} onChange={setSpend} />
              <Field label="Leads received" value={leads} onChange={setLeads} />
              <Field label="Booked calls or appointments" value={booked} onChange={setBooked} />
              <Field label="New paying clients" value={clients} onChange={setClients} />
            </div>
            <div className="rounded-2xl border border-lime/40 bg-elevated/70 p-6 backdrop-blur-md sm:p-8 lg:col-span-5" aria-live="polite">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-lime">Your results</span>
              <div className="mt-4">
                <span className="block font-mono text-xs uppercase text-mist">Cost per lead</span>
                <span className="font-mono text-4xl font-bold text-lime sm:text-5xl">{money(cpl)}</span>
              </div>
              <dl className="mt-6 space-y-3 border-t border-line/60 pt-5 text-sm">
                <div className="flex justify-between gap-4"><dt className="text-mist">Cost per booked appointment</dt><dd className="font-mono text-fog">{money(cpa)}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-mist">Cost per client</dt><dd className="font-mono text-fog">{money(cac)}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-mist">Lead to booked call rate</dt><dd className="font-mono text-fog">{pct(leadToCall)}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-mist">Lead to client rate</dt><dd className="font-mono text-fog">{pct(leadToClient)}</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16">
        <div className="container-x max-w-4xl">
          <h2 className="text-2xl font-bold text-fog sm:text-3xl">Cost per lead formula, with examples</h2>
          <p className="mt-4 leading-relaxed text-slate-300">
            One month with $3,000 in ad spend, 150 leads, 30 booked calls and 6 new clients:
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-line bg-panel text-fog">
                <tr>
                  <th scope="col" className="p-4 font-semibold">Metric</th>
                  <th scope="col" className="p-4 font-semibold text-lime">Formula</th>
                  <th scope="col" className="p-4 font-semibold">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {[
                  ["Cost per lead (CPL)", "Ad spend ÷ leads", "$3,000 ÷ 150 = $20"],
                  ["Cost per booked call", "Ad spend ÷ calls booked", "$3,000 ÷ 30 = $100"],
                  ["Cost per client (CPA)", "Ad spend ÷ new clients", "$3,000 ÷ 6 = $500"],
                  ["Lead to client rate", "New clients ÷ leads × 100", "6 ÷ 150 = 4%"],
                ].map((r) => (
                  <tr key={r[0]}>
                    <th scope="row" className="p-4 font-medium text-fog">{r[0]}</th>
                    <td className="p-4 font-mono text-lime">{r[1]}</td>
                    <td className="p-4 font-mono text-slate-300">{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 leading-relaxed text-slate-300">
            Compare your figure with the published <Link href="/benchmarks/cost-per-lead-by-industry" className="text-lime underline underline-offset-2">cost per lead by industry</Link>, add team and tool costs in the <Link href="/tools/cac-calculator" className="text-lime underline underline-offset-2">CAC calculator</Link>, and read why a cheaper lead is not always a cheaper client in <Link href="/compare/exclusive-vs-shared-leads" className="text-lime underline underline-offset-2">exclusive vs shared leads</Link>.
          </p>
        </div>
      </section>

      <AnswerSection content={answerContent[PATH]} />

      <section className="border-t border-line py-16">
        <div className="container-x max-w-3xl">
          <h2 className="text-2xl font-bold text-fog sm:text-3xl">Cost per lead calculator: FAQ</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-xl border border-line bg-panel p-6">
                <h3 className="text-lg font-semibold text-fog">{f.q}</h3>
                <p className="mt-2 leading-relaxed text-mist">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  );
}
