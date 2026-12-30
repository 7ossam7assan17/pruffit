"use client";

import { useRef, useState } from "react";

import { useSektionFertig } from "./KursLektion";

// One play button for one dialogue, printed at the head of that dialogue. The
// native audio element is kept out of sight: on a phone its own controls take a
// full row and look nothing like the rest of the page.
export default function KursDialogAudio({ src }: { src: string | null }) {
  const sektion = useSektionFertig();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [laeuft, setLaeuft] = useState(false);

  // A chapter with no recording gets no button at all: a speaker that makes no
  // sound reads as a broken page.
  if (!src) return null;

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play();
    } else {
      audio.pause();
    }
  }

  return (
    <span className="lesson-listen dlg-listen">
      <audio
        ref={audioRef}
        preload="none"
        src={src}
        onPlay={() => setLaeuft(true)}
        onPause={() => setLaeuft(false)}
        onEnded={() => {
          setLaeuft(false);
          sektion?.fertig();
        }}
      >
        <track kind="captions" />
      </audio>
      <span>اسمع الحوار كامل بصوتين</span>
      <button
        type="button"
        onClick={toggle}
        aria-label={laeuft ? "وقف الحوار" : "اسمع الحوار كامل"}
        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--accent)]"
      >
        {laeuft ? (
          <svg viewBox="0 0 24 24" width={13} height={13} fill="currentColor" aria-hidden="true">
            <rect x="7" y="6" width="3.4" height="12" rx="1" />
            <rect x="13.6" y="6" width="3.4" height="12" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width={13} height={13} fill="currentColor" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5z" />
          </svg>
        )}
      </button>
    </span>
  );
}
