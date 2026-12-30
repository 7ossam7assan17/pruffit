import { KURS_A1 } from "./kurs-a1-data";
import { KURS_A2 } from "./kurs-a2-data";
import { KURS_B1 } from "./kurs-b1-data";
import { KURS_B2 } from "./kurs-b2-data";
import { KURS_C1 } from "./kurs-c1-data";
import { KURS_CHAPTERS } from "./kurs-chapters";
import { NEUE_FRAGEN } from "./kurs-neue-fragen";

export interface KursSatz {
  de: string;
  ar: string;
  // في بطاقات الحروف بس: اسم الحرف بنطقه العربي، ونطق الكلمة كاملة بالعربي.
  lautAr?: string;
  wortAr?: string;
}

export interface KursAbschnitt {
  punktAr: string;
  beispiele: KursSatz[];
}

export interface KursKonjugation {
  verb: string;
  ich: string;
  du: string;
  er: string;
  wir: string;
  ihr: string;
  sie: string;
}

export interface KursFrage {
  q: string;
  options: string[];
  optionsAr?: string[];
  correct: number;
  whyWrong: string[];
  /** The question title is German; its Arabic meaning sits behind a toggle. */
  qAr?: string;
  /** The short block shown after an answer: the rule, one example, one line for
   *  the wrong choices. Questions without it fall back to whyWrong. */
  erklaerung?: {
    regel: string;
    /** German examples, drawn left to right in their own element. */
    regelListe?: string[];
    beispiel?: string;
    beispielAr?: string;
    falsch: string;
    falschListe?: string[];
  };
  /** Four kinds came with the first course, four more with the new batch. */
  typ: "wort" | "regel" | "dialog" | "verb" | "luecke" | "mc" | "ordnung" | "konjugation";
}

/** A lesson may hold more than one scene, the way a textbook prints two
 *  dialogues on two pages: each one gets its own picture, number and title. */
export interface KursDialogTeil {
  titelDe: string;
  titelAr: string;
  bild: string;
  zeilen: KursDialogZeile[];
}

export interface KursDialogZeile {
  speaker: "A" | "B";
  de: string;
  ar: string;
}

export interface KursFrageMitKey extends KursFrage {
  /** Stable id for the rotation memory: the same question keeps the same key. */
  key: string;
}

export interface KursLektion {
  id: string;
  /** Who speaks, so the same character keeps the same face in every chapter. */
  personen?: { A?: string; B?: string };
  slug: string;
  nummer: number;
  titelAr: string;
  titelDe: string;
  kern: string[];
  extra: string[];
  dialog?: KursDialogZeile[];
  abschnitte: KursAbschnitt[];
  konjugation: KursKonjugation[];
  fragen: KursFrage[];
  dialoge?: KursDialogTeil[];
}

const KURS_BASIS: KursLektion[] = [...KURS_A1, ...KURS_A2, ...KURS_B1, ...KURS_B2, ...KURS_C1];

// The new exercise batch hangs off the lesson it belongs to, after the lesson's
// own questions, so every question keeps its place in the rotation.
export const KURS_LEKTIONEN: KursLektion[] = KURS_BASIS.map((lektion) => {
  const extra = NEUE_FRAGEN[lektion.id];
  return extra ? { ...lektion, fragen: [...lektion.fragen, ...extra] } : lektion;
});

export function lektionBySlug(slug: string): KursLektion | undefined {
  // A chapter is what the course shows now; an old lesson slug still opens so
  // every link a student saved keeps working.
  const chapter = KURS_CHAPTERS.find((item) => item.slug === slug);
  if (chapter) return chapter;
  return KURS_LEKTIONEN.find((lektion) => lektion.slug === slug);
}

export function naechsteLektion(lektion: KursLektion): KursLektion | undefined {
  const level = lektion.id.slice(0, 2).toUpperCase();
  const chapter = KURS_CHAPTERS.find((item) => item.id.startsWith(level.toLowerCase()) && item.nummer === lektion.nummer + 1);
  if (chapter) return chapter;
  return KURS_LEKTIONEN.find((item) => item.id.startsWith(lektion.id.slice(0, 2)) && item.nummer === lektion.nummer + 1);
}

export function zielVon(lektion: KursLektion): string {
  // The same two lists the word section prints its headers from, so the goal and
  // the headers can never disagree.
  const kern = lektion.kern.length;
  const extra = lektion.extra.length;
  // A space after the «و»: joined to the number, the shaper draws a stray glyph
  // after the digits («و76g») on screen, whatever the font.
  const zusatz = extra > 0 ? ` و ${extra} كلمة إضافية` : "";
  return `${kern} كلمة أساسية${zusatz}، وحوار، وقاعدة.`;
}
