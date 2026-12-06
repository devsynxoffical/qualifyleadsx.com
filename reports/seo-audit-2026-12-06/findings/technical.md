# Technical SEO - qualifiedleadsx.com

Audited 2026-12-06. **Score: 87/100.** Crawl and index fundamentals are close to clean (162/162 pages return 200, self-referencing canonicals, sitemaps list only indexable 200 URLs, full SSR, IndexNow live). Points come off for missing security headers (HSTS and others), a 2-hop apex redirect, heavy DOM and markup on the homepage, and a few mobile tap-target and image-dimension issues.

## Method

- transport_check.py (claude-seo) on https://www.qualifiedleadsx.com; TLS section skipped by the script because traffic goes through a proxy, and its http->https check failed through the proxy, so redirect hops were measured with curl instead
- page_checks.py (47 checks) on cached HTML for /, /appointment-setting, /lead-generation-agency, /for/insurance-agencies, /meta-ads-agency
- crawl-summary.json (162 pages) plus a live fetch of the sitemap index and its 4 child sitemaps
- Playwright/Chromium (Pixel 7 emulation): rendered page vs JavaScript-disabled page, mobile layout, tap targets
- Read-only look at next.config.ts in the repo to locate where fixes belong (no edits)

## Findings

### [Medium] No Strict-Transport-Security (HSTS) header
- **Evidence:** transport_check.py finding hsts-missing on https://www.qualifiedleadsx.com/. Live response headers contain only content-security-policy: upgrade-insecure-requests; there is no strict-transport-security header. next.config.ts headers() sets no security headers.
- **Recommendation:** Add `Strict-Transport-Security: max-age=31536000; includeSubDomains` to every route through next.config.ts headers() (source '/:path*'). Consider preload only after confirming every subdomain serves HTTPS. Note that HTTPS is a lightweight ranking signal and HSTS itself is a security and trust matter, not a ranking factor.
- **Effort:** Low (under 1 hour) | **Surface:** Codebase/CMS
- **Verify:** `curl -sI https://www.qualifiedleadsx.com/ | grep -i strict-transport-security`

### [Medium] Homepage DOM and markup are heavy: 3,508 nodes, 303 inline SVGs, 41% of HTML is class attributes
- **Evidence:** page_checks.py: homepage 3,508 DOM nodes (Lighthouse dom-size 3,528); other key pages 1,297-1,528. Homepage HTML is 541,526 bytes uncompressed (64,511 bytes gzip on the wire): class attributes 224 KB (41.4%), 303 inline <svg> 118 KB (21.7%), RSC payload (self.__next_f.push) 93 KB (17.1%), JSON-LD 16 KB (3.0%). Well inside Googlebot's 2 MB HTML fetch limit; the first RSC script starts at byte 448,628. On /appointment-setting (320,666 bytes) the RSC payload is 42.9% and class attributes 24.2%. wide-dom-node: <body> has 69-86 direct children on all key pages.
- **Recommendation:** Not an indexing risk. Reduce for rendering cost (see Performance): reuse SVG icons via a sprite/<use> or a smaller set of icon components instead of 303 inline copies, virtualise or trim repeated testimonial and logo-marquee blocks, and move long repeated Tailwind class strings into components or @apply classes. Keep primary content and JSON-LD near the top of the document as now.
- **Effort:** Medium | **Surface:** Codebase/CMS
- **Verify:** Homepage Lighthouse dom-size under about 1,500-2,000; HTML under about 300 KB uncompressed

### [Low] Other security headers missing or weak (X-Content-Type-Options, framing, Referrer-Policy, Permissions-Policy, CSP)
- **Evidence:** transport_check.py: nosniff-missing (Low), clickjacking-protection-missing (Low; no X-Frame-Options and no frame-ancestors), referrer-policy-missing (Info), permissions-policy-missing (Info), csp-weak (Low; the CSP is only 'upgrade-insecure-requests': no script-src/default-src, object-src or base-uri).
- **Recommendation:** In the same headers() block add `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN` (or CSP `frame-ancestors 'self'`), and a minimal `Permissions-Policy` (e.g. camera=(), microphone=(), geolocation=()). Extend the CSP with `object-src 'none'; base-uri 'self'` first; a full script-src policy needs testing against GTM, Meta Pixel and YouTube.
- **Effort:** Low (1-2 hours plus CSP testing) | **Surface:** Codebase/CMS
- **Verify:** Re-run transport_check.py and confirm the findings list has only Info items

### [Low] http://qualifiedleadsx.com takes 2 redirect hops to reach the canonical host
- **Evidence:** curl: http://qualifiedleadsx.com/ -> 301 -> https://qualifiedleadsx.com/ (served by LiteSpeed, HTTP/1.1) -> 301 -> https://www.qualifiedleadsx.com (Next.js) -> 200. Other variants take one hop: http://www -> https://www (301); https://apex -> https://www (301); /appointment-setting/ -> /appointment-setting (308).
- **Recommendation:** Make the first hop go straight to the final host: in Hostinger (hPanel force-HTTPS / LiteSpeed .htaccess rewrite in front of the Node app), send http://qualifiedleadsx.com/* directly to https://www.qualifiedleadsx.com/* with a 301. Keep the app-level apex->www rule as a fallback. Low impact: Google follows up to 10 hops, and backlinks to the http apex are probably few.
- **Effort:** Low | **Surface:** Hosting/DNS
- **Verify:** `curl -sIL http://qualifiedleadsx.com/ | grep -iE '^(HTTP|location)' should show one 301 to https://www.qualifiedleadsx.com/`

### [Low] Images without width/height attributes on 4 of 5 key pages
- **Evidence:** page_checks.py images-missing-dimensions: homepage 23 of 90 images (including the YouTube cover https://img.youtube.com/vi/e5za2tPu7ZI/maxresdefault.jpg and testimonial screenshots), /appointment-setting 13 of 16, /meta-ads-agency 4 of 7, /for/insurance-agencies 2 of 5. Lab CLS was 0 on every run (Lighthouse and Playwright), so the containers already reserve space and nothing shifts today.
- **Recommendation:** Add width/height (or a fixed aspect-ratio wrapper) to the listed images, mainly `fill` next/image instances and the raw <img> YouTube cover. This prevents CLS from coming back when layouts change.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify:** page_checks.py shows no images-missing-dimensions finding; Lighthouse CLS stays at 0

### [Low] First content image lazy-loaded on /for/insurance-agencies
- **Evidence:** page_checks.py first-image-lazy-loaded: loading="lazy" on /_next/image?url=%2Fcase-studies%2Fimages%2FDd9D3rnSCMT.jpg&w=3840&q=75. The Playwright LCP on this page was a text paragraph (p.short-answer), so this image is not the LCP element at mobile size. It also requests a 3840w source.
- **Recommendation:** If the image sits above the fold on any breakpoint, drop lazy loading or set `priority`, and give it a realistic `sizes` value so 3840w is never chosen.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify:** page_checks.py no longer reports first-image-lazy-loaded

### [Low] Small tap targets on mobile (non-inline controls)
- **Evidence:** Playwright at Pixel 7 (412 px): carousel dots 'Go to slide 1/2/3' on /lead-generation-agency measure 32x4 and 12x4 px; an unlabeled 330x8 px control on /for/insurance-agencies. Footer links on /meta-ads-agency (Privacy 39x16, Terms 33x16, RSS 22x16). Most other sub-24 px hits are inline text links in paragraphs, which WCAG 2.5.8 exempts.
- **Recommendation:** Give slider dots at least a 24x24 px hit area (padding around a small visual dot) and add an accessible label to the 8 px control. Space footer links 8 px or more apart, or make them 24 px tall.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify:** Lighthouse accessibility target-size audit passes on the three pages

### [Info] Small text on homepage mobile
- **Evidence:** Playwright: 137 of 840 text elements on the homepage compute below 12 px at 412 px width (42/631 on /appointment-setting, 24-29 on other key pages). The viewport meta is correct (width=device-width, initial-scale=1) and there is no horizontal page scroll (scrollWidth equals clientWidth, 412) on all 5 pages.
- **Recommendation:** Review the sub-12 px labels (badges, captions, stats). 12 px or more is a readability guideline, not a Google requirement.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify:** Re-run the Playwright font-size count

### [Info] Indexable-looking pages carry noindex: confirm it is intentional
- **Evidence:** Crawled pages missing from the sitemap all serve <meta name="robots" content="noindex, follow"> with self canonicals: /for/recruitment-agencies, /meta-ads-for-financial-advisors, /case-studies/Dd9D3rnSCMT, /book-your-call/schedule, /privacy, /terms, /disclaimer. The sitemap leaves them out, which is consistent. /for/recruitment-agencies and /meta-ads-for-financial-advisors are service landing pages and are still linked internally.
- **Recommendation:** Confirm the two service pages are noindexed deliberately (e.g. thin or paused). If so, consider removing internal links to them or 301ing them to a stronger sibling, as earlier pages were (next.config.ts redirects). If not, remove noindex and add them to sitemap-industries.xml.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify:** `curl -s URL | grep -o '<meta name="robots"[^>]*>'`

### [Info] Title over 60 characters and OG title mismatch on /lead-generation-agency
- **Evidence:** page_checks.py title-too-long: 'Customer Acquisition Agency for High-Ticket B2B: Done-for-You' (61 chars). og:title differs ('... | QualifiedLeadsX(TM)'). It is the only title over 60 characters among 162 crawled pages.
- **Recommendation:** Shorten by a few characters. It is a display heuristic, not a limit; on-page specialists own the wording.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify:** Crawl shows no title over 60 characters

### [Info] robots.txt: redundant Host directive, sitemap declared twice, Content-Signal vs Allow mismatch
- **Evidence:** robots.txt ends with `Host: https://www.qualifiedleadsx.com` (Yandex-only, ignored by Google). sitemap-locations.xml is declared in robots.txt and also listed inside sitemap.xml (the index). Every group sets `Content-Signal: ai-train=no` yet explicitly allows training crawlers GPTBot, CCBot, Google-Extended and Applebot-Extended.
- **Recommendation:** Harmless as is. If the intent is truly no training, Disallow GPTBot, CCBot, Google-Extended, Applebot-Extended and Bytespider. Their search and citability counterparts (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Applebot) are separate tokens and stay allowed. Content-Signal is a voluntary signal. Defer that decision to the GEO specialist.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify:** `Fetch /robots.txt`

## What works

- All 162 crawled pages return 200; no broken internal links, no redirect chains, no orphans, no duplicate titles, descriptions or H1s (crawl-summary.json)
- Every HTML page has a self-referencing canonical on the www HTTPS host (161/161; the remaining URL is a CSV download with no canonical, which is expected)
- Sitemap index (sitemap.xml) is valid and holds 4 child sitemaps with 154 URLs. Every URL returns 200, is on the canonical host and has no trailing slash, and every URL carries <lastmod> (dates 2026-10-21 to 2026-12-04, varied rather than all identical). No changefreq or priority noise. No noindexed page is included
- Site depth is shallow: 86 pages at depth 1, 73 at depth 2, 2 at depth 3
- Server-side rendered (Next.js 15.5.22 static prerender, x-nextjs-prerender: 1, x-nextjs-cache: HIT). With JavaScript disabled the page keeps the same title, canonical and H1 and keeps 99.8% or more of the words (e.g. homepage 3,023 vs 3,028 words), with the same JSON-LD block count (9/9/7/7/9) on all 5 key pages. No rendering dependence
- Meta robots on key pages: 'index, follow' plus googlebot max-image-preview:large, max-snippet:-1. No X-Robots-Tag conflicts
- Canonical host consolidation works: https apex -> www (301, 1 hop); http www -> https (301, 1 hop); trailing-slash URLs 308 to the slashless form; wrong-case URL returns 404 (not soft-200); utm query variant returns 200 with a self canonical to the clean URL
- Brotli/gzip compression on HTML (541 KB to 64 KB); hashed static assets and images served with Cache-Control: public, max-age=31536000, immutable
- Valid viewport meta, no horizontal scroll at 412 px, no intrusive interstitials or dialogs on load (Playwright)
- IndexNow is set up: key file /qlx2026indexnow8f7d9e4a3b2c1f0e.txt returns 200, and scripts/submit-indexnow.mjs exists in the repo
- robots.txt is valid (200), allows search and AI-search crawlers, and only blocks /api/ and /mcp
- No mixed content; lang=en, doctype, UTF-8 charset; 1 H1 per page, no heading-level skips on key pages; no missing alt text (the one empty alt is the Meta Pixel noscript 1x1 image, which is correct)

## Limitations

- transport_check.py skipped the TLS certificate section because traffic goes through the session's egress proxy; certificate expiry and chain were not verified (HTTPS loads without error in curl and Chromium)
- transport_check.py http->https redirect check failed through the proxy; replaced with curl measurements
- Lighthouse, Playwright and curl ran through an egress proxy that blocks googletagmanager.com, connect.facebook.net and img.youtube.com, so rendered checks saw the page without those third parties
- Search Console (index coverage, URL Inspection) and CrUX were not available
