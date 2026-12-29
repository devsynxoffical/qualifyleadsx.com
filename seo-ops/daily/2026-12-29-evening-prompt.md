# Evening plan, 29 Dec 2026

## What the morning left open

- No third striking distance page: every page with enough data is inside the 7-day rule until 30 Dec.
- Step 1 (clean) had found no broken links, but links to noindex pages were not counted.

## Finding

- The 20 indexed location pages still link to the hidden (noindex) city pages in their "Cities" and "Other locations" lists: 9 to 13 links per hidden page.
- Search Console by day for location pages: 382 impressions on 14 Dec, 143 on 19 Dec, 39 on 21 Dec, 2 on 23 Dec. The fall started before the noindex change of 25 Dec, and the pages that fell (UK, Australia, Melbourne, Sydney, London) are all still indexed (URL inspection today: "Submitted and indexed", last crawl 8 Dec).

## Work

1. Clean (`app/lead-generation-agency/[slug]/page.tsx`, template only, no content change):
   - "Cities" and "Other locations" lists show indexed location pages only.
   - Empty "Other locations" column is not drawn; label reads "Up one level" when no indexed city is listed.
   - The parent link and the hub `/lead-generation-agency` keep every page reachable.
2. No content edits: the data gives no reason for more today.

## Checks

- Type check, build, `seo:validate`, `seo:links` (0 broken, 0 orphans), 390 and 1366 px on four location pages, live check on four location pages and `/`.

## IndexNow

- 5 sent in the last 24 hours. Send 5 location URLs.
