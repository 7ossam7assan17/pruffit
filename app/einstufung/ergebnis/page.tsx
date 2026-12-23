import type { Metadata } from "next";
import Link from "next/link";

import { LEVEL_AR, LEVELS, type PlacementLevel } from "@/lib/placement";

const BASE = "https://pruffit.vercel.app";

function pickLevel(value: string | undefined): PlacementLevel {
  return LEVELS.includes(value as PlacementLevel) ? (value as PlacementLevel) : "A1";
}

function pickNumber(value: string | undefined, fallback: number, max: number): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return fallback;
  return Math.min(Math.round(parsed), max);
}

interface PageProps {
  searchParams: Promise<{ level?: string; c?: string; t?: string }>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const level = pickLevel(params.level);
  const correct = pickNumber(params.c, 0, 15);
  const total = pickNumber(params.t, 15, 15);
  const title = `نتيجة اختبار تحديد المستوى: ${level} (${correct}/${total})`;
  const description = `مستوى ${level} — ${LEVEL_AR[level]} في اختبار تحديد المستوى المجاني على PrüfFit. جرّبه من غير تسجيل.`;
  return {
    title,
    description,
    robots: { index: false },
    openGraph: { title, description, url: `${BASE}/einstufung/ergebnis`, type: "article" },
  };
}

export default async function ErgebnisPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const level = pickLevel(params.level);
  const correct = pickNumber(params.c, 0, 15);
  const total = pickNumber(params.t, 15, 15);

  return (
    <main dir="rtl" className="mx-auto max-w-xl px-4 py-10">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-[0_18px_40px_-34px_rgba(10,18,32,0.45)]">
        <p className="text-sm text-slate-500">PrüfFit — اختبار تحديد المستوى</p>
        <p className="mt-4 text-7xl font-extrabold text-[var(--green)]" dir="ltr">{level}</p>
        <p className="mt-2 text-lg font-semibold text-slate-900">{LEVEL_AR[level]}</p>
        <p className="mt-6 text-base text-slate-700">
          <span dir="ltr">{correct}</span> من <span dir="ltr">{total}</span> صح
        </p>
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <Link
          href="/preise"
          className="rounded-xl bg-[var(--green-deep)] px-6 py-4 text-sm font-bold text-white hover:bg-[var(--green-lift)]"
        >
          ابدأ من مستواك ({level}) — اطّلع على الباقة
        </Link>
        <Link
          href="/einstufung"
          className="rounded-xl border border-slate-300 px-6 py-4 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          اعمل الاختبار بنفسك
        </Link>
      </div>

      <p className="mt-6 text-xs leading-6 text-slate-500">
        الاختبار تقدير سريع من <span dir="ltr">15</span> سؤال من A1 لـB2، ليس امتحانًا رسميًا وليس بديلًا عن امتحان جوته.
        النتيجة تُحسب من عدد الإجابات الصحيحة في كل مستوى، لا من إحساس.
      </p>
    </main>
  );
}
