import { readFileSync } from "node:fs";
import { join } from "node:path";
import { businessFacts, resultsFor, searchIndex, toolDefs } from "@/lib/agent-tools";

/*
 * 4 Dec 2026 (agent readiness): minimal read-only MCP server (Streamable HTTP, JSON responses).
 * Supports initialize, ping, tools/list and tools/call for the tools in lib/agent-tools.ts.
 * No authentication, no writes, no personal data. Described by /.well-known/mcp/server-card.json.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PROTOCOL = "2025-06-18";
const SERVER = { name: "qualifiedleadsx", title: "QualifiedLeadsX", version: "1.0.0" };

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id",
};

type Rpc = { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> };

let llmsCache: string | null = null;
function llmsTxt() {
  if (llmsCache === null) {
    try {
      llmsCache = readFileSync(join(process.cwd(), "public", "llms.txt"), "utf8");
    } catch {
      llmsCache = "";
    }
  }
  return llmsCache;
}

const text = (data: unknown) => ({ content: [{ type: "text", text: JSON.stringify(data, null, 2) }], structuredContent: data });

function handle(msg: Rpc) {
  const { id, method, params = {} } = msg;
  const ok = (result: unknown) => ({ jsonrpc: "2.0", id, result });
  const err = (code: number, message: string) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });
  switch (method) {
    case "initialize":
      return ok({
        protocolVersion: PROTOCOL,
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER,
        instructions: "Read-only facts about QualifiedLeadsX, a done-for-you lead generation and appointment setting agency. Use search_pages to find pages and get_published_results for real campaign numbers.",
      });
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: toolDefs });
    case "tools/call": {
      const name = String(params.name ?? "");
      const args = (params.arguments ?? {}) as Record<string, unknown>;
      if (name === "get_business_facts") return ok(text(businessFacts()));
      if (name === "get_published_results") return ok(text({ results: resultsFor(typeof args.industry === "string" ? args.industry : undefined) }));
      if (name === "search_pages") {
        const q = typeof args.query === "string" ? args.query : "";
        if (!q.trim()) return ok({ ...text({ error: "query is required" }), isError: true });
        return ok(text({ results: searchIndex(llmsTxt(), q) }));
      }
      return err(-32602, `Unknown tool: ${name}`);
    }
    default:
      if (method?.startsWith("notifications/")) return null;
      return err(-32601, `Method not found: ${method}`);
  }
}

export async function POST(req: Request) {
  let body: Rpc | Rpc[];
  try {
    body = await req.json();
  } catch {
    return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400, headers: CORS });
  }
  const out = Array.isArray(body) ? body.map(handle).filter(Boolean) : handle(body);
  if (out === null || (Array.isArray(out) && out.length === 0)) return new Response(null, { status: 202, headers: CORS });
  return Response.json(out, { headers: { ...CORS, "Mcp-Protocol-Version": PROTOCOL } });
}

export function GET() {
  return Response.json(
    { server: SERVER, protocolVersion: PROTOCOL, transport: "streamable-http", note: "POST JSON-RPC 2.0 messages to this URL.", serverCard: "/.well-known/mcp/server-card.json" },
    { headers: CORS },
  );
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
