import type { Metadata } from "next";
import { site, defaultOgImage } from "@/lib/site";
import { NicheLeadsPage } from "@/components/sections/NicheLeadsPage";
import { realEstateLeadsContent } from "@/lib/new-pages-content";

// 30 Nov 2026: new page (DEVSYNX SEO/AEO/GEO run). Figures from published campaigns only.
const PATH = "/real-estate-leads";
const TITLE = "Real Estate Leads for Agents: Exclusive Buyer Leads";
const DESCRIPTION =
  "Exclusive real estate leads from Meta ads in your own account. Published: 69 luxury condo leads at $11.57; 10 buyer appointments in 24 hours.";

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
      eyebrow="For real estate agents, teams and brokers"
      h1="Real Estate Leads for Agents and Brokers"
      shortAnswer={<>We generate <strong>exclusive real estate leads</strong> for agents and brokers from Meta ads in your own ad account, qualify them on budget, area and timeline, and contact each one within minutes. Published campaigns produced 69 luxury condo leads in 5 days at $11.57 each and 10 qualified buyer appointments in 24 hours.</>}
      stats={[{ value: "$11.57", label: "Per luxury condo lead" }, { value: "48%", label: "Picked up on the first call" }, { value: "10", label: "Buyer appointments in 24 hours" }, { value: "2,279", label: "OTP-verified leads, Texas" }]}
      statsSource={<>Source: published QualifiedLeadsX campaigns, listed below with the ad spend shown. Results vary by offer, market and budget.</>}
      primaryCta="Book a real estate leads call"
      secondary={{ href: "/case-studies", label: "See published case studies" }}
      breadcrumb={[{ name: "Leads by industry", url: "/for" }, { name: "Real estate leads", url: "/real-estate-leads" }]}
      service={{ name: "Real estate lead generation for agents", description: "Exclusive real estate buyer and seller leads from Meta ads run in the agent's own ad account, qualified and contacted within minutes.", audience: "Real estate agents, teams and brokers" }}
      content={realEstateLeadsContent}
      faqTitle="Real estate leads: frequently asked questions"
      schemaKind="service"
    />
  );
}
