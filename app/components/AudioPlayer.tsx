"use client";

import { useRef, useState } from "react";

// A lesson with no screen: it plays, the pause runs long enough to answer out
// loud, the model answer follows. One control, nothing else.
export default function AudioPlayer({ src, titel, dauer }: { src: string; titel: string; dauer: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [laeuft, setLaeuft] = useState(false);
  const [anteil, setAnteil] = useState(0);

  const umschalten = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setLaeuft(true);
    } else {
      el.pause();
      setLaeuft(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6">
      <p className="text-xs font-bold text-[var(--muted)]">{titel} · {dauer}</p>

      <button
        type="button"
        onClick={umschalten}
        aria-label={laeuft ? "إيقاف" : "تشغيل"}
        className="grid h-32 w-32 place-items-center rounded-full bg-[var(--green-deep)] text-white shadow-lg"
      >
        <span className="text-4xl">{laeuft ? "❚❚" : "▶"}</span>
      </button>

      <div className="h-1 w-48 overflow-hidden rounded-full bg-[var(--line)]">
        <div className="h-full rounded-full bg-[var(--green-deep)]" style={{ width: `${anteil}%` }} />
      </div>

      <audio
        ref={ref}
        src={src}
        preload="auto"
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          setAnteil(el.duration ? (el.currentTime / el.duration) * 100 : 0);
        }}
        onEnded={() => {
          setLaeuft(false);
          setAnteil(0);
        }}
      />
    </div>
  );
}
