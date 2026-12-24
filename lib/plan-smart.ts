"use client";

// Today's work, chosen from the mastery model instead of a fixed list. Every
// item carries the reason it is there, so the learner sees why this and not
// something else — "verb position in the subordinate clause, four mistakes".

import {
  ERROR_AR,
  SKILL_AR,
  skillView,
  topError,
  weakestTopics,
  type ErrorType,
  type Skill,
} from "./mastery";

export interface SmartItem {
  key: string;
  href: string;
  title: string;
  why: string;
  minutes: number;
}

const ORT: Record<Skill, { href: string; title: string }> = {
  grammatik: { href: "/grammatik", title: "تدريب قواعد على أضعف نوع غلط" },
  wortschatz: { href: "/karten", title: "مراجعة كلمات مستحقة" },
  lesen: { href: "/lesen", title: "قطعة قراءة بمستواك" },
  hoeren: { href: "/hoeren", title: "استماع قصير" },
  schreiben: { href: "/schreiben", title: "مهمة كتابة وتصحيح" },
};

export function planFromModel(): SmartItem[] {
  const views = skillView();
  if (views.length === 0) {
    return [
      {
        key: "start",
        href: "/start",
        title: "امتحان مستوى قصير",
        why: "لسه مفيش بيانات عنك، فأول خطوة نقيس مستواك في دقايق.",
        minutes: 10,
      },
    ];
  }

  const items: SmartItem[] = [];
  const schwach = views[0];
  const fehler = topError();
  const themen = weakestTopics(schwach.skill, 1);

  items.push({
    key: `skill-${schwach.skill}`,
    href: ORT[schwach.skill].href,
    title: ORT[schwach.skill].title,
    why: themen.length > 0
      ? `${SKILL_AR[schwach.skill]} أضعف مهارة عندك (${Math.round(schwach.mastery * 100)}٪) — أضعف موضوع فيها: ${themen[0].topic}`
      : `${SKILL_AR[schwach.skill]} أضعف مهارة عندك (${Math.round(schwach.mastery * 100)}٪)`,
    minutes: 15,
  });

  if (fehler) {
    items.push({
      key: `error-${fehler.type}`,
      href: "/grammatik",
      title: "تمرين على نوع الغلط المتكرر",
      why: `${ERROR_AR[fehler.type]} — ${fehler.count} أخطاء، وأكتر نوع بترجع له.`,
      minutes: 10,
    });
  }

  const zweite = views[1];
  if (zweite) {
    items.push({
      key: `skill-${zweite.skill}`,
      href: ORT[zweite.skill].href,
      title: ORT[zweite.skill].title,
      why: `${SKILL_AR[zweite.skill]} عند ${Math.round(zweite.mastery * 100)}٪ — تثبيت قبل ما تعدّي للمستوى اللي بعده.`,
      minutes: 12,
    });
  }

  items.push({
    key: "review",
    href: "/karten",
    title: "مراجعة الكلمات المستحقة",
    why: "كلمات مستحقة النهاردة على جدول النسيان — لو سبتها هتضيع.",
    minutes: 8,
  });

  return items;
}

export function errorLabel(type: ErrorType): string {
  return ERROR_AR[type];
}
