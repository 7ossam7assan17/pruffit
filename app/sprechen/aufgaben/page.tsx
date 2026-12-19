import type { Metadata } from "next";
import Link from "next/link";

import { SPRECHEN_TASKS_2, type SprechenTask2 } from "@/lib/sprechen-2";
import { BANK5_SPRECHEN } from "@/lib/bank5-sprechen";

const BASE = "https://pruffit.vercel.app";

const TITLE = "مهام Sprechen — Teil 1 و Teil 2 لامتحان جوته B1 و B2";
const DESCRIPTION =
  "مهام التحدث بنفس صيغة امتحان جوته: موضوع، النقاط اللي الممتحن بيراقبها، والوقت. Teil 1 وTeil 2 لمستوى B1 وB2.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE}/sprechen/aufgaben` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${BASE}/sprechen/aufgaben`, type: "article" },
};

const ALL_TASKS: SprechenTask2[] = [...SPRECHEN_TASKS_2, ...BANK5_SPRECHEN];

const LEVELS: { level: "B1" | "B2"; titleAr: string }[] = [
  { level: "B1", titleAr: "B1" },
  { level: "B2", titleAr: "B2" },
];

const PART_LABEL: Record<string, string> = {
  "B1-1": "Teil 1 — تخطيط مشترك مع الشريك",
  "B1-2": "Teil 2 — تقديم موضوع",
  "B2-1": "Teil 1 — محاضرة قصيرة",
  "B2-2": "Teil 2 — مناقشة",
};

export default function SprechenAufgabenPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-14">
      <div className="mb-6 flex items-center justify-between gap-3">
        <Link
          href="/sprechen"
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
        >
          رجوع للتسخين
        </Link>
        <span className="text-sm text-slate-500">{ALL_TASKS.length} مهمة</span>
      </div>

      <h1 className="text-2xl font-bold leading-relaxed text-slate-900 sm:text-3xl">
        مهام Sprechen بنفس صيغة الامتحان
      </h1>
      <p className="mt-3 text-base leading-relaxed text-slate-600">
        كل مهمة فيها الموضوع بالألماني، النقاط اللي الممتحن بيراقبها، والوقت المخصص. اقرأ المهمة
        وسجّل نفسك، وابدأ بالترتيب من أول Teil 1.
      </p>

      {LEVELS.map(({ level }) => {
        const tasks = ALL_TASKS.filter((task) => task.level === level);
        if (!tasks.length) return null;
        return (
          <section key={level} className="mt-10">
            <h2 className="text-xl font-bold text-slate-900">{level}</h2>
            {[1, 2].map((part) => {
              const partTasks = tasks.filter((task) => task.part === part);
              if (!partTasks.length) return null;
              return (
                <div key={part} className="mt-5">
                  <h3 className="text-base font-semibold text-emerald-800">
                    {PART_LABEL[`${level}-${part}`] ?? `Teil ${part}`}
                  </h3>
                  <div className="mt-3 space-y-4">
                    {partTasks.map((task, index) => (
                      <article
                        key={task.id}
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-sm font-semibold text-slate-500">
                            {index + 1}. {task.titleAr}
                          </span>
                          <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                            {task.minutes} دقايق
                          </span>
                        </div>
                        <p dir="ltr" className="mt-3 text-left text-[15px] leading-relaxed text-slate-800">
                          {task.taskDe}
                        </p>
                        <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-600">
                          {task.pointsAr.map((point) => (
                            <li key={point} className="flex gap-2">
                              <span aria-hidden className="text-emerald-700">
                                •
                              </span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </section>
        );
      })}
    </main>
  );
}
