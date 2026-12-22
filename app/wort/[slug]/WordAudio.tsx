"use client";

import { useState } from "react";

import { speakGerman, unlockAudio } from "@/lib/speech";
import { reportPlanActivity } from "@/lib/plan-activity";

export default function WordAudio({ text, planKey }: { text: string; planKey?: string }) {
  const [state, setState] = useState<"idle" | "loading" | "failed">("idle");

  async function play() {
    unlockAudio();
    setState("loading");
    const outcome = await speakGerman(text, () => setState("idle"));
    setState(outcome === "failed" ? "failed" : "idle");
    // the promise resolves when the clip finished playing, so this is real work
    if (outcome !== "failed" && planKey) reportPlanActivity(planKey);
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={() => void play()}
        disabled={state === "loading"}
        className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--icon-bg)] px-4 py-2 text-sm font-semibold text-[var(--green)] disabled:text-slate-400"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9.5h3L12 5v14l-5-4.5H4z" />
          <path d="M16 9a4 4 0 0 1 0 6" />
          <path d="M18.5 6.5a8 8 0 0 1 0 11" />
        </svg>
        {state === "loading" ? "جارٍ التشغيل…" : "اسمع النطق"}
      </button>
      {state === "failed" ? (
        <p className="mt-2 text-xs text-amber-800">الصوت غير متاح على هذا الجهاز الآن.</p>
      ) : null}
    </div>
  );
}
