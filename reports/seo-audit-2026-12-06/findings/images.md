# Image Audit: qualifiedleadsx.com

Tested 2026-12-06 · Pages sampled: /, /benchmarks/cost-per-booked-call, /appointment-setting, /about/gaurav-kapoor, /case-studies, /blog/appointment-setting-vs-cold-calling

## Images Score: 84/100
Served formats are modern (AVIF via next/image, WebP for static assets), all content images carry alt text, responsive srcset/sizes on next/image, native lazy loading below the fold, LCP hero preloaded with fetchPriority=high, and lab CLS is 0. Deductions: generic/numbered alt text on proof screenshots, one alt in Unicode math-bold characters, 19 plain <img> on the homepage without width/height (CLS-safe today because parents are sized), and a third-party YouTube maxresdefault.jpg preloaded on the homepage with no dimensions and unverified size.

## Summary
| Metric | Value |
|---|---|
| img elements (6 pages) | 144 (94 unique) |
| Missing alt | 0 |
| Empty alt | 6 (Facebook pixel only) |
| Generic alt | 9 |
| Unicode math-bold alt | 1 |
| Served AVIF / WebP / unverified | 103 / 15 / 26 |
| Over 200 KB (probed) | 0 (max 146 KB AVIF) |
| No width/height | 71 (mostly next/image fill in sized parents; 19 plain img on /) |
| Lazy loading | native on below-fold images; hero not lazy |

Probe notes: 26 unverified: 20 skipped by the 50-image probe limit on the homepage (static /images2/random/cropped/*.webp, spot-checked 23-29 KB by curl), 1 img.youtube.com (host blocked in session), 6 Facebook pixel 1x1 (not an image).

## Findings

### IMG-01 Generic numbered alt text on proof screenshots (Low)
- Evidence: 9 images alt='Verified client output screenshot 1'..'9' (/QualifiedScreenshots/web/client-result-0N.webp); also 'Client funnel preview', 'Performance snapshot'.
- Recommendation: Describe what each screenshot shows, e.g. 'Meta Ads Manager: 453 med spa appointments at $22.93 cost per result'. Gives image search and AI multimodal systems the fact, not a label.
- Effort: Low · Surface: Codebase/CMS · Verify: parse_html.py: no alt matching 'screenshot \d+'.

### IMG-02 Alt text written in Unicode math-bold characters (Low)
- Evidence: /case-studies: alt '𝑯𝒐𝒘 𝒂 𝑺𝒊𝒎𝒑𝒍𝒆 𝑭𝒖𝒏𝒏𝒆𝒍 𝑫𝒆𝒍𝒊𝒗𝒆𝒓𝒆𝒅 𝒂 20.3𝑿 𝑹𝑶𝑨𝑺...' (copied from an Instagram caption). Screen readers read each glyph as a math symbol; search engines may not normalise it.
- Recommendation: Normalise to plain text (NFKC) when importing captions into alt/titles; also review other caption-derived alts that open with hooks like 'Alright, this is wild...'.
- Effort: Low · Surface: Codebase/CMS · Verify: No characters in U+1D400-U+1D7FF in alt attributes.

### IMG-03 Third-party YouTube thumbnail preloaded on homepage without dimensions (Low)
- Evidence: <link rel=preload as=image href=https://img.youtube.com/vi/e5za2tPu7ZI/maxresdefault.jpg>; <img> has no width/height/loading. Size not verifiable (host blocked here); maxresdefault JPEGs are typically large and not AVIF/WebP.
- Recommendation: Self-host the VSL poster as AVIF/WebP via next/image with explicit sizes, or use i.ytimg.com/vi_webp/<id>/hqdefault.webp; drop the preload unless it is the LCP element on desktop.
- Effort: Low · Surface: Codebase/CMS · Verify: Lighthouse LCP element and 'Properly size images' audits.

### IMG-04 Plain <img> elements without width/height on homepage marquee (Info)
- Evidence: 18 /images2/random/cropped/*.webp images (9 duplicated for marquee) lack width/height; parents are sized (h-full w-full) and Lighthouse lab CLS = 0.
- Recommendation: Add width/height (or aspect-ratio) for robustness; mark the duplicated marquee copies aria-hidden with alt='' so screen readers do not read each image twice.
- Effort: Low · Surface: Codebase/CMS · Verify: parse_html.py no_dims count on /.

### IMG-05 Very wide srcset candidates (w=3840) for card thumbnails (Info)
- Evidence: Case-study card images expose srcset up to w=3840 (largest probed 146 KB AVIF). With sizes set, browsers pick smaller candidates, so real transfer is lower.
- Recommendation: Constrain next.config images.deviceSizes / imageSizes for card components to the maximum rendered width x2.
- Effort: Low · Surface: Codebase/CMS · Verify: Network panel on /case-studies at 1440px.

## What works
- All 94 unique content images have alt text; tracking pixel correctly uses alt=''
- AVIF served via next/image (103 probed) and WebP for static assets; no probed image over 200 KB
- srcset + sizes on next/image components; native loading=lazy + decoding=async below the fold
- Hero image preloaded with fetchPriority=high; lab CLS 0
- Descriptive alts on people/funnel screenshots (e.g. 'Jason - Roofing Ads funnel screenshot'); og:image 1200x630 with og:image:alt


Raw: raw/geo/img/*.json (parse_html.py --probe-images).