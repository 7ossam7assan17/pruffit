"use client";

// Where the learner stopped. Opening a lesson, a reading or an exercise writes
// the place down, and the home screen and «خطتي» offer it back as one row:
// «كمّل من هنا». Nothing is invented: a place exists only after a real visit.

const KEY = "pruffit.resume.v1";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

export interface Place {
  href: string;
  label: string;
  sub: string;
  at: number;
}

export function rememberPlace(place: Omit<Place, "at">): void {
  if (typeof window === "undefined" || !place.href || !place.label) return;
  try {
    const before = read();
    if (before && before.href === place.href && before.label === place.label && before.sub === place.sub) {
      return;
    }
    window.localStorage.setItem(KEY, JSON.stringify({ ...place, at: Date.now() }));
  } catch {
    // storage blocked: the row simply does not appear
  }
}

function read(): Place | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Place>;
    if (!parsed || typeof parsed.href !== "string" || typeof parsed.label !== "string") return null;
    return {
      href: parsed.href,
      label: parsed.label,
      sub: typeof parsed.sub === "string" ? parsed.sub : "",
      at: typeof parsed.at === "number" ? parsed.at : 0,
    };
  } catch {
    return null;
  }
}

export function lastPlace(): Place | null {
  const place = read();
  if (!place) return null;
  if (Date.now() - place.at > MAX_AGE_MS) return null;
  return place;
}

export function forgetPlace(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // nothing to do
  }
}
