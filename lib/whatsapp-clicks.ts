import { site } from "@/lib/site";

/**
 * WhatsApp click counter (21 Dec 2026).
 *
 * Every click on a WhatsApp button is counted in two places:
 *   1. GA4 event "click_whatsapp" with the page and the button position
 *      (components/analytics/SiteEvents.tsx).
 *   2. A short notification to the lead inbox through the same FormSubmit
 *      address the booking form uses, so WhatsApp clicks show up next to form
 *      leads. It carries the page, the button and the time, nothing about the
 *      visitor. One notification per visitor, page and browser session, so
 *      double clicks do not inflate the count.
 *
 * Set NEXT_PUBLIC_WA_CLICK_EMAIL=off to keep only the GA4 count.
 */
const ENDPOINT = `https://formsubmit.co/ajax/${site.email}`;
const ENABLED = process.env.NEXT_PUBLIC_WA_CLICK_EMAIL !== "off";

export function countWhatsAppClick(placement: string) {
  if (!ENABLED || typeof window === "undefined") return;
  const page = window.location.pathname;
  try {
    const key = `qlx:wa-click:${page}`;
    if (window.sessionStorage.getItem(key)) return;
    window.sessionStorage.setItem(key, "1");
  } catch {
    // Storage blocked: still count the click.
  }
  const when = new Date().toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";
  void fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    keepalive: true,
    body: JSON.stringify({
      _subject: `WhatsApp click on ${page} - QualifiedLeadsX`,
      _template: "table",
      _captcha: "false",
      Event: "WhatsApp button clicked",
      Page: `${site.url}${page}`,
      Button: placement,
      Time: when,
    }),
  }).catch(() => {});
}
