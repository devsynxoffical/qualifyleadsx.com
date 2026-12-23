# seo-ops (qualifiedleadsx.com)

Working folder for the daily SEO recovery programme, set up 23 Dec 2026.

- `plan.md`: keep and improve, merge, noindex, 404 or 410 and redirect lists. Items marked "needs owner approval" are not acted on until approved.
- `log.md`: one line per SEO change (date, page, change, keyword, before position). Used for the 7-day rule.
- `pages.csv`: every built URL with type, keyword, word count, shared text, indexable, sitemap, last edit, 90-day Search Console figures and status.
- `keywords.csv`: tracked keyword and page pairs with current and target position. Volume and difficulty are blank until a keyword tool is available.
- `similarity.csv`: shared text and unique word count for each page inside its template group.
- `data/`: Search Console exports (Queries, Pages, Countries, QueryPages). Refreshed every Monday.
- `daily/YYYY-MM-DD.md`: the daily report.
- `tools/inventory.py`: rebuilds pages.csv, keywords.csv and similarity.csv after `npm run build`.
- `tools/live-check.cjs`: opens changed pages on the live site and checks status, title, canonical, schema, links, console errors and layout.
- `daily/YYYY-MM-DD-prompt.md`: the detailed prompt the daily run writes for itself before working.
- `tools/export_gsc.py`: turns a saved Search Console response into a CSV in `data/`.

Older history is in `docs/seo-log.md`.
