"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { bestandeneLevel, markiereLevelBestanden } from "@/lib/kurs-progress";
import { zieheAus } from "@/lib/rotation";
import { BESTEHEN, FRAGEN_ZAHL, type ExamFrage, type KursLevel } from "@/lib/kurs-exam";
import { KURS_TYP_LABEL_MEHRZAHL } from "@/lib/kurs-typ-label";

// The breakdown arrives keyed by whatever type the question carries.
const TYP_LABEL: Record<string, string> = KURS_TYP_LABEL_MEHRZAHL;


export default function KursExam({
  level,
  pool,
  naechstes,
  vorheriges,
}: {
  level: KursLevel;
  pool: ExamFrage[];
  naechstes: KursLevel | null;
  vorheriges: string | null;
}) {
  const [fragen, setFragen] = useState<ExamFrage[] | null>(null);
  const [index, setIndex] = useState(0);
  const [antworten, setAntworten] = useState<Record<number, number>>({});
  const [fertig, setFertig] = useState(false);
  const [bestanden, setBestanden] = useState(false);
  // Which levels this device already passed. The line under the title must not
  // tell a learner to pass a level they have already passed.
  const [geschafft, setGeschafft] = useState<string[]>([]);

  // a fresh 25 from the level's bank on every attempt, never the ones from the
  // attempt before; the draw stays put while the learner works on this paper
  useEffect(() => {
    setFragen(zieheAus(`exam-${level}`, pool, (item) => item.key, FRAGEN_ZAHL));
  }, [level, pool]);

  useEffect(() => {
    setGeschafft(bestandeneLevel());
    setBestanden(bestandeneLevel().includes(level));
  }, [level]);

  if (!fragen) {
    return (
      <p className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 text-sm text-[var(--muted)]">
        نجهّز ورقة الامتحان…
      </p>
    );
  }

  const frage = fragen[index];
  const gewaehlt = antworten[index];

  function waehlen(option: number) {
    setAntworten((value) => ({ ...value, [index]: option }));
  }

  function weiter() {
    if (!fragen) return;
    if (index + 1 >= fragen.length) {
      const richtig = fragen.reduce((sum, item, i) => (antworten[i] === item.correct ? sum + 1 : sum), 0);
      const prozent = Math.round((richtig / fragen.length) * 100);
      if (prozent >= BESTEHEN) {
        markiereLevelBestanden(level);
        setBestanden(true);
      }
      setFertig(true);
      return;
    }
    setIndex((value) => value + 1);
  }

  if (fertig) {
    const richtig = fragen.reduce((sum, item, i) => (antworten[i] === item.correct ? sum + 1 : sum), 0);
    const prozent = Math.round((richtig / fragen.length) * 100);
    const proTyp: Record<string, { richtig: number; total: number }> = {};
    fragen.forEach((item, i) => {
      const eintrag = proTyp[item.typ] ?? { richtig: 0, total: 0 };
      eintrag.total += 1;
      if (antworten[i] === item.correct) eintrag.richtig += 1;
      proTyp[item.typ] = eintrag;
    });
    const schwach = Object.entries(proTyp)
      .map(([typ, werte]) => ({ typ, quote: werte.richtig / werte.total }))
      .sort((a, b) => a.quote - b.quote)[0];

    return (
      <section className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5">
        <p className="text-sm text-slate-500">نتيجة امتحان {level}</p>
        <p className="mt-1 text-3xl font-bold text-slate-900">{prozent}%</p>
        <p className="mt-1 text-sm text-slate-600">
          {richtig} من {fragen.length} صح · النجاح {BESTEHEN}%
        </p>

        {prozent >= BESTEHEN ? (
          <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--icon-bg)] p-4">
            <p className="text-sm font-bold text-[var(--green)]">عدّيت {level}</p>
            <p className="mt-1 text-sm leading-7 text-[var(--green)]">
              {naechstes ? `المستوى ${naechstes} اتفتح لك.` : "هذا آخر مستوى في المسار."}
            </p>
            {naechstes ? (
              <Link
                href={`/kurs#${naechstes}`}
                className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-[var(--green-deep)] px-4 text-sm font-bold text-white"
              >
                انتقل إلى المستوى {naechstes}
              </Link>
            ) : null}
          </div>
        ) : (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm font-bold text-amber-900">ما زلت تحتاج {BESTEHEN}% لتفتح الذي بعده</p>
            <p className="mt-1 text-sm leading-7 text-amber-900">
              أضعف جزء عندك: {TYP_LABEL[schwach.typ] ?? schwach.typ} ({Math.round(schwach.quote * 100)}%).
              راجع دروس المستوى آخر، وبعدها عيد الامتحان.
            </p>
            <Link
              href="/kurs"
              className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-[var(--green-deep)] px-4 text-sm font-bold text-white"
            >
              رجوع للدروس
            </Link>
          </div>
        )}

        <ul className="mt-4 space-y-1 text-xs text-slate-600">
          {Object.entries(proTyp).map(([typ, werte]) => (
            <li key={typ}>
              {TYP_LABEL[typ] ?? typ}: {werte.richtig} من {werte.total}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => {
            setAntworten({});
            setIndex(0);
            setFertig(false);
          }}
          className="mt-4 text-xs font-semibold text-slate-600 underline"
        >
          عيد الامتحان
        </button>
      </section>
    );
  }

  return (
    <section>
      <div className="rounded-2xl border border-[var(--line)] border-t-[3px] border-t-[var(--gold)] bg-[var(--card)] px-4 py-3">
        <div className="flex items-baseline justify-between gap-3">
          <h1 className="text-base font-bold text-[var(--green)]">امتحان {level}</h1>
          <span className="text-xs font-bold text-[var(--gold)]">
            سؤال {index + 1} من {fragen.length}
          </span>
        </div>
        <p className="mt-1 text-xs text-[var(--muted)]">
          {vorheriges && !geschafft.includes(vorheriges) ? `لازم تعدّي ${vorheriges} الأول. ` : ""}
          {FRAGEN_ZAHL} سؤال بمزيج جديد كل محاولة · النجاح {BESTEHEN}%.
        </p>
      </div>

      <p dir="ltr" className="mt-5 text-right text-[17px] font-semibold leading-8 text-[var(--ink)]">
        {frage.q}
      </p>

      <div className="mt-3 grid gap-2">
        {frage.options.map((option, optionIndex) => {
          const istGewaehlt = gewaehlt === optionIndex;
          const buchstabe = ["A", "B", "C", "D", "E", "F"][optionIndex] ?? String(optionIndex + 1);
          return (
            <button
              key={option}
              type="button"
              onClick={() => waehlen(optionIndex)}
              dir="ltr"
              aria-pressed={istGewaehlt}
              className={`flex min-h-11 w-full items-center gap-3 rounded-xl border px-3 py-2 text-right text-base transition ${
                istGewaehlt
                  ? "border-[var(--green)] bg-[var(--paper-2)] font-bold text-[var(--ink)]"
                  : "border-[var(--line)] bg-[var(--card)] font-medium text-[var(--ink)] hover:border-[var(--green)]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                  istGewaehlt ? "bg-[var(--green-deep)] text-white" : "bg-[var(--paper-2)] text-[var(--gold)]"
                }`}
              >
                {buchstabe}
              </span>
              <span className="min-w-0 flex-1">{option}</span>
              {istGewaehlt ? (
                <span aria-hidden="true" className="shrink-0 text-sm font-bold text-[var(--green)]">
                  ✓
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={weiter}
          disabled={gewaehlt === undefined}
          className="min-h-11 rounded-xl bg-[var(--green-deep)] px-4 text-sm font-bold text-white disabled:bg-slate-300"
        >
          {index + 1 >= fragen.length ? "صحّح الامتحان" : "السؤال التالي"}
        </button>
        {bestanden ? <span className="text-xs text-emerald-700">اجتزت هذا المستوى من قبل</span> : null}
      </div>
    </section>
  );
}
