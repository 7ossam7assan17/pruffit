"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useEffect, useState } from "react";
import Link from "next/link";
import { saveResult } from "@/lib/results";

import { READING_TESTS, type Question, type ReadingPart } from "@/lib/lesen-data";
import { READING_EXTRA } from "@/lib/lesen-extra";
import { SectionChip } from "@/app/components/Section";
import TapWords from "@/app/components/TapWords";
import { recordWrong } from "@/lib/fehlerheft";


const ALL_TESTS: ReadingPart[] = [...READING_TESTS, ...READING_EXTRA];

const EXTRA_IDS = new Set(READING_EXTRA.map((test) => test.id));

// One place builds every label. Extras are marked as extra, and the part list
// numbers them separately, so no label can carry two different counters.
function topicOf(test: ReadingPart): string {
  return test.title
    .replace(/^(Goethe\s+)?B[12]\s*[–-]\s*Lesen\s+Teil\s*\d+\s*/i, "")
    .replace(/^\(([^)]*)\)$/, "$1")
    .trim();
}

function labelFor(test: ReadingPart): string {
  const kind = EXTRA_IDS.has(test.id) ? "إضافي — " : "";
  return `${test.level} · Teil ${test.part} — ${kind}${topicOf(test)}`;
}

export default function LesenClient() {
  const [selectedTestId, setSelectedTestId] = useState(ALL_TESTS[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);

  const currentTest = ALL_TESTS.find((t) => t.id === selectedTestId) || ALL_TESTS[0];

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
      setSelectedTestId(id);
      setAnswers({});
      setSubmitted(false);
      setSecondsLeft(20 * 60);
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
    setSelectedTestId(id);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(20 * 60);
  }

  const correctCount = currentTest.questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  function submit() {
    setSubmitted(true);
    currentTest.questions.forEach((q) => {
      const chosen = answers[q.id];
      if (chosen === undefined || chosen === q.correctIndex) return;
      recordWrong({
        skill: "lesen",
        level: currentTest.level,
        question: q.text,
        options: q.options,
        chosen,
        correct: q.correctIndex,
        why: q.explanation_ar,
        source: `تدريب القراءة — ${currentTest.title}`,
      });
    });
    const right = currentTest.questions.filter((q) => answers[q.id] === q.correctIndex).length;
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
          .filter((q) => answers[q.id] !== q.correctIndex)
          .map((q) => ({ id: q.id, text: q.text, chosen: answers[q.id] ?? null, correct: q.correctIndex })),
      },
    });
  }
  const totalQ = currentTest.questions.length;
  const scorePct = Math.round((correctCount / totalQ) * 100);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="font-bold text-blue-600 text-lg shrink-0">PrüfFit</Link>
            <div className="flex items-center gap-3">
            <span className="text-xs font-mono bg-slate-100 px-3 py-1 rounded-full font-bold">
            {mins}:{secs}
            </span>
            <SectionChip section="lesen" />
            </div>
          </div>
          <div className="hidden min-[1025px]:flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0 pb-0.5 text-[11px] [&_a]:text-[11px] sm:flex-nowrap sm:overflow-x-auto sm:whitespace-nowrap sm:pb-0 sm:text-xs sm:[&_a]:text-xs">
            <Link href="/grader" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              مصحح Schreiben
            </Link>
            <Link href="/hoeren" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              محاكي الاستماع
            </Link>
            <Link href="/fortschritt" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              تقدمي
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 mt-6">
        {/* Level, then part, then the texts of that part */}
        <div className="space-y-3 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 w-16">المستوى</span>
            {(["B1", "B2"] as const).map((level) => (
              <button
                key={level}
                onClick={() => {
                  const first = ALL_TESTS.find((t) => t.level === level);
                  if (first) handleSelectTest(first.id);
                }}
                className={`px-4 py-1.5 rounded-xl text-sm font-semibold border transition ${
                  currentTest.level === level
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {level}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 w-16">الجزء</span>
            {partsOfLevel.map((part) => (
              <button
                key={part}
                onClick={() => {
                  const first = ALL_TESTS.find((t) => t.level === currentTest.level && t.part === part);
                  if (first) handleSelectTest(first.id);
                }}
                className={`px-4 py-1.5 rounded-xl text-sm font-semibold border transition ${
                  currentTest.part === part
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                Teil {part}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 w-16">النص</span>
            {textsOfPart.map((test, index) => (
              <button
                key={test.id}
                onClick={() => handleSelectTest(test.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition text-right ${
                  test.id === selectedTestId
                    ? "bg-blue-50 text-blue-700 border-blue-300"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {index + 1}. {topicOf(test)}
                {EXTRA_IDS.has(test.id) ? " (إضافي)" : ""}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Reading Passage */}
          <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 h-fit">
            <span className="inline-block text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md mb-3">
              المستوى {currentTest.level}
            </span>
            <p className="text-sm text-slate-600 mb-4">{currentTest.instruction_ar}</p>
            <TapWords
              text={currentTest.passage}
              className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-sm leading-7 text-slate-800"
            />
          </div>

          {/* Questions */}
          <div className="lg:col-span-6 space-y-4">
            {submitted && (
              <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 block">نتيجتك في القسم</span>
                  <span className="text-2xl font-extrabold">
                    {correctCount} / {totalQ}
                    {totalQ >= 5 ? ` (${scorePct}%)` : ""}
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

            {currentTest.questions.map((q) => {
              const userAns = answers[q.id];
              return (
                <div key={q.id} className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                  <p dir="ltr" className="font-semibold text-sm text-slate-900">
                    {q.text}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, idx) => {
                      const isSelected = userAns === idx;
                      const isCorrect = idx === q.correctIndex;
                      let btnStyle = "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100";
                      if (!submitted && isSelected) {
                        btnStyle = "bg-blue-50 border-blue-600 text-blue-800 font-semibold";
                      } else if (submitted) {
                        if (isCorrect) btnStyle = "bg-emerald-50 border-emerald-600 text-emerald-800 font-semibold";
                        else if (isSelected && !isCorrect) btnStyle = "bg-red-50 border-red-500 text-red-700";
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                          className={`w-full text-right px-4 py-2.5 rounded-xl border text-sm transition ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                      <strong>الشرح:</strong> {q.explanation_ar}
                    </div>
                  )}
                </div>
              );
            })}

            {!submitted && (
              <button
                type="button"
                onClick={submit}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition"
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