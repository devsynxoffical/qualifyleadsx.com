"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

export type SortableColumn = {
  key: string;
  label: string;
  /** Highlight the column in lime. */
  accent?: boolean;
  /** Sort as text instead of by the first number in the cell. */
  text?: boolean;
};

type Row = Record<string, string>;

/** First number in a cell such as "$85 to $190" or "24% to 31%". */
function firstNumber(value: string): number {
  const m = value.replace(/,/g, "").match(/-?\d+(\.\d+)?/);
  return m ? parseFloat(m[0]) : Number.POSITIVE_INFINITY;
}

/**
 * Table with click-to-sort column headers. Rows are rendered on the server in the
 * order given, so the full table is in the HTML; sorting only reorders it.
 */
export function SortableTable({
  columns,
  rows,
  caption,
}: {
  columns: SortableColumn[];
  rows: Row[];
  caption?: string;
}) {
  const [sort, setSort] = useState<{ key: string; dir: "asc" | "desc" } | null>(null);

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    const copy = [...rows];
    copy.sort((a, b) => {
      const cmp = col?.text
        ? a[sort.key].localeCompare(b[sort.key])
        : firstNumber(a[sort.key]) - firstNumber(b[sort.key]);
      return sort.dir === "asc" ? cmp : -cmp;
    });
    return copy;
  }, [rows, columns, sort]);

  function toggle(key: string) {
    setSort((s) => (s?.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }));
  }

  return (
    <div className="overflow-x-auto border border-line rounded-xl">
      <table className="w-full text-left text-sm">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead className="bg-paper/5 text-paper border-b border-line">
          <tr>
            {columns.map((c) => {
              const active = sort?.key === c.key;
              const Icon = !active ? ArrowUpDown : sort.dir === "asc" ? ArrowUp : ArrowDown;
              return (
                <th
                  key={c.key}
                  scope="col"
                  aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
                  className="p-0 font-semibold"
                >
                  <button
                    type="button"
                    onClick={() => toggle(c.key)}
                    className={`flex w-full items-center gap-2 p-4 text-left hover:bg-paper/5 transition ${c.accent ? "text-lime" : ""}`}
                  >
                    <span>{c.label}</span>
                    <Icon aria-hidden className={`h-3.5 w-3.5 shrink-0 ${active ? "opacity-100" : "opacity-50"}`} />
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {sorted.map((row) => (
            <tr key={row[columns[0].key]} className="hover:bg-paper/[0.02] transition">
              {columns.map((c, i) => (
                <td
                  key={c.key}
                  className={`p-4 ${i === 0 ? "font-medium text-paper" : `font-mono ${c.accent ? "text-lime" : "text-slate-300"}`}`}
                >
                  {row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
