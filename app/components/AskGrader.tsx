"use client";

import { useState } from "react";

interface AskAnswer {
  answer_ar: string;
  example_de: string;
}

export interface AskCorrection {
  original: string;
  corrected: string;
  explanation_ar: string;
}

export default function AskGrader({
  text,
  level,
  corrections,
}: {
  text: string;
  level: string;
  corrections: AskCorrection[];
}) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<AskAnswer | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function ask(event: React.FormEvent) {
    event.preventDefault();
    const clean = question.trim();
    if (clean.length < 3) {
      setError("اكتب سؤالك الأول.");
      return;
    }

    setLoading(true);
    setError("");
    setAnswer(null);

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: clean, text, level, corrections }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "لا نستطيع الإجابة الآن");
      setAnswer(data as AskAnswer);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "لا يوجد اتصال. تأكد من الشبكة وحاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
      <h2 className="font-bold text-sm text-slate-700 mb-2">اسأل المصحح لماذا هذا خطأ</h2>
      <form onSubmit={ask} className="space-y-2">
        <input
          type="text"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="مثال: لماذا نقول bin gegangen لا habe gegangen؟"
          className="w-full border border-slate-300 rounded-xl px-4 py-2 text-sm bg-white focus:ring-2 focus:ring-[var(--green)] outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="min-h-11 w-full bg-[var(--green-deep)] hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-600 text-sm font-semibold py-2 rounded-xl transition"
        >
          {loading ? "يسأل…" : "اسأل"}
        </button>
      </form>

      {error && <p className="text-sm text-red-600 bg-red-50 p-2 rounded-lg mt-2">{error}</p>}

      {answer && (
        <div className="mt-4 space-y-2">
          <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">{answer.answer_ar}</p>
          {answer.example_de && (
            <p dir="ltr" className="text-sm text-slate-700 bg-white border border-slate-200 rounded-lg p-2">
              {answer.example_de}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
