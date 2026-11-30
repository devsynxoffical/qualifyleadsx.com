import type { Metadata } from "next";
import { site, defaultOgImage } from "@/lib/site";
import { NicheLeadsPage } from "@/components/sections/NicheLeadsPage";
import { leadGenStatsContent } from "@/lib/new-pages-content";

// 30 Nov 2026: new page (DEVSYNX SEO/AEO/GEO run). Figures from published campaigns only.
const PATH = "/benchmarks/lead-generation-statistics";
const TITLE = "Lead Generation Statistics (2026): Published Results";
const DESCRIPTION =
  "Lead generation statistics from published campaigns: cost per lead by industry, cost per appointment, show rates and closings, each with its source.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${site.url}${PATH}` },
  openGraph: { images: [defaultOgImage], title: TITLE, description: DESCRIPTION, url: `${site.url}${PATH}`, siteName: site.name, type: "article" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function Page() {
  return (
    <NicheLeadsPage
      path={PATH}
      eyebrow="Original data"
      h1="Lead Generation Statistics From Published Campaigns (2026)"
      shortAnswer={<>These <strong>lead generation statistics</strong> come only from campaigns QualifiedLeadsX ran and published with the ad spend shown. Leads cost from $7.79 (final expense insurance) to $28 (motivated home sellers), booked appointments from $4.81 to $45, and the appointment setting system averages an 88.3% call show-up rate.</>}
      stats={[{ value: "$7.79", label: "Final expense cost per lead" }, { value: "$4.81", label: "Lowest cost per booked appointment" }, { value: "88.3%", label: "Call show-up rate" }, { value: "37", label: "Mortgage closings from 208 leads" }]}
      statsSource={<>Source: published QualifiedLeadsX campaigns, listed below with the ad spend shown. Results vary by offer, market and budget.</>}
      primaryCta="Get these results for your offer"
      secondary={{ href: "/case-studies", label: "See published case studies" }}
      breadcrumb={[{ name: "Benchmarks", url: "/benchmarks" }, { name: "Lead generation statistics", url: "/benchmarks/lead-generation-statistics" }]}
      service={{ name: "Lead generation statistics", description: "Lead generation statistics from campaigns QualifiedLeadsX ran and published: cost per lead, cost per booked appointment, show rates and closings, each with its source.", audience: "Marketers and business owners" }}
      content={leadGenStatsContent}
      faqTitle="Lead generation statistics: frequently asked questions"
      schemaKind="article"
    />
  );
}
