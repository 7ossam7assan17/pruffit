"use client";

import { useMemo, useState } from "react";

import { speakGermanSlow } from "@/lib/speech";

export interface StundeSchritt {
  erklaerung: { text: string; beispielDe?: string; beispielAr?: string };
  woerter: { de: string; ar: string }[];
  fragen: {
    q: string;
    options: string[];
    optionsAr?: string[];
    correct: number;
    whyWrong: string[];
  }[];
  titel: string;
}

// One session, one screen at a time: Frau Layl explains, asks, corrects, and
// offers the next question. No page changes, no lists.
export default function StundeClient({ stunde }: { stunde: StundeSchritt }) {
  const [schritt, setSchritt] = useState(0); // 0 = explanation, then one per question
  const [gewaehlt, setGewaehlt] = useState<number | null>(null);
  const [geprueft, setGeprueft] = useState(false);
  const [richtig, setRichtig] = useState(0);
  const [fertig, setFertig] = useState(false);

  const frage = stunde.fragen[Math.min(schritt, stunde.fragen.length) - 1];
  const gesamt = stunde.fragen.length;
  const fortschritt = useMemo(() => Math.round((Math.min(schritt, gesamt) / gesamt) * 100), [schritt, gesamt]);

  if (fertig) {
    return (
      <div className="app-card app-pad">
        <p className="text-sm font-bold text-[var(--ink)]">خلصت حصة النهاردة</p>
        <p className="mt-2 text-3xl font-extrabold text-[var(--green)]">
          {richtig} من {gesamt}
        </p>
        <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
          كل غلطة اتسجلت في نموذج مستواك، وحصة بكرة هتبدأ من weakest نقطة عندك.
        </p>
        <button
          type="button"
          onClick={() => {
            setSchritt(0);
            setGewaehlt(null);
            setGeprueft(false);
            setRichtig(0);
            setFertig(false);
          }}
          className="mt-4 w-full rounded-2xl bg-[var(--ink)] px-4 py-3 text-sm font-bold text-white"
        >
          ابدأ حصة بكرة
        </button>
      </div>
    );
  }

  if (schritt === 0) {
    return (
      <div className="space-y-3">
        <div className="app-card app-pad">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--icon-bg)] text-base">🎧</span>
            <div>
              <p className="text-sm font-bold text-[var(--ink)]">فراو ليل</p>
              <p className="text-xs text-[var(--muted)]">{stunde.titel}</p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-8 text-[var(--ink)]">{stunde.erklaerung.text}</p>
          {stunde.erklaerung.beispielDe ? (
            <p dir="ltr" className="mt-2 rounded-xl bg-[var(--icon-bg)] px-3 py-2 text-sm font-semibold text-[var(--green)]">
              {stunde.erklaerung.beispielDe}
            </p>
          ) : null}
          {stunde.erklaerung.beispielAr ? (
            <p className="mt-1 text-xs leading-6 text-[var(--muted)]">{stunde.erklaerung.beispielAr}</p>
          ) : null}
        </div>

        <div className="app-card app-pad">
          <p className="text-xs font-bold text-[var(--muted)]">كلمات الحصة</p>
          <div className="mt-2 space-y-2">
            {stunde.woerter.map((wort) => (
              <div key={wort.de} className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] px-3 py-2">
                <div>
                  <p dir="ltr" className="text-sm font-bold text-[var(--ink)]">{wort.de}</p>
                  <p className="text-xs text-[var(--muted)]">{wort.ar}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void speakGermanSlow(wort.de)}
                  className="rounded-full bg-[var(--icon-bg)] px-3 py-1.5 text-xs font-bold text-[var(--green)]"
                >
                  استمع
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSchritt(1)}
          className="w-full rounded-2xl bg-[var(--ink)] px-4 py-3 text-sm font-bold text-white"
        >
          يلا نبدأ
        </button>
      </div>
    );
  }

  if (!frage) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-[var(--muted)]">
        <span>
          سؤال {Math.min(schritt, gesamt)} من {gesamt}
        </span>
        <span>{fortschritt}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--line)]">
        <div className="h-full rounded-full bg-[var(--green)]" style={{ width: `${fortschritt}%` }} />
      </div>

      <div className="app-card app-pad">
        <p className="text-sm font-bold text-[var(--ink)]">فراو ليل بتسألك</p>
        <p dir="ltr" className="mt-2 text-base font-semibold leading-8 text-[var(--ink)]">{frage.q}</p>
        <div className="mt-3 space-y-2">
          {frage.options.map((option, i) => {
            const istRichtig = geprueft && i === frage.correct;
            const istFalsch = geprueft && gewaehlt === i && i !== frage.correct;
            return (
              <button
                key={option}
                type="button"
                disabled={geprueft}
                onClick={() => setGewaehlt(i)}
                className={[
                  "flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-start text-sm",
                  istRichtig ? "border-emerald-500 bg-emerald-50 text-emerald-900" : "",
                  istFalsch ? "border-red-400 bg-red-50 text-red-900" : "",
                  !geprueft && gewaehlt === i ? "border-[var(--ink)] bg-[var(--icon-bg)]" : "",
                  !geprueft && gewaehlt !== i ? "border-[var(--line)]" : "",
                ].join(" ")}
              >
                <span dir="ltr" className="font-semibold">{option}</span>
                {frage.optionsAr?.[i] ? <span className="text-xs text-[var(--muted)]">{frage.optionsAr[i]}</span> : null}
              </button>
            );
          })}
        </div>

        {!geprueft ? (
          <button
            type="button"
            disabled={gewaehlt === null}
            onClick={() => {
              setGeprueft(true);
              if (gewaehlt === frage.correct) setRichtig((n) => n + 1);
            }}
            className="mt-3 w-full rounded-2xl bg-[var(--ink)] px-4 py-3 text-sm font-bold text-white disabled:opacity-40"
          >
            تحقق
          </button>
        ) : (
          <div className="mt-3">
            <p
              className={[
                "rounded-xl px-3 py-2 text-sm font-bold",
                gewaehlt === frage.correct ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800",
              ].join(" ")}
            >
              {gewaehlt === frage.correct ? "صح ✔" : "غلط ✕"}
            </p>
            <p className="mt-2 text-sm leading-7 text-[var(--ink)]">
              الصحيح: <span dir="ltr" className="font-bold">{frage.options[frage.correct]}</span>
              {frage.whyWrong.find((text, i) => i !== frage.correct && text) ? (
                <>
                  {" — "}
                  {frage.whyWrong.find((text, i) => i !== frage.correct && text)}
                </>
              ) : null}
            </p>
            <button
              type="button"
              onClick={() => {
                if (schritt >= gesamt) {
                  setFertig(true);
                  return;
                }
                setSchritt((n) => n + 1);
                setGewaehlt(null);
                setGeprueft(false);
              }}
              className="mt-3 w-full rounded-2xl bg-[var(--green)] px-4 py-3 text-sm font-bold text-white"
            >
              السؤال اللي بعده
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
