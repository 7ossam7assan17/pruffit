"use client";

// A model of what the learner actually knows, instead of a tally of days.
//
// Every answered question moves one number: the mastery of its skill (grammar,
// vocabulary, reading, listening, writing) and of its topic inside that skill.
// A right answer moves it up, a wrong one moves it down, a slow answer counts
// less than a quick one, and a skill that is never touched fades on its own, so
// "learned three weeks ago and never seen again" stops looking like mastery.
//
// Wrong answers also carry a type — article, case, preposition, verb position,
// gender, conjugation, word meaning — because "wrong" alone says nothing about
// what to practise. A type that keeps coming back gets heavier in the review.

const KEY = "pruffit.mastery.v1";

export type Skill = "grammatik" | "wortschatz" | "lesen" | "hoeren" | "schreiben";

export const SKILL_AR: Record<Skill, string> = {
  grammatik: "القواعد",
  wortschatz: "الكلمات",
  lesen: "القراءة",
  hoeren: "الاستماع",
  schreiben: "الكتابة",
};

export type ErrorType =
  | "artikel"
  | "fall"
  | "praeposition"
  | "wortstellung"
  | "Genus"
  | "konjugation"
  | "bedeutung"
  | "zeitform"
  | "sonstiges";

export const ERROR_AR: Record<ErrorType, string> = {
  artikel: "أداة التعريف",
  fall: "حالة الجر",
  praeposition: "حرف الجر",
  wortstellung: "ترتيب الجملة",
  Genus: "جنس الاسم",
  konjugation: "تصريف الفعل",
  bedeutung: "معنى الكلمة",
  zeitform: "الزمن",
  sonstiges: "أخطاء متنوعة",
};

interface SkillState {
  /** 0..1, how well the skill is known right now. */
  mastery: number;
  attempts: number;
  correct: number;
  /** Last time this skill was touched, ms. */
  lastAt: number;
  /** How fast it fades: bigger means it lasts longer. */
  halfLifeDays: number;
}

interface TopicState {
  skill: Skill;
  topic: string;
  mastery: number;
  attempts: number;
  correct: number;
  lastAt: number;
  halfLifeDays: number;
}

interface ErrorState {
  count: number;
  lastAt: number;
  /** Share of all errors of this type; heavier means it comes back sooner. */
  weight: number;
}

export interface MasteryStore {
  skills: Partial<Record<Skill, SkillState>>;
  topics: Record<string, TopicState>;
  errors: Partial<Record<ErrorType, ErrorState>>;
  updatedAt: number;
}

const DAY_MS = 24 * 60 * 60 * 1000;

function leer(): MasteryStore {
  return { skills: {}, topics: {}, errors: {}, updatedAt: 0 };
}

function read(): MasteryStore {
  if (typeof window === "undefined") return leer();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return leer();
    const parsed = JSON.parse(raw) as Partial<MasteryStore>;
    return {
      skills: parsed.skills ?? {},
      topics: parsed.topics ?? {},
      errors: parsed.errors ?? {},
      updatedAt: parsed.updatedAt ?? 0,
    };
  } catch {
    return leer();
  }
}

function write(store: MasteryStore): void {
  if (typeof window === "undefined") return;
  try {
    store.updatedAt = Date.now();
    window.localStorage.setItem(KEY, JSON.stringify(store));
    window.dispatchEvent(new Event("pruffit:mastery"));
  } catch {
    // storage blocked: the session still works, the model just forgets
  }
}

// Forgetting: half of what was known is gone after the half-life, which itself
// grows with mastery. A skill at 80 % keeps for weeks; at 20 % it is gone in
// days. Nothing here is a counter of days passed.
function faded(state: { mastery: number; halfLifeDays: number; lastAt: number }, now = Date.now()): number {
  const days = Math.max(0, (now - state.lastAt) / DAY_MS);
  const factor = Math.pow(0.5, days / Math.max(1, state.halfLifeDays));
  return state.mastery * factor;
}

function halfLifeFor(mastery: number): number {
  // 20 % → 3 days, 50 % → 9 days, 90 % → 30 days.
  return 3 + mastery * 27;
}

const ALPHA = 0.25;

function step(previous: number, correct: boolean, weight: number): number {
  const goal = correct ? 1 : 0;
  return Math.max(0, Math.min(1, previous + ALPHA * weight * (goal - previous)));
}

export interface AnswerInput {
  skill: Skill;
  topic?: string;
  correct: boolean;
  /** How long the answer took, when known. Slow answers count less. */
  ms?: number;
  errorType?: ErrorType;
}

export function recordAnswer(input: AnswerInput, now = Date.now()): MasteryStore {
  const store = read();
  // Speed: an answer under three seconds counts full, a slow one about half.
  const weight = input.ms === undefined ? 1 : Math.max(0.5, Math.min(1, 3000 / Math.max(1500, input.ms)));

  const before = store.skills[input.skill];
  const current = before ? faded(before, now) : 0.2;
  const next = step(current, input.correct, weight);
  const attempts = (before?.attempts ?? 0) + 1;
  const correctCount = (before?.correct ?? 0) + (input.correct ? 1 : 0);
  store.skills[input.skill] = {
    mastery: next,
    attempts,
    correct: correctCount,
    lastAt: now,
    halfLifeDays: halfLifeFor(next),
  };

  if (input.topic) {
    const key = `${input.skill}|${input.topic}`;
    const prevTopic = store.topics[key];
    const base = prevTopic ? faded(prevTopic, now) : 0.2;
    const topicNext = step(base, input.correct, weight);
    store.topics[key] = {
      skill: input.skill,
      topic: input.topic,
      mastery: topicNext,
      attempts: (prevTopic?.attempts ?? 0) + 1,
      correct: (prevTopic?.correct ?? 0) + (input.correct ? 1 : 0),
      lastAt: now,
      halfLifeDays: halfLifeFor(topicNext),
    };
  }

  if (!input.correct) {
    const type = input.errorType ?? "sonstiges";
    const prev = store.errors[type];
    const count = (prev?.count ?? 0) + 1;
    const total = Object.values(store.errors).reduce((sum, item) => sum + (item?.count ?? 0), 0) + 1;
    // Weights are shares, so a type that keeps returning pushes the others down.
    store.errors[type] = { count, lastAt: now, weight: count / total };
    for (const [name, item] of Object.entries(store.errors)) {
      if (!item || name === type) continue;
      store.errors[name as ErrorType] = { ...item, weight: item.count / total };
    }
  }

  write(store);
  return store;
}

export interface SkillView {
  skill: Skill;
  mastery: number;
  attempts: number;
  correct: number;
}

export function skillView(now = Date.now()): SkillView[] {
  const store = read();
  const out: SkillView[] = [];
  for (const skill of Object.keys(SKILL_AR) as Skill[]) {
    const state = store.skills[skill];
    if (!state) continue;
    out.push({
      skill,
      mastery: faded(state, now),
      attempts: state.attempts,
      correct: state.correct,
    });
  }
  return out.sort((a, b) => a.mastery - b.mastery);
}

export function weakestSkill(now = Date.now()): SkillView | null {
  const views = skillView(now).filter((view) => view.attempts >= 3);
  return views[0] ?? null;
}

export function weakestTopics(skill: Skill, limit = 3, now = Date.now()): TopicState[] {
  const store = read();
  return Object.values(store.topics)
    .filter((topic) => topic.skill === skill && topic.attempts >= 2)
    .map((topic) => ({ ...topic, mastery: faded(topic, now) }))
    .sort((a, b) => a.mastery - b.mastery)
    .slice(0, limit);
}

export function topError(now = Date.now()): { type: ErrorType; count: number } | null {
  const store = read();
  const entries = Object.entries(store.errors).filter(([, item]) => item && item.count > 0) as [ErrorType, ErrorState][];
  if (entries.length === 0) return null;
  // A type seen in the last three weeks weighs more than one from months ago.
  const score = (item: ErrorState) => item.count * (now - item.lastAt < 21 * DAY_MS ? 1 : 0.5);
  entries.sort((a, b) => score(b[1]) - score(a[1]));
  return { type: entries[0][0], count: entries[0][1].count };
}

// A plain readiness figure: the mean of the five skills, weighted towards the
// two that carry the most items in the exam, then pulled down by the weakest
// skill so one hole cannot hide behind four good ones.
export function readiness(now = Date.now()): { percent: number; weakest: SkillView | null } {
  const views = skillView(now);
  if (views.length === 0) return { percent: 0, weakest: null };
  const bySkill = new Map(views.map((view) => [view.skill, view.mastery]));
  const weights: Record<Skill, number> = { lesen: 1.2, hoeren: 1.2, grammatik: 1, wortschatz: 1, schreiben: 0.8 };
  let sum = 0;
  let total = 0;
  for (const [skill, value] of bySkill) {
    const weight = weights[skill as Skill];
    sum += value * weight;
    total += weight;
  }
  const mean = total > 0 ? sum / total : 0;
  const weakest = views[0];
  const pulled = weakest ? mean * 0.75 + weakest.mastery * 0.25 : mean;
  return { percent: Math.round(pulled * 100), weakest };
}

export function masteryFor(skill: Skill, now = Date.now()): number {
  const state = read().skills[skill];
  return state ? faded(state, now) : 0;
}

// Which error type a grammar rule belongs to. The bank names its rules, so the
// diagnosis comes from the material, not from a guess about the sentence.
const REGEL_TYP: Record<string, ErrorType> = {
  artikel: "artikel",
  genus: "Genus",
  Genus: "Genus",
  fall: "fall",
  kasus: "fall",
  praeposition: "praeposition",
  praepositionen: "praeposition",
  wortstellung: "wortstellung",
  satzstellung: "wortstellung",
  konjugation: "konjugation",
  praesens: "konjugation",
  perfekt: "zeitform",
  praeteritum: "zeitform",
  futur: "zeitform",
};

export function errorTypeFor(rule?: string): ErrorType {
  if (!rule) return "sonstiges";
  return REGEL_TYP[rule] ?? "sonstiges";
}
