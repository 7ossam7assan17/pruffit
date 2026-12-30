"use client";

import { useState } from "react";

import { embedUrl, seiteUrl, type LessonVideo } from "@/lib/lesson-videos";

// The lesson's videos. Nothing is requested from the publisher until the
// learner presses play: no frame, no cookie, no data on a page nobody asked for.
export default function KursVideo({ videos }: { videos: LessonVideo[] }) {
  const [offen, setOffen] = useState<number | null>(null);

  if (videos.length === 0) return null;

  return (
    <div className="space-y-4">
      {videos.map((video, index) => (
        <div key={video.youtubeId} className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-bold leading-6 text-[var(--ink)]">{video.titelAr}</p>
              <p className="mt-0.5 text-xs leading-5 text-[var(--muted)]" dir="ltr">
                {video.titelDe}
              </p>
            </div>
            <span
              dir="ltr"
              className="shrink-0 whitespace-nowrap rounded-md bg-[var(--icon-bg)] px-2 py-0.5 text-[10px] font-bold text-[var(--green-deep)]"
            >
              {video.quelle}
            </span>
          </div>

          <div className="mt-2 aspect-video w-full overflow-hidden rounded-lg bg-black/80">
            {offen === index ? (
              <iframe
                src={embedUrl(video)}
                title={video.titelAr}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setOffen(index)}
                className="flex h-full w-full flex-col items-center justify-center gap-2 text-white"
                aria-label={`شغّل الفيديو: ${video.titelAr}`}
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-white/15 text-2xl">▶</span>
                <span className="text-xs">اضغط للتشغيل (يُعرض من {video.quelle})</span>
              </button>
            )}
          </div>

          <a
            href={seiteUrl(video)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-xs font-semibold text-[var(--green)] underline"
          >
            مشاهدة الفيديو على قناة {video.quelle}
          </a>
        </div>
      ))}
    </div>
  );
}
