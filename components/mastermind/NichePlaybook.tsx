"use client";

import { useState } from "react";
import { ChevronDown, Quote } from "lucide-react";
import { SeekButton } from "@/components/ui/YouTubeChapters";

export type PlaybookNiche = {
  id: string;
  niche: string;
  lever: string;
  intro: string;
  at: string;
  seconds: number;
  age: string;
  interests: string[];
  angles: { name: string; trigger: string; hook: string; script: string }[];
  sample: { at: string; seconds: number; script: string };
  copy: { angle: string; first: string; rest: string };
  questions: string[];
};

const label = "font-mono text-[11px] font-bold uppercase tracking-widest text-lime";
const card = "rounded-2xl border border-white/10 bg-black/40 p-5 sm:p-6";

/**
 * One niche at a time: audiences, angles, ad copy and form questions side by
 * side. Every panel stays in the HTML (inactive ones are only hidden), so the
 * full playbook is readable by search engines and without JavaScript.
 */
export function NichePlaybook({ niches }: { niches: PlaybookNiche[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="mx-auto max-w-6xl">
      <div role="tablist" aria-label="Insurance niche" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {niches.map((n, i) => (
          <button
            key={n.id}
            type="button"
            role="tab"
            id={`tab-${n.id}`}
            aria-selected={i === active}
            aria-controls={n.id}
            onClick={() => setActive(i)}
            className={`cursor-pointer rounded-2xl border px-4 py-3.5 text-sm font-bold transition-colors duration-200 sm:text-[15px] ${
              i === active
                ? "border-lime bg-lime text-ink"
                : "border-white/15 bg-[#07120a] text-white hover:border-lime/50 hover:text-lime"
            }`}
          >
            {n.niche}
          </button>
        ))}
      </div>

      {niches.map((n, i) => (
        <div
          key={n.id}
          id={n.id}
          role="tabpanel"
          aria-labelledby={`tab-${n.id}`}
          hidden={i !== active}
          className="mt-5 scroll-mt-24 rounded-[28px] border border-white/10 bg-[#07120a] p-5 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 max-w-3xl">
              <p className={label}>Main lever: {n.lever}</p>
              <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{n.niche}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{n.intro}</p>
            </div>
            <SeekButton seconds={n.seconds} label={`Watch from ${n.at}`} />
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {/* Audiences */}
            <div className={card}>
              <p className={label}>1 · Audiences to test</p>
              <p className="mt-2 text-xs text-slate-400">{n.age}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {n.interests.map((it) => (
                  <li key={it} className="rounded-full border border-lime/20 bg-lime/[0.05] px-3 py-1 text-xs font-medium text-white">
                    {it}
                  </li>
                ))}
              </ul>
            </div>

            {/* Form questions */}
            <div className={card}>
              <p className={label}>2 · Lead form questions</p>
              <ol className="mt-4 space-y-2.5">
                {n.questions.map((q, k) => (
                  <li key={q} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-lime/40 font-mono text-[11px] font-bold text-lime">
                      {k + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-white">{q}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 border-t border-line pt-3 font-mono text-[11px] uppercase tracking-widest text-slate-400">
                Then: full name · email · phone
              </p>
            </div>

            {/* Angles */}
            <div className={card}>
              <p className={label}>3 · Three ad angles</p>
              <ol className="mt-4 space-y-3">
                {n.angles.map((a, k) => (
                  <li key={a.name}>
                    <details className="group/script rounded-xl border border-line bg-black/40 open:border-lime/30">
                      <summary className="flex cursor-pointer list-none items-start gap-3 px-4 py-3.5 [&::-webkit-details-marker]:hidden">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime font-mono text-[11px] font-bold text-ink">
                          {k + 1}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-bold text-white">{a.name}</span>
                            <span className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-300">
                              {a.trigger}
                            </span>
                          </span>
                          <span className="mt-1 block text-sm font-semibold leading-snug text-lime">{a.hook}</span>
                        </span>
                        <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-lime transition-transform duration-300 group-open/script:rotate-180" />
                      </summary>
                      <p className="border-t border-line px-4 py-4 text-sm leading-relaxed text-slate-200">{a.script}</p>
                    </details>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-xs text-slate-400">Tap an angle to read its full script.</p>
            </div>

            {/* Sample ad and ad copy */}
            <div className={`${card} flex flex-col gap-5`}>
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className={`${label} flex items-center gap-2`}>
                    <Quote className="h-3.5 w-3.5" />4 · Sample video ad
                  </p>
                  <SeekButton seconds={n.sample.seconds} label={n.sample.at} />
                </div>
                <p className="mt-3 text-sm italic leading-relaxed text-white">{n.sample.script}</p>
              </div>
              <div className="border-t border-line pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className={label}>5 · Ad copy</p>
                  <span className="rounded-full border border-lime/25 bg-lime/[0.06] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-lime">
                    {n.copy.angle}
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold leading-snug text-white">
                  {n.copy.first} <span className="font-normal text-slate-400">… See more</span>
                </p>
                <details className="group/copy mt-3">
                  <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-xs font-semibold text-lime [&::-webkit-details-marker]:hidden">
                    Read the rest of the copy
                    <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-open/copy:rotate-180" />
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{n.copy.rest}</p>
                </details>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
