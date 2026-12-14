"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { saveResult } from "@/lib/results";

import { READING_TESTS, type Question, type ReadingPart } from "@/lib/lesen-data";
import { READING_EXTRA } from "@/lib/lesen-extra";
import { SectionChip } from "@/app/components/Section";
import TapWords from "@/app/components/TapWords";


const ALL_TESTS: ReadingPart[] = [...READING_TESTS, ...READING_EXTRA];

// Two tests can share a part (B1 Teil 1 has two texts), so the tab says which
// one it is instead of repeating the same name twice.
function labelFor(test: ReadingPart, all: ReadingPart[]): string {
  const samePart = all.filter((item) => item.level === test.level && item.part === test.part);
  const index = samePart.findIndex((item) => item.id === test.id);
  const suffix = samePart.length > 1 ? ` — نص ${index + 1} من ${samePart.length}` : "";
  const topic = test.title
    .replace(/^(Goethe\s+)?B[12]\s*[–-]\s*Lesen\s+Teil\s*\d+\s*/i, "")
    .replace(/^\(([^)]*)\)$/, "$1")
    .trim();
  return `${test.level} · Teil ${test.part}${suffix}${topic ? ` — ${topic}` : ""}`;
}

export default function LesenClient() {
  const [selectedTestId, setSelectedTestId] = useState(ALL_TESTS[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);

  const currentTest = ALL_TESTS.find((t) => t.id === selectedTestId) || ALL_TESTS[0];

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
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4 min-w-0 overflow-x-auto whitespace-nowrap">
            <Link href="/" className="font-bold text-blue-600 text-lg shrink-0">PrüfFit</Link>
            <Link href="/grader" className="text-xs font-medium text-slate-600 hover:text-blue-600">
              مصحح Schreiben
            </Link>
            <Link href="/hoeren" className="text-xs font-medium text-slate-600 hover:text-blue-600">
              محاكي الاستماع
            </Link>
            <Link href="/fortschritt" className="text-xs font-medium text-slate-600 hover:text-blue-600">
              تقدمي
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono bg-slate-100 px-3 py-1 rounded-full font-bold">
              {mins}:{secs}
            </span>
            <SectionChip section="lesen" />
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 mt-6">
        {/* Test Switcher */}
        <div className="flex flex-wrap gap-2 mb-6">
          {ALL_TESTS.map((t) => (
            <button
              key={t.id}
              onClick={() => handleSelectTest(t.id)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition ${
                t.id === selectedTestId
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {labelFor(t, ALL_TESTS)}
            </button>
          ))}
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
                    {correctCount} / {totalQ} ({scorePct}%)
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