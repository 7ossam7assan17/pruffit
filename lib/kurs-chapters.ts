// The course as the book builds it: one lesson per chapter of the book the level
// follows (Netzwerk neu A1/A2/B1, Aspekte neu B2). The older lessons are not
// deleted: each one keeps its id and slug, and its words, dialogue, notes and
// questions are carried into the chapter that owns it. That is why an old link
// still opens, and why nothing a student already practised disappears.

import type { KursAbschnitt, KursDialogTeil, KursDialogZeile, KursFrage, KursKonjugation, KursLektion } from "./kurs";
import { KURS_A1 } from "./kurs-a1-data";
import { KURS_A2 } from "./kurs-a2-data";
import { KURS_B1 } from "./kurs-b1-data";
import { KURS_B2 } from "./kurs-b2-data";

// Read straight from the four level files: kurs.ts imports this module, so
// going back through it would be a circle.
const ALL_LEKTIONEN: KursLektion[] = [...KURS_A1, ...KURS_A2, ...KURS_B1, ...KURS_B2];
import { CHAPTERS, LESSON_TO_CHAPTER } from "./chapters";

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// The chapter title promises the first dialogue, so the lessons inside a chapter
// are read in the order the title implies: clothes before shopping, shopping
// before money.
const REIHENFOLGE: Record<string, string[]> = {
  "a1-11": ["a1-13", "a1-05", "a1-17"],
};

function merge(chapterId: string, level: string, nummer: number, titelDe: string, titelAr: string): KursLektion {
  const gefunden = ALL_LEKTIONEN.filter((lektion) => LESSON_TO_CHAPTER[lektion.id] === chapterId);
  const reihe = REIHENFOLGE[chapterId];
  const sources = reihe
    ? [...gefunden].sort((a, b) => {
        const ia = reihe.indexOf(a.id);
        const ib = reihe.indexOf(b.id);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
      })
    : gefunden;

  const kern: string[] = [];
  const extra: string[] = [];
  const dialog: KursDialogZeile[] = [];
  // Each scene keeps its own picture and title, so a chapter that took three
  // lessons still shows three different situations instead of one stock photo.
  const dialoge: KursDialogTeil[] = [];
  const abschnitte: KursAbschnitt[] = [];
  const konjugation: KursKonjugation[] = [];
  const fragen: KursFrage[] = [];

  for (const source of sources) {
    // Nothing is dropped: a word that two lessons share is still the same word
    // the student met twice, so the chapter keeps both lists as they were.
    kern.push(...source.kern);
    extra.push(...source.extra);
    dialog.push(...(source.dialog ?? source.dialoge?.flatMap((teil) => teil.zeilen) ?? []));
    for (const teil of source.dialoge ?? []) dialoge.push(teil);
    abschnitte.push(...source.abschnitte);
    for (const verb of source.konjugation) if (!konjugation.some((item) => item.verb === verb.verb)) konjugation.push(verb);
    fragen.push(...source.fragen);
  }

  return {
    id: chapterId,
    slug: `${chapterId}-${slugify(titelDe)}`,
    nummer,
    titelAr,
    titelDe,
    kern,
    extra,
    dialog,
    dialoge: dialoge.length > 0 ? dialoge : undefined,
    abschnitte,
    konjugation,
    fragen,
  };
}

export const KURS_CHAPTERS: KursLektion[] = CHAPTERS.map((chapter) =>
  merge(chapter.id, chapter.level, chapter.nummer, chapter.titelDe, chapter.titelAr),
);

export function chapterBySlug(slug: string): KursLektion | undefined {
  return KURS_CHAPTERS.find((chapter) => chapter.slug === slug);
}

/** The chapter a lesson id belongs to, or undefined for an unknown id. */
export function chapterOfLesson(lessonId: string): KursLektion | undefined {
  const chapterId = LESSON_TO_CHAPTER[lessonId];
  return chapterId ? KURS_CHAPTERS.find((chapter) => chapter.id === chapterId) : undefined;
}
