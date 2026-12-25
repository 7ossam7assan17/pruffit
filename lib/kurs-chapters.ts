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

// The core words a chapter teaches, taken from that chapter's own glossary in
// the book. A chapter that has a list here shows exactly those words as core and
// keeps every other word it inherited as an additional word, so a chapter can no
// longer grow a longer and longer "core" list as lessons are rebuilt into it.
const CHAPTER_KERN: Record<string, string[]> = {
  // Netzwerk neu A1, Kapitel 1 «Guten Tag!»
  "a1-01": [
    "acht",
    "achtzehn",
    "Algerien",
    "Alphabet",
    "andere",
    "Arabisch",
    "auch",
    "auf",
    "Auf Wiedersehen",
    "aus",
    "Autobahn",
    "Befinden",
    "bekannt",
    "bis bald",
    "bitte",
    "Brasilien",
    "Buchstabe",
    "buchstabieren",
    "Bulgarisch",
    "Butterbrot",
    "ciao",
    "da",
    "danke",
    "dann",
    "darauf",
    "dein",
    "denn",
    "Deutsch",
    "Deutschland",
    "Dialog",
    "diese",
    "dir",
    "drei",
    "dreizehn",
    "E-Mail-Adresse",
    "ein",
    "ein bisschen",
    "eins",
    "elf",
    "Englisch",
    "Entschuldigung",
    "ergänzen",
    "Flasche",
    "formell",
    "fragen",
    "Frankreich",
    "Französisch",
    "Frau",
    "fünf",
    "fünfzehn",
    "ganz",
    "gehen",
    "Gespräch",
    "Griechenland",
    "grüßen",
    "gut",
    "Gute Nacht",
    "Guten Abend",
    "Guten Morgen",
    "Guten Tag",
    "hallo",
    "Handtuch",
    "Handynummer",
    "heißen",
    "Herr",
    "hören",
    "ich",
    "Ihnen",
    "ihr",
    "Indonesisch",
    "informell",
    "international",
    "Interview",
    "Italien",
    "Italienisch",
    "Japan",
    "Japanisch",
    "kennen",
    "Kindergarten",
    "Koffer",
    "kommen",
    "Kursplakat",
    "kurz",
    "Land",
    "langsam",
    "laut",
    "lernen",
    "lesen",
    "machen",
    "man",
    "mein",
    "Mexiko",
    "minus",
    "mitlesen",
    "mitsprechen",
    "nach",
    "Nachname",
    "Name",
    "neun",
    "neunzehn",
    "nicht",
    "noch einmal",
    "notieren",
    "Nudel",
    "null",
    "oder",
    "Partner",
    "Partnerin",
    "Person",
    "Polen",
    "Polnisch",
    "Portugal",
    "Portugiesisch",
    "Punkt",
    "raten",
    "reagieren",
    "Reiseführer",
    "Reiseführerin",
    "Russisch",
    "Russland",
    "Rätoromanisch",
    "sagen",
    "sammeln",
    "schreiben",
    "Schweiz",
    "sechs",
    "sechzehn",
    "sehr",
    "sein",
    "Serbisch",
    "Sie",
    "sieben",
    "siebzehn",
    "Situation",
    "Spanien",
    "Spanisch",
    "spielen",
    "Sprache",
    "sprechen",
    "Stadt",
    "Tabelle",
    "Telefon",
    "Telefonnummer",
    "Text",
    "Thailand",
    "tschüs",
    "Türkei",
    "Türkisch",
    "Ukraine",
    "und",
    "Ungarisch",
    "Unterstrich",
    "USA",
    "variieren",
    "verabschieden",
    "verstehen",
    "vier",
    "vierzehn",
    "Vorname",
    "vorstellen",
    "was",
    "welche",
    "wer",
    "wie",
    "woher",
    "wohnen",
    "Wort",
    "Würstchen",
    "Würstel",
    "Zahl",
    "zehn",
    "zuerst",
    "zuordnen",
    "zusammengehören",
    "zwanzig",
    "zwei",
    "zwölf",
    "Österreich",
  ],
  // Netzwerk neu A1, Kapitel 2 «Freunde, Kollegen und ich»
  "a1-02": [
    "Abend",
    "acht",
    "achtzig",
    "Adresse",
    "alle",
    "alt",
    "Angabe",
    "antworten",
    "arbeiten",
    "Architekt",
    "Architektin",
    "Arzt",
    "auf",
    "Auto",
    "Basketball",
    "bei",
    "Beispiel",
    "berichten",
    "Beruf",
    "bestimmt",
    "blau",
    "Buch",
    "Club",
    "Computer",
    "Dienstag",
    "Donnerstag",
    "dreißig",
    "dritt",
    "durch",
    "E-Mail",
    "eigen",
    "einhundert",
    "eintausend",
    "Elektrikerin",
    "Erzieher",
    "Erzieherin",
    "fahren",
    "Familienname",
    "Farbe",
    "Firma",
    "Formular",
    "Foto",
    "fotografieren",
    "Frage",
    "Freitag",
    "Freund",
    "Freundin",
    "Friseur",
    "Fußball",
    "fünfzig",
    "für",
    "geben",
    "Geburtsdatum",
    "Geburtsort",
    "gegenseitig",
    "gehen",
    "Geld",
    "Glas",
    "groß",
    "grün",
    "haben",
    "Handwerker",
    "Handwerkerin",
    "Hausnummer",
    "hier",
    "Hobby",
    "hundert",
    "ihr",
    "immer",
    "Informatiker",
    "Informatikerin",
    "Information",
    "Ingenieur",
    "Jahr",
    "jed",
    "joggen",
    "Journalistin",
    "Jurist",
    "Juristin",
    "Karate",
    "kein",
    "Kellner",
    "Kellnerin",
    "Kilometer",
    "Kino",
    "Koch",
    "kochen",
    "Kollege",
    "Kollegin",
    "Krankenhaus",
    "Krankenpfleger",
    "Krankenpflegerin",
    "Kurs",
    "Kursraum",
    "Lehrer",
    "leider",
    "Lernkartei",
    "Leute",
    "lieben",
    "lustig",
    "markieren",
    "Mechaniker",
    "Mechanikerin",
    "Medikament",
    "mehrere",
    "meistens",
    "merken",
    "Milliarde",
    "Million",
    "mit",
    "Mittwoch",
    "Moment",
    "Montag",
    "Morgen",
    "Museum",
    "Musik",
    "männlich",
    "Möglichkeit",
    "Nachmittag",
    "Nacht",
    "nein",
    "nennen",
    "neu",
    "neunzig",
    "noch",
    "Notiz",
    "oft",
    "passen",
    "Patient",
    "persönlich",
    "Polizist",
    "Polizistin",
    "Postleitzahl",
    "pro",
    "präsentieren",
    "Rechnung",
    "reisen",
    "Restaurant",
    "rot",
    "Samstag",
    "Schlüssel",
    "Schule",
    "Schwimmbad",
    "Schwimmen",
    "sechzig",
    "Seminar",
    "Sensation",
    "siebzig",
    "singen",
    "Sonntag",
    "Spaghetti",
    "Sportclub",
    "Spritze",
    "Stadion",
    "stehen",
    "Stift",
    "Straße",
    "Student",
    "Studentin",
    "studieren",
    "Stunde",
    "suchen",
    "super",
    "Tablette",
    "Tag",
    "tanzen",
    "tauschen",
    "tausend",
    "Taxi",
    "Taxifahrer",
    "Taxifahrerin",
    "Tennis",
    "Termin",
    "Theater",
    "toll",
    "Universität",
    "unterstreichen",
    "verabreden",
    "Verabredung",
    "vergleichen",
    "Verkäufer",
    "viel",
    "vierzig",
    "von",
    "wann",
    "warten",
    "weiblich",
    "weiter",
    "wir",
    "wirklich",
    "Woche",
    "Wochenende",
    "Wochentag",
    "Wohnort",
    "wählen",
    "Wörterbuch",
    "Yoga",
    "Zeichnung",
    "Zimmer",
    "Zumba",
    "Ärztin",
  ],
};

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

  const gesehen = new Set<string>();
  const merke = (wort: string) => {
    if (gesehen.has(wort)) return false;
    gesehen.add(wort);
    return true;
  };
  const festeKern = CHAPTER_KERN[chapterId];

  for (const source of sources) {
    // Nothing is dropped, but nothing is counted twice either: a word that two
    // lessons share stays one word in the chapter, so rebuilding a lesson into a
    // chapter cannot make the chapter's word list longer by itself.
    if (!festeKern) kern.push(...source.kern.filter(merke));
    extra.push(...source.kern.filter(merke));
    extra.push(...source.extra.filter(merke));
    dialog.push(...(source.dialog ?? source.dialoge?.flatMap((teil) => teil.zeilen) ?? []));
    for (const teil of source.dialoge ?? []) dialoge.push(teil);
    abschnitte.push(...source.abschnitte);
    for (const verb of source.konjugation) if (!konjugation.some((item) => item.verb === verb.verb)) konjugation.push(verb);
    fragen.push(...source.fragen);
  }

  const kernFinal = festeKern
    ? [...festeKern.filter((wort) => gesehen.has(wort)), ...festeKern.filter((wort) => !gesehen.has(wort))]
    : kern;
  const extraFinal = festeKern ? extra.filter((wort) => !kernFinal.includes(wort)) : extra;

  return {
    id: chapterId,
    slug: `${chapterId}-${slugify(titelDe)}`,
    nummer,
    titelAr,
    titelDe,
    kern: kernFinal,
    extra: extraFinal,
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
