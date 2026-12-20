"use client";

import Link from "next/link";
import { useState } from "react";

import { markiereFertig } from "@/lib/kurs-progress";
import type { KursFrage } from "@/lib/kurs";

const TYP_LABEL: Record<KursFrage["typ"], string> = {
  wort: "كلمة",
  regel: "قاعدة",
  dialog: "الحوار",
  verb: "تصريف",
};

export default function KursQuiz({
  lektionId,
  fragen,
  naechsterSlug,
  naechsterTitel,
}: {
  lektionId: string;
  fragen: KursFrage[];
  naechsterSlug?: string;
  naechsterTitel?: string;
}) {
  const [index, setIndex] = useState(0);
  const [gewaehlt, setGewaehlt] = useState<number | null>(null);
  const [richtig, setRichtig] = useState(0);
  const [fertig, setFertig] = useState(false);

  const frage = fragen[index];

  function waehlen(option: number) {
    if (gewaehlt !== null) return;
    setGewaehlt(option);
    if (option === frage.correct) setRichtig((value) => value + 1);
  }

  function weiter() {
    if (index + 1 >= fragen.length) {
      markiereFertig(lektionId);
      setFertig(true);
      return;
    }
    setIndex((value) => value + 1);
    setGewaehlt(null);
  }

  if (fertig) {
    return (
      <section className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
        <p className="text-sm font-bold text-emerald-900">
          خلصت التمرين — {richtig} من {fragen.length} صح.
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
      </section>
    );
  }

  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-4" aria-labelledby="kurs-quiz">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="kurs-quiz" className="text-base font-bold text-slate-900">
          تمرين الدرس
        </h2>
        <span className="text-xs text-slate-500">
          سؤال {index + 1} من {fragen.length} · {TYP_LABEL[frage.typ]}
        </span>
      </div>

      <p dir="ltr" className="mt-4 text-right text-[17px] font-semibold leading-8 text-slate-900">
        {frage.q}
      </p>

      <div className="mt-3 grid gap-2">
        {frage.options.map((option, optionIndex) => {
          const istRichtig = optionIndex === frage.correct;
          const istGewaehlt = gewaehlt === optionIndex;
          const style =
            gewaehlt === null
              ? "border-slate-200 bg-white text-slate-800 hover:border-slate-400"
              : istRichtig
                ? "border-emerald-400 bg-emerald-50 text-emerald-900"
                : istGewaehlt
                  ? "border-rose-400 bg-rose-50 text-rose-900"
                  : "border-slate-200 bg-white text-slate-400";
          return (
            <button
              key={option}
              type="button"
              onClick={() => waehlen(optionIndex)}
              disabled={gewaehlt !== null}
              dir="ltr"
              className={`min-h-11 rounded-xl border px-3 py-2 text-right text-base font-medium transition ${style}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {gewaehlt !== null ? (
        <div className="mt-3 rounded-xl bg-slate-50 p-3">
          <p className="text-sm font-bold text-slate-900">
            {gewaehlt === frage.correct ? "صح" : "غلط — الصح: " + frage.options[frage.correct]}
          </p>
          {frage.whyWrong.map((warum, i) =>
            i !== frage.correct && warum ? (
              <p key={i} className="mt-1 text-xs leading-6 text-slate-600">
                <span dir="ltr" className="font-semibold">
                  {frage.options[i]}
                </span>
                : {warum}
              </p>
            ) : null,
          )}
          <button
            type="button"
            onClick={weiter}
            className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-slate-900 px-4 text-sm font-bold text-white"
          >
            {index + 1 >= fragen.length ? "شوف النتيجة" : "السؤال اللي بعده"}
          </button>
        </div>
      ) : null}
    </section>
  );
}
