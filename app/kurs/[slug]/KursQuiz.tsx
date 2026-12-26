"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { markiereFertig } from "@/lib/kurs-progress";
import { mischen, zieheAus } from "@/lib/rotation";
import type { KursFrage, KursFrageMitKey } from "@/lib/kurs";
import { KURS_TYP_LABEL as TYP_LABEL } from "@/lib/kurs-typ-label";
import { arMitDeutsch } from "@/lib/bidi";


/** Arabic counts the first ten differently, so the line never reads «12 أسئلة». */
export function zahlWort(anzahl: number): string {
  if (anzahl === 1) return "سؤال واحد";
  if (anzahl === 2) return "سؤالان";
  if (anzahl >= 3 && anzahl <= 10) return `${anzahl} أسئلة`;
  return `${anzahl} سؤالًا`;
}

/** One part of a mixed exercise: its own bank and how many to draw from it. */
export interface KursQuizTeil {
  id: string;
  titel: string;
  bank: KursFrageMitKey[];
  anzahl: number;
}

export default function KursQuiz({
  lektionId,
  bank = [],
  anzahl = 10,
  teile,
  titel,
  hinweis,
  fortschritt,
  gesamt,
  naechsterSlug,
  naechsterTitel,
}: {
  lektionId: string;
  bank?: KursFrageMitKey[];
  anzahl?: number;
  /** A mixed exercise: a fixed share from every part, so one part can never
   *  crowd out the others in a single attempt. */
  teile?: KursQuizTeil[];
  titel?: string;
  /** What the questions are about, printed under the count. */
  hinweis?: string;
  /** The lesson whose progress the last answer closes. A part drill leaves it
   *  empty: practising the words alone does not finish the lesson. */
  fortschritt?: string;
  /** Every question the lesson holds, both sets together. */
  gesamt?: number;
  naechsterSlug?: string;
  naechsterTitel?: string;
}) {
  const [fragen, setFragen] = useState<KursFrageMitKey[] | null>(null);
  const [zeigeUebersetzung, setZeigeUebersetzung] = useState(false);
  const [gestartet, setGestartet] = useState(false);
  const [index, setIndex] = useState(0);
  const [gewaehlt, setGewaehlt] = useState<number | null>(null);
  const [richtig, setRichtig] = useState(0);
  const [fertig, setFertig] = useState(false);
  // A tap on the feedback stops the count, so a reader keeps the explanation.
  const [autoPause, setAutoPause] = useState(false);

  // a different draw on every attempt, never the set from the attempt before,
  // and the four options come in a new order each time as well
  const gruppen: KursQuizTeil[] = teile && teile.length > 0 ? teile : [{ id: "alle", titel: "", bank, anzahl }];
  const plan = gruppen.map((gruppe) => `${gruppe.id}:${gruppe.anzahl}:${gruppe.bank.length}`).join("|");
  const bankGroesse = gruppen.reduce((summe, gruppe) => summe + gruppe.bank.length, 0);

  useEffect(() => {
    const gezogen = gruppen.flatMap((gruppe) =>
      zieheAus(`quiz-${lektionId}:${gruppe.id}`, gruppe.bank, (item) => item.key, gruppe.anzahl),
    );
    const gemischt = mischen(gezogen, `${lektionId}-${Date.now()}`);
    setFragen(
      gemischt.map((frage) => {
        const reihenfolge = mischen(
          frage.options.map((_, index) => index),
          `${frage.key}-${Date.now()}`,
        );
        return {
          ...frage,
          options: reihenfolge.map((index) => frage.options[index]),
          optionsAr: frage.optionsAr ? reihenfolge.map((index) => frage.optionsAr?.[index] ?? "") : undefined,
          whyWrong: reihenfolge.map((index) => frage.whyWrong[index] ?? ""),
          correct: reihenfolge.indexOf(frage.correct),
        };
      }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lektionId, plan]);

  const frage = fragen ? fragen[index] : undefined;

  function abschliessen() {
    if (fortschritt) markiereFertig(fortschritt);
    setFertig(true);
  }

  function waehlen(option: number) {
    if (gewaehlt !== null || !frage) return;
    setGewaehlt(option);
    if (option === frage.correct) setRichtig((value) => value + 1);
  }

  // Two seconds after the answer is on screen the next question comes by itself.
  // A hidden tab or a tap on the feedback stops the count.
  useEffect(() => {
    if (gewaehlt === null || autoPause || !fragen) return;
    const uhr = window.setTimeout(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      if (index + 1 >= fragen.length) {
        abschliessen();
        return;
      }
      setIndex((value) => value + 1);
      setGewaehlt(null);
      setAutoPause(false);
    }, 2000);
    return () => window.clearTimeout(uhr);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gewaehlt, autoPause, index, fragen, fortschritt]);

  function weiter() {
    if (!fragen) return;
    if (index + 1 >= fragen.length) {
      abschliessen();
      return;
    }
    setIndex((value) => value + 1);
    setGewaehlt(null);
  }

  if (!fragen) {
    return <p className="text-sm text-slate-500">نجهّز الأسئلة…</p>;
  }

  if (!frage) {
    return <p className="text-sm text-slate-500">نجهّز الأسئلة…</p>;
  }

  if (!gestartet) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
        {titel ? <p className="text-sm font-bold text-slate-900">{titel}</p> : null}
        <p className="mt-1 text-sm leading-7 text-slate-600">
          {zahlWort(fragen.length)} {hinweis ?? "على كلمات الدرس وقواعده وتصريف أفعاله"}
          {bankGroesse > fragen.length ? `، من بنك ${bankGroesse} سؤالًا` : ""}
          {gesamt && gesamt > bankGroesse ? `، والدرس كله ${gesamt} سؤالًا` : ""}، بترتيب ومزيج جديد في كل محاولة. كل سؤال بأربعة اختيارات، ويظهر التصحيح بعد كل إجابة.
        </p>
        {teile && teile.length > 1 ? (
          <ul className="mx-auto mt-2 grid w-fit gap-1 text-xs leading-6 text-slate-600">
            {teile.map((teil) => (
              <li key={teil.id}>
                {teil.titel}: {Math.min(teil.anzahl, teil.bank.length)} من بنك {teil.bank.length} سؤالًا
              </li>
            ))}
          </ul>
        ) : null}
        {/* The first question as a preview, so the block shows what it holds
            before the learner presses start. */}
        <p dir="ltr" className="mx-auto mt-3 max-w-md rounded-lg border border-slate-200 bg-white px-3 py-2 text-right text-sm font-bold leading-7 text-slate-700">
          {fragen[0]?.q}
        </p>
        <button
          type="button"
          onClick={() => setGestartet(true)}
          className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-slate-900 px-5 text-sm font-bold text-white"
        >
          ابدأ التمرين
        </button>
      </div>
    );
  }

  if (fertig) {
    return (
      <div className="rounded-xl border border-[var(--line)] bg-[var(--icon-bg)] p-4">
        <p className="text-sm font-bold text-[var(--green)]">
          أنهيت التمرين — {richtig} من {fragen.length} صح.
        </p>
        {naechsterSlug ? (
          <Link
            href={`/kurs/${naechsterSlug}`}
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-slate-900 px-4 text-sm font-bold text-white"
          >
            الدرس التالي: {naechsterTitel}
          </Link>
        ) : (
          <p className="mt-2 text-xs text-[var(--green)]">هذا آخر درس منشور في المسار حتى الآن.</p>
        )}
        <Link href="/kurs" className="mt-3 block text-center text-xs font-semibold text-[var(--green)] underline">
          رجوع لقايمة الدروس
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-xs font-semibold text-slate-500">{frage.typ === "regel" ? "" : TYP_LABEL[frage.typ]}</span>
        <span className="text-xs text-slate-500">
          سؤال {index + 1} من {fragen.length}
        </span>
      </div>

      <div dir="ltr" className="mt-2 h-1 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-slate-900 transition-all"
          style={{ width: `${((index + 1) / fragen.length) * 100}%` }}
        />
      </div>

      <p dir="ltr" className="mt-4 text-right text-[17px] font-semibold leading-8 text-slate-900">
        {frage.q}
      </p>
      {frage.qAr ? (
        <details className="mt-1 w-fit">
          <summary className="cursor-pointer text-xs font-semibold text-[var(--green)]">المعنى بالعربي</summary>
          <p className="mt-1 text-xs leading-6 text-slate-500">{frage.qAr}</p>
        </details>
      ) : null}

      <div className="mt-3 grid gap-2">
        {frage.options.map((option, optionIndex) => {
          const istRichtig = optionIndex === frage.correct;
          const istGewaehlt = gewaehlt === optionIndex;
          const beantwortet = gewaehlt !== null;
          const style = !beantwortet
            ? "border-slate-200 bg-white text-slate-800 hover:border-slate-400"
            : istRichtig
              ? "border-emerald-500 bg-[var(--icon-bg)] text-[var(--green)] font-bold"
              : istGewaehlt
                ? "border-rose-500 bg-rose-50 text-rose-900 font-bold"
                : "border-slate-200 bg-white text-slate-400";
          return (
            <button
              key={option}
              type="button"
              onClick={() => waehlen(optionIndex)}
              disabled={beantwortet}
              dir="ltr"
              className={`flex min-h-11 w-full items-center gap-2 rounded-xl border px-3 py-2 text-right text-base font-medium transition ${style}`}
            >
              <span className="min-w-0 flex-1">
                <span className="block">{option}</span>
                {zeigeUebersetzung && frage.optionsAr?.[optionIndex] ? (
                  <span dir="rtl" className="mt-0.5 block text-xs font-normal text-slate-500">
                    {frage.optionsAr[optionIndex]}
                  </span>
                ) : null}
              </span>
              {beantwortet && istRichtig ? (
                <span aria-hidden="true" className="shrink-0 text-sm font-bold text-emerald-600">
                  ✓
                </span>
              ) : null}
              {beantwortet && istGewaehlt && !istRichtig ? (
                <span aria-hidden="true" className="shrink-0 text-sm font-bold text-rose-600">
                  ✕
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setZeigeUebersetzung((value) => !value)}
        aria-pressed={zeigeUebersetzung}
        className="mt-2 inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-slate-500 underline"
      >
        {zeigeUebersetzung ? "إخفاء الترجمة" : "ترجمة الخيارات"}
      </button>

      {gewaehlt !== null ? (
        <div className="mt-3 rounded-xl bg-slate-50 p-3">
          <p className="text-sm font-bold text-slate-900">
            {gewaehlt === frage.correct ? "صح" : "خطأ — الصحيح: " + frage.options[frage.correct]}
          </p>
          {frage.erklaerung ? (
            <details
              className="mt-1 w-fit"
              onToggle={(event) => setAutoPause((event.currentTarget as HTMLDetailsElement).open)}
            >
              <summary className="cursor-pointer text-xs font-semibold text-[var(--green)]">ليه؟</summary>
              <div className="mt-1 space-y-0.5 text-xs leading-6 text-slate-600">
                <p>
                  {arMitDeutsch(frage.erklaerung.regel)}
                  {frage.erklaerung.regelListe?.length ? (
                    <>
                      {" "}
                      <bdi dir="ltr" className="font-semibold text-slate-700">
                        {frage.erklaerung.regelListe.join(" · ")}
                      </bdi>
                    </>
                  ) : null}
                </p>
                {frage.erklaerung.beispiel ? (
                  <p>
                    <bdi className="font-semibold text-slate-700">{frage.erklaerung.beispiel}</bdi>
                    {frage.erklaerung.beispielAr ? <span> — {arMitDeutsch(frage.erklaerung.beispielAr)}</span> : null}
                  </p>
                ) : null}
                <p>
                  {arMitDeutsch(frage.erklaerung.falsch)}
                  {frage.erklaerung.falschListe?.length ? (
                    <>
                      {" "}
                      <bdi dir="ltr" className="font-semibold text-slate-700">
                        {frage.erklaerung.falschListe.join(" · ")}
                      </bdi>
                    </>
                  ) : null}
                </p>
              </div>
            </details>
          ) : null}
          {!frage.erklaerung
            ? frage.whyWrong.map((warum, i) =>
                i !== frage.correct && warum ? (
                  <p key={i} className="mt-1 text-xs leading-6 text-slate-600">
                    <span dir="ltr" className="font-semibold">
                      {frage.options[i]}
                    </span>
                    : {arMitDeutsch(warum)}
                  </p>
                ) : null,
              )
            : null}
          {!frage.erklaerung && frage.whyWrong[frage.correct] ? (
            <details className="mt-2 rounded-lg border border-[var(--line)] bg-white px-3 py-2 text-start">
              <summary className="cursor-pointer text-start text-xs font-semibold text-[var(--green)]">لماذا هذه الإجابة صحيحة؟</summary>
              <p className="mt-1 text-xs leading-6 text-slate-600">{frage.whyWrong[frage.correct]}</p>
            </details>
          ) : null}
          <button
            type="button"
            onClick={weiter}
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-slate-900 px-4 text-sm font-bold text-white"
          >
            {index + 1 >= fragen.length ? "شاهد النتيجة" : "السؤال التالي"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
