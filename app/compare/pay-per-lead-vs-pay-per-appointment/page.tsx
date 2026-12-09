import type { Metadata } from "next";
import { site, defaultOgImage } from "@/lib/site";
import { NicheLeadsPage } from "@/components/sections/NicheLeadsPage";
import { payPerLeadVsAppointmentContent } from "@/lib/new-pages-content";

// 30 Nov 2026: new page (DEVSYNX SEO/AEO/GEO run). Figures from published campaigns only.
const PATH = "/compare/pay-per-lead-vs-pay-per-appointment";
const TITLE = "Pay Per Lead vs Pay Per Appointment: Which Wins?";
const DESCRIPTION =
  "Pay per lead vs pay per appointment compared on what you pay for, exclusivity and follow-up, with published costs: $7.79 per lead, $4.81 per appointment.";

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
      h1="Pay Per Lead vs Pay Per Appointment"
      shortAnswer={<><strong>Pay per lead</strong> charges for each contact delivered, and your team does the follow-up. <strong>Pay per appointment</strong> charges for each booked, qualified appointment. Appointments cost more per unit but save sales time; compare both on cost per paying client. Published campaigns cost $7.79 to $23.09 per lead and $4.81 to $45 per booked appointment.</>}
      primaryCta="Book a free strategy call"
      secondary={{ href: "/pay-per-appointment", label: "See pay per appointment lead generation" }}
      breadcrumb={[{ name: "Comparisons", url: "/compare/qualifiedleadsx-alternatives" }, { name: "Pay per lead vs pay per appointment", url: "/compare/pay-per-lead-vs-pay-per-appointment" }]}
      service={{ name: "Pay per lead vs pay per appointment", description: "A comparison of pay per lead and pay per appointment lead generation on what you pay for, exclusivity, follow-up and cost per client, with published costs.", audience: "Business owners buying leads" }}
      content={payPerLeadVsAppointmentContent}
      faqTitle="Pay per lead vs pay per appointment: FAQ"
      schemaKind="article"
    />
  );
}
