import { READING_TESTS } from "./lesen-data";
import type { SavedResult, Section } from "./results";

// The weekly plan is derived, never authored: it reads the same stored results
// and review cards the rest of the site reads, and turns them into one concrete
// task per day. Nothing here invents a score or a topic.

export type PlanSection = Section;
export type TaskKind = PlanSection | "review" | "exam";

export interface PlanTask {
  id: string;
  kind: TaskKind;
  title: string;
  detail: string;
  href: string;
  minutes: number;
}

export interface PlanDay {
  date: string;
  weekday: string;
  isToday: boolean;
  tasks: PlanTask[];
}

const WEEKDAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const SECTION_ORDER: PlanSection[] = ["lesen", "hoeren", "schreiben", "sprechen"];

const SECTION_AR: Record<PlanSection, string> = {
  lesen: "Lesen — القراءة",
  hoeren: "Hören — الاستماع",
  schreiben: "Schreiben — الكتابة",
  sprechen: "Sprechen — المحادثة",
  grammatik: "Grammatik — القواعد",
};

// German and Arabic kept apart so the Arabic sentence keeps its direction.
export const SECTION_DE: Record<PlanSection, string> = {
  lesen: "Lesen",
  hoeren: "Hören",
  schreiben: "Schreiben",
  sprechen: "Sprechen",
  grammatik: "Grammatik",
};

export const SECTION_NAME_AR: Record<PlanSection, string> = {
  lesen: "القراءة",
  hoeren: "الاستماع",
  schreiben: "الكتابة",
  sprechen: "المحادثة",
  grammatik: "القواعد",
};

function isoDay(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function averagePct(results: SavedResult[], section: PlanSection): number | null {
  const list = results.filter((item) => item.section === section && item.maxScore > 0);
  if (list.length === 0) return null;
  const total = list.reduce((sum, item) => sum + (item.score / item.maxScore) * 100, 0);
  return Math.round(total / list.length);
}

// Untested sections come first (you cannot fix what you have never measured),
// then the weakest measured section, then the rest.
export function sectionPriority(results: SavedResult[]): PlanSection[] {
  return [...SECTION_ORDER].sort((a, b) => {
    const pa = averagePct(results, a);
    const pb = averagePct(results, b);
    if (pa === null && pb === null) return SECTION_ORDER.indexOf(a) - SECTION_ORDER.indexOf(b);
    if (pa === null) return -1;
    if (pb === null) return 1;
    return pa - pb;
  });
}

function attemptedReadingIds(results: SavedResult[]): Set<string> {
  const ids = new Set<string>();
  for (const result of results) {
    const testId = (result.detail as { testId?: unknown })?.testId;
    if (typeof testId === "string") ids.add(testId);
  }
  return ids;
}

function levelFor(results: SavedResult[]): "B1" | "B2" {
  const b2 = results.filter((item) => item.level === "B2").length;
  const b1 = results.filter((item) => item.level === "B1").length;
  return b2 > b1 ? "B2" : "B1";
}

function sectionTask(section: PlanSection, results: SavedResult[], level: "B1" | "B2", index: number): PlanTask {
  if (section === "lesen") {
    const done = attemptedReadingIds(results);
    const fresh = READING_TESTS.find((test) => !done.has(test.id)) ?? READING_TESTS[0];
    return {
      id: `lesen-${fresh.id}-${index}`,
      kind: "lesen",
      title: `اقرأ نص: ${fresh.title}`,
      detail: "اقرأ النص في الوقت المحدد (20 دقيقة) وبعدين اعتمد الإجابات، وكل غلطة هتتحول لبطاقة مراجعة.",
      href: `/lesen#${fresh.id}`,
      minutes: 20,
    };
  }
  if (section === "hoeren") {
    return {
      id: `hoeren-${index}`,
      kind: "hoeren",
      title: "اسمع الـ 5 نصوص وأجب",
      detail: "كل نص بيتسمع مرتين بس، زي الامتحان. اسمع مرة كاملة وبعدين أجب.",
      href: "/hoeren",
      minutes: 25,
    };
  }
  if (section === "schreiben") {
    return {
      id: `schreiben-${level}-${index}`,
      kind: "schreiben",
      title: `اكتب موضوع ${level} وصححه`,
      detail: "اكتب 80–120 كلمة، بعدين ابعت الموضوع للمصحح وخد الدرجة والتصحيح بالعربي.",
      href: `/grader#${level.toLowerCase()}`,
      minutes: 30,
    };
  }
  const teil2 = index % 2 === 1;
  return {
    id: `sprechen-${teil2 ? "teil2" : "teil1"}-${index}`,
    kind: "sprechen",
    title: teil2 ? "اتكلم مع الشريك (Teil 2)" : "قدّم نفسك بصوتك (Teil 1)",
    detail: teil2
      ? "خطّط مهمة مع الشريك، وردّ عليه في نفس الحوار، وفي الآخر خد تقييم بالمعايير."
      : "سجّل دقيقتين عن نفسك، واسمع نفسك، وبعدين ابعت التسجيل للمصحح.",
    href: teil2 ? "/sprechen/planen" : "/sprechen",
    minutes: 20,
  };
}

export interface WeekInput {
  results: SavedResult[];
  dueCount: number;
  start?: Date;
}

export function buildWeek({ results, dueCount, start = new Date() }: WeekInput): PlanDay[] {
  const priority = sectionPriority(results);
  const level = levelFor(results);
  const days: PlanDay[] = [];

  for (let i = 0; i < 7; i += 1) {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const day: PlanDay = {
      date: isoDay(date),
      weekday: WEEKDAYS[date.getDay()],
      isToday: i === 0,
      tasks: [],
    };

    if (i === 6) {
      day.tasks.push({
        id: `exam-${day.date}`,
        kind: "exam",
        title: `تدريب بالوقت على ترتيب الامتحان ${level}`,
        detail:
          "تمرين بالوقت على ترتيب الأقسام (Lesen ثم Hören ثم Schreiben ثم Sprechen) ودرجة لكل قسم — ده مقياس الأسبوع، وأوقاته مضغوطة مش أوقات الامتحان الرسمي.",
        href: "/modellsatz",
        minutes: 90,
      });
    } else {
      const section = priority[i % priority.length];
      day.tasks.push(sectionTask(section, results, level, i));
      if (dueCount > 0 && i % 2 === 0) {
        day.tasks.push({
          id: `review-${day.date}`,
          kind: "review",
          title: `راجع ${dueCount} بطاقة مستحقة`,
          detail: "المراجعة المتباعدة على أخطاءك أنت، مش قائمة كلمات عامة.",
          href: "/karten",
          minutes: 10,
        });
      }
    }

    days.push(day);
  }

  return days;
}

export { SECTION_AR };
