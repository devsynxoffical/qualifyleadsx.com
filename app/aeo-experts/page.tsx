import type { Metadata } from "next";
import { site, defaultOgImage } from "@/lib/site";
import { NicheLeadsPage } from "@/components/sections/NicheLeadsPage";
import { searchPageByPath } from "@/lib/search-pages";

// 7 Dec 2026: SEO, AEO and GEO expert service pages. Content in lib/search-pages.ts.
const page = searchPageByPath("/aeo-experts")!;
const url = `${site.url}${page.path}`;

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  keywords: page.keywords,
  alternates: { canonical: url },
  openGraph: { images: [defaultOgImage], title: page.title, description: page.description, url, siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image", title: page.title, description: page.description },
};

export default function Page() {
  return (
    <NicheLeadsPage
      path={page.path}
      eyebrow={page.eyebrow}
      h1={page.h1}
      shortAnswer={page.shortAnswer}
      stats={page.stats}
      statsSource={page.stats ? <>Source: published QualifiedLeadsX campaigns, listed on this page with the ad spend shown. Results vary by offer, market and budget.</> : undefined}
      primaryCta={page.cta}
      secondary={{ href: "/services", label: "See all services" }}
      breadcrumb={page.breadcrumb}
      service={page.service}
      content={page.content}
      faqTitle={page.faqTitle}
    />
  );
}
