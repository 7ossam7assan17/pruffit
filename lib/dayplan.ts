// One plan for the whole platform. The student answers two things — what they
// are working towards, and then one number: how long they have, or how much
// time a day they can give. Everything else is spread from that answer.
//
// The lessons are never cut. Every lesson of the level lands on a day, and the
// only thing the answer changes is how many days the same lessons are spread
// over: a short plan means a heavier day, never a shorter course.

import { PLAN_LESSONS, PLAN_WORDS } from "./plan-index";
import { dateKey, dayNumber, parseDateKey } from "./examplan";
import type { PlanGoal, PlanLevel, PlanSettings } from "./plan-settings";

export type { PlanGoal, PlanLevel, PlanSettings };

export type PlanItemKind = "lektion" | "hoeren" | "lesen" | "schreiben";

export interface PlanItem {
  key: string;
  kind: PlanItemKind;
  title: string;
  sub: string;
  href: string;
  minutes: number;
}

export interface PlanDay {
  dayIndex: number;
  days: number;
  lessons: number;
  exercises: number;
  minutes: number;
  items: PlanItem[];
}

// How long one lesson takes is worked out from what the lesson page holds, not
// from a number somebody guessed: every word card, every dialogue line, every
// grammar point and every question carries its own time.
export const MIN_PER_PAGE = 5;
export const MIN_PER_WORD = 1.2;
export const MIN_PER_SENTENCE = 0.75;
export const MIN_PER_GRAMMAR_POINT = 5;
export const MIN_PER_QUESTION = 1;

export const HOEREN_MINUTES = 12;
export const LESEN_MINUTES = 18;
export const SCHREIBEN_MINUTES = 20;

export const MIN_DAYS = 3;
export const MAX_DAYS = 365;

export function clampDays(days: number): number {
  if (!Number.isFinite(days)) return 30;
  return Math.max(MIN_DAYS, Math.min(MAX_DAYS, Math.round(days)));
}

export function lessonsFor(level: PlanLevel) {
  return PLAN_LESSONS.filter((lektion) => lektion.level === level);
}

// The words live inside the lessons, so the plan does not repeat them as a
// separate row: a day is lessons, then practice. Practice is one dialogue and
// one reading passage, taken from the level's own material.
export function wordsFor(level: PlanLevel) {
  return PLAN_WORDS.filter((wort) => wort.level === level).slice(0, 0);
}

// Days left until the exam, counted on calendar days: today is 0, tomorrow 1.
export function daysUntil(examDate: string, today = new Date()): number | null {
  const exam = parseDateKey(examDate);
  if (!exam) return null;
  return dayNumber(exam) - dayNumber(today);
}

/** The minutes one lesson page asks for, from its own content counts. */
export function minutesForLesson(lektion: {
  worte: number;
  saetze: number;
  punkte: number;
  fragen: number;
}): number {
  return Math.round(
    MIN_PER_PAGE +
      lektion.worte * MIN_PER_WORD +
      lektion.saetze * MIN_PER_SENTENCE +
      lektion.punkte * MIN_PER_GRAMMAR_POINT +
      lektion.fragen * MIN_PER_QUESTION,
  );
}

export function totalMinutes(settings: PlanSettings): number {
  return lessonsFor(settings.level).reduce((summe, lektion) => summe + minutesForLesson(lektion), 0);
}

/** Whether an answer fits the smallest plan the platform can carry. */
export function planFits(_level: PlanLevel, days: number): boolean {
  return clampDays(days) >= MIN_DAYS;
}

// How many days the whole level is spread over.
export function planDays(settings: PlanSettings, today = new Date()): number {
  if (settings.goal === "exam" && settings.examDate) {
    const left = daysUntil(settings.examDate, today);
    if (left !== null) return clampDays(Math.max(1, left));
  }
  if (settings.days) return clampDays(settings.days);
  if (settings.hoursPerDay && settings.hoursPerDay > 0) {
    // The floor must never hide the answer: a student who gives two hours a day
    // sees a shorter plan than one who gives half an hour, on every level.
    const byLoad = Math.ceil(totalMinutes(settings) / (settings.hoursPerDay * 60));
    return clampDays(byLoad);
  }
  return clampDays(30);
}

// Which day of the plan a piece of content falls on. Multiplying instead of
// dividing keeps the spread even and lands every single item on exactly one
// day, so nothing is dropped when the plan is short.
function dayOf(index: number, total: number, days: number): number {
  if (total <= 0) return -1;
  return Math.min(days - 1, Math.floor((index * days) / total));
}

export function planForDay(settings: PlanSettings, dayIndex: number, today = new Date()): PlanDay {
  const days = planDays(settings, today);
  const index = Math.max(0, Math.min(days - 1, dayIndex));
  const items: PlanItem[] = [];

  lessonsFor(settings.level).forEach((lektion, position) => {
    if (dayOf(position, lessonsFor(settings.level).length, days) !== index) return;
    items.push({
      key: `lektion:${lektion.id}`,
      kind: "lektion",
      title: lektion.titelAr,
      sub: `مستوى ${lektion.level}`,
      href: `/kurs/${lektion.slug}`,
      minutes: minutesForLesson(lektion),
    });
  });

  // Practice for the day: one dialogue and one reading, both from the level's
  // own bank. The lesson the day carries gives the dialogue its name, so the
  // student listens to the conversation of the lesson he just read.
  const levelLessons = lessonsFor(settings.level);
  const firstOnThisDay = levelLessons.find(
    (lektion, position) => dayOf(position, levelLessons.length, days) === index,
  );
  const anchor = firstOnThisDay ?? levelLessons[0];
  if (anchor) {
    items.push({
      key: `hoeren:${anchor.id}`,
      kind: "hoeren",
      title: `حوار: ${anchor.titelAr}`,
      sub: "استماع للحوار",
      href: `/kurs/${anchor.slug}#dialog`,
      minutes: HOEREN_MINUTES,
    });
  }
  items.push({
    key: `lesen:${settings.level}:${index}`,
    kind: "lesen",
    title: `قطعة قراءة ${settings.level}`,
    sub: "اقرأ وجاوب",
    href: "/lesen",
    minutes: LESEN_MINUTES,
  });
  // Writing is the skill nobody practises alone, so every day carries one task.
  items.push({
    key: `schreiben:${settings.level}:${index}`,
    kind: "schreiben",
    title: `مهمة كتابة ${settings.level}`,
    sub: "اكتب وقارن بالنموذج",
    href: `/schreiben?level=${settings.level}`,
    minutes: SCHREIBEN_MINUTES,
  });

  const lessons = items.filter((item) => item.kind === "lektion").length;
  const exercises = items.length - lessons;

  return {
    dayIndex: index,
    days,
    lessons,
    exercises,
    minutes:
      items.filter((item) => item.kind === "lektion").reduce((summe, item) => summe + item.minutes, 0) +
      (items.some((item) => item.kind === "hoeren") ? HOEREN_MINUTES : 0) +
      (items.some((item) => item.kind === "lesen") ? LESEN_MINUTES : 0) +
      (items.some((item) => item.kind === "schreiben") ? SCHREIBEN_MINUTES : 0),
    items,
  };
}

// Where the student is inside their own plan right now.
export function todayIndex(settings: PlanSettings, today = new Date()): number {
  const start = parseDateKey(settings.startedAt) ?? today;
  const days = planDays(settings, today);
  return Math.max(0, Math.min(days - 1, dayNumber(today) - dayNumber(start)));
}

export function todayPlan(settings: PlanSettings, today = new Date()): PlanDay {
  return planForDay(settings, todayIndex(settings, today), today);
}

export function startOfPlan(today = new Date()): string {
  return dateKey(today);
}
