# Fix Kit: qualifiedleadsx.com (6 December 2026)

| File | What it is | Where it goes | Ready to paste |
|---|---|---|---|
| 04-titles-and-descriptions.csv | Proposed titles and descriptions (url, current, proposed, rationale) | Page metadata | Yes. Respect the 14 Dec lock on the 6 locked pages. |
| schema-breadcrumb-case-study.jsonld | Breadcrumb without the duplicate "Home" entry | Case study and blog templates | Yes |
| schema-blogposting-author-publisher.jsonld | BlogPosting with Person author and Organization publisher by @id | Blog post template | Yes |
| 05-copy-and-offsite.md | Figure reconciliation and directory profile text | Site copy and off-site profiles | No: see TO CONFIRM |

## Deployment checklist
1. Apply the schema fixes, then validate in the Rich Results Test.
2. Reconcile figures per 05-copy-and-offsite.md.
3. Add the security headers in next.config.ts.
4. Re-crawl and confirm.

## TO CONFIRM (owner)
- How the "$150M+ client revenue", "$50M+ managed" and "125+ case studies" figures are calculated. Use them only with a stated method, or remove them.
- The source and period of the 88.3% show rate.
- Which engagements carry the 90-day guarantee. The footer says all; the terms page says "certain engagements".
- The real upload dates of the 88 videos.
- The correct primary location for directory profiles (New Delhi office, Wyoming registered address).
- A LinkedIn company page URL, to replace the founder's personal profile in the Organization sameAs.
