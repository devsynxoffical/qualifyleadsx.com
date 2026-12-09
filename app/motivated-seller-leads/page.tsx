import type { Metadata } from "next";
import { site, defaultOgImage } from "@/lib/site";
import { NicheLeadsPage } from "@/components/sections/NicheLeadsPage";
import { motivatedSellerPage } from "@/lib/motivated-seller";
import { orgRef } from "@/lib/schema";

// 9 Dec 2026: SEO Fix Plan, new money page. Content in lib/motivated-seller.ts.
const page = motivatedSellerPage;
const url = `${site.url}${page.path}`;

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  keywords: page.keywords,
  alternates: { canonical: url },
  openGraph: { images: [defaultOgImage], title: page.title, description: page.description, url, siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image", title: page.title, description: page.description },
};

// Offer node (brief: Service, Offer, FAQPage). No price is published, so none is claimed.
const offerSchema = {
  "@context": "https://schema.org",
  "@type": "Offer",
  "@id": `${url}#offer`,
  name: "Motivated seller lead generation, custom quote",
  description: "Done-for-you motivated seller lead generation for real estate investors. Custom monthly management fee plus ad spend, quoted after a free strategy call.",
  url,
  category: "Lead generation",
  priceCurrency: "USD",
  areaServed: { "@type": "Country", name: "United States" },
  availability: "https://schema.org/InStock",
  offeredBy: orgRef,
};

export default function Page() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerSchema) }} />
    <NicheLeadsPage
      path={page.path}
      eyebrow={page.eyebrow}
      h1={page.h1}
      shortAnswer={page.shortAnswer}
      stats={page.stats}
      statsSource={page.stats ? <>Source: published QualifiedLeadsX campaigns, listed on this page with the ad spend shown. Results vary by offer, market and budget.</> : undefined}
      primaryCta={page.cta}
      secondary={{ href: "/case-studies", label: "See published case studies" }}
      breadcrumb={page.breadcrumb}
      service={page.service}
      content={page.content}
      faqTitle={page.faqTitle}
    />
    </>
  );
}
