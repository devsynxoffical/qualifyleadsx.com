import type { Metadata } from "next";

// The calculator page is a client component and cannot export metadata, so it
// lives here. Without this file the page inherited the homepage's title and
// canonical ("/"), telling Google it was a duplicate of the homepage.
const TITLE = "Free Show-Up Rate & No-Show Calculator";
const DESCRIPTION =
  "Measure your sales call show-up rate and see how much revenue no-shows cost each month, with benchmarks for qualified high-ticket appointments.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | QualifiedLeadsX` },
  description: DESCRIPTION,
  alternates: { canonical: "/tools/show-rate-calculator" },
  openGraph: {
    title: "Free Show-Up Rate & No-Show Calculator | QualifiedLeadsX",
    description: "Measure your sales call show-up rate and see how much revenue no-shows cost each month, with benchmarks for qualified high-ticket appointments.",
    url: "/tools/show-rate-calculator",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: "Free Show-Up Rate & No-Show Calculator | QualifiedLeadsX", description: DESCRIPTION, images: ["/opengraph-image"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
