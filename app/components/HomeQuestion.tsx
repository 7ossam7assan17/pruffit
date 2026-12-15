"use client";

import { useState } from "react";

// A real reading item on the front page: answer it, then see the verdict and the
// reason. The key comes from the server after the answer, like everywhere else.

export default function HomeQuestion({
  id,
  level,
  text,
  options,
}: {
  id: string;
  level: string;
  text: string;
  options: string[];
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const [result, setResult] = useState<{ correct: boolean; correctIndex: number; why: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function check() {
    if (picked === null || loading) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/pruefen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "lesen", answers: [{ id, choice: picked }] }),
      });
      const data = await response.json().catch(() => null);
      const entry = data?.key?.[id];
      if (!response.ok || !entry) {
        setError(data?.error || "مش عارفين نصحح دلوقتي. جرّب تاني.");
        setLoading(false);
        return;
      }
      setResult({ correct: picked === entry.correctIndex, correctIndex: entry.correctIndex, why: entry.why });
    } catch {
      setError("مفيش اتصال. اتأكد من النت وجرّب تاني.");
    }
    setLoading(false);
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 text-right sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-normal text-slate-500">سؤال حقيقي من القراءة</span>
        <span dir="ltr" className="text-xs font-normal text-slate-500">{level}</span>
      </div>
      <p dir="ltr" className="mt-3 text-sm font-bold leading-7 text-slate-900">{text}</p>
      <div className="mt-3 space-y-2">
        {options.map((option, index) => {
          const isPicked = picked === index;
          const isRight = result ? result.correctIndex === index : false;
          const tone = result
            ? isRight
              ? "border-emerald-600 bg-emerald-50 text-emerald-900"
              : isPicked
                ? "border-rose-500 bg-rose-50 text-rose-900"
                : "border-slate-200 bg-white text-slate-600"
            : isPicked
              ? "border-blue-700 bg-blue-50 text-blue-900"
              : "border-slate-200 bg-white text-slate-800 hover:border-slate-300";
          return (
            <button
              key={option}
              type="button"
              disabled={result !== null}
              onClick={() => setPicked(index)}
              className={`block w-full rounded-lg border px-3 py-2.5 text-right text-sm font-normal transition ${tone}`}
            >
              <span dir="ltr">{option}</span>
            </button>
          );
        })}
      </div>

      {!result && (
        <button
          type="button"
          onClick={() => void check()}
          disabled={picked === null || loading}
          className="mt-3 w-full rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800 disabled:bg-slate-300 sm:w-auto"
        >
          {loading ? "بنصحح…" : "شوف نتيجتك"}
        </button>
      )}

      {error && <p className="mt-2 text-xs text-rose-700">{error}</p>}

      {result && (
        <div className="mt-3 rounded-lg bg-slate-50 p-3">
          <p className={`text-sm font-bold ${result.correct ? "text-emerald-700" : "text-rose-700"}`}>
            {result.correct ? "صح." : "غلط."}
          </p>
          <p className="mt-1 text-xs leading-6 text-slate-700">{result.why}</p>
          <p className="mt-2 text-xs font-normal text-slate-500">
            ده سؤال واحد من ٣٠ في ورقة القراءة.{" "}
            <a href="/lesen" className="font-bold text-blue-700 underline">جرّب ورقة كاملة بالوقت</a>
          </p>
        </div>
      )}
    </div>
  );
}
