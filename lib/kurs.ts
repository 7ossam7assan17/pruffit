import { KURS_A1 } from "./kurs-a1-data";
import { KURS_A2 } from "./kurs-a2-data";
import { KURS_B1 } from "./kurs-b1-data";
import { KURS_B2 } from "./kurs-b2-data";

export interface KursSatz {
  de: string;
  ar: string;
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
  typ: "wort" | "regel" | "dialog" | "verb";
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
  slug: string;
  nummer: number;
  titelAr: string;
  titelDe: string;
  kern: string[];
  extra: string[];
  dialog: KursDialogZeile[];
  abschnitte: KursAbschnitt[];
  konjugation: KursKonjugation[];
  fragen: KursFrage[];
}

export const KURS_LEKTIONEN: KursLektion[] = [...KURS_A1, ...KURS_A2, ...KURS_B1, ...KURS_B2];

export function lektionBySlug(slug: string): KursLektion | undefined {
  return KURS_LEKTIONEN.find((lektion) => lektion.slug === slug);
}

export function naechsteLektion(lektion: KursLektion): KursLektion | undefined {
  return KURS_LEKTIONEN.find((item) => item.id.startsWith(lektion.id.slice(0, 2)) && item.nummer === lektion.nummer + 1);
}

export function zielVon(lektion: KursLektion): string {
  return `تتعلّم ${lektion.kern.length + lektion.extra.length} كلمة عن «${lektion.titelAr}» وتستعملها في حوار، وتفهم القاعدة اللي في الشرح.`;
}
