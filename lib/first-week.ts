import { KNOTEN, type GrammatikKnoten } from "./grammatik";
import { buildWeek, type PlanTask } from "./plan";
import type { SavedResult } from "./results";
import type { GrammarScores } from "./grammatik-progress";

// The first week of a brand-new student. It is derived from two stored things
// only: the sections of the last full simulation, and how the grammar nodes
// scored when they were drilled. Nothing here invents a score or a topic.

export interface FirstWeekTask extends Omit<PlanTask, "kind"> {
  kind: PlanTask["kind"] | "grammatik";
  knotenId?: string;
}

export interface FirstWeekDay {
  date: string;
  weekday: string;
  isToday: boolean;
  tasks: FirstWeekTask[];
}

// Which part of the map carries each exam section: a student who loses points in
// Lesen is usually losing them on connectors and word order, not on the tenses.
const SECTION_GROUPS: Record<string, string[]> = {
  lesen: ["konnektoren", "wortstellung"],
  hoeren: ["zeiten", "verben"],
  schreiben: ["konnektoren", "wortstellung", "praepositionen"],
  sprechen: ["verben", "faelle"],
};

const SECTION_LABEL: Record<string, string> = {
  lesen: "Lesen",
  hoeren: "Hören",
  schreiben: "Schreiben",
  sprechen: "Sprechen",
};

export function grammarNodesFor(section: string): GrammatikKnoten[] {
  const groups = SECTION_GROUPS[section] ?? [];
  return KNOTEN.filter((node) => groups.includes(node.gruppe));
}

// The node to drill for a section: the weakest one already tried, otherwise the
// first one never opened. Untried nodes come last so a student keeps moving.
export function pickKnoten(section: string, scores: GrammarScores, dayIndex: number): GrammatikKnoten | null {
  const candidates = grammarNodesFor(section);
  if (candidates.length === 0) return null;

  const ranked = [...candidates].sort((a, b) => {
    const sa = scores[a.id];
    const sb = scores[b.id];
    const ra = sa && sa.total > 0 ? sa.correct / sa.total : null;
    const rb = sb && sb.total > 0 ? sb.correct / sb.total : null;
    if (ra === null && rb === null) return 0;
    if (ra === null) return 1;
    if (rb === null) return -1;
    return ra - rb;
  });

  return ranked[dayIndex % ranked.length] ?? null;
}

export function latestExamBySection(results: SavedResult[]): Partial<Record<string, SavedResult>> {
  const out: Partial<Record<string, SavedResult>> = {};
  for (const result of results) {
    if (result.kind !== "full-exam") continue;
    const current = out[result.section];
    if (!current || result.createdAt > current.createdAt) out[result.section] = result;
  }
  return out;
}

export function hasSimulation(results: SavedResult[]): boolean {
  return results.some((result) => result.kind === "full-exam");
}

export function examAverage(results: SavedResult[]): number | null {
  const bySection = latestExamBySection(results);
  const values = Object.values(bySection).filter((item): item is SavedResult => Boolean(item));
  if (values.length === 0) return null;
  const total = values.reduce((sum, item) => sum + (item.maxScore > 0 ? (item.score / item.maxScore) * 100 : 0), 0);
  return Math.round(total / values.length);
}

export function buildFirstWeek(input: {
  results: SavedResult[];
  grammarScores: GrammarScores;
  dueCount: number;
  start?: Date;
}): FirstWeekDay[] {
  const base = buildWeek({ results: input.results, dueCount: input.dueCount, start: input.start });

  return base.map((day, index) => {
    const main = day.tasks[0];
    const section = main && main.kind !== "review" && main.kind !== "exam" ? main.kind : "lesen";
    const knoten = pickKnoten(section, input.grammarScores, index);

    const tasks: FirstWeekTask[] = day.tasks.map((task) => ({ ...task }));

    if (knoten) {
      tasks.push({
        id: `grammatik-${knoten.id}-${day.date}`,
        kind: "grammatik",
        title: `جرامر ١٠ دقائق: ${knoten.labelAr}`,
        detail: `قاعدة ${SECTION_LABEL[section]} التي أوقعتك: ${knoten.labelDe}. شرح قصير بالأمثلة، وبعدها ٣ تدريبات.`,
        href: `/grammatik?knoten=${knoten.id}`,
        minutes: 10,
        knotenId: knoten.id,
      });
    }

    return { date: day.date, weekday: day.weekday, isToday: day.isToday, tasks };
  });
}

// The plan a brand-new student gets right after the placement test: the three
// weak spots become the spine, one grammar node a day, plus one real practice
// task. As soon as a full simulation exists, the practice tasks follow the
// weakest exam sections instead — the plan is rebuilt, never rewritten by hand.
import type { SubPoint } from "./level-test";
import { sectionPriority } from "./plan";

const PRACTICE: Record<string, { title: string; detail: string; href: string; minutes: number }> = {
  lesen: {
    title: "اقرأ نص بالوقت (20 دقيقة)",
    detail: "نص كامل بالوقت ثم اعتمد الإجابات، وكل خطأ يتحول إلى بطاقة مراجعة.",
    href: "/lesen",
    minutes: 20,
  },
  hoeren: {
    title: "اسمع نصين وأجب",
    detail: "كل نص يتسمع مرتين فقط مثل الامتحان.",
    href: "/hoeren",
    minutes: 20,
  },
  schreiben: {
    title: "اكتب موضوع قصير وصححه",
    detail: "اكتب 80–120 كلمة، وFrau Leil تصحح بالمعايير وترجعلك الدرجة.",
    href: "/grader",
    minutes: 25,
  },
  sprechen: {
    title: "أتحدث دقيقتين عن نفسك",
    detail: "سجّل صوتك أو اكتب ما ستقوله، وسمّعه لنفسك مرة أخرى.",
    href: "/sprechen",
    minutes: 15,
  },
};

const WEEKDAY_AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

function dayIso(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function buildPlanFromWeakSpots(input: {
  weakSpots: SubPoint[];
  group?: { ar: string; correct: number; total: number; pct: number } | null;
  results: SavedResult[];
  dueCount: number;
  start?: Date;
}): FirstWeekDay[] {
  const start = input.start ?? new Date();
  const priority = sectionPriority(input.results);
  const spots = input.weakSpots;
  const days: FirstWeekDay[] = [];

  for (let i = 0; i < 7; i += 1) {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const tasks: FirstWeekTask[] = [];

    const spot = spots.length > 0 ? spots[i % spots.length] : null;
    const knoten = spot ? KNOTEN.find((node) => node.id === spot.knoten) ?? null : null;
    if (spot && knoten) {
      tasks.push({
        id: `grammatik-${knoten.id}-${dayIso(date)}`,
        kind: "grammatik",
        title: `جرامر ١٠ دقائق: ${knoten.labelAr}`,
        detail: input.group
          ? `نقطة ضعفك «${spot.tag}» من مجموعة «${input.group.ar}» — جاوبت فيها ${input.group.correct} من ${input.group.total} في امتحان المستوى. عقدة ${knoten.labelDe} في الخريطة.`
          : `نقطة ضعفك «${spot.tag}» — عقدة ${knoten.labelDe} في الخريطة.`,
        href: `/grammatik?knoten=${knoten.id}`,
        minutes: 10,
        knotenId: knoten.id,
      });
    }

    const section = priority[i % priority.length];
    const practice = PRACTICE[section] ?? PRACTICE.lesen;
    tasks.push({
      id: `practice-${section}-${dayIso(date)}`,
      kind: section,
      title: practice.title,
      detail: practice.detail,
      href: practice.href,
      minutes: practice.minutes,
    });

    if (input.dueCount > 0 && i % 2 === 0) {
      tasks.push({
        id: `review-${dayIso(date)}`,
        kind: "review",
        title: `راجع ${input.dueCount} بطاقة مستحقة`,
        detail: "مراجعة متباعدة على أخطائك أنت.",
        href: "/karten",
        minutes: 10,
      });
    }

    days.push({
      date: dayIso(date),
      weekday: WEEKDAY_AR[date.getDay()],
      isToday: i === 0,
      tasks,
    });
  }

  return days;
}
