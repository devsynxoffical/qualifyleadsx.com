import { site } from "@/lib/site";

/*
 * robots.txt as a route handler so it can carry a Content-Signal line (contentsignals.org),
 * which MetadataRoute.Robots cannot express. 4 Dec 2026 (agent readiness).
 * Search and AI answer bots are allowed everywhere except the API routes; bots are listed
 * explicitly to document intent and survive any later "*" change.
 */
export const dynamic = "force-static";

const BOTS = [
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
  "DuckDuckBot",
];

// search: index and show in search results; ai-input: use in AI answers (RAG, grounding);
// ai-train: use to train or fine-tune models.
const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=no";

export function GET() {
  const groups = [
    ["User-agent: *", `Content-Signal: ${CONTENT_SIGNAL}`, "Allow: /", "Disallow: /api/", "Disallow: /mcp"].join("\n"),
    ...BOTS.map((b) => [`User-agent: ${b}`, `Content-Signal: ${CONTENT_SIGNAL}`, "Allow: /", "Disallow: /api/", "Disallow: /mcp"].join("\n")),
  ];
  const body = [
    "# QualifiedLeadsX robots.txt",
    "# Content signals: https://contentsignals.org/",
    ...groups,
    "",
    `Sitemap: ${site.url}/sitemap.xml`,
    `Sitemap: ${site.url}/sitemap-locations.xml`,
    `Host: ${site.url}`,
    "",
  ].join("\n\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
