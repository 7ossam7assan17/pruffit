export const CRITERION_MAX = 25;
export const PASS_MARK = 60;

export interface Criterion {
  score: number;
  max: number;
  comment_ar: string;
}

export interface Correction {
  original: string;
  corrected: string;
  explanation_ar: string;
}

export function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

export function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

export function asNumber(value: unknown): number | null {
  const parsed = typeof value === "string" ? Number(value) : value;
  return typeof parsed === "number" && Number.isFinite(parsed) ? parsed : null;
}

export function normalizeCriterion(raw: unknown): Criterion {
  const item = asRecord(raw);
  const rawMax = asNumber(item.max);
  const max = rawMax !== null && rawMax > 0 ? rawMax : CRITERION_MAX;
  const rawScore = asNumber(item.score) ?? 0;
  const clamped = Math.min(Math.max(rawScore, 0), max);
  const score = Math.round((clamped / max) * CRITERION_MAX);

  return {
    score: Math.min(Math.max(score, 0), CRITERION_MAX),
    max: CRITERION_MAX,
    comment_ar: asString(item.comment_ar),
  };
}

// The model is asked for 0-25 per criterion, but it sometimes answers on another
// scale. Every score is clamped and rescaled here, so the UI always gets 0-25.
export function normalizeCriteria<K extends string>(
  raw: unknown,
  keys: readonly K[],
): Record<K, Criterion> {
  const source = asRecord(raw);
  return keys.reduce(
    (acc, key) => {
      acc[key] = normalizeCriterion(source[key]);
      return acc;
    },
    {} as Record<K, Criterion>,
  );
}

export function normalizeCorrections(raw: unknown, limit = 12): Correction[] {
  return (Array.isArray(raw) ? raw : [])
    .map(asRecord)
    .filter(
      (item) =>
        typeof item.original === "string" && typeof item.corrected === "string",
    )
    .slice(0, limit)
    .map((item) => ({
      original: asString(item.original),
      corrected: asString(item.corrected),
      explanation_ar: asString(item.explanation_ar),
    }));
}

export function sumScores(criteria: Record<string, Criterion>): number {
  return Object.values(criteria).reduce((sum, item) => sum + item.score, 0);
}

export function parseModelJson(text: string): unknown {
  const cleaned = text
    .trim()
    .replace(/^```(?:json)?/i, "")
    .replace(/```$/, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    return null;
  }
}
