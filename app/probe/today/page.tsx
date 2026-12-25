import { BANK_LESEN } from "@/lib/bank-lesen";
import ProbeExam from "@/app/components/ProbeExam";
import { notFound } from "next/navigation";

// Preview only: today's session as a slice of the real exam paper, not a lesson.
export default function ProbeToday() {
  // Local preview only: without the flag this route is not part of the site.
  if (process.env.PRUEFIT_PROBE !== "1") notFound();
  const part = BANK_LESEN.find((p) => p.level === "B1" && p.part === 1) ?? BANK_LESEN[0];
  return (
    <main className="mx-auto max-w-md px-4 pb-24 pt-4">
      <ProbeExam
        level="B1"
        module="Lesen · Teil 1"
        minutes={10}
        title={part.title}
        instruction={part.instruction_ar}
        passage={part.passage}
        questions={part.questions.map((q) => ({
          id: q.id,
          text: q.text,
          options: q.options,
          correct: q.correctIndex,
          why: q.explanation_ar,
        }))}
      />
    </main>
  );
}
