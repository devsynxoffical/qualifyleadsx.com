"use client";

import { useEffect, useState } from "react";
import { Play, Clock } from "lucide-react";

const SEEK_EVENT = "qlx:video-seek";

/** Small "watch this part" button: scrolls to the player and starts it at `seconds`. */
export function SeekButton({ seconds, label, targetId = "watch" }: { seconds: number; label: string; targetId?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(new CustomEvent(SEEK_EVENT, { detail: seconds }));
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-lime/30 bg-lime/[0.07] px-3 py-1 font-mono text-[11px] font-bold text-lime transition-colors hover:border-lime hover:bg-lime/15"
    >
      <Play className="h-3 w-3 fill-current" />
      {label}
    </button>
  );
}

export type VideoChapter = { time: string; seconds: number; title: string };

/**
 * Click-to-play YouTube player with a chapter list. The iframe is only loaded
 * after the first click (poster facade), and picking a chapter reloads the
 * player at that timestamp. Chapters are plain buttons so the list is readable
 * without JavaScript.
 */
export function YouTubeChapters({
  videoId,
  title,
  duration,
  chapters,
}: {
  videoId: string;
  title: string;
  duration: string;
  chapters: VideoChapter[];
}) {
  const [start, setStart] = useState<number | null>(null);

  useEffect(() => {
    // Deep link: /page?t=802 opens the player at that second (used by Clip schema URLs).
    const t = Number(new URLSearchParams(window.location.search).get("t"));
    if (Number.isFinite(t) && t > 0) setStart(Math.floor(t));
    // Jump buttons elsewhere on the page ask the player to seek.
    const onSeek = (e: Event) => {
      const s = (e as CustomEvent<number>).detail;
      if (typeof s === "number") setStart(s);
    };
    window.addEventListener(SEEK_EVENT, onSeek);
    return () => window.removeEventListener(SEEK_EVENT, onSeek);
  }, []);
  const active = start === null ? -1 : chapters.reduce((at, c, i) => (c.seconds <= start ? i : at), 0);

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-stretch">
      {/* Player */}
      <div className="min-w-0">
        <div className="group relative overflow-hidden rounded-3xl border border-lime/25 bg-black shadow-[0_20px_60px_rgba(0,0,0,0.7)]">
          <div className="relative aspect-video w-full">
            {start === null ? (
              <button
                type="button"
                onClick={() => setStart(0)}
                aria-label={`Play video: ${title}`}
                className="absolute inset-0 block h-full w-full cursor-pointer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
                  alt={`${title} video cover`}
                  width={1280}
                  height={720}
                  loading="eager"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-lime/50 bg-lime text-ink shadow-[0_0_45px_rgba(201,242,107,0.5)] transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                  <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
                </span>
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-[11px] font-bold text-white">
                  <Clock className="h-3.5 w-3.5 text-lime" />
                  {duration}
                </span>
              </button>
            ) : (
              <iframe
                key={start}
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&start=${start}`}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            )}
          </div>
        </div>
      </div>

      {/* Chapters */}
      <div className="relative min-w-0">
      <div className="flex flex-col overflow-hidden rounded-3xl border border-line bg-[#07120a] lg:absolute lg:inset-0">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-lime">Chapters</p>
          <p className="font-mono text-[11px] text-mist">{chapters.length} parts</p>
        </div>
        <ol className="max-h-[340px] flex-1 overflow-y-auto overscroll-contain p-2 lg:max-h-none lg:min-h-0">
          {chapters.map((c, i) => (
            <li key={c.seconds}>
              <button
                type="button"
                onClick={() => setStart(c.seconds)}
                aria-current={i === active ? "true" : undefined}
                className={`flex w-full cursor-pointer items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                  i === active ? "bg-lime/10" : "hover:bg-white/[0.04]"
                }`}
              >
                <span
                  className={`mt-0.5 w-14 shrink-0 rounded-md border px-1.5 py-0.5 text-center font-mono text-[11px] font-bold ${
                    i === active ? "border-lime/50 bg-lime text-ink" : "border-lime/25 bg-lime/[0.06] text-lime"
                  }`}
                >
                  {c.time}
                </span>
                <span className={`text-sm leading-snug ${i === active ? "font-semibold text-white" : "text-fog"}`}>{c.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      </div>
    </div>
  );
}
