"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import MasteryCard from "@/app/components/MasteryCard";
import { planFromModel, type SmartItem } from "@/lib/plan-smart";
import { lessonReached } from "@/lib/plan-auto";

interface Lektion {
  slug: string;
  titelAr: string;
  worte: string[];
  dialog: { de: string; ar: string }[];
  fragen: number;
}

export default function IntelligenzClient({ lesson }: { lesson: Lektion }) {
  const [plan, setPlan] = useState<SmartItem[]>([]);
  const [loopDone, setLoopDone] = useState(false);

  useEffect(() => {
    setPlan(planFromModel());
    const id = lesson.slug.split("-").slice(0, 2).join("-");
    setLoopDone(lessonReached(id));
  }, [lesson.slug]);

  return (
    <div className="mt-4 space-y-4">
      <MasteryCard />

      <section className="app-card app-pad">
        <h2 className="text-base font-bold text-[var(--ink)]">خطة النهاردة — مولّدة من النموذج</h2>
        <p className="mt-1 text-xs text-[var(--muted)]">كل عنصر جنبه سببه في سطر واحد، ولو أداءك اتغيّر الخطة تتغيّر.</p>
        <ul className="mt-3 space-y-3">
          {plan.map((item) => (
            <li key={item.key} className="border-t border-[var(--line)] pt-3 first:border-0 first:pt-0">
              <Link href={item.href} className="block">
                <span className="block text-sm font-semibold text-[var(--ink)]">{item.title}</span>
                <span className="mt-1 block text-xs leading-6 text-[var(--muted)]">{item.why}</span>
                <span className="mt-1 block text-[11px] text-[var(--muted)]">{item.minutes} دقيقة</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="app-card app-pad">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-base font-bold text-[var(--ink)]">حلقة الدرس: درس ← حوار ← تمارين</h2>
          <span className={`rounded-full px-3 py-1 text-[11px] ${loopDone ? "bg-[var(--icon-bg)] text-[var(--green)]" : "bg-[var(--line)] text-[var(--muted)]"}`}>
            {loopDone ? "الحلقة كاملة ✓" : "الحلقة ناقصة"}
          </span>
        </div>

        <ol className="mt-3 space-y-3 text-sm">
          <li className="flex gap-2">
            <span className="text-[var(--green)]">١</span>
            <div>
              <p className="font-semibold text-[var(--ink)]">الدرس: {lesson.titelAr}</p>
              <p className="mt-1 text-xs leading-6 text-[var(--muted)]">
                كلماته: <bdi dir="ltr">{lesson.worte.join(" · ")}</bdi>
              </p>
            </div>
          </li>
          <li className="flex gap-2">
            <span className="text-[var(--green)]">٢</span>
            <div>
              <p className="font-semibold text-[var(--ink)]">الحوار بنفس الكلمات</p>
              {lesson.dialog.map((zeile, index) => (
                <p key={index} className="mt-1 text-xs leading-6 text-[var(--muted)]">
                  <bdi dir="ltr">{zeile.de}</bdi> — {zeile.ar}
                </p>
              ))}
            </div>
          </li>
          <li className="flex gap-2">
            <span className="text-[var(--green)]">٣</span>
            <div>
              <p className="font-semibold text-[var(--ink)]">تمارين على نفس القاعدة</p>
              <p className="mt-1 text-xs leading-6 text-[var(--muted)]">
                {lesson.fragen} سؤال على كلمات وقاعدة الدرس نفسه؛ الغلط بيرجع لنفس الكلمة أو القاعدة في النموذج.
              </p>
            </div>
          </li>
        </ol>
      </section>
    </div>
  );
}
