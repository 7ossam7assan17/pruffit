"use client";

import { useState } from "react";
import type { LeseLektion, Uebung } from "@/lib/personalisieren";
import { speakGermanSlow } from "@/lib/speech";

export default function LeseClient({ lektion, uebung }: { lektion: LeseLektion; uebung: Uebung }) {
  const [antworten, setAntworten] = useState<Record<number, number>>({});
  const [geprueft, setGeprueft] = useState<Record<number, boolean>>({});
  const [uebungAntwort, setUebungAntwort] = useState<number | null>(null);
  const [uebungGeprueft, setUebungGeprueft] = useState(false);

  return (
    <div className="space-y-3">
      <p className="text-base font-extrabold text-[var(--ink)]">{lektion.titel}</p>

      <div className="app-card app-pad">
        <p dir="ltr" className="text-sm leading-8 text-[var(--ink)]">{lektion.text}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {lektion.woerter.map((w) => (
            <button
              key={w.de}
              type="button"
              onClick={() => void speakGermanSlow(w.de)}
              className="rounded-full bg-[var(--icon-bg)] px-3 py-1.5 text-[11px] font-bold text-[var(--green)]"
            >
              <bdi dir="ltr">{w.de}</bdi> · {w.ar}
            </button>
          ))}
        </div>
      </div>

      {lektion.fragen.map((frage, i) => (
        <div key={i} className="app-card app-pad">
          <p dir="ltr" className="text-sm font-semibold leading-7 text-[var(--ink)]">{frage.text}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {frage.options.map((opt, j) => {
              const gewaehlt = antworten[i] === j;
              const richtig = geprueft[i] && j === frage.correct;
              const falsch = geprueft[i] && gewaehlt && j !== frage.correct;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={geprueft[i]}
                  onClick={() => setAntworten((a) => ({ ...a, [i]: j }))}
                  className={[
                    "rounded-xl border px-3 py-2 text-xs font-bold",
                    richtig ? "border-emerald-500 bg-emerald-50 text-emerald-800" : "",
                    falsch ? "border-red-400 bg-red-50 text-red-800" : "",
                    !geprueft[i] && gewaehlt ? "border-[var(--ink)] bg-[var(--icon-bg)]" : "",
                    !geprueft[i] && !gewaehlt ? "border-[var(--line)] text-[var(--ink)]" : "",
                  ].join(" ")}
                >
                  <bdi dir="ltr">{opt}</bdi>
                </button>
              );
            })}
          </div>
          {!geprueft[i] ? (
            <button
              type="button"
              disabled={antworten[i] === undefined}
              onClick={() => setGeprueft((g) => ({ ...g, [i]: true }))}
              className="mt-2 rounded-xl bg-[var(--ink)] px-3 py-2 text-xs font-bold text-[var(--paper)] disabled:opacity-40"
            >
              تحقق
            </button>
          ) : (
            <p className="mt-2 text-[11px] leading-6 text-[var(--muted)]">{frage.why}</p>
          )}
        </div>
      ))}

      <div className="app-card app-pad">
        <p className="text-xs font-bold text-[var(--muted)]">تمرين على نفس الدرس</p>
        <p dir="ltr" className="mt-1 text-sm font-semibold leading-7 text-[var(--ink)]">{uebung.frage}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {uebung.options.map((opt, j) => {
            const gewaehlt = uebungAntwort === j;
            const richtig = uebungGeprueft && j === uebung.correct;
            const falsch = uebungGeprueft && gewaehlt && j !== uebung.correct;
            return (
              <button
                key={opt}
                type="button"
                disabled={uebungGeprueft}
                onClick={() => setUebungAntwort(j)}
                className={[
                  "rounded-xl border px-3 py-2 text-xs font-bold",
                  richtig ? "border-emerald-500 bg-emerald-50 text-emerald-800" : "",
                  falsch ? "border-red-400 bg-red-50 text-red-800" : "",
                  !uebungGeprueft && gewaehlt ? "border-[var(--ink)] bg-[var(--icon-bg)]" : "",
                  !uebungGeprueft && !gewaehlt ? "border-[var(--line)] text-[var(--ink)]" : "",
                ].join(" ")}
              >
                <bdi dir="ltr">{opt}</bdi>
              </button>
            );
          })}
        </div>
        {!uebungGeprueft ? (
          <button
            type="button"
            disabled={uebungAntwort === null}
            onClick={() => setUebungGeprueft(true)}
            className="mt-2 rounded-xl bg-[var(--ink)] px-3 py-2 text-xs font-bold text-[var(--paper)] disabled:opacity-40"
          >
            تحقق
          </button>
        ) : (
          <p className="mt-2 text-[11px] leading-6 text-[var(--muted)]">{uebung.regel} {uebung.why}</p>
        )}
      </div>
    </div>
  );
}
