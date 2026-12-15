import type { Metadata } from "next";
import { defaultOgImage } from "@/lib/site";

// Metadata for the client-component calculator page.
const TITLE = "Lead Conversion Rate Calculator & Formula";
const DESCRIPTION =
  "Free lead conversion rate calculator. Formula: clients won ÷ leads × 100. See booking, show and close rates, revenue per lead and your weakest stage.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | QualifiedLeadsX` },
  description: DESCRIPTION,
  keywords: ["lead conversion rate calculator", "lead to client conversion rate", "sales funnel conversion calculator", "lead generation calculator"],
  alternates: { canonical: "/tools/lead-conversion-rate-calculator" },
  openGraph: { title: `${TITLE} | QualifiedLeadsX`, description: DESCRIPTION, url: "/tools/lead-conversion-rate-calculator", type: "website", images: [defaultOgImage] },
  twitter: { card: "summary_large_image", title: `${TITLE} | QualifiedLeadsX`, description: DESCRIPTION, images: [defaultOgImage.url] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
