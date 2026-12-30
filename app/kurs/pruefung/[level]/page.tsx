import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LEVELS, levelFragen, vorherigesLevel, type KursLevel } from "@/lib/kurs-exam";
import { pfadName } from "@/lib/levels";

import KursExam from "./KursExam";

interface PageProps {
  params: Promise<{ level: string }>;
}

export function generateStaticParams() {
  return LEVELS.map((level) => ({ level: level.toLowerCase() }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { level } = await params;
  const upper = level.toUpperCase() as KursLevel;
  if (!LEVELS.includes(upper)) return { title: "امتحان غير موجود" };
  return {
    title: `امتحان مستوى ${upper} — ${pfadName(upper)}`,
    description: `امتحان ${upper} من دروس المستوى نفسه، 25 سؤال بمزيج جديد كل محاولة، والنجاح 60% يفتح المستوى التالي.`,
    robots: { index: false, follow: false },
  };
}

export default async function LevelExamPage({ params }: PageProps) {
  const { level } = await params;
  const upper = level.toUpperCase() as KursLevel;
  if (!LEVELS.includes(upper)) notFound();
  if (levelFragen(upper).length === 0) notFound();

  const index = LEVELS.indexOf(upper);
  const naechstes = index + 1 < LEVELS.length ? LEVELS[index + 1] : null;

  return (
    <main dir="rtl" className="mx-auto w-full max-w-2xl px-4 py-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <Link href="/kurs" className="text-sm font-semibold text-[var(--green)] underline">
          {pfadName(upper)}
        </Link>
        <span className="text-xs text-slate-500">{upper}</span>
      </div>
      <KursExam level={upper} pool={levelFragen(upper)} naechstes={naechstes} vorheriges={vorherigesLevel(upper)} />
    </main>
  );
}
