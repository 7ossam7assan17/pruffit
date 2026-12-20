"use client";

import { useEffect, useState } from "react";

import { preloadClip, speakGerman, unlockAudio, warmClips } from "@/lib/speech";

// One small speaker button for a single German sentence. It plays the
// pre-recorded clip when the sentence has one and falls back to /api/tts, so an
// example sentence sounds exactly like the rest of the site.
export default function AudioButton({
  text,
  label = "اسمع المثال",
  compact = false,
}: {
  text: string;
  label?: string;
  compact?: boolean;
}) {
  const [state, setState] = useState<"idle" | "loading" | "failed">("idle");

  // the manifest loads once per page, and the sentence this button plays is
  // fetched as soon as a finger or the pointer comes near it
  useEffect(() => {
    warmClips();
  }, []);

  async function play() {
    unlockAudio();
    setState("loading");
    const outcome = await speakGerman(text, () => setState("idle"));
    setState(outcome === "failed" ? "failed" : "idle");
  }

  return (
    <button
      type="button"
      onClick={() => void play()}
      onPointerEnter={() => void preloadClip(text)}
      onPointerDown={() => void preloadClip(text)}
      onFocus={() => void preloadClip(text)}
      disabled={state === "loading"}
      aria-label={label}
      className={
        compact
          ? "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-700 disabled:text-slate-300"
          : "inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2.5 py-1 text-xs font-semibold text-blue-700 disabled:text-slate-400"
      }
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9.5h3L12 5v14l-5-4.5H4z" />
        <path d="M16 9a4 4 0 0 1 0 6" />
        <path d="M18.5 6.5a8 8 0 0 1 0 11" />
      </svg>
      {compact ? null : <span>{state === "loading" ? "بيشتغل…" : label}</span>}
    </button>
  );
}
