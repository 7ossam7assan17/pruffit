"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useEffect, useState } from "react";
import { reportPlanActivity } from "@/lib/plan-activity";
import PageIntro from "@/app/components/PageIntro";
import { cheerFor } from "@/lib/encourage";
import Link from "next/link";
import { saveResult } from "@/lib/results";


import { SectionChip } from "@/app/components/Section";
import TapWords from "@/app/components/TapWords";
import { recordWrong } from "@/lib/fehlerheft";
import { gradeFor, pointsFromItems } from "@/lib/goethe";


export interface PublicQuestion {
  id: string;
  text: string;
  options: string[];
  /** Where the question comes from. Not part of the answer key, so it travels with the question. */
  reference?: string;
}

export interface PublicTest {
  id: string;
  level: "A1" | "A2" | "B1" | "B2";
  part: number;
  title: string;
  instruction_ar: string;
  passage: string;
  questions: PublicQuestion[];
}

type KeyEntry = { correctIndex: number; why: string };

// The module is 65 minutes. These are the minutes suggested for each part:
// B1 as the Goethe interactive model counts them (10/20/10/15/10), B2 our split
// of the same 65 (18/12/12/17/6), which is what the full exam uses too.
const MODULE_MINUTES = 65;
const PART_MINUTES: Record<"A1" | "A2" | "B1" | "B2", number[]> = {
  A1: [8, 10, 8, 10, 8],
  A2: [10, 12, 10, 12, 10],
  B1: [10, 20, 10, 15, 10],
  B2: [18, 12, 12, 17, 6],
};

function minutesFor(test: { level: "A1" | "A2" | "B1" | "B2"; part: number }): number {
  return PART_MINUTES[test.level][test.part - 1] ?? MODULE_MINUTES;
}

function clock(mins: number): string {
  return String(mins).padStart(2, "0");
}

// One place builds every label. Extras are marked as extra, and the part list
// numbers them separately, so no label can carry two different counters.
function topicOf(test: PublicTest): string {
  return test.title
    .replace(/^(Goethe\s+)?B[12]\s*[–-]\s*Lesen\s+Teil\s*\d+\s*/i, "")
    .replace(/^\(([^)]*)\)$/, "$1")
    .trim();
}

function labelFor(test: PublicTest, extraIds: Set<string>): string {
  const kind = extraIds.has(test.id) ? "إضافي — " : "";
  return `${test.level} · Teil ${test.part} — ${kind}${topicOf(test)}`;
}

export default function LesenClient({ tests }: { tests: PublicTest[] }) {
  const [selectedTestId, setSelectedTestId] = useState(tests[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [key, setKey] = useState<Record<string, KeyEntry>>({});
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(() => minutesFor(tests[0]) * 60);
  const [index, setIndex] = useState(0);

  const currentTest = tests.find((t) => t.id === selectedTestId) || tests[0];
  const ALL_TESTS = tests;
  const EXTRA_IDS = new Set(tests.filter((test) => test.id.startsWith("extra") || test.title.includes("إضافي")).map((test) => test.id));

  const partsOfLevel = [...new Set(ALL_TESTS.filter((t) => t.level === currentTest.level).map((t) => t.part))].sort(
    (a, b) => a - b,
  );
  const textsOfPart = ALL_TESTS.filter(
    (t) => t.level === currentTest.level && t.part === currentTest.part,
  );

  // The weekly plan deep-links a specific test with #<testId>.
  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (id && ALL_TESTS.some((test) => test.id === id)) {
      const test = ALL_TESTS.find((item) => item.id === id)!;
      setSelectedTestId(id);
      setAnswers({});
      setSubmitted(false);
      setSecondsLeft(minutesFor(test) * 60);
    }
  }, []);

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted, selectedTestId]);

  function handleSelectTest(id: string) {
    const test = ALL_TESTS.find((item) => item.id === id) ?? ALL_TESTS[0];
    setSelectedTestId(id);
    setAnswers({});
    setKey({});
    setSubmitted(false);
    setIndex(0);
    setSecondsLeft(minutesFor(test) * 60);
  }

  const current = currentTest.questions[Math.min(index, currentTest.questions.length - 1)];
  const answeredCount = currentTest.questions.filter((q) => answers[q.id] !== undefined).length;
  const answeredHere = Boolean(current && key[current.id]);

  // One question per screen: answering reveals that question's key right away,
  // so the colour feedback and the explanation land without waiting for the
  // whole part to be submitted.
  async function answer(qid: string, choice: number) {
    if (key[qid]) return;
    setAnswers((prev) => ({ ...prev, [qid]: choice }));
    reportPlanActivity(`lesen:${currentTest.id}`);
    try {
      const response = await fetch("/api/pruefen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "lesen", answers: [{ id: qid, choice }] }),
      });
      const data = await response.json().catch(() => null);
      const entry = data?.key?.[qid] as KeyEntry | undefined;
      if (entry) setKey((prev) => ({ ...prev, [qid]: entry }));
    } catch {
      // the final submit retries the whole set, so a failed reveal is not lost
    }
  }

  async function finish() {
    await submit();
  }

  const correctCount = currentTest.questions.filter(
    (q) => key[q.id] && answers[q.id] === key[q.id].correctIndex
  ).length;

  async function submit() {
    if (sending || submitted) return;
    setSending(true);
    setError(null);
    const payload = currentTest.questions
      .filter((q) => answers[q.id] !== undefined)
      .map((q) => ({ id: q.id, choice: answers[q.id] }));
    try {
      const response = await fetch("/api/pruefen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "lesen", answers: payload }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.key) {
        setError(data?.error || "مش عارفين نصحح دلوقتي. جرّب تاني.");
        setSending(false);
        return;
      }
      const received = data.key as Record<string, KeyEntry>;
      setKey(received);
      setSubmitted(true);
      setSending(false);
      const right = currentTest.questions.filter(
        (q) => received[q.id] && answers[q.id] === received[q.id].correctIndex,
      ).length;
      currentTest.questions.forEach((q) => {
        const chosen = answers[q.id];
        const found = received[q.id];
        if (chosen === undefined || !found || chosen === found.correctIndex) return;
        recordWrong({
          skill: "lesen",
          level: currentTest.level,
          question: q.text,
          options: q.options,
          chosen,
          correct: found.correctIndex,
          why: found.why,
          source: `تدريب القراءة — ${currentTest.title}`,
        });
      });
      saveResult({
        kind: "lesen",
        section: "lesen",
        level: currentTest.level,
        score: right,
        maxScore: currentTest.questions.length,
        detail: {
          testId: currentTest.id,
          title: currentTest.title,
          wrong: currentTest.questions
            .filter((q) => received[q.id] && answers[q.id] !== received[q.id].correctIndex)
            .map((q) => ({
              id: q.id,
              text: q.text,
              chosen: answers[q.id] ?? null,
              correct: received[q.id].correctIndex,
            })),
        },
      });
    } catch {
      setError("مفيش اتصال. اتأكد من النت وجرّب تاني.");
      setSending(false);
    }
  }
  const totalQ = currentTest.questions.length;
  const scorePct = Math.round((correctCount / totalQ) * 100);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="font-bold text-blue-600 text-lg shrink-0">PrüfFit</Link>
            <div className="flex items-center gap-4">
            <span className="text-xs font-mono bg-slate-100 min-h-11 min-h-11 px-4 py-2 rounded-full font-bold">
            {mins}:{secs}
            </span>
            <SectionChip section="lesen" />
            </div>
          </div>
          <div className="hidden min-[1025px]:flex flex-wrap items-center gap-x-4 gap-y-2 min-w-0 pb-2 text-xs [&_a]:text-xs sm:flex-nowrap sm:overflow-x-auto sm:whitespace-nowrap sm:pb-0 sm:text-xs sm:[&_a]:text-xs">
            <Link href="/grader" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              مصحح Schreiben
            </Link>
            <Link href="/hoeren" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              محاكي الاستماع
            </Link>
            <Link href="/fortschritt" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              تقدمي
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 mt-6">
        <PageIntro
          kicker="LESEN"
          title="محاكي القراءة — بنفس ترتيب الورقة"
          lead="اقرا النص وجاوب، وكل إجابة بتتصحح فورًا بالعربي."
        />

        {/* Level, part and text stay one compact choice: the screen belongs to
            the question, not to a wall of buttons. */}
        <details className="mb-4 rounded-2xl border border-slate-200 bg-white">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-slate-800">
            <span className="min-w-0 flex-1 leading-6">
              {currentTest.level} · Teil {currentTest.part} · {topicOf(currentTest)}
            </span>
            <span className="shrink-0 text-xs font-normal text-blue-700">غيّر النص</span>
          </summary>
          <div className="space-y-3 border-t border-slate-100 px-4 py-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-12 text-xs font-semibold text-slate-500">المستوى</span>
              {(["A1", "A2", "B1", "B2"] as const).map((level) => (
                <button
                  key={level}
                  onClick={() => {
                    const first = ALL_TESTS.find((t) => t.level === level);
                    if (first) handleSelectTest(first.id);
                  }}
                  className={`min-h-11 rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                    currentTest.level === level
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="w-12 text-xs font-semibold text-slate-500">الجزء</span>
              {partsOfLevel.map((part) => (
                <button
                  key={part}
                  onClick={() => {
                    const first = ALL_TESTS.find((t) => t.level === currentTest.level && t.part === part);
                    if (first) handleSelectTest(first.id);
                  }}
                  className={`min-h-11 rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                    currentTest.part === part
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  Teil {part}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="w-12 text-xs font-semibold text-slate-500">النص</span>
              {textsOfPart.map((test, index) => (
                <button
                  key={test.id}
                  onClick={() => handleSelectTest(test.id)}
                  className={`min-h-11 rounded-xl border px-3 py-2 text-right text-xs font-semibold transition ${
                    test.id === selectedTestId
                      ? "border-blue-300 bg-blue-50 text-blue-700"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {index + 1}. {topicOf(test)}
                  {EXTRA_IDS.has(test.id) ? " (إضافي)" : ""}
                </button>
              ))}
            </div>

            <p className="text-xs font-normal leading-6 text-slate-500">
              الموديول كله <bdi dir="ltr">{MODULE_MINUTES}</bdi> دقيقة. الوقت المقترح للجزء{" "}
              <bdi dir="ltr">{currentTest.part}</bdi>: <bdi dir="ltr">{minutesFor(currentTest)}</bdi> دقيقة —
              والتقسيم: <bdi dir="ltr">{PART_MINUTES[currentTest.level].map((m, i) => `Teil ${i + 1}: ${m}`).join(" · ")}</bdi>.
              المؤقت اللي فوق بيعد بالوقت المقترح للجزء اللي فاتحه.
            </p>
          </div>
        </details>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Reading Passage */}
          <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 h-fit">
            <span className="inline-block text-xs font-bold bg-blue-50 text-blue-700 px-2 py-2 rounded-md mb-4">
              المستوى {currentTest.level}
            </span>
            <p className="text-sm text-slate-600 mb-4">{currentTest.instruction_ar}</p>
            <TapWords
              text={currentTest.passage}
              className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-base leading-8 text-slate-900"
            />
          </div>

          {/* Questions */}
          <div className="lg:col-span-6 space-y-4">
            {submitted && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 block">نتيجتك في القسم</span>
                  <span className="text-2xl font-extrabold">
                    {correctCount} / {totalQ}
                    {totalQ >= 5 ? ` (${scorePct}%)` : ""}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    بالنظام الرسمي: <bdi dir="ltr">{pointsFromItems(correctCount, totalQ)}</bdi> من{" "}
                    <bdi dir="ltr">100</bdi> — التقدير <bdi dir="ltr">{gradeFor(scorePct).de}</bdi>
                  </span>
                </div>
                <button
                  onClick={() => handleSelectTest(selectedTestId)}
                  className="text-sm font-semibold text-blue-600 hover:underline"
                >
                  إعادة المحاولة
                </button>
              </div>
            )}

            {(
              <div className="bg-white p-4 rounded-2xl border border-slate-200">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-slate-500">
                    سؤال {Math.min(index + 1, totalQ)} من {totalQ}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-xs text-slate-400" dir="auto">
                    {currentTest.title}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{ width: `${Math.round(((index + (answeredHere ? 1 : 0)) / totalQ) * 100)}%` }}
                  />
                </div>
              </div>
            )}

            {current && (
              <div className="scroll-mt-24 bg-white p-5 rounded-2xl border border-slate-200">
                <p dir="ltr" lang="de" className="text-[19px] font-semibold leading-8 text-slate-900">
                  {current.text}
                </p>

                <div className={`mt-5 grid gap-3 ${current.options.length === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
                  {current.options.map((opt, idx) => {
                    const chosen = answers[current.id] === idx;
                    const revealed = Boolean(key[current.id]);
                    const isRight = key[current.id]?.correctIndex === idx;
                    let style = "bg-white border-slate-300 text-slate-900 hover:border-blue-500";
                    if (!revealed && chosen) style = "bg-blue-50 border-blue-600 text-blue-900 font-bold";
                    if (revealed && isRight) style = "bg-emerald-50 border-emerald-600 text-emerald-900 font-bold";
                    if (revealed && chosen && !isRight) style = "bg-red-50 border-red-500 text-red-800 font-bold";
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={Boolean(key[current.id])}
                        onClick={() => answer(current.id, idx)}
                        className={`w-full rounded-2xl border-2 px-4 text-center transition ${current.options.length === 2 ? "min-h-16 py-3 text-lg" : "min-h-14 py-3 text-base"} ${style}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {key[current.id] && (
                  <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-7 text-slate-700">
                    <p className={`mb-1 font-bold ${answers[current.id] === key[current.id].correctIndex ? "text-emerald-700" : "text-red-700"}`}>
                      {answers[current.id] === key[current.id].correctIndex ? "إجابة صح ✓" : "إجابة غلط ✗"}
                    </p>
                    {key[current.id].why}
                    {current.reference ? (
                      <p dir="ltr" className="mt-2 text-[11px] text-slate-400">
                        {current.reference}
                      </p>
                    ) : null}
                    {answers[current.id] === key[current.id].correctIndex && (
                      <p dir="ltr" lang="de" className="mt-2 text-xs font-semibold text-emerald-800">
                        {cheerFor(index).de} — <span dir="rtl" className="font-normal text-slate-600">{cheerFor(index).ar}</span>
                      </p>
                    )}
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setIndex((i) => Math.max(0, i - 1))}
                    disabled={index === 0}
                    className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-bold text-slate-800 hover:bg-slate-50 disabled:border-slate-200 disabled:text-slate-400"
                  >
                    السابق
                  </button>
                  {key[current.id] && index < totalQ - 1 && (
                    <button
                      type="button"
                      onClick={() => setIndex((i) => Math.min(totalQ - 1, i + 1))}
                      className="min-h-12 flex-1 rounded-xl bg-blue-600 px-4 text-sm font-bold text-white hover:bg-blue-700"
                    >
                      التالي
                    </button>
                  )}
                  {!submitted && key[current.id] && index === totalQ - 1 && (
                    <button
                      type="button"
                      onClick={() => void finish()}
                      className="min-h-12 flex-1 rounded-xl bg-emerald-700 px-4 text-sm font-bold text-white hover:bg-emerald-800"
                    >
                      خلصت — اعرض النتيجة
                    </button>
                  )}
                </div>
              </div>
            )}

            {!submitted && answeredCount === totalQ && !key[current.id] && (
              <button
                type="button"
                onClick={() => void finish()}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition"
              >
                اعتماد الإجابات وعرض الشرح
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}