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

export type PlanItemKind = "lektion" | "wort";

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
  words: number;
  minutes: number;
  items: PlanItem[];
}

export const LESSON_MINUTES = 25;
export const WORD_MINUTES = 2;
export const MIN_DAYS = 3;
export const MAX_DAYS = 365;

export function clampDays(days: number): number {
  if (!Number.isFinite(days)) return 30;
  return Math.max(MIN_DAYS, Math.min(MAX_DAYS, Math.round(days)));
}

export function lessonsFor(level: PlanLevel) {
  return PLAN_LESSONS.filter((lektion) => lektion.level === level);
}

// A plan carries the level's core words, not the whole dictionary: forty new
// words a day is not a plan, it is a list nobody finishes. Three hundred words
// per level spreads over a month as ten a day and over three months as three.
export const WORDS_PER_LEVEL = 300;

export function wordsFor(level: PlanLevel) {
  return PLAN_WORDS.filter((wort) => wort.level === level).slice(0, WORDS_PER_LEVEL);
}

// Days left until the exam, counted on calendar days: today is 0, tomorrow 1.
export function daysUntil(examDate: string, today = new Date()): number | null {
  const exam = parseDateKey(examDate);
  if (!exam) return null;
  return dayNumber(exam) - dayNumber(today);
}

export function totalMinutes(settings: PlanSettings): number {
  return lessonsFor(settings.level).length * LESSON_MINUTES + wordsFor(settings.level).length * WORD_MINUTES;
}

// How many days the whole level is spread over.
export function planDays(settings: PlanSettings, today = new Date()): number {
  if (settings.goal === "exam" && settings.examDate) {
    const left = daysUntil(settings.examDate, today);
    if (left !== null) return clampDays(Math.max(1, left));
  }
  if (settings.days) return clampDays(settings.days);
  if (settings.hoursPerDay && settings.hoursPerDay > 0) {
    return clampDays(Math.ceil(totalMinutes(settings) / (settings.hoursPerDay * 60)));
  }
  return 30;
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
      sub: `درس ${lektion.level}`,
      href: `/kurs/${lektion.slug}`,
      minutes: LESSON_MINUTES,
    });
  });

  const words = wordsFor(settings.level);
  words.forEach((wort, position) => {
    if (dayOf(position, words.length, days) !== index) return;
    items.push({
      key: `wort:${wort.slug}`,
      kind: "wort",
      title: wort.de,
      sub: wort.ar,
      href: `/wort/${wort.slug}`,
      minutes: WORD_MINUTES,
    });
  });

  const lessons = items.filter((item) => item.kind === "lektion").length;
  const wordCount = items.length - lessons;

  return {
    dayIndex: index,
    days,
    lessons,
    words: wordCount,
    minutes: lessons * LESSON_MINUTES + wordCount * WORD_MINUTES,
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
