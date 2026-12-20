"use client";

// Lesson progress lives on the device, exactly like the plan activity: no
// account needed, and a lesson counts as finished only when its five questions
// have all been answered.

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
    // A blocked storage must not break the lesson; the quiz result still shows.
  }
}

// The first lesson is always open; every later one opens when the one before it
// is finished. This is the only rule the path needs.
export function istOffen(lessonId: string, vorherige: string[]): boolean {
  const done = read();
  if (vorherige.length === 0) return true;
  return vorherige.every((id) => done.includes(id)) || done.includes(lessonId);
}
