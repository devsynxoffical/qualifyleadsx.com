"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Play, RotateCcw, SkipForward } from "lucide-react";

type Props = {
  src: string;
  poster?: string;
  title: string;
  next: { href: string; title: string };
};

/**
 * Case study video. Nothing downloads until the visitor presses play; when the
 * video ends, a panel offers the next case study.
 */
export function CaseStudyVideo({ src, poster, title, next }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);

  const start = () => {
    setStarted(true);
    setEnded(false);
    requestAnimationFrame(() => {
      const v = ref.current;
      if (!v) return;
      v.currentTime = 0;
      void v.play().catch(() => {});
    });
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-black shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
      <video
        ref={ref}
        src={started ? src : undefined}
        poster={poster}
        controls={started && !ended}
        playsInline
        preload="none"
        aria-label={`Video: ${title}`}
        onEnded={() => setEnded(true)}
        className="mx-auto aspect-[9/16] max-h-[76vh] w-full bg-black object-contain"
      />

      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/70 via-black/10 to-black/20"
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-lime text-ink shadow-[0_0_50px_-6px_var(--color-lime)] transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 h-8 w-8 fill-current" />
          </span>
          <span className="absolute bottom-5 left-5 rounded-full border border-white/15 bg-black/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-lime backdrop-blur">
            Watch the breakdown
          </span>
        </button>
      )}

      {ended && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-black/85 px-6 text-center backdrop-blur-sm">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime">Up next</p>
          <p className="max-w-xs text-balance text-lg font-semibold leading-snug text-white">{next.title}</p>
          <Link
            href={next.href}
            className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-bold text-ink transition hover:shadow-[0_0_40px_-8px_var(--color-lime)]"
          >
            <SkipForward className="h-4 w-4" />
            Play next case study
          </Link>
          <button type="button" onClick={start} className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-lime">
            <RotateCcw className="h-3.5 w-3.5" />
            Watch again
          </button>
        </div>
      )}
    </div>
  );
}
