import Link from "next/link";
import type { ReactNode } from "react";
import type { AnswerContent } from "@/lib/answer-content";

/**
 * 29 Nov 2026 (AEO/GEO): "direct answers" block for landing pages. Each question is its own
 * H2 followed by a short answer-first paragraph (class aeo-answer, read by the speakable
 * selector) and optional detail, plus an optional table of published results. Styling reuses
 * the existing section, panel and table classes used across the site. Text supports
 * [anchor](/path) links. Every figure must come from a published campaign.
 */
function rich(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const rx = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = rx.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <Link key={m.index} href={m[2]} className="text-lime underline decoration-lime/40 underline-offset-2 hover:decoration-lime">
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function AnswerSection({ content }: { content?: AnswerContent }) {
  if (!content) return null;
  return (
    <section className="border-t border-line bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-lime">{content.eyebrow}</p>
        {content.intro ? <p className="max-w-3xl text-base leading-relaxed text-mist sm:text-lg">{rich(content.intro)}</p> : null}
        <div className="mt-10 space-y-10">
          {content.items.map((it) => (
            <div key={it.q} className="max-w-3xl">
              <h2 className="text-2xl font-bold text-fog sm:text-3xl">{it.q}</h2>
              <p className="aeo-answer mt-3 text-base leading-relaxed text-fog sm:text-lg">{rich(it.a)}</p>
              {it.more?.map((m, i) => (
                <p key={i} className="mt-3 text-base leading-relaxed text-mist">
                  {rich(m)}
                </p>
              ))}
            </div>
          ))}
        </div>
        {content.table ? (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-fog sm:text-3xl">{content.table.title}</h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-panel text-fog">
                  <tr>
                    {content.table.head.map((h) => (
                      <th key={h} scope="col" className="px-4 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {content.table.rows.map((r, ri) => (
                    <tr key={ri} className="border-t border-line text-mist">
                      {r.map((c, ci) => (
                        <td key={ci} className={`px-4 py-3 align-top ${ci === 0 ? "font-medium text-fog" : ""}`}>
                          {rich(c)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {content.table.source ? <p className="mt-3 text-xs leading-relaxed text-dim">{rich(content.table.source)}</p> : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
