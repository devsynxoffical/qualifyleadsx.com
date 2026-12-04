"use client";

import { useEffect } from "react";
import { businessFacts, resultsFor, searchIndex, toolDefs } from "@/lib/agent-tools";

/*
 * 4 Dec 2026 (agent readiness): registers read-only WebMCP tools for in-browser agents
 * (navigator.modelContext). Same tools as the /mcp server, plus book_strategy_call, which
 * opens the booking form. Does nothing in browsers without WebMCP. No UI.
 */
type ToolResult = { content: { type: "text"; text: string }[] };
type Tool = {
  name: string;
  description: string;
  inputSchema: object;
  annotations?: { readOnlyHint?: boolean };
  execute: (args: Record<string, unknown>) => Promise<ToolResult>;
};
type ModelContext = {
  registerTool?: (tool: Tool) => unknown;
  provideContext?: (ctx: { tools: Tool[] }) => unknown;
};

const asText = (data: unknown): ToolResult => ({ content: [{ type: "text", text: JSON.stringify(data, null, 2) }] });

export function WebMcpTools() {
  useEffect(() => {
    const mc = (navigator as unknown as { modelContext?: ModelContext }).modelContext;
    if (!mc) return;
    const defs = Object.fromEntries(toolDefs.map((t) => [t.name, t]));
    const tools: Tool[] = [
      { ...defs.get_business_facts, annotations: { readOnlyHint: true }, execute: async () => asText(businessFacts()) },
      {
        ...defs.get_published_results,
        annotations: { readOnlyHint: true },
        execute: async (a) => asText({ results: resultsFor(typeof a?.industry === "string" ? a.industry : undefined) }),
      },
      {
        ...defs.search_pages,
        annotations: { readOnlyHint: true },
        execute: async (a) => {
          const res = await fetch("/llms.txt");
          return asText({ results: searchIndex(await res.text(), typeof a?.query === "string" ? a.query : "") });
        },
      },
      {
        name: "book_strategy_call",
        description: "Open the QualifiedLeadsX booking form so the user can request a free 30-minute strategy call. Navigates the current tab to /book-your-call.",
        inputSchema: { type: "object", properties: {}, additionalProperties: false },
        execute: async () => {
          window.location.assign("/book-your-call#book");
          return asText({ ok: true, url: `${window.location.origin}/book-your-call#book`, note: "The user fills in and submits the form themselves." });
        },
      },
    ];
    try {
      if (typeof mc.registerTool === "function") tools.forEach((t) => mc.registerTool!(t));
      else if (typeof mc.provideContext === "function") mc.provideContext({ tools });
    } catch {
      /* agent runtime refused a tool: ignore, the page works the same */
    }
  }, []);
  return null;
}
