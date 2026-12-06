# Backlinks: qualifiedleadsx.com (audit 2026-12-06)

**Backlink Health Score: INSUFFICIENT DATA (0/7 factors scored from scoreable sources).** Tier 0 environment (no Moz, Bing, Keywords Everywhere or DataForSEO keys). Validator `validate_backlink_report.py`: PASS.

## Data sources and coverage

| Source | Result | Confidence |
|---|---|---|
| Semrush export, 1 Dec 2026 (owner-provided) | Used as the primary evidence | Third-party vendor data |
| Common Crawl web graph (`commoncrawl_graph.py`) | **Failed** for all 5 domains. The agent proxy returned 403 for data.commoncrawl.org and index.commoncrawl.org | Not Assessed |
| `verify_backlinks.py` (3 directory profiles found via WebSearch) | **Could not check.** DNS resolution failed in the sandbox, so the result is "error", not "lost" | Not Assessed |
| `domain_history.py` | whois unavailable (TCP/43 blocked) | Not Assessed |
| Homepage outbound links (raw/homepage.html) | Parsed | Parsed (0.95) |

## Profile overview (Semrush, 1 Dec 2026)

| Metric | QLX | Read |
|---|---|---|
| Authority Score | 2 | Critical |
| Referring domains / backlinks | 2,200 / 2,300 | About 1 link per domain, which fits a link blast |
| RDs rated 0 to 10 | 99% | Critical |
| RDs rated 11 to 20 / 51 to 60 | 4 / 1 | Almost no quality tier |
| .shop/.store/.website RDs | 907 (41%) | Spam-TLD cluster |
| RDs linking only to the homepage | 1,998 (about 91%) | Unnatural target distribution |
| Network graph | "Suspicious" | Pattern network |
| Anchors | "high quality ... online cheap", "reliable contextual ... seo results" | Spam-template anchors with nothing to do with lead generation |

Competitors (Semrush): lyfemarketing.com AS 48 / 10,600 RDs / 65,600 traffic; belkins.io AS 41; callboxinc.com AS 39; clicksgeek.com AS 35. Common Crawl comparison: Not Assessed (blocked).

## Findings

### BL-1 Critical: the link profile is almost all spam and contributes no usable authority
- **Evidence:** see the table above. The only genuine third-party mentions found were directory profiles (Clutch, Agency Spotter, TechBehemoths, Sortlist, Crunchbase, ZoomInfo), and the directory pages seen showed no reviews.
- **Recommendation:** treat the site as having about zero earned authority. Google's link-spam systems mostly ignore links like these, so they do not help, and the site has nothing else under them. Stop any paid "SEO link package". Build earned, relevant links: reviews on Clutch, G2 and DesignRush; places in the "best appointment setting / lead generation / Facebook ads agency" listicles that hold the money SERPs; podcast and guest features; data PR from the /benchmarks pages; client and partner links.
- **Effort:** High, ongoing. **Surface:** off-page.
- **Verify:** monthly in Semrush and the GSC Links report. The count of RDs rated over 20 should rise, the share of branded anchors should rise, and AS should move off 2.

### BL-2 High: manual-action risk is low to moderate and stays unknown until GSC is checked
- **Evidence:** the pattern matches Google's link-spam policy description. No GSC Manual Actions data was provided. It is also unknown whether the links were bought or are third-party or negative-SEO spam.
- **Recommendation:** the owner checks GSC > Security & Manual Actions > Manual actions. If "Unnatural links to your site" is present, disavow and send a reconsideration request. Also ask any past SEO vendor whether links were purchased.
- **Effort:** Low (15 min). **Verify:** the GSC Manual actions page reads "No issues detected".

### BL-3 Medium: do a scoped disavow review and act only on its result (nothing was submitted)
What a review involves:
1. Export all referring domains from the Semrush Backlink Audit and from GSC Links (GSC is authoritative).
2. Whitelist the real citations: Clutch, Sortlist, Agency Spotter, TechBehemoths, Crunchbase, the social profiles, and the single domain rated 51 to 60 (after a manual check).
3. Pick domain-level candidates: the .shop/.store/.website cohort, domains whose only link is a homepage link with a spam-template anchor, and domains with no topical relevance.
4. Check 30 to 50 by hand. Build a `domain:` file. The owner reviews it and uploads it through the Disavow links tool.

Do this only if a manual action exists or the owner confirms that links were bought. Otherwise it is optional. Disavowing alone will not raise rankings. **Effort:** Medium (4 to 6 h).

### BL-4 Critical: the authority gap to SERP competitors is about 20 times or more
- **Evidence:** QLX ranks for 12 keywords, best position 44. Belkins appeared in 4 of the 6 category WebSearch result sets checked. QLX appeared in none.
- **Recommendation:** do not expect head-term rankings within 6 to 12 months. Go after niche and long-tail terms, and get onto the third-party pages that already rank.

### BL-5 Info: homepage outbound links are clean
External links go only to social profiles, Google Maps, Clutch, Crunchbase, Sortlist and Agency Spotter. There is no sign of reciprocal links or a link exchange.

### BL-6 Info: the free data sources were blocked
Re-run the audit with a free Moz API key or the GSC Links export to get a scoreable profile.
