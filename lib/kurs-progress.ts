"use client";
import { markDayActive } from "./streak";

const KEY = "pruffit.kurs.v1";

function read(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function fertigeLektionen(): string[] {
  return read();
}

export function istFertig(id: string): boolean {
  return read().includes(id);
}

export function markiereFertig(id: string): void {
  // A finished piece of work is a day with activity, wherever it happened.
  void markDayActive();
  if (typeof window === "undefined" || !id) return;
  try {
    const done = read();
    if (!done.includes(id)) window.localStorage.setItem(KEY, JSON.stringify([...done, id]));
    window.dispatchEvent(new Event("pruffit:kurs"));
  } catch {
  }
}

export function istOffen(lessonId: string, vorherige: string[]): boolean {
  const done = read();
  if (vorherige.length === 0) return true;
  return vorherige.every((id) => done.includes(id)) || done.includes(lessonId);
}

const LEVEL_KEY = "pruffit.kurs.levels.v1";

export function bestandeneLevel(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LEVEL_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function levelBestanden(level: string): boolean {
  return bestandeneLevel().includes(level);
}

export function markiereLevelBestanden(level: string): void {
  if (typeof window === "undefined" || !level) return;
  try {
    const done = bestandeneLevel();
    if (!done.includes(level)) window.localStorage.setItem(LEVEL_KEY, JSON.stringify([...done, level]));
    window.dispatchEvent(new Event("pruffit:kurs"));
  } catch {
  }
}

const SEKTION_KEY = "pruffit.kurs.sektionen.v1";

function readSektionen(): Record<string, string[]> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(SEKTION_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : {};
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const out: Record<string, string[]> = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (Array.isArray(value)) out[key] = value.filter((item): item is string => typeof item === "string");
    }
    return out;
  } catch {
    return {};
  }
}

export function geleseneSektionen(lektionId: string): string[] {
  return readSektionen()[lektionId] ?? [];
}

export function markiereSektion(lektionId: string, sektionId: string): void {
  if (typeof window === "undefined" || !lektionId || !sektionId) return;
  try {
    const alle = readSektionen();
    const done = alle[lektionId] ?? [];
    if (done.includes(sektionId)) return;
    window.localStorage.setItem(SEKTION_KEY, JSON.stringify({ ...alle, [lektionId]: [...done, sektionId] }));
    window.dispatchEvent(new Event("pruffit:kurs"));
  } catch {
  }
}
