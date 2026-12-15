// The plan that follows the exam date. Everything here is derived from content
// the site already has, picked by the calendar day, so the same day always
// gives the same small plan and nothing new has to be written.
export type PlanKind = "wort" | "hoeren" | "lesen" | "schreiben";
export type PlanLevel = "B1" | "B2";

export interface PoolWord {
  slug: string;
  de: string;
  ar: string;
}

export interface PoolItem {
  id: string;
  title: string;
  href: string;
}

export interface LevelPool {
  words: PoolWord[];
  hoeren: PoolItem[];
  lesen: PoolItem[];
  schreiben: PoolItem[];
}

export type PlanPools = Record<PlanLevel, LevelPool>;

export interface PlanItem {
  key: string;
  kind: PlanKind;
  labelAr: string;
  title: string;
  detail: string;
  href: string;
  minutes: number;
}

export const KIND_META: Record<PlanKind, { ar: string; de: string }> = {
  wort: { ar: "مفردات", de: "Wortschatz" },
  hoeren: { ar: "استماع", de: "Hören" },
  lesen: { ar: "قراءة", de: "Lesen" },
  schreiben: { ar: "كتابة", de: "Schreiben" },
};

export const WORDS_PER_DAY = 3;

// Local calendar day as a whole number, so a plan never shifts at midnight UTC.
export function dayNumber(date: Date): number {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
}

export function dateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function parseDateKey(key: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? null : date;
}

// Days left until the exam, counted on calendar days: today is 0, tomorrow 1.
export function daysLeft(examDate: string, today = new Date()): number | null {
  const exam = parseDateKey(examDate);
  if (!exam) return null;
  return dayNumber(exam) - dayNumber(today);
}

export function planForDay(pools: PlanPools, level: PlanLevel, day: number): PlanItem[] {
  const pool = pools[level];
  const items: PlanItem[] = [];

  if (pool.words.length > 0) {
    for (let i = 0; i < WORDS_PER_DAY; i += 1) {
      const word = pool.words[(day * WORDS_PER_DAY + i) % pool.words.length];
      if (!word) continue;
      items.push({
        key: `wort:${word.slug}`,
        kind: "wort",
        labelAr: `كلمة ${i + 1}`,
        title: word.de,
        detail: word.ar,
        href: `/wort/${word.slug}`,
        minutes: 2,
      });
    }
  }

  if (pool.hoeren.length > 0) {
    const text = pool.hoeren[day % pool.hoeren.length];
    items.push({
      key: `hoeren:${text.id}`,
      kind: "hoeren",
      labelAr: "نص استماع",
      title: text.title,
      detail: "اسمع النص مرة، وبعدين اعتمد إجاباتك",
      href: text.href,
      minutes: 8,
    });
  }

  if (pool.lesen.length > 0) {
    const test = pool.lesen[day % pool.lesen.length];
    items.push({
      key: `lesen:${test.id}`,
      kind: "lesen",
      labelAr: "قراءة",
      title: test.title,
      detail: "نص قصير وأسئلته، بالشرح بعد الاعتماد",
      href: test.href,
      minutes: 10,
    });
  }

  if (pool.schreiben.length > 0) {
    const task = pool.schreiben[day % pool.schreiben.length];
    items.push({
      key: `schreiben:${task.id}`,
      kind: "schreiben",
      labelAr: "مهمة كتابة",
      title: task.title,
      detail: "اكتب المهمة وصححها",
      href: task.href,
      minutes: 15,
    });
  }

  return items;
}

// How today looks when days were missed: the missed items come back today, but
// the day itself stays short, so a gap never turns into a pile.
export interface BalancedDay {
  fresh: PlanItem[];
  carried: { item: PlanItem; from: string }[];
  note: string | null;
}

export function balanceDay(
  pools: PlanPools,
  level: PlanLevel,
  today: Date,
  isDone: (date: string, key: string) => boolean,
  since?: string,
  lookBack = 2,
): BalancedDay {
  const todayNum = dayNumber(today);
  const fresh = planForDay(pools, level, todayNum);
  const carried: { item: PlanItem; from: string }[] = [];
  const sinceNum = since ? dayNumber(parseDateKey(since) ?? today) : todayNum;

  for (let back = 1; back <= lookBack; back += 1) {
    // Nothing is "behind" before the plan started: a first visit has no gap.
    if (todayNum - back < sinceNum) break;
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - back);
    const key = dateKey(date);
    for (const item of planForDay(pools, level, todayNum - back)) {
      if (isDone(key, item.key)) continue;
      carried.push({ item, from: key });
    }
  }

  const capped = carried.slice(0, 4);
  const shortened = capped.length > 0;
  const shortFresh = shortened
    ? fresh.filter((item) => item.kind !== "schreiben" && (item.kind !== "wort" || item.labelAr === "كلمة 1"))
    : fresh;

  return {
    fresh: shortFresh,
    carried: capped,
    note: shortened
      ? `فاتك ${new Set(capped.map((entry) => entry.from)).size} يوم، فخططنا النهارده أقصر: الناقص رجع معاك وشيلنا مهمة الكتابة بدل ما يتكدس.`
      : null,
  };
}
