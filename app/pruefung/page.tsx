import type { Metadata } from "next";

import FullExamClient, { type ExamPapers } from "@/app/components/FullExamClient";
import { listeningGroups, readingGroups, writingTasks } from "@/lib/exam-paper";
import type { ExamLevel } from "@/lib/full-exam";
import type { ModelId } from "@/lib/exam-papers";
import SubTabs from "@/app/components/SubTabs";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/pruefung" },
  title: "امتحان كامل بالوقت",
  description:
    "امتحان تجريبي كامل ترتيب جوته: قراءة ثم استماع ثم كتابة ثم محادثة، بمؤقت واحد متواصل وتقرير نهائي بنقاط كل جزء وحد النجاح.",
};

// The answer key stays on the server: every paper is built here and stripped of
// its answers before it reaches the browser, which asks for the key per section.
function stripAnswers<T>(value: T): T {
  if (Array.isArray(value)) return value.map((item) => stripAnswers(item)) as T;
  if (value && typeof value === "object") {
    const source = value as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(source)) {
      if (key === "correctIndex" || key === "explanation_ar") continue;
      out[key] = stripAnswers(item);
    }
    return out as T;
  }
  return value;
}

function buildPapers(): ExamPapers {
  const papers: ExamPapers = {};
  for (const level of ["A1", "A2", "B1", "B2"] as ExamLevel[]) {
    for (const model of ["1", "2"] as ModelId[]) {
      papers[`${level}-${model}`] = stripAnswers({
        lesen: readingGroups(level, model),
        hoeren: listeningGroups(level, model),
      });
    }
  }
  return papers;
}

// The writing section travels with the paper so the two A1 and A2 models get
// different tasks from the bank, and the browser never imports the bank itself.
function buildSchreiben(): Record<string, ReturnType<typeof writingTasks>> {
  const out: Record<string, ReturnType<typeof writingTasks>> = {};
  for (const level of ["A1", "A2", "B1", "B2"] as ExamLevel[]) {
    for (const model of ["1", "2"] as ModelId[]) {
      out[`${level}-${model}`] = writingTasks(level, model);
    }
  }
  return out;
}

export default function PruefungPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-5xl px-4 pt-4">
        <SubTabs tabs={[{ href: "/pruefung", label: "امتحان كامل" }, { href: "/modellsatz", label: "تدريب بالوقت" }]} />
        <div className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--card)] p-3">
          <p className="text-xs font-bold text-[var(--ink)]">قبل ما تبدأ: اعرف الامتحان أجزاءً ووقتًا</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {["A1", "A2", "B1", "B2"].map((level) => (
              <Link
                key={level}
                href={`/pruefung/format/${level.toLowerCase()}`}
                className="inline-flex min-h-9 items-center rounded-lg border border-[var(--line)] bg-[var(--icon-bg)] px-3 text-xs font-bold text-[var(--green-deep)]"
              >
                شرح {level}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <FullExamClient papers={buildPapers()} schreiben={buildSchreiben()} />
    </>
  );
}
