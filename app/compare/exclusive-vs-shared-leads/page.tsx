import type { Metadata } from "next";
import { site, defaultOgImage } from "@/lib/site";
import { NicheLeadsPage } from "@/components/sections/NicheLeadsPage";
import { exclusiveVsSharedContent } from "@/lib/new-pages-content";

// 30 Nov 2026: new page (DEVSYNX SEO/AEO/GEO run). Figures from published campaigns only.
const PATH = "/compare/exclusive-vs-shared-leads";
const TITLE = "Exclusive vs Shared Leads: Which Costs Less?";
const DESCRIPTION =
  "Exclusive vs shared leads compared on price, contact rate and data ownership. See published exclusive lead costs of $7.79 to $23.97, then book a call.";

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
      eyebrow="Comparison"
      h1="Exclusive vs Shared Leads"
      shortAnswer={<><strong>Exclusive leads</strong> go to one business; <strong>shared leads</strong> are sold to several at once, so each races to call first. Shared leads cost less per lead, but exclusive leads usually cost less per client. Exclusive leads from clients&apos; own campaigns cost $7.79 to $23.97 each in published results.</>}
      primaryCta="Get exclusive leads"
      secondary={{ href: "/case-studies", label: "See published case studies" }}
      breadcrumb={[{ name: "Comparisons", url: "/compare/qualifiedleadsx-alternatives" }, { name: "Exclusive vs shared leads", url: "/compare/exclusive-vs-shared-leads" }]}
      service={{ name: "Exclusive vs shared leads", description: "A comparison of exclusive and shared leads on price, contact rate, data ownership and cost per client, with published exclusive lead costs.", audience: "Business owners buying leads" }}
      content={exclusiveVsSharedContent}
      faqTitle="Exclusive vs shared leads: FAQ"
      schemaKind="article"
    />
  );
}
