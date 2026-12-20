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
            <details key={task.id} className="rounded-2xl border border-slate-200 bg-white">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3">
                <span className="min-w-0 flex-1">
                  {(() => {
                    const match = task.title.match(/^(.*?)\s*\((.*)\)\s*$/);
                    if (!match) {
                      return (
                        <span className="block text-sm font-bold leading-6 text-slate-900">{task.title}</span>
                      );
                    }
                    return (
                      <>
                        <span className="block text-xs text-slate-500">{match[1]}</span>
                        <span className="mt-0.5 block text-sm font-bold leading-6 text-slate-900">{match[2]}</span>
                      </>
                    );
                  })()}
                  <span className="mt-1 block text-xs text-slate-500">
                    Teil {task.part} · {task.minWords}+ كلمة
                  </span>
                </span>
                <span className="shrink-0 rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700">
                  افتح
                </span>
              </summary>

              <div className="border-t border-slate-100 px-4 py-4">
                <p className="mb-1 text-xs font-semibold text-slate-500">المهمة بالألماني</p>
                <p
                  dir="ltr"
                  lang="de"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-base leading-8 text-slate-900"
                >
                  {task.task_de}
                </p>

                <p className="mb-1 mt-4 text-xs font-semibold text-slate-500">النقاط المطلوبة</p>
                <ul className="list-disc space-y-1 pr-5 text-sm leading-7 text-slate-700">
                  {task.points_ar.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>

                <details className="mt-4">
                  <summary className="cursor-pointer text-sm font-semibold text-emerald-800 hover:text-emerald-700">
                    الإجابة النموذجية
                  </summary>
                  <p
                    dir="ltr"
                    lang="de"
                    className="mt-3 whitespace-pre-line rounded-xl border border-slate-200 bg-slate-50 p-4 text-base leading-8 text-slate-900"
                  >
                    {task.model_de}
                  </p>
                </details>
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
