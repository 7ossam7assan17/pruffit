// The plan that follows the exam date. Everything here is derived from content
// the site already has, picked by the calendar day, so the same day always
// gives the same small plan and nothing new has to be written.
export type PlanKind = "wort" | "hoeren" | "lesen" | "schreiben" | "grammatik" | "review";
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
  grammatik: PoolItem[];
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
  grammatik: { ar: "جرامر", de: "Grammatik" },
  review: { ar: "مراجعة", de: "Wiederholung" },
};

// Twelve tasks a day, for every level, from the first day: five words, two
// listening texts, two reading texts, one writing task and two grammar drills.
// The review task of yesterday's mistakes is added by the page, because it comes
// from the error notebook rather than from the content pools.
export const WORDS_PER_DAY = 5;
export const HOEREN_PER_DAY = 2;
export const LESEN_PER_DAY = 2;
export const GRAMMATIK_PER_DAY = 2;

export interface PlanTuning {
  extra?: number;
  tune?: "harder" | "lighter" | null;
}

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

export function planForDay(
  pools: PlanPools,
  level: PlanLevel,
  day: number,
  options: PlanTuning = {},
): PlanItem[] {
  const pool = pools[level];
  const items: PlanItem[] = [];
  const extra = Math.max(0, options.extra ?? 0);
  const tune = options.tune ?? null;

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

  for (let i = 0; i < HOEREN_PER_DAY; i += 1) {
    if (pool.hoeren.length === 0) break;
    const text = pool.hoeren[(day * HOEREN_PER_DAY + i) % pool.hoeren.length];
    items.push({
      key: `hoeren:${text.id}:${i}`,
      kind: "hoeren",
      labelAr: `استماع ${i + 1}`,
      title: text.title,
      detail: "اسمع النص مرة، وبعدين اعتمد إجاباتك",
      href: text.href,
      minutes: 8,
    });
  }

  const readingCount = LESEN_PER_DAY + (tune === "harder" ? 1 : 0) + extra;
  for (let i = 0; i < readingCount; i += 1) {
    if (pool.lesen.length === 0) break;
    const test = pool.lesen[(day * LESEN_PER_DAY + i) % pool.lesen.length];
    items.push({
      key: `lesen:${test.id}:${i}`,
      kind: "lesen",
      labelAr: `قراءة ${i + 1}`,
      title: test.title,
      detail: "نص وأسئلته، بالشرح بعد الاعتماد",
      href: test.href,
      minutes: 10,
    });
  }

  // A day with many mistakes drops the writing task: the same minutes go to
  // going over what went wrong instead of producing more text.
  if (tune !== "lighter" && pool.schreiben.length > 0) {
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

  for (let i = 0; i < GRAMMATIK_PER_DAY + extra; i += 1) {
    if (pool.grammatik.length === 0) break;
    const drill = pool.grammatik[(day * GRAMMATIK_PER_DAY + i) % pool.grammatik.length];
    items.push({
      key: `grammatik:${drill.id}:${i}`,
      kind: "grammatik",
      labelAr: `جرامر ${i + 1}`,
      title: drill.title,
      detail: "قاعدة وتمارينها على الخريطة",
      href: drill.href,
      minutes: 5,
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
