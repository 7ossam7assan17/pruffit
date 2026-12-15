"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useEffect, useState } from "react";
import Link from "next/link";

import GradeResultPanel, { type GradeResultData } from "./GradeResult";
import PhotoGrader from "./PhotoGrader";
import AuthStatus from "@/app/components/AuthStatus";
import { saveResult } from "@/lib/results";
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
      setError("اكتب ١٥ كلمة على الأقل بالألماني عشان نقدر نصحح.");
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
        throw new Error(data.error || "حصلت مشكلة وإحنا بنصحح. جرّب تاني.");
      }
      setResult(data);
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
      setError(err instanceof Error ? err.message : "مفيش اتصال. اتأكد من النت وجرّب تاني.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <Link href="/" className="font-bold text-blue-600 text-lg shrink-0">PrüfFit</Link>
          <div className="hidden min-[1025px]:flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0 pb-0.5 text-[11px] [&_a]:text-[11px] sm:flex-nowrap sm:overflow-x-auto sm:whitespace-nowrap sm:pb-0 sm:text-xs sm:[&_a]:text-xs">
            <Link href="/sprechen" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              محاكي المحادثة
            </Link>
            <Link href="/lesen" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              محاكي القراءة
            </Link>
            <Link href="/fortschritt" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              تقدمي
            </Link>
            <SectionChip section="schreiben" />
            <AuthStatus />
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 mt-8 grid lg:grid-cols-12 gap-6">
        <form onSubmit={handleSubmit} className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 space-y-4 h-fit">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">صحح موضوعك الآن</h1>
            <select
              value={level}
              onChange={(e) => {
                const lvl = e.target.value as "A1" | "A2" | "B1" | "B2";
                setLevel(lvl);
                setTaskId("");
                setShowModel(false);
                if (SAMPLE_PROMPTS[lvl]) setTaskPrompt(SAMPLE_PROMPTS[lvl]);
              }}
              className="border border-slate-300 rounded-lg px-3 py-1.5 text-sm font-semibold bg-slate-50"
            >
              <option value="A1">المستوى A1</option>
              <option value="A2">المستوى A2</option>
              <option value="B1">المستوى B1</option>
              <option value="B2">المستوى B2</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1.5">مهمة جاهزة على نمط الامتحان:</label>
            <select
              value={taskId}
              onChange={(e) => {
                const id = e.target.value;
                setTaskId(id);
                setShowModel(false);
                const picked = tasksFor(level).find((task) => task.id === id);
                if (picked) setTaskPrompt(picked.task_de);
              }}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-slate-50"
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
                <div className="mt-2 rounded-xl bg-slate-50 p-3 text-sm">
                  <p className="font-semibold text-slate-700">
                    المهمة لازم تغطي ({picked.minWords} كلمة على الأقل):
                  </p>
                  <ul className="mt-1 list-disc pr-5 text-slate-600">
                    {picked.points_ar.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => setShowModel((value) => !value)}
                    className="mt-2 text-sm text-sky-700 hover:underline"
                  >
                    {showModel ? "اقفل النموذج" : "شوف نموذج إجابة"}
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
            <label className="block text-sm font-semibold mb-1.5">نص السؤال (Aufgabe):</label>
            <textarea
              dir="ltr"
              spellCheck={false}
              rows={3}
              value={taskPrompt}
              onChange={(e) => setTaskPrompt(e.target.value)}
              className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="اكتب سؤال الامتحان بالألمانية..."
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-sm font-semibold">إجابتك بالألمانية:</label>
              <span className="text-xs text-slate-500">{wordCount} كلمة</span>
            </div>
            <textarea
              dir="ltr"
              spellCheck={false}
              rows={9}
              value={studentText}
              onChange={(e) => setStudentText(e.target.value)}
              className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Liebe/r …, ich hoffe, es geht dir gut ..."
            />
          </div>

          <p className="text-[11px] leading-relaxed text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-2.5">
            الدرجة دي <strong>تدريب</strong>، مش درجة جوته. التصحيح مبني على معايير التقييم الأربعة اللي جوته بتقيس
            بيها الكتابة، لكن الدرجة الرسمية بتتحسب بمصحح بشري وبطريقة مختلفة، فمتعتبرهاش نتيجة امتحان.
          </p>

          {limitNote ? <LimitNote text={limitNote} /> : null}
          {error && (
            <div className="rounded-lg bg-red-50 p-3">
              <p className="text-sm text-red-600">{error}</p>
              {limitHit && (
                <Link
                  href="/preise"
                  className="mt-2 inline-block rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  شوف الباقات
                </Link>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3 rounded-xl transition"
          >
            {loading ? "بنصحح..." : "صحّح موضوعي"}
          </button>
        </form>

        <div className="lg:col-span-6 space-y-4">
          {!result && !loading && (
            <div className="bg-white p-8 rounded-2xl border border-dashed border-slate-300 text-center text-slate-500">
              اكتب موضوعك واضغط «صحّح موضوعي»، وهتلاقي درجتك وأخطاءك هنا.
            </div>
          )}

          {result && <GradeResultPanel result={result} level={level} sourceText={studentText} source="schreiben" />}
        </div>
      </div>

      <PhotoGrader />
    </main>
  );
}