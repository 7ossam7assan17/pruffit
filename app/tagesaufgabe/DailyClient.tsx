"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useEffect, useState } from "react";
import Link from "next/link";

import { saveResult } from "@/lib/results";
import { completeToday, dailyTask, isDoneToday, readStreak, type DailyTask, type Streak } from "@/lib/daily";
import { readSettings } from "@/lib/plan-settings";
import { readStoredPlacement } from "@/lib/placement";
import Mark from "@/app/components/Mark";

export default function DailyClient() {
  // The task belongs to the learner's own calendar day, so it is chosen in the
  // browser: the server's clock and time zone are not the learner's midnight.
  const [task, setTask] = useState<DailyTask | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [streak, setStreak] = useState<Streak>({ count: 0, best: 0, lastDate: "" });

  useEffect(() => {
    setStreak(readStreak());
    const stufe = readSettings()?.level ?? readStoredPlacement()?.level;
    setTask(dailyTask(new Date(), stufe));
  }, []);

  function submit() {
    if (!task) return;
    setSubmitted(true);
    const score = task.questions.filter((question) => answers[question.id] === question.correctIndex).length;
    setStreak(completeToday());
    saveResult({
      kind: "tagesaufgabe",
      section: "lesen",
      level: task.level as "B1" | "B2",
      score,
      maxScore: total,
      detail: { testId: task.testId, daily: true, date: task.date },
    });
  }

  if (!task) {
    return (
      <main dir="rtl" className="min-h-screen bg-slate-50 pb-16">
        <div className="max-w-3xl mx-auto px-4 mt-10 text-sm text-slate-500">نجهز تحدي اليوم…</div>
      </main>
    );
  }

  const correct = task.questions.filter((question) => answers[question.id] === question.correctIndex).length;
  const answered = Object.keys(answers).length;
  const total = task.questions.length;
  const doneToday = isDoneToday(streak);

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="font-bold text-[var(--green)] text-lg shrink-0">PrüFit</Link>
            <span className="text-xs font-medium bg-[var(--icon-bg)] text-[var(--green)] min-h-11 min-h-11 px-4 py-2 rounded-full">تحدي اليوم</span>
          </div>
          <div className="hidden min-[1025px]:flex flex-wrap items-center gap-x-4 gap-y-2 min-w-0 pb-2 text-xs [&_a]:text-xs sm:flex-nowrap sm:overflow-x-auto sm:whitespace-nowrap sm:pb-0 sm:text-xs sm:[&_a]:text-xs">
            <Link href="/mein-plan" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-[var(--green)]">خطتي</Link>
            <Link href="/fortschritt" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-[var(--green)]">تقدمي</Link>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 mt-8 space-y-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft animate-rise">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs text-slate-500 mb-2">{task.date}</p>
              <h1 className="text-lg font-bold mb-2">تحدي اليوم</h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                أربع أسئلة من نص قراءة حقيقي. يتغير كل يوم، وتزيد سلسلة الأيام كل يوم تحله.
              </p>
            </div>
            <div className="text-center shrink-0">
              <div className="text-3xl font-extrabold text-amber-500">{streak.count}</div>
              <div className="text-xs text-slate-500">يومًا بعد يوم</div>
              <div className="text-xs text-slate-400 mt-2">أفضل: {streak.best}</div>
            </div>
          </div>
          {doneToday && (
            <p className="text-xs text-emerald-700 bg-[var(--icon-bg)] border border-[var(--line)] rounded-lg p-2 mt-4">
              أنجزت تحدي اليوم ✓ — عُد غدًا لتكمل السلسلة.
            </p>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
          <div className="flex items-center justify-between mb-4">
            <h2 dir="ltr" className="text-sm font-bold text-slate-800 text-left">{task.title}</h2>
            <span dir="ltr" className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-2 rounded-full">{task.level}</span>
          </div>

          <div className="space-y-4">
            {task.questions.map((question) => (
              <div key={question.id}>
                <p dir="ltr" className="text-sm font-semibold mb-2 text-left">{question.text}</p>
                <div className="space-y-2">
                  {question.options.map((option, index) => {
                    const chosen = answers[question.id] === index;
                    const isCorrect = index === question.correctIndex;
                    let style = "bg-slate-50 border-slate-200 hover:bg-slate-100";
                    if (!submitted && chosen) style = "bg-[var(--icon-bg)] border-[var(--green)] text-[var(--green)] font-semibold";
                    if (submitted && isCorrect) style = "bg-[var(--icon-bg)] border-emerald-500 text-[var(--green)] font-semibold";
                    else if (submitted && chosen && !isCorrect) style = "bg-rose-50 border-rose-400 text-rose-700";
                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: index }))}
                        dir="ltr"
                        className={`w-full text-left min-h-11 min-h-11 px-4 py-2 rounded-xl border text-sm transition ${style}`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">{question.explanation_ar}</p>
                )}
              </div>
            ))}
          </div>

          {!submitted ? (
            <button
              type="button"
              onClick={submit}
              disabled={answered < total}
              className="w-full mt-4 bg-[var(--green-deep)] hover:bg-[var(--green-lift)] disabled:opacity-40 text-white font-semibold py-4 rounded-xl transition"
            >
              {answered < total ? `أجب عن ${total - answered} أسئلة أخرى` : "اعتمد الإجابات"}
            </button>
          ) : (
            <div className="mt-4 space-y-4">
              <div className="bg-slate-50 rounded-xl p-4 text-center">
                <p className="text-xs text-slate-500 mb-2">نتيجة اليوم</p>
                <p dir="ltr" className="text-2xl font-extrabold">{correct} / {total}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Link href="/mein-plan" className="min-h-11 flex-1 text-center bg-[var(--green-deep)] hover:bg-[var(--green-lift)] text-white font-semibold py-2 rounded-xl transition">
                  خطتي
                </Link>
                <Link href="/lesen" className="min-h-11 flex-1 text-center bg-white border border-slate-300 hover:bg-slate-50 font-semibold py-2 rounded-xl transition">
                  نص آخر من Lesen
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft flex items-center gap-4">
          <Mark className="w-14 shrink-0" />
          <p className="text-xs text-slate-600 leading-relaxed">
            التحدي يأخذ من نصوص القراءة الموجودة، لا أسئلة مخترعة. سلسلة الأيام تُحفظ على جهازك، وتُصفَّر إن فوّتت يومًا.
          </p>
        </div>
      </div>
    </main>
  );
}
