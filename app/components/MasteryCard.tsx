"use client";

// What the platform believes the learner knows, and why. One card: the weakest
// skill with the mistake behind it, the readiness figure, and every skill's
// mastery — all of it read from the model, none of it from days on a calendar.

import { useEffect, useState } from "react";

import {
  ERROR_AR,
  SKILL_AR,
  readiness,
  skillView,
  topError,
  weakestTopics,
  type ErrorType,
  type Skill,
  type SkillView,
} from "@/lib/mastery";

function prozent(value: number): string {
  return `${Math.round(value * 100)}٪`;
}

export default function MasteryCard() {
  const [views, setViews] = useState<SkillView[]>([]);
  const [ready, setReady] = useState(0);
  const [fehler, setFehler] = useState<{ type: ErrorType; count: number } | null>(null);
  const [themen, setThemen] = useState<{ topic: string; mastery: number }[]>([]);

  useEffect(() => {
    function lesen() {
      const alle = skillView();
      setViews(alle);
      const stand = readiness();
      setReady(stand.percent);
      setFehler(topError());
      const schwach = stand.weakest;
      setThemen(schwach ? weakestTopics(schwach.skill, 2).map((t) => ({ topic: t.topic, mastery: t.mastery })) : []);
    }
    lesen();
    window.addEventListener("pruffit:mastery", lesen);
    return () => window.removeEventListener("pruffit:mastery", lesen);
  }, []);

  if (views.length === 0) {
    return (
      <section className="app-card app-pad">
        <h2 className="text-base font-bold text-[var(--ink)]">نموذج مستواك</h2>
        <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
          لا توجد بيانات كافية بعد. حل أول تمرين أو اقرأ قطعة، وسيبدأ النموذج بالظهور هنا: كل مهارة لوحدها، وأضعف موضع
          فيك وسببها.
        </p>
      </section>
    );
  }

  const schwach = views[0];
  return (
    <section className="app-card app-pad">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[var(--ink)]">نموذج مستواك</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">محسوب من إجاباتك، وبيقلّ لو سبت الحاجة فترة.</p>
        </div>
        <span className="plan-score">{ready}٪</span>
      </div>

      <p className="mt-3 text-sm leading-7 text-[var(--ink)]">
        أضعف مهارة عندك: <b>{SKILL_AR[schwach.skill]}</b> ({prozent(schwach.mastery)})
        {fehler ? (
          <>
            {" "}
            — أكتر غلط متكرر: <b>{ERROR_AR[fehler.type]}</b> ({fehler.count} مرة)
          </>
        ) : null}
        .
      </p>
      {themen.length > 0 ? (
        <p className="mt-1 text-xs leading-6 text-[var(--muted)]">
          أضعف مواضيع فيها: {themen.map((t) => `${t.topic} (${prozent(t.mastery)})`).join("، ")}
        </p>
      ) : null}

      <ul className="mt-4 space-y-2">
        {views.map((view) => (
          <li key={view.skill} className="flex items-center gap-3">
            <span className="w-20 shrink-0 text-xs text-[var(--muted)]">{SKILL_AR[view.skill as Skill]}</span>
            <span className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--line)]">
              <span
                className="block h-full rounded-full bg-[var(--green-deep)]"
                style={{ width: `${Math.round(view.mastery * 100)}%` }}
              />
            </span>
            <span className="w-12 shrink-0 text-left text-xs font-semibold text-[var(--ink)]">{prozent(view.mastery)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-6 text-[var(--muted)]">
        الجاهزية للامتحان: {ready}٪ — متوسط المهارات، وأضعف مهارة بتسحب الرقم لتحت عشان ماتتخبّاش ورا الأربعة التانيين.
      </p>
    </section>
  );
}
