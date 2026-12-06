# Performance - qualifiedleadsx.com

Audited 2026-12-06. **Score: 68/100.** Lab mobile performance is middling: CLS is 0 everywhere, but the homepage misses LCP (3.5-3.7 s) and TBT (~1 s), driven by about 9-10 s of main-thread work (GSAP, three.js plus Lenis, a 3.5k-node DOM and style/layout). /appointment-setting is close to passing (LCP about 2.8 s). Third-party tags were blocked in the lab, so real-world numbers are likely worse. No field data was available.

## Lighthouse mobile (lab, simulated throttling)

| URL | Run | Score | FCP | LCP | TBT | CLS | SI | TTFB | Transfer | Main thread | JS exec |
|---|---|---|---|---|---|---|---|---|---|---|---|
| / | 1 | 64 | 2.44 s | 3.53 s | 948 ms | 0 | 4.51 s | 227 ms | 885 KiB | 9.0 s | 3.1 s |
| / | 2 | 61 | 2.42 s | 3.67 s | 1050 ms | 0 | 4.66 s | 226 ms | 888 KiB | 10.1 s | 3.5 s |
| /appointment-setting | 1 | 78 | 2.38 s | 2.81 s | 531 ms | 0 | 3.92 s | 232 ms | 512 KiB | 6.4 s | 2.3 s |
| /appointment-setting | 2 | 91 | 2.38 s | 2.75 s | 82 ms | 0 | 3.75 s | 259 ms | 512 KiB | 3.1 s | 1.1 s |

Method: Lighthouse 12.2.1 CLI, mobile form factor, simulated throttling (Moto G Power profile, slow 4G), performance category only, 2 runs per URL on the live site, headless Chromium (Playwright build chromium-1243, --no-sandbox). LCP element taken from an in-page PerformanceObserver in Playwright (Pixel 7 emulation, no throttling), because Lighthouse's LCP-element, layout-shift and render-blocking audits errored in this Chromium build ('Cannot read properties of undefined (reading frame_sequence)').

## LCP element

- **/:** Hero section <div class='sticky top-0 h-screen ... bg-[url(/images/hero-wave-mobile.webp)] bg-cover'>: a CSS background image /images/hero-wave-mobile.webp (30,926 bytes, WebP). It is already preloaded with fetchPriority=high and media=(max-width: 767px). Playwright LCP 1,884 ms unthrottled.
- **/appointment-setting:** Text paragraph <p class='mt-1.5 text-[0.95rem] ... text-fog'> 'Appointment setting means replying to new leads within minutes...' (Playwright LCP 1,684 ms unthrottled). The preloaded hero image appointment-setting-hero.jpg is not the LCP element on mobile.
- **other_key_pages:** /lead-generation-agency, /for/insurance-agencies and /meta-ads-agency: text paragraphs (LCP 1,464-1,828 ms unthrottled)

## INP

INP cannot be measured: it is a field-only metric and needs real-user data (CrUX or RUM). No CrUX/PageSpeed API data was available in this session. TBT is the lab proxy, and the homepage TBT (948-1,050 ms) suggests INP risk.

## HTML composition

| Page | HTML (raw) | RSC payload | Inline SVG | class attrs | JSON-LD | DOM nodes |
|---|---|---|---|---|---|---|
| / | 541,526 B | 17.1% | 21.7% (303) | 41.4% | 3.0% | 3,508 |
| /appointment-setting | 320,666 B | 42.9% | 11.7% (97) | 24.2% | 4.5% | 1,528 |
| /lead-generation-agency | 283,700 B | 34.9% | 14.0% (96) | 28.6% | 4.5% | 1,500 |

## Findings

### [High] Homepage mobile LCP needs improvement and TBT is high (lab)
- **Evidence:** Lighthouse mobile on /: performance 64 and 61; LCP 3,532 and 3,668 ms (needs improvement band 2.5-4.0 s); TBT 948 and 1,050 ms; FCP 2,437 and 2,423 ms; Speed Index 4,515 and 4,659 ms; TTI 6,710 and 6,628 ms; CLS 0. The LCP resource (hero-wave-mobile.webp, 31 KB) is preloaded with high priority, and TTFB is 227 ms, so most of the LCP time is render delay behind main-thread work, not image download. LCP subparts could not be computed because the Lighthouse trace audit errored.
- **Recommendation:** Cut the main-thread work before first render (next findings): load GSAP, three.js and Lenis only after LCP or user interaction (dynamic import with ssr:false plus requestIdleCallback or IntersectionObserver), or drop them on mobile. Consider making the hero a plain <img>/next/image with priority rather than a CSS background on a sticky h-screen 'Flowscroll' container, so it can paint before the scroll-animation JS hydrates.
- **Effort:** Medium (1-3 days) | **Surface:** Codebase/CMS
- **Verify:** Lighthouse mobile on / (median of 3 or more runs): LCP 2.5 s or less, TBT 200 ms or less; then CrUX LCP p75 once data exists

### [High] Heavy animation libraries ship on every page: three.js, Lenis and GSAP
- **Evidence:** package.json depends on three@0.143, lenis, gsap and motion. The live chunk /_next/static/chunks/1494-0cd79416a5968d32.js (104,165 bytes transfer, the largest script) contains three.js and Lenis and loads on both / and /appointment-setting. Chunk c15bf2b0-bfa95b308e62c6cc.js (GSAP) costs 2,211 ms of CPU on / and 2,157 ms on /appointment-setting (bootup-time). Total script transfer is about 382-385 KB on both pages (23-24 requests). Unused JS flagged: chunk 3873 wastes 24 KB on / and 38 KB on /appointment-setting.
- **Recommendation:** Scope three.js to the one component that needs it via next/dynamic so it is not in a shared chunk. Replace Lenis smooth-scroll on touch devices (native scrolling is better for INP and scroll jank). Replace simple GSAP reveals with CSS transitions or animation-timeline, or with the already-installed motion library, but not both. Run `next build` with @next/bundle-analyzer to confirm which routes pull 1494 and c15bf2b0.
- **Effort:** Medium | **Surface:** Codebase/CMS
- **Verify:** Lighthouse: total JS transfer under about 250 KB on /appointment-setting; chunk with 'three' absent from pages without 3D

### [High] Main-thread work of 3-10 s on mobile, dominated by script, style and layout
- **Evidence:** mainthread-work-breakdown on / run 1: Script Evaluation 3,083 ms, Other 2,556 ms, Style & Layout 2,513 ms, Rendering 604 ms (total 9,001 ms; run 2 10,109 ms). /appointment-setting: 6,436 ms and 3,097 ms. Longest task: 841 ms from chunk 1255-31f47ebe9b12c7e5.js on /. Homepage DOM is 3,528 nodes (Lighthouse) with 303 inline SVGs and 90 images, which drives the 2.5 s style and layout cost. /appointment-setting run variance (TBT 531 vs 82 ms) shows CPU noise in the test container, so treat single runs with caution.
- **Recommendation:** Shrink the homepage DOM: collapse duplicated logo-marquee and testimonial sets (render one copy and animate with CSS), use an SVG sprite instead of 303 inline SVGs, lazy-render below-fold sections (content-visibility: auto on long sections, or client components that mount on intersection). Avoid layout-triggering scroll handlers (sticky h-screen sections driven by JS).
- **Effort:** Medium-High | **Surface:** Codebase/CMS
- **Verify:** Lighthouse mainthread-work-breakdown under about 4 s and dom-size under about 1,500-2,000 on /

### [Medium] FCP about 2.4 s on mobile across both pages
- **Evidence:** FCP 2,377-2,437 ms on all 4 runs despite TTFB of 226-259 ms. Each page loads one render-blocking stylesheet /_next/static/css/30445ed76bb471de.css (22.4 KB transfer, VeryHigh priority). The Lighthouse render-blocking audit errored, so its exact blocking time is unknown.
- **Recommendation:** Test Next's experimental inlineCss (or critters-style critical CSS) for the 22 KB Tailwind bundle, and confirm fonts use next/font with display:swap (font-display audit passed). Keep the GTM preload (<link rel=preload ... gtag/js>) but make sure gtag runs with strategy='afterInteractive' or 'lazyOnload'; preloading a third-party script competes with the hero for bandwidth.
- **Effort:** Low-Medium | **Surface:** Codebase/CMS
- **Verify:** Lighthouse FCP 1.8 s or less on mobile

### [Medium] Homepage preloads assets that are not the LCP element
- **Evidence:** Homepage <head> preloads (a) the header logo /_next/image?url=/images/qualified-leadsx.webp at w=1080 (1x) and w=2048 (2x), although it renders at h-4/h-5 (16-20 px tall, intrinsic 1000x444); (b) a third-party image https://img.youtube.com/vi/e5za2tPu7ZI/maxresdefault.jpg (the VSL cover, a raw <img> below the hero, and the largest YouTube thumbnail size); (c) the gtag script. /appointment-setting preloads appointment-setting-hero.jpg (mobile picks w=750, 29 KB), but its LCP is a text paragraph.
- **Recommendation:** Remove `priority` from the header logo or give it `sizes='120px'` (or set width/height to its real rendered size) so it fetches about 200-300 px wide. Drop the YouTube thumbnail preload and use a self-hosted, sized WebP/AVIF poster through next/image with lazy loading (or a lite-youtube facade). Keep the hero-wave-mobile.webp preload, which is correct.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify:** View-source of / shows a single image preload (the hero); Lighthouse network shows the logo under about 10 KB

### [Medium] Video poster JPGs are not optimized (about 109 KiB savings on the homepage)
- **Evidence:** Lighthouse modern-image-formats on /: 109 KiB potential savings from raw JPG posters that bypass next/image: /testimonials/69624f63f8a93b76e0751a55-poster.jpg (101,606 bytes transfer, 40.5 KB savings), /training/fb-agency-client-256-to-4k-poster.jpg (76,278 bytes), /training/fb-mva-agency-deep-dive-poster.jpg (47,523 bytes), /training/DPHgI7fEuIA-poster.jpg (45,390 bytes), /training/fb-dwy-client-reaction-poster.jpg. Images make up 436 KB of the 885 KiB homepage total (20 requests).
- **Recommendation:** Convert the posters to AVIF/WebP at the displayed size (about 400-800 px wide), or render them through next/image (AVIF/WebP is already enabled in next.config.ts). Use preload='none' on the <video> elements.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify:** Lighthouse modern-image-formats passes; homepage image bytes under about 250 KB

### [Low] /appointment-setting LCP is just above 2.5 s; hero image slightly oversized
- **Evidence:** /appointment-setting: performance 78 and 91, LCP 2,807 and 2,746 ms (just above the 2.5 s good threshold), TBT 531 and 82 ms, CLS 0, 512 KiB transfer. uses-responsive-images flags 17 KiB.
- **Recommendation:** The same JS reductions as on the homepage will bring LCP under 2.5 s, because the LCP is text and waits on the main thread. Tighten `sizes` on the hero image.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify:** Lighthouse LCP 2.5 s or less on /appointment-setting

### [Info] Real-world performance not measured: no field data, third-party tags blocked in the lab
- **Evidence:** No CrUX/PSI data was available. The lab runs could not load www.googletagmanager.com (gtag G-QQLRYFBWPL), connect.facebook.net (fbevents.js) or img.youtube.com (the sandbox egress proxy refused them, status -1), so third-party CPU and bytes are missing from every number above. Real-user TBT/INP and LCP will likely be somewhat worse.
- **Recommendation:** Check CrUX in PageSpeed Insights or Search Console's Core Web Vitals report for origin and URL-level LCP, INP and CLS at p75. Load the Meta Pixel and gtag through Partytown or with strategy='lazyOnload' where attribution allows.
- **Effort:** Low | **Surface:** Off-Site Accounts
- **Verify:** PageSpeed Insights field section for https://www.qualifiedleadsx.com/ shows p75 LCP, INP and CLS

## What works

- CLS is 0 on every Lighthouse run and every Playwright page load (5 pages)
- TTFB is fast (226-259 ms in Lighthouse): static prerendered HTML served from cache (x-nextjs-cache: HIT, s-maxage=31536000)
- HTML compresses well (541 KB to 64.5 KB on /), and text compression, minification, legacy-JS and duplicated-JS audits all pass
- The homepage LCP resource is a small (31 KB) WebP that is preloaded with fetchPriority=high and a mobile media query
- Static assets are immutable and cached for 1 year (uses-long-cache-ttl passes); offscreen images are lazy-loaded (offscreen-images passes)
- AVIF/WebP is enabled for next/image; font-display passes
- Inner service pages are much lighter than the homepage (512 KiB vs 885 KiB, about 1,500 vs 3,500 DOM nodes)

## Limitations

- Lighthouse 12.2.1 with Chromium build 1243: LCP element, LCP breakdown, layout-shift, render-blocking and lcp-lazy-loaded audits errored (frame_sequence trace error). The LCP element was taken from Playwright PerformanceObserver instead (unthrottled, so its timings are not comparable to Lighthouse LCP)
- Only 2 runs per URL as requested; /appointment-setting runs diverged (TBT 531 vs 82 ms), so CPU contention in the container adds noise
- Third-party scripts (GTM/gtag, Meta Pixel, YouTube) were blocked by the sandbox proxy
- Chromium ran headless with --no-sandbox (the container does not support the Chromium sandbox); this does not affect metrics
- INP is field-only and was not measured; no CrUX data
