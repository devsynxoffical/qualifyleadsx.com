"use client";

import { useState } from "react";
import { PageByline } from "@/components/seo/PageByline";
import { AnswerSection } from "@/components/seo/AnswerSection";
import { answerContent } from "@/lib/answer-content";
import Link from "next/link";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { CTABanner } from "@/components/ui/CTABanner";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { site } from "@/lib/site";
import {
  DollarSign,
  Calculator,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import { ProofStack } from "@/components/sections/ProofStack";

export default function CacCalculatorPage() {
  const [adSpend, setAdSpend] = useState<number>(5000);
  const [toolCost, setToolCost] = useState<number>(500);
  const [teamCost, setTeamCost] = useState<number>(2000);
  const [customers, setCustomers] = useState<number>(8);
  const [offerPrice, setOfferPrice] = useState<number>(4500);

  const totalCost = adSpend + toolCost + teamCost;
  const blendedCac = customers > 0 ? Math.round(totalCost / customers) : 0;
  const mediaCac = customers > 0 ? Math.round(adSpend / customers) : 0;
  const totalRevenue = customers * offerPrice;
  const profit = totalRevenue - totalCost;
  const roas = adSpend > 0 ? (totalRevenue / adSpend).toFixed(2) : "0";
  const cacPercentage = offerPrice > 0 ? ((blendedCac / offerPrice) * 100).toFixed(1) : "0";

  const faqs = [
    {
      q: "What is customer acquisition cost (CAC)?",
      a: "Customer acquisition cost is the total amount you spend on sales and marketing divided by the number of new paying clients won in the same period. It tells you what one new client really costs, so you can check it against what that client pays you. Track it monthly and use the same cost definition every time.",
    },
    {
      q: "How do you calculate CAC?",
      a: "Add up ad spend, marketing tools, setter and closer costs and any agency fees for a period, then divide by the clients won in that period. Example: $5,000 in ads plus $500 in tools plus $2,000 in team costs is $7,500. If that won 8 clients, blended CAC is $7,500 divided by 8, or $938.",
    },
    {
      q: "What is the difference between media CAC and blended CAC?",
      a: "Media CAC divides ad spend only by new clients. Blended CAC divides every acquisition cost, including tools, setters, closers and fees, by new clients. Media CAC shows how efficient the ads are; blended CAC shows what a client really costs the business. Use blended CAC when you decide what you can afford to spend.",
    },
    {
      q: "What is a good CAC?",
      a: "A good CAC is one your client value pays back with profit to spare. Compare CAC with the gross profit from one client, not with another company's number. In one published campaign, a med spa spent $10,387 in ads and won 247 paying clients, a media CAC of about $42 per client.",
    },
    {
      q: "How can I lower customer acquisition cost?",
      a: "Most savings come after the lead arrives. Contact every lead within minutes, book qualified prospects straight into the calendar, send reminders so booked calls show up, and move budget to the ads that produce clients rather than cheap leads. Our appointment setting system averages an 88.3% call show-up rate.",
    },
    {
      q: "How do I work out blended CAC from ad spend and CRM data?",
      a: "Take two figures for the same period: total acquisition cost and clients won. Ad spend comes from your ad platform, team, tool and agency costs from your accounts, and clients won from the closed deals in your CRM. Enter them in this calculator and it returns blended CAC, media CAC, ROAS and profit per client. It does not connect to your ad account or CRM, so you type the totals in.",
    },
    {
      q: "How is CAC different from cost per lead?",
      a: "Cost per lead counts every form fill, including people who never answer or never buy. CAC counts only paying clients. A campaign can have a low cost per lead and a high CAC if few leads convert, so judge lead sources on CAC and cost per booked call, not cost per lead alone.",
    },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Customer Acquisition Cost (CAC) Calculator - QualifiedLeadsX",
        url: `${site.url}/tools/cac-calculator`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "All",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "FAQPage",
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
    <main id="main" className="min-h-screen bg-ink text-fog">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Tools", url: "/tools" },
          { name: "CAC Calculator", url: "/tools/cac-calculator" },
        ]}
      />
      <AnnouncementBar />
      <Nav />

      {/* Hero Header */}
      <section className="relative pt-32 pb-12 sm:pt-40 sm:pb-16 overflow-hidden bg-ink">
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-lime/10 blur-[140px]" />
        <div className="container-x relative z-10 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-1.5 mb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-lime font-bold">
              Interactive Financial Tool
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-fog leading-[1.1]">
            CAC Calculator:{" "}
            <span className="text-gradient-lime">Customer Acquisition Cost</span>
          </h1>
          <PageByline path="/tools/cac-calculator" className="mt-3 text-center" />

          <p className="mt-4 text-base sm:text-lg text-mist leading-relaxed font-sans max-w-2xl mx-auto">
            Calculate your true blended customer acquisition cost and evaluate front-end margins against verified industry benchmarks.
          </p>

          {/* Quick Answer Block (AEO Standard) */}
          <div className="mt-8 rounded-2xl border border-lime/30 bg-elevated/80 p-6 text-left backdrop-blur-md">
            <span className="font-mono text-xs uppercase tracking-wider text-lime font-bold">
              Quick answer
            </span>
            <h2 className="mt-1 text-lg font-bold text-fog">
              How do you calculate customer acquisition cost?
            </h2>
            <p className="aeo-answer mt-2 text-sm text-mist leading-relaxed font-sans">
              Customer acquisition cost (CAC) is total sales and marketing spend divided by the number of new clients it won in the same period. Blended CAC includes ad spend, tools and team costs; media CAC uses ad spend only. Example: $7,500 spent to win 8 clients is a blended CAC of $938.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Calculator Workspace */}
      <section className="py-12 sm:py-16 border-t border-line bg-panel/30">
        <div className="container-x max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Input Controls */}
            <div className="lg:col-span-7 space-y-6 rounded-2xl border border-line bg-ink/80 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-fog flex items-center gap-2">
                <Calculator className="h-5 w-5 text-lime" />
                Input Your Economics
              </h2>

              {/* Monthly Ad Spend */}
              <div>
                <div className="flex justify-between text-sm mb-2 font-mono">
                  <span className="text-mist">Monthly Ad Spend ($)</span>
                  <span className="text-lime font-bold">${adSpend.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="50000"
                  step="500"
                  value={adSpend}
                  onChange={(e) => setAdSpend(Number(e.target.value))}
                  className="w-full accent-lime cursor-pointer"
                />
              </div>

              {/* Offer Price */}
              <div>
                <div className="flex justify-between text-sm mb-2 font-mono">
                  <span className="text-mist">Core Offer Price ($)</span>
                  <span className="text-lime font-bold">${offerPrice.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="25000"
                  step="250"
                  value={offerPrice}
                  onChange={(e) => setOfferPrice(Number(e.target.value))}
                  className="w-full accent-lime cursor-pointer"
                />
              </div>

              {/* Customers Closed */}
              <div>
                <div className="flex justify-between text-sm mb-2 font-mono">
                  <span className="text-mist">New Customers Closed / Mo</span>
                  <span className="text-lime font-bold">{customers} clients</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="50"
                  step="1"
                  value={customers}
                  onChange={(e) => setCustomers(Number(e.target.value))}
                  className="w-full accent-lime cursor-pointer"
                />
              </div>

              {/* Sales Team & Commission Cost */}
              <div>
                <div className="flex justify-between text-sm mb-2 font-mono">
                  <span className="text-mist">Sales Team / Closer / Setter Cost ($)</span>
                  <span className="text-lime font-bold">${teamCost.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="15000"
                  step="250"
                  value={teamCost}
                  onChange={(e) => setTeamCost(Number(e.target.value))}
                  className="w-full accent-lime cursor-pointer"
                />
              </div>

              {/* Tooling & CRM Cost */}
              <div>
                <div className="flex justify-between text-sm mb-2 font-mono">
                  <span className="text-mist">Software & Tech Stack ($)</span>
                  <span className="text-lime font-bold">${toolCost.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="3000"
                  step="50"
                  value={toolCost}
                  onChange={(e) => setToolCost(Number(e.target.value))}
                  className="w-full accent-lime cursor-pointer"
                />
              </div>
            </div>

            {/* Live Calculation Output Card */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-lime/40 bg-elevated/70 p-6 sm:p-8 backdrop-blur-md">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-lime font-bold">
                  LIVE MODEL RESULTS
                </span>
                <div className="mt-4 mb-6">
                  <span className="text-xs text-mist uppercase font-mono block">
                    Fully-Loaded Blended CAC
                  </span>
                  <span className="font-mono text-4xl sm:text-5xl font-bold text-lime">
                    ${blendedCac.toLocaleString()}
                  </span>
                  <span className="text-xs text-dim block mt-1">
                    {cacPercentage}% of ${offerPrice.toLocaleString()} offer price
                  </span>
                </div>

                <div className="space-y-3.5 border-t border-line/60 pt-5 text-sm font-sans">
                  <div className="flex justify-between">
                    <span className="text-mist">Pure Media CAC (Ad Spend Only):</span>
                    <span className="font-mono font-bold text-fog">${mediaCac.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-mist">Total Monthly Gross Revenue:</span>
                    <span className="font-mono font-bold text-lime">${totalRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-mist">Estimated Front-End ROAS:</span>
                    <span className="font-mono font-bold text-fog">{roas}x</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-mist">Net Front-End Cash Profit:</span>
                    <span className="font-mono font-bold text-lime">${profit.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-line/60">
                <Link
                  href="/book-your-call#book"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-lime py-3 px-4 text-sm font-bold text-ink hover:bg-mint transition-colors"
                >
                  Audit My Acquisition System
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/benchmarks"
                  className="w-full text-center block text-xs text-mist hover:text-lime mt-3"
                >
                  View 2026 High-Ticket Benchmarks &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-line">
        <div className="container-x max-w-4xl">
          <h2 className="text-3xl font-bold text-fog">CAC formulas at a glance</h2>
          <p className="mt-4 text-slate-300 leading-relaxed">
            The examples use one month with $5,000 in ad spend, $500 in tools, $2,000 in team costs, 200 leads and 8 new clients.
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-left text-sm">
              <thead className="bg-panel text-fog border-b border-line">
                <tr>
                  <th scope="col" className="p-4 font-semibold">Metric</th>
                  <th scope="col" className="p-4 font-semibold text-lime">Formula</th>
                  <th scope="col" className="p-4 font-semibold">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {[
                  ["Media CAC", "Ad spend ÷ new clients", "$5,000 ÷ 8 = $625"],
                  ["Blended CAC", "All acquisition costs ÷ new clients", "$7,500 ÷ 8 = $938"],
                  ["Cost per lead", "Ad spend ÷ leads", "$5,000 ÷ 200 = $25"],
                  ["Lead conversion rate", "New clients ÷ leads × 100", "8 ÷ 200 = 4%"],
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
          <p className="mt-6 text-sm text-slate-300 leading-relaxed">
            Check the lead side with the <Link href="/tools/cost-per-lead-calculator" className="text-lime underline">cost per lead calculator</Link> and the <Link href="/tools/lead-conversion-rate-calculator" className="text-lime underline">lead conversion rate calculator</Link>, then compare CAC with client value in the <Link href="/tools/ltv-cac-calculator" className="text-lime underline">LTV to CAC calculator</Link>.
          </p>
        </div>
      </section>

      <ProofStack variant="compact" />

      <AnswerSection content={answerContent["/tools/cac-calculator"]} />
      {/* Frequently Asked Questions */}
      <section className="py-16 sm:py-24 border-t border-line bg-panel/40">
        <div className="container-x max-w-4xl">
          <div className="text-center mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-lime font-bold">
              CAC EXPLAINED
            </span>
            <h2 className="mt-2 text-3xl font-bold text-fog">
              Frequently Asked Questions About CAC
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-line bg-ink/70"
              >
                <h3 className="text-lg font-bold text-fog mb-2">{faq.q}</h3>
                <p className="text-sm text-mist leading-relaxed font-sans">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        compact={false}
        eyebrow="READY TO LOWER YOUR CAC?"
        title={
          <>
            Scale your acquisition with guaranteed qualified calls on a{" "}
            <em className="font-semibold not-italic text-lime">free 30-minute strategy call</em>.
          </>
        }
      />
      <Footer />
    </main>
  );
}

