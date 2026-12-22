"use client";

import { useEffect } from "react";
import { addCorrections } from "@/lib/cards";
import { syncCardsQuietly } from "@/lib/cards-sync";
import AskGrader from "@/app/components/AskGrader";

export interface GradeCriterion {
  score: number;
  max: number;
  comment_ar: string;
}

export interface GradeCorrection {
  original: string;
  corrected: string;
  explanation_ar: string;
}

export interface GradeResultData {
  total_score: number;
  passed: boolean;
  criteria: Record<string, GradeCriterion>;
  corrections: GradeCorrection[];
  improved_version_de?: string;
  summary_advice_ar?: string;
  transcript_de?: string;
}

export const CRITERIA_LABELS: Record<string, string> = {
  aufgabenerfuellung: "إتمام المهمة (Aufgabenerfüllung)",
  kohaerenz: "الترابط والتسلسل (Kohärenz)",
  wortschatz: "المفردات والتعبير (Wortschatz)",
  strukturen: "القواعد والتراكيب (Strukturen)",
};

export default function GradeResultPanel({
  result,
  level,
  sourceText = "",
  source = "schreiben",
}: {
  result: GradeResultData;
  level: string;
  sourceText?: string;
  source?: string;
}) {
  // Every correction becomes a review card, so the deck fills itself.
  useEffect(() => {
    addCorrections(result.corrections, source);
    void syncCardsQuietly();
  }, [result, source]);

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-sm text-slate-500 block">درجة تدريب (ليست درجة جوته الرسمية)</span>
          <span dir="ltr" className="text-[2.5rem] font-extrabold text-slate-900">
            {result.total_score} <span className="text-base font-normal text-slate-400">/ 100</span>
          </span>
        </div>
        <span
          className={`min-h-11 min-h-11 px-4 py-2 rounded-full text-sm font-bold ${
            result.passed ? "bg-[var(--icon-bg)] text-[var(--green)]" : "bg-amber-100 text-amber-800"
          }`}
        >
          {result.passed ? "فوق حد النجاح في التدريب (60%+)" : "تحت حد النجاح في التدريب"}
        </span>
      </div>

      {result.transcript_de !== undefined && (
        <div>
          <h2 className="font-bold text-sm text-slate-700 mb-2">النص الذي قُرئ من الصورة:</h2>
          <p
            dir="ltr"
            className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm leading-relaxed text-slate-800 whitespace-pre-line"
          >
            {result.transcript_de || "—"}
          </p>
        </div>
      )}

      <div className="space-y-4">
        <h2 className="font-bold text-sm text-slate-700">تقييم المعايير الأربعة:</h2>
        {Object.entries(result.criteria).map(([key, item]) => (
          <div key={key} className="bg-slate-50 p-4 rounded-xl">
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span>{CRITERIA_LABELS[key] || key}</span>
              <span dir="ltr" className="text-[var(--green)]">{item.score} / {item.max}</span>
            </div>
            <p className="text-xs text-slate-600">{item.comment_ar}</p>
          </div>
        ))}
      </div>

      {result.corrections?.length > 0 && (
        <div className="space-y-2">
          <h2 className="font-bold text-sm text-slate-700">الأخطاء والتصحيح:</h2>
          {result.corrections.map((correction, index) => (
            <div key={index} className="p-4 rounded-xl border border-slate-200 text-sm space-y-2">
              <div dir="ltr" className="text-red-600 line-through">{correction.original}</div>
              <div dir="ltr" className="text-emerald-700 font-semibold">{correction.corrected}</div>
              <p className="text-xs text-slate-600 pt-2">{correction.explanation_ar}</p>
            </div>
          ))}
        </div>
      )}

      {result.improved_version_de && (
        <div>
          <h2 className="font-bold text-sm text-slate-700 mb-2">النسخة المحسّنة لمستوى {level}:</h2>
          <p
            dir="ltr"
            className="p-4 rounded-xl bg-[var(--icon-bg)]/50 border border-blue-100 text-sm leading-relaxed text-slate-800 whitespace-pre-line"
          >
            {result.improved_version_de}
          </p>
        </div>
      )}

      {result.corrections?.length > 0 && (
        <AskGrader text={sourceText || result.transcript_de || ""} level={level} corrections={result.corrections} />
      )}

      {result.summary_advice_ar && (
        <div className="p-4.5 rounded-xl bg-slate-100 text-xs text-slate-700 leading-relaxed">
          <strong>نصيحة سريعة:</strong> {result.summary_advice_ar}
        </div>
      )}
    </div>
  );
}
