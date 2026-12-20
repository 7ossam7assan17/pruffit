"use client";

// The two answers the plan is built from, kept on the device so a visitor who
// has not signed up still gets a plan. Nothing here touches the lesson data: the
// card asks the server for today's slice.

import type { PlanIndexLevel } from "./plan-index";

export type PlanGoal = "exam" | "learn";
export type PlanLevel = PlanIndexLevel;

export interface PlanSettings {
  goal: PlanGoal;
  level: PlanLevel;
  /** yyyy-mm-dd, the day the plan starts. */
  startedAt: string;
  /** yyyy-mm-dd, only when the goal is the exam itself. */
  examDate?: string;
  /** How many days the student gave, when the answer was a length. */
  days?: number;
  /** How many hours a day, when the answer was a load. */
  hoursPerDay?: number;
}

const SETTINGS_KEY = "pruffit.plan.settings.v1";

export function readSettings(): PlanSettings | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PlanSettings>;
    if (parsed.goal !== "exam" && parsed.goal !== "learn") return null;
    if (!parsed.level || !parsed.startedAt) return null;
    return parsed as PlanSettings;
  } catch {
    return null;
  }
}

export function writeSettings(settings: PlanSettings): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // storage blocked: the plan still shows today, it just forgets the answers
  }
}

export function clearSettings(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SETTINGS_KEY);
  } catch {
    // nothing to do
  }
}
