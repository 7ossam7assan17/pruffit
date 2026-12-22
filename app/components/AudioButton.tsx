"use client";

import { useEffect, useRef, useState } from "react";

import { preloadClip, primeAudio, speakGerman, unlockAudio, warmClips } from "@/lib/speech";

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
  const ref = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    warmClips();
    primeAudio();
    // the clip of a button that is about to be seen is fetched before the tap
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      void preloadClip(text);
      return;
    }
    const beobachter = new IntersectionObserver(
      (eintraege) => {
        if (eintraege.some((eintrag) => eintrag.isIntersecting)) {
          void preloadClip(text);
          beobachter.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    beobachter.observe(el);
    return () => beobachter.disconnect();
  }, [text]);

  async function play() {
    unlockAudio();
    setState("loading");
    // A button that stays grey reads as broken, so the loading state never
    // outlives the sound: after 2.2 s the button is usable again whatever
    // the voice did.
    const ruhe = window.setTimeout(() => setState("idle"), 2200);
    const outcome = await speakGerman(text, () => setState("idle"));
    window.clearTimeout(ruhe);
    setState(outcome === "failed" ? "failed" : "idle");
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => void play()}
      onPointerEnter={() => void preloadClip(text)}
      onPointerDown={() => void preloadClip(text)}
      onFocus={() => void preloadClip(text)}
      disabled={state === "loading"}
      aria-label={label}
      className={
        compact
          ? "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--accent)] disabled:opacity-40"
          : "inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--line)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--green)] disabled:text-slate-400"
      }
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9.5h3L12 5v14l-5-4.5H4z" />
        <path d="M16 9a4 4 0 0 1 0 6" />
        <path d="M18.5 6.5a8 8 0 0 1 0 11" />
      </svg>
      {compact ? null : <span>{state === "loading" ? "جارٍ التشغيل…" : label}</span>}
    </button>
  );
}
