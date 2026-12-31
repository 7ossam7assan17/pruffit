"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useEffect, useState } from "react";
import Link from "next/link";

import GradeResultPanel, { type GradeResultData } from "./GradeResult";
import PhotoGrader from "./PhotoGrader";
import AuthStatus from "@/app/components/AuthStatus";
import { saveResult } from "@/lib/results";
import { reportPlanActivity } from "@/lib/plan-activity";
import { recordAnswer } from "@/lib/mastery";
import { consumeDeviceLimit } from "@/lib/limits";
import LimitNote from "@/app/components/LimitNote";
import { SectionChip } from "@/app/components/Section";

import { type SchreibenTask } from "@/lib/schreiben-data";
import { tasksWithExtra as tasksFor } from "@/lib/schreiben-extra";

async function authHeader(): Promise<Record<string, string>> {
  const { supabase } = await import("@/lib/supabase");
  const sb = supabase();
  if (!sb) return {};
  const { data } = await sb.auth.getSession();
  const token = data.session?.access_token;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

const SAMPLE_PROMPTS: Record<string, string> = {
  B1: "Sie waren letzte Woche auf einer Geburtstagsparty von Ihrem Freund Lukas. Schreiben Sie eine E-Mail an eine andere Freundin (Sara): Beschreiben Sie die Party, erklären Sie, was Ihnen am besten gefallen hat, und schlagen Sie ein Treffen vor.",
  B2: "Schreiben Sie einen Forumsbeitrag zum Thema 'Homeoffice – Vor- und Nachteile'. Äußern Sie Ihre Meinung, nennen Sie Gründe für die steigende Beliebtheit und machen Sie Vorschläge für eine gute Work-Life-Balance.",
};

// The writing module has a clock: 60 minutes at B1 (three tasks, the model
// suggests 20/25/15) and 75 at B2 (two tasks, 50/25). A1 and A2 are not trained
// here, so the timer stays off for them instead of inventing a number.
const MODULE_MINUTES: Record<string, number> = { B1: 60, B2: 75 };
const TASK_MINUTES: Record<string, number[]> = { B1: [20, 25, 15], B2: [50, 25] };

export default function GraderClient() {
  const [level, setLevel] = useState<"A1" | "A2" | "B1" | "B2">("B1");
  const [taskPrompt, setTaskPrompt] = useState(SAMPLE_PROMPTS.B1);
  const [studentText, setStudentText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [limitHit, setLimitHit] = useState(false);
  const [result, setResult] = useState<GradeResultData | null>(null);
  const [taskId, setTaskId] = useState("");
  const [showModel, setShowModel] = useState(false);
  const [limitNote, setLimitNote] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [running, setRunning] = useState(false);

  const moduleMinutes = MODULE_MINUTES[level] ?? 0;

  useEffect(() => {
    setSecondsLeft(moduleMinutes * 60);
    setRunning(false);
  }, [moduleMinutes]);

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;
    const tick = setInterval(() => setSecondsLeft((left) => (left > 0 ? left - 1 : 0)), 1000);
    return () => clearInterval(tick);
  }, [running, secondsLeft]);

  // The weekly plan deep-links a level with #b1 or #b2.
  useEffect(() => {
    const hash = window.location.hash.replace("#", "").toUpperCase();
    if (hash === "A1" || hash === "A2" || hash === "B1" || hash === "B2") {
      setLevel(hash);
      setTaskPrompt(SAMPLE_PROMPTS[hash]);
    }
  }, []);

  const wordCount = studentText.trim() ? studentText.trim().split(/\s+/).length : 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (wordCount < 15) {
      setError("اكتب ١٥ كلمة على الأقل بالألمانية لنتمكن من التصحيح.");
      return;
    }
    // Anonymous visitors are counted on the device; a signed-in account is
    // counted by the server, so this never double-counts one correction.
    const gate = await consumeDeviceLimit("schreiben");
    if (!gate.allowed) {
      setLimitNote(gate.message ?? "");
      return;
    }
    setLimitNote("");
    setLoading(true);
    setError("");
    setLimitHit(false);
    setResult(null);

    try {
      const res = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(await authHeader()) },
        body: JSON.stringify({
          level,
          taskPrompt,
          studentText,
          minWords: tasksFor(level).find((task) => task.id === taskId)?.minWords,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data?.limit) setLimitHit(true);
        throw new Error(data.error || "حدثت مشكلة أثناء التصحيح. حاول مرة أخرى.");
      }
      setResult(data);
      // A graded text is the plan's writing task actually done, and a writing
      // attempt in the model: the score decides whether it counts as known.
      reportPlanActivity(`schreiben:${taskId}`);
      recordAnswer({
        skill: "schreiben",
        topic: `كتابة ${level}`,
        correct: (Number(data.total_score) || 0) >= 60,
      });
      saveResult({
        kind: "schreiben",
        section: "schreiben",
        level,
        score: Number(data.total_score) || 0,
        maxScore: 100,
        detail: {
          criteria: data.criteria ?? {},
          corrections: data.corrections ?? [],
          words: wordCount,
          taskPrompt,
        },
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "لا يوجد اتصال. تأكد من الشبكة وحاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <Link href="/" className="font-bold text-[var(--green)] text-lg shrink-0">PrüFit</Link>
          <div className="hidden min-[1025px]:flex flex-wrap items-center gap-x-4 gap-y-2 min-w-0 text-xs [&_a]:text-xs">
            {/* Three destinations sat loose in this row and pushed the address
                into the timer. They live behind one word now, so the header
                reads as a bar again instead of a list. */}
            <details className="relative" data-menu>
              <summary className="flex min-h-11 cursor-pointer list-none items-center whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-[var(--green)]">
                أدوات <span aria-hidden="true" className="ms-1">▾</span>
              </summary>
              <div className="absolute right-0 top-full z-40 mt-1 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                <Link href="/sprechen" className="block min-h-11 rounded-lg px-3 py-2 text-xs font-medium leading-[1.6] text-slate-700 hover:bg-slate-50 hover:text-[var(--green)]">
                  محاكي المحادثة
                </Link>
                <Link href="/lesen" className="block min-h-11 rounded-lg px-3 py-2 text-xs font-medium leading-[1.6] text-slate-700 hover:bg-slate-50 hover:text-[var(--green)]">
                  محاكي القراءة
                </Link>
                <Link href="/fortschritt" className="block min-h-11 rounded-lg px-3 py-2 text-xs font-medium leading-[1.6] text-slate-700 hover:bg-slate-50 hover:text-[var(--green)]">
                  تقدمي
                </Link>
              </div>
            </details>
            {moduleMinutes > 0 && (
              <span
                className={`text-xs font-mono min-h-11 px-4 py-2 rounded-full font-bold ${
                  secondsLeft === 0 ? "bg-rose-100 text-rose-700" : "bg-slate-100"
                }`}
                title="وقت موديول الكتابة"
              >
                {String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:{String(secondsLeft % 60).padStart(2, "0")}
              </span>
            )}
            <SectionChip section="schreiben" />
            <AuthStatus />
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 mt-8 grid lg:grid-cols-12 gap-6">
        <form onSubmit={handleSubmit} className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 space-y-4 h-fit">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-bold">صحح موضوعك الآن</h1>
            <select
              value={level}
              onChange={(e) => {
                const lvl = e.target.value as "A1" | "A2" | "B1" | "B2";
                setLevel(lvl);
                setTaskId("");
                setShowModel(false);
                if (SAMPLE_PROMPTS[lvl]) setTaskPrompt(SAMPLE_PROMPTS[lvl]);
              }}
              className="border border-slate-300 rounded-lg px-4 py-2 text-sm font-semibold bg-slate-50"
            >
              <option value="A1">المستوى A1</option>
              <option value="A2">المستوى A2</option>
              <option value="B1">المستوى B1</option>
              <option value="B2">المستوى B2</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">مهمة جاهزة على نمط الامتحان:</label>
            <select
              value={taskId}
              onChange={(e) => {
                const id = e.target.value;
                setTaskId(id);
                setShowModel(false);
                const picked = tasksFor(level).find((task) => task.id === id);
                if (picked) setTaskPrompt(picked.task_de);
              }}
              className="w-full border border-slate-300 rounded-lg px-4 py-2 text-sm bg-slate-50"
            >
              <option value="">سؤال من عندي</option>
              {tasksFor(level).map((task) => (
                <option key={task.id} value={task.id}>
                  {task.title}
                </option>
              ))}
            </select>
            {(() => {
              const picked = tasksFor(level).find((task) => task.id === taskId);
              if (!picked) return null;
              return (
                <div className="mt-2 rounded-xl bg-slate-50 p-4 text-sm">
                  <p className="font-semibold text-slate-700">
                    المهمة لازم تغطي ({picked.minWords} كلمة على الأقل):
                  </p>
                  <ul className="mt-2 list-disc pr-6 text-slate-600">
                    {picked.points_ar.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => setShowModel((value) => !value)}
                    className="mt-2 text-sm text-sky-700 hover:underline"
                  >
                    {showModel ? "إغلاق النموذج" : "اعرض نموذج إجابة"}
                  </button>
                  {showModel && (
                    <p dir="ltr" className="mt-2 whitespace-pre-line text-right leading-7 text-slate-700">
                      {picked.model_de}
                    </p>
                  )}
                </div>
              );
            })()}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">نص السؤال (Aufgabe):</label>
            <textarea
              dir="ltr"
              spellCheck={false}
              rows={3}
              value={taskPrompt}
              onChange={(e) => setTaskPrompt(e.target.value)}
              className="w-full border border-slate-300 rounded-xl p-4 text-sm focus:ring-2 focus:ring-[var(--green)] outline-none"
              placeholder="اكتب سؤال الامتحان بالألمانية..."
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold">إجابتك بالألمانية:</label>
              <span className="text-xs text-slate-500">
                {wordCount} كلمة
                {(() => {
                  const picked = tasksFor(level).find((task) => task.id === taskId);
                  if (!picked) return null;
                  return (
                    <span className={wordCount >= picked.minWords ? " text-emerald-700 font-bold" : " text-amber-700 font-bold"}>
                      {" "}/ الحد الأدنى {picked.minWords}
                    </span>
                  );
                })()}
              </span>
            </div>
            <textarea
              dir="ltr"
              spellCheck={false}
              rows={9}
              value={studentText}
              onChange={(e) => {
                setStudentText(e.target.value);
                if (!running && e.target.value.trim()) setRunning(true);
              }}
              className="w-full border border-slate-300 rounded-xl p-4 text-sm focus:ring-2 focus:ring-[var(--green)] outline-none"
              placeholder="Liebe/r …, ich hoffe, es geht dir gut ..."
            />
          </div>

          {moduleMinutes > 0 && (
            <p className="text-xs leading-relaxed text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-2">
              موديول الكتابة في جوته <bdi dir="ltr">{moduleMinutes}</bdi> دقيقة للمهام كلها (
              <bdi dir="ltr">{TASK_MINUTES[level].map((m, i) => `Aufgabe ${i + 1}: ${m}`).join(" · ")}</bdi>).
              المؤقت أعلاه يبدأ من أول ما تكتب، ويتوقف إن انتهى الوقت — مثل الامتحان.
              {secondsLeft === 0 ? "انتهى الوقت: واصل كما تشاء، لكن هذه ليست محاولة موقوتة." : ""}
            </p>
          )}

          <p className="text-xs leading-relaxed text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-2">
            هذه الدرجة <strong>تدريب</strong>، ليست درجة جوته. التصحيح مبني على معايير التقييم الأربعة التي تقيسها جوته
            بها الكتابة، لكن الدرجة الرسمية تتحسب بمصحح بشري وبطريقة مختلفة، فمتعتبرهاش نتيجة امتحان.
          </p>

          {limitNote ? <LimitNote text={limitNote} /> : null}
          {error && (
            <div className="rounded-lg bg-red-50 p-4">
              <p className="text-sm text-red-600">{error}</p>
              {limitHit && (
                <Link
                  href="/preise"
                  className="min-h-11 mt-2 inline-block rounded-xl bg-[var(--green-deep)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--green-lift)]"
                >
                  اطّلع على الباقات
                </Link>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[var(--green-deep)] hover:bg-[var(--green-lift)] disabled:bg-[var(--line)] text-white font-semibold py-4 rounded-xl transition"
          >
            {loading ? "جارٍ التصحيح..." : "صحّح موضوعي"}
          </button>
        </form>

        <div className="lg:col-span-6 space-y-4">
          {!result && !loading && (
            <div className="bg-white p-8 rounded-2xl border border-dashed border-slate-300 text-center text-slate-500">
              اكتب موضوعك واضغط «صحّح موضوعي»، وستجد درجتك وأخطاءك هنا.
            </div>
          )}

          {result && <GradeResultPanel result={result} level={level} sourceText={studentText} source="schreiben" />}
        </div>
      </div>

      <PhotoGrader />
    </main>
  );
}