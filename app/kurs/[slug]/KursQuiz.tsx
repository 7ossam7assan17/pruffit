"use client";

import Link from "next/link";
import { useState } from "react";

import { markiereFertig } from "@/lib/kurs-progress";
import type { KursQuizFrage } from "@/lib/kurs";

// The five questions at the end of a lesson. Answering all of them finishes the
// lesson, which is what opens the next one. A wrong answer shows the reason, so
// the exercise teaches instead of only scoring.
export default function KursQuiz({
  lektionId,
  fragen,
  naechsterSlug,
  naechsterTitel,
}: {
  lektionId: string;
  fragen: KursQuizFrage[];
  naechsterSlug?: string;
  naechsterTitel?: string;
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [fertig, setFertig] = useState(false);

  const beantwortet = Object.keys(answers).length;
  const richtig = fragen.reduce((sum, frage, index) => (answers[index] === frage.correctIndex ? sum + 1 : sum), 0);

  function waehlen(index: number, option: number) {
    if (answers[index] !== undefined) return;
    const next = { ...answers, [index]: option };
    setAnswers(next);
    if (Object.keys(next).length === fragen.length) {
      markiereFertig(lektionId);
      setFertig(true);
    }
  }

  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-4" aria-labelledby="kurs-quiz">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="kurs-quiz" className="text-base font-bold text-slate-900">
          تمرين الدرس
        </h2>
        <span className="text-xs text-slate-500">
          {beantwortet} من {fragen.length}
        </span>
      </div>

      <ol className="mt-4 space-y-5">
        {fragen.map((frage, index) => {
          const gewaehlt = answers[index];
          const beantwortetHier = gewaehlt !== undefined;
          return (
            <li key={frage.frage}>
              <p dir="ltr" className="text-right text-sm font-semibold leading-7 text-slate-900">
                {index + 1}. {frage.frage}
              </p>
              <div className="mt-2 grid gap-2">
                {frage.options.map((option, optionIndex) => {
                  const istRichtig = optionIndex === frage.correctIndex;
                  const istGewaehlt = gewaehlt === optionIndex;
                  const style = !beantwortetHier
                    ? "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                    : istRichtig
                      ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                      : istGewaehlt
                        ? "border-rose-300 bg-rose-50 text-rose-900"
                        : "border-slate-200 bg-white text-slate-400";
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => waehlen(index, optionIndex)}
                      disabled={beantwortetHier}
                      dir="ltr"
                      className={`min-h-11 rounded-xl border px-3 py-2 text-right text-sm font-medium transition ${style}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {beantwortetHier ? (
                <p className="mt-2 text-xs leading-6 text-slate-600">{frage.warumAr}</p>
              ) : null}
            </li>
          );
        })}
      </ol>

      {fertig ? (
        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-sm font-bold text-emerald-900">
            خلصت الدرس — {richtig} من {fragen.length} صح.
          </p>
          {naechsterSlug ? (
            <Link
              href={`/kurs/${naechsterSlug}`}
              className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-slate-900 px-4 text-sm font-bold text-white"
            >
              الدرس اللي بعده: {naechsterTitel}
            </Link>
          ) : (
            <p className="mt-2 text-xs text-emerald-900">ده آخر درس منشور في المسار لحد دلوقتي.</p>
          )}
          <Link href="/kurs" className="mt-3 block text-xs font-semibold text-emerald-900 underline">
            رجوع لقايمة الدروس
          </Link>
        </div>
      ) : null}
    </section>
  );
}
