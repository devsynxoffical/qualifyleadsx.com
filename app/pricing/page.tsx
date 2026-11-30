import type { Metadata } from "next";
import { site, defaultOgImage } from "@/lib/site";
import { NicheLeadsPage } from "@/components/sections/NicheLeadsPage";
import { pricingContent } from "@/lib/new-pages-content";

// 30 Nov 2026: new page (DEVSYNX SEO/AEO/GEO run). Figures from published campaigns only.
const PATH = "/pricing";
const TITLE = "Lead Generation Pricing: How Our Quotes Work";
const DESCRIPTION =
  "Lead generation pricing explained: two custom-quoted plans, what changes the price, and published costs per lead ($7.79) and per appointment ($4.81).";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${site.url}${PATH}` },
  openGraph: { images: [defaultOgImage], title: TITLE, description: DESCRIPTION, url: `${site.url}${PATH}`, siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function Page() {
  return (
    <NicheLeadsPage
      path={PATH}
      eyebrow="Pricing"
      h1="Lead Generation Pricing: Plans and What Changes the Quote"
      shortAnswer={<>QualifiedLeadsX <strong>lead generation pricing</strong> is custom quoted: you pay a management fee to us and ad spend directly to the ad platform. The quote depends on your niche, monthly ad budget, funnel scope and number of offers. Published campaigns cost $4.81 to $45 per booked appointment, and every engagement carries a 90-day written guarantee.</>}
      stats={[{ value: "2", label: "Plans, both custom quoted" }, { value: "$4.81 to $45", label: "Published cost per booked appointment" }, { value: "90 days", label: "Written guarantee" }, { value: "100%", label: "Ad account and data owned by you" }]}
      statsSource={<>Source: published QualifiedLeadsX campaigns, listed below with the ad spend shown. Results vary by offer, market and budget.</>}
      primaryCta="Get a custom quote"
      secondary={{ href: "/case-studies", label: "See published case studies" }}
      breadcrumb={[{ name: "Services", url: "/services" }, { name: "Pricing", url: "/pricing" }]}
      service={{ name: "Lead generation and appointment setting", description: "Done-for-you lead generation and appointment setting, custom quoted on niche, ad budget, funnel scope and number of offers.", audience: "Coaches, consultants, agencies and service businesses" }}
      content={pricingContent}
      faqTitle="Lead generation pricing: frequently asked questions"
      schemaKind="service"
    />
  );
}
