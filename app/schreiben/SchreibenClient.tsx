"use client";

import Link from "next/link";
import { useState } from "react";

export interface PublicSchreibenTask {
  id: string;
  level: "A1" | "A2" | "B1" | "B2";
  part: number;
  title: string;
  task_de: string;
  points_ar: string[];
  minWords: number;
  model_de: string;
}

const LEVELS = ["A1", "A2", "B1", "B2"] as const;

export default function SchreibenClient({ tasks }: { tasks: PublicSchreibenTask[] }) {
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("B1");
  const list = tasks.filter((task) => task.level === level);

  return (
    <div className="pf-look min-h-screen">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <Link href="/" className="text-sm font-bold text-slate-800">
            PrüFit
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/grader" className="text-xs font-medium text-slate-600 hover:text-blue-600">
              صحّح كتابتك
            </Link>
            <Link href="/lesen" className="text-xs font-medium text-slate-600 hover:text-blue-600">
              محاكي القراءة
            </Link>
            <Link href="/hoeren" className="text-xs font-medium text-slate-600 hover:text-blue-600">
              محاكي الاستماع
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 mt-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 mb-6">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {LEVELS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLevel(option)}
                className={`min-h-11 px-4 py-2 rounded-md text-sm font-bold border transition ${
                  level === option
                    ? "bg-emerald-700 border-emerald-700 text-white"
                    : "bg-white border-slate-300 text-slate-600 hover:border-emerald-300"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          <h1 className="text-lg font-bold">{list.length} مهمة كتابة — مستوى {level}</h1>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            كل مهمة فيها الموقف بالألماني، والنقاط اللي لازم تغطيها، وأقل عدد كلمات. اكتب إجابتك الأول
            (على ورقة أو في المصحح)، وبعدين افتح الإجابة النموذجية وقارن.
          </p>
        </div>

        <div className="space-y-4 pb-12">
          {list.map((task) => (
            <article key={task.id} className="bg-white p-6 rounded-2xl border border-slate-200">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className="text-base font-bold text-slate-900">{task.title}</h2>
                <span className="text-xs font-semibold text-slate-500 shrink-0">
                  Teil {task.part} · {task.minWords}+ كلمة
                </span>
              </div>
              <p dir="ltr" className="text-sm text-slate-800 leading-relaxed mb-4">
                {task.task_de}
              </p>
              <div className="mb-4">
                <span className="text-xs font-semibold text-slate-500 block mb-1">النقاط المطلوبة</span>
                <ul className="list-disc pr-5 text-sm text-slate-700 space-y-1">
                  {task.points_ar.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              </div>
              <details className="group">
                <summary className="cursor-pointer text-sm font-semibold text-emerald-800 hover:text-emerald-700">
                  الإجابة النموذجية
                </summary>
                <p dir="ltr" className="mt-3 text-sm text-slate-800 leading-relaxed whitespace-pre-line bg-slate-50 border border-slate-200 rounded-xl p-4">
                  {task.model_de}
                </p>
              </details>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
