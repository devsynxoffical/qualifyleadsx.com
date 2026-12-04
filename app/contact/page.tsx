import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, CalendarCheck } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { PageByline } from "@/components/seo/PageByline";
import { brandFacts } from "@/lib/brand-facts";
import { site, defaultOgImage } from "@/lib/site";

// 4 Dec 2026 (agent readiness): contact page with the published contact details only.
const PATH = "/contact";
const TITLE = "Contact QualifiedLeadsX: Email, Phone and Office";
const DESCRIPTION =
  "Contact QualifiedLeadsX by email, phone or WhatsApp, book a free strategy call, or visit the New Delhi office. Hours: Monday to Saturday, 10:00 to 19:30.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${site.url}${PATH}` },
  openGraph: { images: [defaultOgImage], title: TITLE, description: DESCRIPTION, url: `${site.url}${PATH}`, siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const office = brandFacts.googleBusinessProfile.office;
const tel = office.telephone.replace(/\s+/g, "");

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${site.url}${PATH}#webpage`,
    url: `${site.url}${PATH}`,
    name: TITLE,
    description: DESCRIPTION,
    about: { "@id": `${site.url}/#organization` },
    mainEntity: {
      "@id": `${site.url}/#organization`,
    },
  };
  const rows = [
    { icon: CalendarCheck, label: "Book a free strategy call", value: "30 minutes, online", href: brandFacts.bookingPath, internal: true },
    { icon: Mail, label: "Email", value: brandFacts.email, href: `mailto:${brandFacts.email}` },
    { icon: Phone, label: "Phone", value: office.telephone, href: `tel:${tel}` },
    { icon: MessageCircle, label: "WhatsApp", value: brandFacts.whatsappDisplay, href: `https://wa.me/${brandFacts.whatsappNumber}` },
  ];
  return (
    <>
      <AnnouncementBar />
      <Nav />
      <BreadcrumbJsonLd items={[{ name: "Contact", url: PATH }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main id="main" className="min-h-screen bg-ink text-fog">
        <section className="border-b border-line pb-14 pt-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h1 className="text-4xl font-bold tracking-tight text-fog sm:text-5xl">Contact QualifiedLeadsX</h1>
            <PageByline path={PATH} className="mt-4" />
            <div className="short-answer mt-6 rounded-xl border border-lime/30 bg-lime/[0.04] p-5">
              <p className="text-base leading-relaxed text-fog sm:text-lg">
                The fastest way to reach QualifiedLeadsX is to book a free 30-minute strategy call. You can also email {brandFacts.email}, call or WhatsApp {office.telephone}, Monday to Saturday from 10:00 to 19:30 India time.
              </p>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {rows.map((r) => (
                <li key={r.label} className="rounded-xl border border-line bg-panel p-5">
                  <r.icon className="h-5 w-5 text-lime" />
                  <p className="mt-3 font-mono text-xs uppercase tracking-wider text-dim">{r.label}</p>
                  {r.internal ? (
                    <Link href={r.href} className="mt-1 block text-lg text-fog hover:text-lime">{r.value}</Link>
                  ) : (
                    <a href={r.href} className="mt-1 block text-lg text-fog hover:text-lime">{r.value}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="text-2xl font-bold text-fog sm:text-3xl">Where is QualifiedLeadsX based?</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-panel p-5">
                <MapPin className="h-5 w-5 text-lime" />
                <p className="mt-3 font-mono text-xs uppercase tracking-wider text-dim">Operating office</p>
                <p className="mt-1 text-fog">{office.display}</p>
                <p className="mt-1 text-sm text-mist">Monday to Saturday, 10:00 to 19:30</p>
                <a href={brandFacts.googleBusinessProfile.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-lime hover:underline">View on Google Maps</a>
              </div>
              <div className="rounded-xl border border-line bg-panel p-5">
                <MapPin className="h-5 w-5 text-lime" />
                <p className="mt-3 font-mono text-xs uppercase tracking-wider text-dim">Registered address</p>
                <p className="mt-1 text-fog">{brandFacts.legalName}, 1309 Coffeen Avenue STE 1200, Sheridan, Wyoming 82801, USA</p>
              </div>
            </div>
            <p className="mt-8 text-mist">
              Learn more <Link href="/about" className="text-lime hover:underline">about QualifiedLeadsX</Link> and its founder{" "}
              <Link href={brandFacts.founder.path} className="text-lime hover:underline">{brandFacts.founder.name}</Link>, see{" "}
              <Link href="/pricing" className="text-lime hover:underline">how pricing works</Link>, or read the{" "}
              <Link href="/privacy" className="text-lime hover:underline">privacy policy</Link> and{" "}
              <Link href="/terms" className="text-lime hover:underline">terms</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
