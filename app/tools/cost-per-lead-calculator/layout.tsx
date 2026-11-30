import type { Metadata } from "next";

// 30 Nov 2026: new tool page. The page is a client component, so metadata lives here.
const TITLE = "Cost Per Lead Calculator (Free): CPL, CPA and CAC";
const DESCRIPTION =
  "Free cost per lead calculator: enter ad spend, leads, booked calls and clients to get cost per lead, cost per appointment and cost per client.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/tools/cost-per-lead-calculator" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/tools/cost-per-lead-calculator",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/opengraph-image"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
