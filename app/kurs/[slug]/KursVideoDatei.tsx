"use client";

import { useState } from "react";

import type { VideoDatei } from "@/lib/lesson-video-files";

// The lesson's own video file, first thing on the page: no account, no autoplay,
// and a lighter file on offer when the data plan matters.
export default function KursVideoDatei({ video }: { video: VideoDatei }) {
  const [klein, setKlein] = useState(false);
  const quelle = klein && video.srcKlein ? video.srcKlein : video.src;

  return (
    <section className="mt-4 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)]" aria-label="فيديو الدرس">
      <video
        key={quelle}
        controls
        preload="none"
        playsInline
        poster={video.poster}
        className="block w-full bg-black"
        style={{ aspectRatio: "16 / 9" }}
      >
        <source src={quelle} type="video/mp4" />
        متصفحك لا يشغّل الفيديو.
      </video>
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <p className="text-xs text-[var(--muted)]">
          {video.titel ?? "فيديو الدرس"}
          {video.dauer ? ` · ${video.dauer}` : ""}
        </p>
        {video.srcKlein ? (
          <button
            type="button"
            onClick={() => setKlein((wert) => !wert)}
            className="rounded-full border border-[var(--line)] px-3 py-1 text-[11px] font-bold text-[var(--ink)]"
          >
            {klein ? "الجودة الأعلى" : "جودة أقل (بيانات أقل)"}
          </button>
        ) : null}
      </div>
    </section>
  );
}
