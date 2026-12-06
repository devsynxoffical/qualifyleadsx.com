# Agent Readiness: qualifiedleadsx.com

Tested 2026-12-06

## Summary
- Lighthouse Agentic Browsing: **3/3** (mobile, Lighthouse 13.5.0, local run). Desktop not measured (PSI quota).
- Agent-UX heuristic: unavailable (no plugin Chromium); HTML fallback clean (44 buttons, 203 anchors, 0 div-onclick, 0 unlabeled inputs).
- Measured P0 failures: 1 (WAF treatment of bingbot/Applebot UAs). What most limits agents today: host-level bot protection, not the page.

## Lighthouse audits
- agent-accessibility-tree: pass
- cumulative-layout-shift: pass (0)
- llms-txt: pass
- ard-schema: not applicable (no ai-catalog.json)
- webmcp-registered-tools: not applicable (testing browser exposed no WebMCP API)
- webmcp-form-coverage: not applicable
- webmcp-schema-validity: not applicable

Note: Lighthouse was run with Chrome --no-sandbox because the container runs as root and the plugin launcher could not start Chrome.

Paths to add counted audits (options, not goals): publish /.well-known/ai-catalog.json if there are agent resources (ard-schema); WebMCP audits count only in a WebMCP-enabled browser.

## HTTP and markup checks
- server-rendered: pass (3,698 words without JS)
- robots-reachable: pass (200, 16 groups)
- robots-ai-groups: pass
- content-signal: pass (every group: search=yes, ai-input=yes, ai-train=no)
- llms-txt: pass (llms-full.txt 200)
- markdown-delivery: pass (Accept: text/markdown -> text/markdown, Vary: Accept; /index.md 200)
- http-404: pass
- webmcp-entry-point: warn (navigator.modelContext only)
- webmcp-tools: pass (1 registerTool call site; 4 tools in source)
- ai-catalog.json: n/a 404
- agent-card.json: n/a 404
- api-catalog/oauth: n/a 404
- waf-ua-matrix: GPTBot 429; bingbot/Applebot 403 (curl); others 200

## MCP server
- server_card: 200 application/json at /.well-known/mcp/server-card.json (draft format, protocolVersion 2025-06-18, auth none)
- endpoint: /mcp POST initialize 200, tools/list returns get_business_facts, get_published_results, search_pages; tools/call get_business_facts and search_pages return data; GET /mcp returns a JSON descriptor
- annotations: tools/list returns no annotations (no readOnlyHint) although all three tools are read-only
- robots: /mcp is Disallowed in robots.txt (fine: MCP clients do not crawl; keeps it out of search)
- WebMCP (source): components/seo/WebMcpTools.tsx registers get_business_facts, get_published_results, search_pages (readOnlyHint true) and book_strategy_call (navigates to /book-your-call#book; user submits the form themselves) on navigator.modelContext via registerTool or provideContext.

## Access policy
- Training: GPTBot 429 at server; ClaudeBot, Google-Extended, CCBot, Applebot-Extended allowed by robots.txt with Content-Signal ai-train=no.
- Search: Googlebot, OAI-SearchBot, Claude-SearchBot, PerplexityBot 200; Bingbot 403; Applebot 403.
- User-triggered: ChatGPT-User, Claude-User, Perplexity-User 200.

## Findings by priority

### [P0] AG-01 WAF returns 403 to bingbot and Applebot user agents and 429 to GPTBot
- Evidence: Hostinger LiteSpeed 403 (787 bytes) on /, /robots.txt, /llms.txt, deep page for bingbot/2.0 and Applebot UAs; GPTBot/1.3 gets 429 on content, 200 on robots.txt. Unverified traffic only.
- Fix: Allow verified search bots (reverse DNS / published IP ranges) in Hostinger bot protection; keep GPTBot block only if intended (ai-train=no). Confirm in BWT Live URL test and server logs.
- Effort: Low · Surface: Hosting · Verify: agentic_check.py --ua-matrix plus curl matrix; BWT Live URL 200.

### [P2] AG-02 WebMCP registered only on legacy navigator.modelContext
- Evidence: agentic_check webmcp-entry-point: navigator_modelContext true, document_modelContext false.
- Fix: Feature-detect document.modelContext first and fall back to navigator.modelContext. WebMCP is a draft (vendor matrix dates apply); optional enhancement.
- Effort: Low · Surface: Codebase/CMS · Verify: agentic_check.py webmcp-entry-point = pass.

### [P3] AG-03 /mcp tools lack annotations
- Evidence: tools/list response has no annotations field; WebMCP copies set readOnlyHint true.
- Fix: Add annotations {readOnlyHint:true, openWorldHint:false} to the three server tools so MCP clients can skip confirmation prompts safely.
- Effort: Low · Surface: Codebase/CMS · Verify: POST tools/list shows annotations.

### [P3] AG-04 llms.txt format hygiene
- Evidence: Lighthouse pass; format_notes: duplicate link (line 41 repeats line 31), items with link not at start (lines 42, 43, 47), list items without links in H2 sections (44, 48), malformed bare URL line 49.
- Fix: Start each H2 list item with [name](url); move prose into the preamble before the first H2.
- Effort: Low · Surface: Codebase/CMS · Verify: agentic_check.py llms-txt format_notes empty.

### [Info] AG-05 Lighthouse desktop and WebMCP tool audits not measured
- Evidence: PSI quota 429; headless Chrome 158 exposed no WebMCP API so webmcp-registered-tools was N/A.
- Fix: Re-run lighthouse_agentic.py --strategy both with a Google API key, and in a WebMCP-enabled Chrome, to list registered tools.
- Effort: Low · Surface: Audit tooling · Verify: lighthouse_agentic.py output.

## What works
- Lighthouse 13.5.0 Agentic Browsing 3/3 (mobile): accessibility tree clean, CLS 0, llms.txt valid
- Server-rendered HTML, real buttons/anchors, 68 landmarks, no div-onclick widgets, all inputs labelled
- Markdown content negotiation with Vary: Accept and .md siblings
- Content-Signal in every robots group; private paths (/api/, /mcp) not relied on for security
- Working, read-only, unauthenticated MCP server with server card; WebMCP booking tool navigates rather than submitting on the user's behalf
- Real 404s for unknown URLs (no catch-all 200)

## Standards status
WebMCP: draft (W3C CG), Chrome-only, checked 2026-12-06 against plugin vendor-matrix (facts dated 2026-09-23, >60 days old). Content-Signal: proposal (contentsignals.org). MCP Server Card at /.well-known/mcp/server-card.json: proposal. ai-catalog.json (ARD): draft. Web Bot Auth: IETF draft.
