# SEO Recovery Prompt, version 2 (owner, 2 Jan 2027): working summary for qualifiedleadsx.com

Pasted by the owner in the session chat on 2 Jan 2027. It replaces the 23 Dec prompt. Day 0 was done in December; every run does the daily loop. This file is a summary; the chat holds the full text.

## Goals (90 days)

- Turn impressions into clicks (CTR is near 0%).
- Move pages at positions 8 to 40 into the top 5.
- Every important page crawled, indexed and internally linked.
- Make the site citable by AI answers.

## Hard rules

- White hat only. No Google Indexing API: list new or changed URLs in the daily report (max 10) for the owner to request indexing.
- 7-day rule per URL (seo-ops/log.md). One main keyword per page.
- Only facts already on the site or given by the owner; gaps as `[[TODO: owner input: ...]]`.
- No em or en dashes.
- Ask before: deleting a page, changing a URL, any redirect, robots.txt, sitemap generator, theme or framework, DNS, analytics or Search Console settings, more than 1 new page a day, noindex of more than 5 pages.
- Every change is its own commit, message like `seo(title): /path what changed`. Log line: date | URL | type | main keyword | position before | commit hash.
- Build and test after every change; revert on failure. Keep design and voice.

## Daily loop

1. Technical cleanup, up to 30 URLs.
2. CTR fixes, 3 pages: most impressions at positions 1 to 15, not edited in 7 days. Title 50 to 60 characters with the query first and a reason to click; description 140 to 155 with a proof point and a call to action; H1 matches intent; 40 to 60 word answer block under the H1. Log old and new.
3. Striking distance, 3 pages (positions 8 to 40): missing subtopics, a table or process or checklist or case study, 4 to 6 FAQs with schema, 3 to 5 links in and 2 to 4 out, schema, visible "Last updated" line.
4. Intent mismatch, 1 page.
5. New content, 1 page, only after steps 1 to 4 and after the owner approves the topic list.
6. AEO and GEO, 15 minutes: llms.txt, definition sentence on service pages, Organization and Person schema, consistent names, quotable statistics with source.
7. Report: changes with commit hash, cleanup counts, URLs to submit, items waiting for approval and TODOs, problems not fixed. Mondays: 7 days against the 7 before, top 20 keywords, indexed page count.

## Site tasks (section 7.1)

1. `/blog/how-much-does-a-lead-generation-agency-cost` ("lead generation cost" 215 impressions at 13.5): cost table at the top (pricing model, typical range, what is included), answer block, new title and description. Last edited 31 Dec, so open from 7 Jan.
2. Cannibalisation: `/motivated-seller-leads` owns buying and pricing terms; `/for/real-estate-investors` is retargeted to "lead generation for real estate investors"; link between them. Retarget done 2 Jan.
3. "done for you lead generation" ranks with the comparison page: strengthen a dedicated done-for-you section or page and link the comparison page to it.
4. `/benchmarks/*` and `/tools/*` stay as linkable assets; each links to its matching service page.
5. Target US, UK, Canada and Australia buyer terms; India wording on one page and the Google Business Profile only.

## Off-page (owner)

- Each month prepare one linkable asset and a pitch email template (for this site: close rate and cost per lead benchmarks).
