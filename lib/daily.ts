import { READING_TESTS } from "./lesen-data";

// One short task a day, taken from content that already exists: the reading
// text is chosen by the calendar day, so everybody gets the same one and it
// changes at midnight. The streak is the only thing stored.

export interface DailyQuestion {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation_ar: string;
}

export interface DailyTask {
  date: string;
  testId: string;
  title: string;
  level: string;
  questions: DailyQuestion[];
}

export function dateKey(date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function dayNumber(date: Date): number {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
}

export function dailyTask(date = new Date(), level?: string): DailyTask {
  // The day's text comes from the student's own level when one is known, so a
  // beginner is not handed a B2 text every morning.
  const eigene = level ? READING_TESTS.filter((test) => test.level === level) : [];
  const pool = eigene.length ? eigene : READING_TESTS;
  const test = pool[dayNumber(date) % pool.length];
  return {
    date: dateKey(date),
    testId: test.id,
    title: test.title,
    level: test.level,
    questions: test.questions.slice(0, 4),
  };
}

export interface Streak {
  count: number;
  best: number;
  lastDate: string;
}

const KEY = "pruffit.streak.v1";

export function readStreak(): Streak {
  if (typeof window === "undefined") return { count: 0, best: 0, lastDate: "" };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { count: 0, best: 0, lastDate: "" };
    const parsed = JSON.parse(raw) as Partial<Streak>;
    return {
      count: typeof parsed.count === "number" ? parsed.count : 0,
      best: typeof parsed.best === "number" ? parsed.best : 0,
      lastDate: typeof parsed.lastDate === "string" ? parsed.lastDate : "",
    };
  } catch {
    return { count: 0, best: 0, lastDate: "" };
  }
}

function yesterdayKey(now: Date): string {
  const copy = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  return dateKey(copy);
}

// Finishing today's task extends the streak only if yesterday was also done;
// otherwise it starts again at one. Best is kept either way.
export function completeToday(now = new Date()): Streak {
  const current = readStreak();
  const today = dateKey(now);
  let next: Streak;

  if (current.lastDate === today) {
    next = current;
  } else if (current.lastDate === yesterdayKey(now)) {
    next = { count: current.count + 1, best: Math.max(current.best, current.count + 1), lastDate: today };
  } else {
    next = { count: 1, best: Math.max(current.best, 1), lastDate: today };
  }

  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage blocked: the streak simply does not persist
  }
  return next;
}

export function isDoneToday(streak: Streak, now = new Date()): boolean {
  return streak.lastDate === dateKey(now);
}
