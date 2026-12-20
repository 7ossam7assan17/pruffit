"use client";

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
