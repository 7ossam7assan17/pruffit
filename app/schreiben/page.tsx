import type { Metadata } from "next";

import { SCHREIBEN_TASKS } from "@/lib/schreiben-data";
import { SCHREIBEN_EXTRA } from "@/lib/schreiben-extra";
import { SCHREIBEN_TASKS_2 } from "@/lib/schreiben-2";
import { BANK_SCHREIBEN } from "@/lib/bank-schreiben";
import { BANK2_SCHREIBEN } from "@/lib/bank2-schreiben";
import { BANK3_SCHREIBEN } from "@/lib/bank3-schreiben";
import { BANK4_SCHREIBEN } from "@/lib/bank4-schreiben";

import { alsLevel, stufenAus } from "@/lib/levels";
import SchreibenClient, { type PublicSchreibenTask } from "./SchreibenClient";
import SubTabs from "@/app/components/SubTabs";

export const metadata: Metadata = {
  alternates: { canonical: "/schreiben" },
  title: "تدريب الكتابة (Schreiben) — A1 · A2 · B1 · B2",
  description:
    "مهام كتابة بنمط امتحان جوته من A1 لـB2: المهمة بالألماني، النقاط المطلوب تغطيتها بالعربية، عدد الكلمات، وإجابة نموذجية تقارن بها عملك.",
};

function publicTasks(): PublicSchreibenTask[] {
  return [...SCHREIBEN_TASKS, ...SCHREIBEN_EXTRA, ...SCHREIBEN_TASKS_2, ...BANK_SCHREIBEN, ...BANK2_SCHREIBEN, ...BANK3_SCHREIBEN, ...BANK4_SCHREIBEN].map((task) => ({
    id: task.id,
    level: task.level,
    part: task.part,
    title: task.title,
    task_de: task.task_de,
    points_ar: task.points_ar,
    minWords: task.minWords,
    model_de: task.model_de,
  }));
}

export default async function SchreibenPage({ searchParams }: { searchParams: Promise<{ level?: string }> }) {
  const { level } = await searchParams;
  // The levels on offer are the levels that have tasks: a new level appears the
  // day its first task lands.
  const tasks = publicTasks();
  const stufen = stufenAus(tasks, (task) => task.level);
  const gewuenscht = alsLevel(level);
  const startLevel = gewuenscht && stufen.includes(gewuenscht) ? gewuenscht : undefined;
  return (
    <>
      <div className="mx-auto w-full max-w-5xl px-4 pt-4">
        <SubTabs tabs={[{ href: "/schreiben", label: "تدريب الكتابة" }, { href: "/grader", label: "مصحح الكتابة" }]} />
      </div>
      <SchreibenClient tasks={tasks} stufen={stufen} startLevel={startLevel} />
    </>
  );
}
