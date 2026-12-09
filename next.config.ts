import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // 13 Nov 2026: thin industry pages with no search demand merged into stronger siblings (audit/programmatic_decisions.csv)
      { source: "/for/executive-coaches", destination: "/for/coaches", statusCode: 301 },
      { source: "/meta-ads-for-law-firms", destination: "/services", statusCode: 301 },
      { source: "/meta-ads-for-real-estate-investors", destination: "/for/real-estate-investors", statusCode: 301 },
      { source: "/meta-ads-for-course-creators", destination: "/for/course-creators", statusCode: 301 },
      { source: "/appointment-setting-for-coaches", destination: "/for/coaches", statusCode: 301 },
      { source: "/appointment-setting-for-saas", destination: "/for/saas", statusCode: 301 },
      // 20 Nov 2026 (SEO Recovery Plan): legal and roofing topics move to sister sites
      { source: "/personal-injury-leads", destination: "/services", statusCode: 301 },
      { source: "/appointment-setting-services", destination: "/appointment-setting", statusCode: 301 },
      { source: "/for/final-expense", destination: "/final-expense-leads", statusCode: 301 },
      { source: "/for/mortgage", destination: "/mortgage-leads", statusCode: 301 },
      { source: "/mva-leads", destination: "/services", statusCode: 301 },
      { source: "/mass-tort-leads", destination: "/services", statusCode: 301 },
      { source: "/for/law-firms", destination: "/services", statusCode: 301 },
      { source: "/roofing-leads", destination: "/for/home-improvement", statusCode: 301 },
      // 9 Dec 2026 (SEO Fix Plan): common legacy and guessed URLs that returned 404
      { source: "/about-us", destination: "/about", statusCode: 301 },
      { source: "/contact-us", destination: "/contact", statusCode: 301 },
      { source: "/privacy-policy", destination: "/privacy", statusCode: 301 },
      { source: "/terms-and-conditions", destination: "/terms", statusCode: 301 },
      { source: "/book", destination: "/book-your-call", statusCode: 301 },
      { source: "/case-study", destination: "/case-studies", statusCode: 301 },
      { source: "/testimonials", destination: "/case-studies", statusCode: 301 },
      { source: "/solar-leads", destination: "/for/solar-companies", statusCode: 301 },
      { source: "/for/real-estate", destination: "/for/real-estate-investors", statusCode: 301 },
      { source: "/locations", destination: "/lead-generation-agency", statusCode: 301 },
      { source: "/home", destination: "/", statusCode: 301 },
      { source: "/for/business-coaches", destination: "/for/coaches", statusCode: 301 },
      { source: "/for/online-education", destination: "/for/course-creators", statusCode: 301 },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "qualifiedleadsx.com",
          },
        ],
        destination: "https://www.qualifiedleadsx.com/:path*",
        // Single-hop 301 from the bare domain to the canonical www host.
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|gif|mp4|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // 4 Dec 2026 (agent readiness): advertise machine-readable resources on the homepage (RFC 8288).
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value:
              '</llms.txt>; rel="describedby"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"',
          },
          { key: "Vary", value: "Accept" },
        ],
      },
      // Markdown versions of pages (scripts/build-markdown.mjs)
      {
        source: "/index.md",
        headers: [
          { key: "Content-Type", value: "text/markdown; charset=utf-8" },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
      {
        source: "/md/:path*",
        headers: [
          { key: "Content-Type", value: "text/markdown; charset=utf-8" },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
      {
        source: "/.well-known/mcp/server-card.json",
        headers: [
          { key: "Content-Type", value: "application/json; charset=utf-8" },
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
    ];
  },
};

export default nextConfig;
