"use client";

import { useState } from "react";
import Link from "next/link";

interface Correction {
  original: string;
  corrected: string;
  explanation_ar: string;
}

interface GradeResult {
  total_score: number;
  passed: boolean;
  criteria: {
    aufgabenerfuellung: { score: number; max: number; comment_ar: string };
    kohaerenz: { score: number; max: number; comment_ar: string };
    wortschatz: { score: number; max: number; comment_ar: string };
    strukturen: { score: number; max: number; comment_ar: string };
  };
  corrections: Correction[];
  improved_version_de: string;
  summary_advice_ar: string;
}

const SAMPLE_PROMPTS: Record<string, string> = {
  B1: "Sie waren letzte Woche auf einer Geburtstagsparty von Ihrem Freund Lukas. Schreiben Sie eine E-Mail an eine andere Freundin (Sara): Beschreiben Sie die Party, erklären Sie, was Ihnen am besten gefallen hat, und schlagen Sie ein Treffen vor.",
  B2: "Schreiben Sie einen Forumsbeitrag zum Thema 'Homeoffice – Vor- und Nachteile'. Äußern Sie Ihre Meinung, nennen Sie Gründe für die steigende Beliebtheit und machen Sie Vorschläge für eine gute Work-Life-Balance.",
};

const CRITERIA_LABELS: Record<string, string> = {
  aufgabenerfuellung: "إتمام المهمة (Aufgabenerfüllung)",
  kohaerenz: "الترابط والتسلسل (Kohärenz)",
  wortschatz: "المفردات والتعبير (Wortschatz)",
  strukturen: "القواعد والتراكيب (Strukturen)",
};

export default function GraderClient() {
  const [level, setLevel] = useState<"A1" | "A2" | "B1" | "B2">("B1");
  const [taskPrompt, setTaskPrompt] = useState(SAMPLE_PROMPTS.B1);
  const [studentText, setStudentText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<GradeResult | null>(null);

  const wordCount = studentText.trim() ? studentText.trim().split(/\s+/).length : 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (wordCount < 15) {
      setError("اكتب 15 كلمة على الأقل باللغة الألمانية عشان نقدر نقيم موضوعك بدقة.");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ level, taskPrompt, studentText }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "حدث خطأ أثناء التصحيح");
      setResult(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "فشل الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="font-bold text-blue-600 text-lg">PrüfFit</Link>
          <div className="flex items-center gap-4">
            <Link href="/sprechen" className="text-xs font-medium text-slate-600 hover:text-blue-600">
              محاكي المحادثة
            </Link>
            <Link href="/lesen" className="text-xs font-medium text-slate-600 hover:text-blue-600">
              محاكي القراءة
            </Link>
            <span className="text-xs font-medium bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
              مصحح Schreiben الذكي
            </span>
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
            <label className="block text-sm font-semibold mb-1.5">نص السؤال (Aufgabe):</label>
            <textarea
              dir="ltr"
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
              rows={9}
              value={studentText}
              onChange={(e) => setStudentText(e.target.value)}
              className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Liebe Sara, ich hoffe, es geht dir gut..."
            />
          </div>

          {error && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3 rounded-xl transition"
          >
            {loading ? "جاري التقييم وفق معايير جوته..." : "تقييم واختبار الموضوع"}
          </button>
        </form>

        <div className="lg:col-span-6 space-y-4">
          {!result && !loading && (
            <div className="bg-white p-8 rounded-2xl border border-dashed border-slate-300 text-center text-slate-500">
              اكتب موضوعك واضغط على "تقييم" لتظهر لك الدرجة المتوقعة والأخطاء المصححة هنا.
            </div>
          )}

          {result && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-sm text-slate-500 block">الدرجة المتوقعة</span>
                  <span dir="ltr" className="text-4xl font-extrabold text-slate-900">
                    {result.total_score} <span className="text-base font-normal text-slate-400">/ 100</span>
                  </span>
                </div>
                <span
                  className={`px-4 py-1.5 rounded-full text-sm font-bold ${
                    result.passed ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {result.passed ? "ناجح (Bestanden)" : "يحتاج تحسين (Unter 60%)"}
                </span>
              </div>

              <div className="space-y-3">
                <h2 className="font-bold text-sm text-slate-700">تقييم المعايير الأربعة:</h2>
                {Object.entries(result.criteria).map(([key, item]) => (
                  <div key={key} className="bg-slate-50 p-3 rounded-xl">
                    <div className="flex justify-between text-sm font-semibold mb-1">
                      <span>{CRITERIA_LABELS[key] || key}</span>
                      <span dir="ltr" className="text-blue-600">{item.score} / {item.max}</span>
                    </div>
                    <p className="text-xs text-slate-600">{item.comment_ar}</p>
                  </div>
                ))}
              </div>

              {result.corrections?.length > 0 && (
                <div className="space-y-2.5">
                  <h2 className="font-bold text-sm text-slate-700">الأخطاء والتصحيح:</h2>
                  {result.corrections.map((c, idx) => (
                    <div key={idx} className="p-3 rounded-xl border border-slate-200 text-sm space-y-1">
                      <div dir="ltr" className="text-red-600 line-through">{c.original}</div>
                      <div dir="ltr" className="text-emerald-700 font-semibold">{c.corrected}</div>
                      <p className="text-xs text-slate-600 pt-1">{c.explanation_ar}</p>
                    </div>
                  ))}
                </div>
              )}

              <div>
                <h2 className="font-bold text-sm text-slate-700 mb-2">النسخة المحسّنة لمستوى {level}:</h2>
                <p dir="ltr" className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 text-sm leading-relaxed text-slate-800 whitespace-pre-line">
                  {result.improved_version_de}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-100 text-xs text-slate-700 leading-relaxed">
                <strong>نصيحة سريعة:</strong> {result.summary_advice_ar}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}