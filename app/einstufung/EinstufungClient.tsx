"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

import {
  judge,
  LEVEL_AR,
  LEVELS,
  MAX_QUESTIONS,
  nextLevel,
  nextQuestion,
  presented,
  questionById,
  TIME_LIMIT_SECONDS,
  type AnsweredQuestion,
  type PlacementLevel,
  type PlacementVerdict,
} from "@/lib/placement";
import Mark from "@/app/components/Mark";
import { recordWrong } from "@/lib/fehlerheft";
import ShareResult from "./ShareResult";
import { LEIL_DE } from "@/lib/persona";

export interface PublicPlacementQuestion {
  id: string;
  level: PlacementLevel;
  prompt: string;
  options: string[];
  topic: string;
  skill: "grammatik" | "wortschatz" | "lesen";
}

type KeyEntry = { correctIndex: number; why: string };

const STORAGE_KEY = "pruffit.placement.v1";

interface StoredPlacement {
  level: PlacementLevel;
  takenAt: number;
  total: number;
  correct: number;
}

function readStored(): StoredPlacement | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredPlacement;
    if (!parsed || !LEVELS.includes(parsed.level)) return null;
    return parsed;
  } catch {
    return null;
  }
}

type Stage = "intro" | "question" | "done";

export default function EinstufungClient({ bank }: { bank: PublicPlacementQuestion[] }) {
  const [stage, setStage] = useState<Stage>("intro");
  const [asked, setAsked] = useState<string[]>([]);
  const [answers, setAnswers] = useState<AnsweredQuestion[]>([]);
  const [level, setLevel] = useState<PlacementLevel>("A2");
  const [secondsLeft, setSecondsLeft] = useState(TIME_LIMIT_SECONDS);
  const [verdict, setVerdict] = useState<PlacementVerdict | null>(null);
  const [stored, setStored] = useState<StoredPlacement | null>(null);
  const finished = useRef(false);
  const attemptSeed = useRef("0");

  useEffect(() => {
    setStored(readStored());
  }, []);

  const currentId = asked[asked.length - 1];
  const current = useMemo(
    () => (currentId ? bank.find((question) => question.id === currentId) ?? null : null),
    [currentId, bank],
  );
  const view = useMemo(() => (current ? presented(current.options, current.id) : null), [current]);

  const [review, setReview] = useState<Record<string, KeyEntry>>({});
  const [sending, setSending] = useState(false);
  const choicesRef = useRef<Record<string, number>>({});

  const finish = useCallback(
    (finalAnswers: AnsweredQuestion[]) => {
      if (finished.current) return;
      finished.current = true;
      const result = judge(finalAnswers, bank);
      setVerdict(result);
      setStage("done");
      if (finalAnswers.length > 0) {
        void fetch("/api/einstufung", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ op: "review", answers: finalAnswers.map((answer) => ({ id: answer.id })) }),
        })
          .then((response) => (response.ok ? response.json() : null))
          .then((data) => {
            if (data?.key) setReview(data.key as Record<string, KeyEntry>);
          })
          .catch(() => undefined);
      }
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
              level: result.level,
              takenAt: Date.now(),
              total: result.total,
              correct: result.correct,
            } satisfies StoredPlacement),
          );
        } catch {
          // storage blocked: the verdict still shows on this screen
        }
      }
    },
    [bank],
  );

  // One clock for the whole attempt: ten minutes, then the test closes itself
  // with the answers given so far.
  useEffect(() => {
    if (stage !== "question") return;
    if (secondsLeft <= 0) {
      finish(answers);
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [stage, secondsLeft, answers, finish]);

  function start() {
    finished.current = false;
    // The test opens at A1 and climbs: a beginner must meet A1 questions, not A2.
    attemptSeed.current = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const first = nextQuestion(bank, [], "A1", attemptSeed.current);
    setAsked(first ? [first.id] : []);
    setAnswers([]);
    setLevel(first?.level ?? "A1");
    setSecondsLeft(TIME_LIMIT_SECONDS);
    setVerdict(null);
    setStage("question");
  }

  async function answer(choiceIndex: number) {
    if (!current || !view || sending) return;
    setSending(true);
    let correct = false;
    let correctIndex = -1;
    let why = "";
    try {
      const response = await fetch("/api/einstufung", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ op: "score", id: current.id, choice: choiceIndex }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || typeof data?.correct !== "boolean") {
        setSending(false);
        setStage("done");
        finish(answers);
        return;
      }
      correct = data.correct;
      correctIndex = typeof data.correctIndex === "number" ? data.correctIndex : -1;
      why = typeof data.why === "string" ? data.why : "";
    } catch {
      setSending(false);
      finish(answers);
      return;
    }
    setSending(false);

    choicesRef.current[current.id] = choiceIndex;
    if (!correct) {
      recordWrong({
        skill: current.skill,
        level: current.level,
        question: current.prompt,
        options: view.options,
        chosen: choiceIndex,
        correct: correctIndex,
        why,
        source: "اختبار تحديد المستوى",
      });
    }
    const nextAnswers = [...answers, { id: current.id, level: current.level, correct }];
    setAnswers(nextAnswers);

    const nextLevelWanted = nextLevel(current.level, correct);
    setLevel(nextLevelWanted);

    const following = nextQuestion(bank, [...asked, current.id], nextLevelWanted, attemptSeed.current);
    if (!following || nextAnswers.length >= MAX_QUESTIONS) {
      finish(nextAnswers);
      return;
    }
    setAsked([...asked, following.id]);
  }

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="font-bold text-[var(--green)] text-lg shrink-0">PrüFit</Link>
            {stage === "question" ? (
            <span
            dir="ltr"
            className={`text-sm font-mono font-bold min-h-11 min-h-11 px-4 py-2 rounded-full ${secondsLeft <= 60 ? "bg-red-50 text-red-600" : "bg-slate-100 text-slate-700"}`}
            >
            {minutes}:{seconds}
            </span>
            ) : (
            <span className="text-xs font-medium bg-[var(--icon-bg)] text-[var(--green)] min-h-11 min-h-11 px-4 py-2 rounded-full">
            تحديد المستوى
            </span>
            )}
          </div>
          <div className="hidden min-[1025px]:flex flex-wrap items-center gap-x-4 gap-y-2 min-w-0 pb-2 text-xs [&_a]:text-xs sm:flex-nowrap sm:overflow-x-auto sm:whitespace-nowrap sm:pb-0 sm:text-xs sm:[&_a]:text-xs">
            <Link href="/mein-plan" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-[var(--green)]">
              خطتي
            </Link>
            <Link href="/fortschritt" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-[var(--green)]">
              تقدمي
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 mt-8">
        {stage === "intro" && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft animate-rise">
            <div className="flex items-start gap-6">
              <Mark className="w-10 shrink-0" />
              <div className="flex-1">
                <h1 className="text-lg font-bold mb-2">امتحان تحديد المستوى</h1>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  خمسة عشر سؤالًا من A1 إلى B2 في عشر دقائق، دون تسجيل ودون بريد إلكتروني. السؤال التالي يتحدد من
                  إجابتك: صحيحة تصعد أصعب، خاطئة تنزل أسهل، حتى نعرف مستواك الحقيقي. ليس امتحانًا رسميًا — هذا تقدير سريع
                  يقول لك من أين تبدأ وما الذي ينقصك.
                </p>
                <ul className="text-xs text-slate-500 space-y-2 mb-4">
                  <li>• خمسة عشر سؤالًا بالضبط، أو عشر دقائق، أيهما أقرب.</li>
                  <li>• لا يوجد شرح أثناء الأسئلة، وفي النهاية ترى كل سؤال وإجابته الصحيحة.</li>
                  <li>• الحكم على أساس إجاباتك نفسها، لا على تخمين.</li>
                </ul>
                {stored && (
                  <p className="text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 mb-4">
                    آخر مرة أجريته: مستواك كان{" "}
                    <span dir="ltr" className="font-bold">{stored.level}</span> ({stored.correct}/{stored.total}).
                  </p>
                )}
                <button
                  type="button"
                  onClick={start}
                  className="bg-[var(--green-deep)] hover:bg-[var(--green-lift)] text-white font-semibold px-6 py-4 rounded-xl transition"
                >
                  ابدأ الامتحان
                </button>
              </div>
            </div>
          </div>
        )}

        {stage === "question" && current && view && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 card-soft">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>سؤال {answers.length + 1} من {MAX_QUESTIONS}</span>
                <span dir="ltr" className="font-bold text-slate-700">{current.level}</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--green-deep)] transition-all"
                  style={{ width: `${((answers.length + 1) / MAX_QUESTIONS) * 100}%` }}
                />
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
              <p dir="ltr" className="text-lg font-semibold leading-8 text-slate-900 mb-6">
                {current.prompt}
              </p>
              <div className="space-y-2">
                {view.options.map((option, index) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => answer(index)}
                    className="w-full text-right bg-slate-50 hover:bg-[var(--icon-bg)] border border-slate-200 hover:border-[var(--gold-soft)] rounded-xl px-4 py-4 text-sm font-medium transition"
                  >
                    <span dir="ltr" className="block">{option}</span>
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs text-slate-400">
              لا رجوع لسؤال سابق — هذا ما يجعل الاختبار تكيفيًا وسريعًا.
            </p>
          </div>
        )}

        {stage === "done" && verdict && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft animate-rise">
              <p className="text-xs text-slate-500 mb-2">مستواك التقديري</p>
              <div className="flex items-end gap-4 mb-2">
                <span dir="ltr" className="text-[2.5rem] font-extrabold text-[var(--green)]">{verdict.level}</span>
                <span className="text-sm font-semibold text-slate-700 mb-2">{LEVEL_AR[verdict.level]}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                أجبت صحيحًا <span dir="ltr" className="font-bold">{verdict.correct}</span> من{" "}
                <span dir="ltr" className="font-bold">{verdict.total}</span>. المستوى هو أعلى درجة أجبت فيها
                <span dir="ltr" className="font-bold"> 3 </span> أسئلة على الأقل بنسبة
                <span dir="ltr" className="font-bold"> 70٪ </span> أو أكثر، وكل درجة تحتها نصفها صحيح على الأقل.
                {!verdict.enoughData && "عدد الأسئلة قليل، فخذ هذا الرقم كبداية لا حكمًا نهائيًا."}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <Link href="/preise" className="min-h-11 text-xs font-semibold bg-[var(--green-deep)] hover:bg-[var(--green-lift)] text-white min-h-11 min-h-11 px-4 py-2 rounded-lg transition">
                  ابدأ من مستواك ({verdict.level}) — اطّلع على الباقة
                </Link>
                <Link href="/mein-plan" className="min-h-11 text-xs font-semibold bg-white border border-slate-300 hover:bg-slate-50 min-h-11 min-h-11 px-4 py-2 rounded-lg transition">
                  ابدأ خطتي
                </Link>
                <Link href="/modellsatz" className="min-h-11 text-xs font-semibold bg-white border border-slate-300 hover:bg-slate-50 min-h-11 min-h-11 px-4 py-2 rounded-lg transition">
                  تدريب بالوقت على ترتيب الامتحان
                </Link>
                <button
                  type="button"
                  onClick={start}
                  className="min-h-11 text-xs font-semibold bg-white border border-slate-300 hover:bg-slate-50 min-h-11 min-h-11 px-4 py-2 rounded-lg transition"
                >
                  أعد الاختبار
                </button>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
              <h2 className="font-bold mb-4">ما الذي ينقصك بالضبط</h2>
              {verdict.weakTopics.length ? (
                <ul className="space-y-2">
                  {verdict.weakTopics.slice(0, 5).map((item) => (
                    <li key={item.topic} className="flex items-center justify-between gap-4 bg-slate-50 rounded-xl px-4 py-2">
                      <span className="text-sm text-slate-800">{item.topic}</span>
                      <span dir="ltr" className="text-xs font-bold text-slate-500">{item.level}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-600">لا أخطاء في الأسئلة التي وردت عليك — جرّب الاختبار مرة أخرى لـرى أعمق.</p>
              )}
              <p className="text-xs text-slate-400 mt-2">
                هذه النقاط وردت من الأسئلة التي أخطأت فيها فقط، وكل نقطة بجانبها مستوى السؤال.
                {verdict.weakTopics.length > 5 &&
                  ` وأمامك ${verdict.weakTopics.length - 5} نقاط أخرى بعد هذه الخمسة، فالمجموع ${verdict.weakTopics.length} نقطة من ${verdict.total - verdict.correct} سؤالًا أخطأت فيه؛ النقطة الواحدة قد تجمع أكثر من سؤال.`}
              </p>
            </div>

            <ShareResult
              level={verdict.level}
              levelAr={LEVEL_AR[verdict.level]}
              correct={verdict.correct}
              total={verdict.total}
            />

            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
              <h2 className="font-bold mb-4">إجاباتك مستوى بمستوى</h2>
              <div className="space-y-2">
                {LEVELS.map((candidate) => {
                  const stat = verdict.perLevel[candidate];
                  const pct = stat.asked > 0 ? Math.round((stat.correct / stat.asked) * 100) : 0;
                  return (
                    <div key={candidate} className="flex items-center gap-4 bg-slate-50 rounded-xl px-4 py-2">
                      <span dir="ltr" className="text-sm font-extrabold text-slate-700 w-8">{candidate}</span>
                      <span className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
                        <span
                          className={`block h-full rounded-full ${pct >= 60 ? "bg-[var(--icon-bg)]0" : "bg-amber-400"}`}
                          style={{ width: `${stat.asked > 0 ? Math.max(4, pct) : 0}%` }}
                        />
                      </span>
                      <span dir="ltr" className="text-xs font-bold text-slate-600">
                        {stat.asked > 0 ? `${stat.correct}/${stat.asked}` : "—"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
              <h2 className="font-bold mb-4">الأسئلة التي وردت عليك</h2>
              <ul className="space-y-2">
                {answers.map((answer, index) => {
                  const question = bank.find((item) => item.id === answer.id);
                  if (!question) return null;
                  const options = presented(question.options, question.id);
                  const found = review[answer.id];
                  return (
                    <li key={answer.id} className="bg-slate-50 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-slate-400">سؤال {index + 1} · {question.level}</span>
                        <span className={`text-xs font-bold ${answer.correct ? "text-emerald-600" : "text-rose-600"}`}>
                          {answer.correct ? "صحيح" : "خطأ"}
                        </span>
                      </div>
                      <p dir="ltr" className="text-sm text-slate-800 mb-2">{question.prompt}</p>
                      <p dir="ltr" className="text-xs font-bold text-emerald-700">
                        {found ? options.options[found.correctIndex] : "—"}
                      </p>
                      <p className="text-xs text-slate-400 mt-2">{question.topic}</p>
                      <p className="text-xs text-slate-600 mt-2 leading-5">{found?.why ?? ""}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
