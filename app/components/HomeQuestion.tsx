"use client";

import Link from "next/link";
import { useState } from "react";

// The front page is the exercise: a real reading item first, then two more, then
// a short verdict with the part that went wrong. Keys come from the server after
// each answer, like every other exercise on the site, and nothing needs an
// account.

export interface HomeItem {
  id: string;
  level: string;
  part: number;
  text: string;
  options: string[];
  topicAr: string;
  testId: string;
  passage: string;
  instructionAr: string;
}

interface Answer {
  choice: number;
  correct: boolean;
  correctIndex: number;
  why: string;
}

export default function HomeQuestion({ items }: { items: HomeItem[] }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const item = items[index];
  const answered = item ? answers[item.id] : undefined;
  const correctCount = Object.values(answers).filter((entry) => entry.correct).length;

  async function check() {
    if (!item || picked === null || loading) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/pruefen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "lesen", answers: [{ id: item.id, choice: picked }] }),
      });
      const data = await response.json().catch(() => null);
      const entry = data?.key?.[item.id];
      if (!response.ok || !entry) {
        setError(data?.error || "لا نستطيع التصحيح الآن. حاول مرة أخرى.");
        setLoading(false);
        return;
      }
      setAnswers((current) => ({
        ...current,
        [item.id]: {
          choice: picked,
          correct: picked === entry.correctIndex,
          correctIndex: entry.correctIndex,
          why: entry.why,
        },
      }));
    } catch {
      setError("لا يوجد اتصال. تأكد من الشبكة وحاول مرة أخرى.");
    }
    setLoading(false);
  }

  function next() {
    setPicked(null);
    setError(null);
    if (index + 1 >= items.length) {
      setFinished(true);
      return;
    }
    setIndex(index + 1);
  }

  if (finished) {
    const wrong = items.filter((entry) => answers[entry.id] && !answers[entry.id].correct);
    const weakest = wrong[0];
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-4 text-right sm:p-6">
        <p className="text-sm font-normal text-slate-500">نتيجة سريعة</p>
        <p className="mt-2 text-2xl font-bold text-slate-900">
          <span dir="ltr">{correctCount}</span> من <span dir="ltr">{items.length}</span>
        </p>
        {correctCount === items.length ? (
          <p className="mt-2 text-sm font-normal leading-7 text-slate-600">
            كله صحيح. جرّب ورقة كاملة بالوقت وانظر الفرق.
          </p>
        ) : weakest ? (
          <p className="mt-2 text-sm font-normal leading-7 text-slate-600">
            أضعف نقطة: الجزء <span dir="ltr">{weakest.part}</span> — {weakest.topicAr}.{" "}
            <Link href={`/lesen#${weakest.testId}`} className="font-bold text-[var(--green)] underline">
              افتح هذا الجزء
            </Link>
          </p>
        ) : null}
        <p className="mt-2 text-xs font-normal leading-6 text-slate-500">
          هذا ليس امتحانًا رسميًا ولا تقدير مستوى كاملًا. الاختبار الحقيقي 15 سؤال يدور على مستواك من A1 لـB2.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Link href="/signup" className="flex min-h-11 items-center rounded-lg bg-[var(--green-deep)] px-6 py-2 text-sm font-bold text-white hover:bg-[var(--green-lift)]">
            اعمل حسابك وكمّل
          </Link>
          <Link href="/einstufung" className="text-sm font-normal text-slate-600 underline hover:text-[var(--green)]">
            اختبار المستوى الكامل
          </Link>
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              setIndex(0);
              setPicked(null);
              setFinished(false);
            }}
            className="text-sm font-normal text-slate-600 underline hover:text-[var(--green)]"
          >
            حاول مرة أخرى
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 text-right sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-normal text-slate-500">
          سؤال حقيقي من القراءة — <span dir="ltr">{index + 1}</span> من <span dir="ltr">{items.length}</span>
        </span>
        <span className="text-xs font-normal text-slate-500">
          <span dir="ltr">{item.level}</span> · Lesen Teil <span dir="ltr">{item.part}</span> · من بنك المنصة
        </span>
      </div>
      {/* The question never appears without the text it was asked about. */}
      <details open className="mt-4 rounded-xl border border-slate-200 bg-slate-50">
        <summary className="min-h-11 cursor-pointer list-none px-4 py-3 text-xs font-bold text-slate-700">
          اقرأ النص — <span className="font-normal text-slate-500">{item.instructionAr}</span>
        </summary>
        <p dir="ltr" lang="de" className="border-t border-slate-200 px-4 py-3 text-sm leading-7 text-slate-800">
          {item.passage}
        </p>
      </details>

      <p dir="ltr" className="mt-4 text-sm font-bold leading-7 text-slate-900">{item.text}</p>
      <div className="mt-4 space-y-2">
        {item.options.map((option, optionIndex) => {
          const isPicked = picked === optionIndex;
          const isRight = answered ? answered.correctIndex === optionIndex : false;
          const tone = answered
            ? isRight
              ? "border-emerald-700 bg-[var(--icon-bg)] text-[var(--green)]"
              : isPicked
                ? "border-rose-500 bg-rose-50 text-rose-900"
                : "border-slate-200 bg-white text-slate-600"
            : isPicked
              ? "border-[var(--green)] bg-[var(--icon-bg)] text-[var(--green)]"
              : "border-slate-200 bg-white text-slate-800 hover:border-slate-300";
          return (
            <button
              key={option}
              type="button"
              disabled={Boolean(answered)}
              onClick={() => setPicked(optionIndex)}
              className={`block min-h-11 w-full rounded-lg border px-4 py-2 text-right text-sm font-normal transition ${tone}`}
            >
              <span dir="ltr">{option}</span>
            </button>
          );
        })}
      </div>

      {error && <p className="mt-2 text-xs text-rose-700">{error}</p>}

      {!answered ? (
        <button
          type="button"
          onClick={() => void check()}
          disabled={picked === null || loading}
          className="mt-4 min-h-11 w-full rounded-lg bg-[var(--green-deep)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--green-lift)] disabled:bg-slate-200 disabled:text-slate-600 sm:w-auto"
        >
          {loading ? "جارٍ التصحيح…" : "اعرض التصحيح"}
        </button>
      ) : (
        <div className="mt-4 rounded-lg bg-slate-50 p-4">
          <p className={`text-sm font-bold ${answered.correct ? "text-emerald-700" : "text-rose-700"}`}>
            {answered.correct ? "صحيح." : "خطأ."}
          </p>
          <p className="mt-2 text-xs leading-6 text-slate-700">{answered.why}</p>
          <button
            type="button"
            onClick={next}
            className="mt-4 min-h-11 w-full rounded-lg bg-[var(--green-deep)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--green-lift)] sm:w-auto"
          >
            {index + 1 >= items.length ? "شاهد مستواك" : index === 0 ? "واصل 3 أسئلة وشاهد مستواك" : "السؤال التالي"}
          </button>
        </div>
      )}
    </div>
  );
}
