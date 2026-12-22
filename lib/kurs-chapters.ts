// The course in chapters: one chapter per step of the level, in the order a
// learner meets them. The older lessons are not deleted: each one keeps its id
// and slug, and its words, dialogue, notes and questions are carried into the
// chapter that owns it. That is why an old link still opens, and why nothing a
// student already practised disappears.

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

/** Chapter pages that were published under the old title keep working: the old
 *  slug is looked up here and the reader is sent to the chapter that owns it. */
export const ALT_SLUGS: Record<string, string> = {
  "a1-01-guten-tag": "a1-01-hallo-sagen-und-sich-vorstellen",
  "a1-02-freunde-kollegen-und-ich": "a1-02-menschen-um-mich-herum",
  "a1-03-in-hamburg": "a1-03-neu-in-einer-stadt",
  "a1-04-guten-appetit": "a1-04-was-auf-den-tisch-kommt",
  "a1-05-alltag-und-familie": "a1-05-mein-tag-und-meine-familie",
  "a1-06-zeit-mit-freunden": "a1-06-freizeit-mit-freunden",
  "a1-07-arbeitsalltag": "a1-07-ein-tag-im-buero",
  "a1-08-fit-und-gesund": "a1-08-gesund-durch-den-alltag",
  "a1-09-meine-wohnung": "a1-09-meine-vier-waende",
  "a1-10-studium-und-beruf": "a1-10-lernen-studieren-arbeiten",
  "a1-11-die-jacke-gefaellt-mir": "a1-11-kleidung-und-geschaefte",
  "a1-12-ab-in-den-urlaub": "a1-12-ferien-und-reisen",
  "a2-01-und-was-machst-du": "a2-01-berufe-und-taetigkeiten",
  "a2-02-nach-der-schulzeit": "a2-02-ausbildung-oder-studium",
  "a2-03-immer-online": "a2-03-alltag-mit-dem-handy",
  "a2-04-grosse-und-kleine-gefuehle": "a2-04-gefuehle-ausdruecken",
  "a2-05-leben-in-der-stadt": "a2-05-wohnen-in-der-stadt",
  "a2-06-arbeitswelten": "a2-06-arbeitsplaetze-und-kollegen",
  "a2-07-ganz-schoen-mobil": "a2-07-mit-bus-und-bahn-unterwegs",
  "a2-08-gelernt-ist-gelernt": "a2-08-weiterbildung-im-beruf",
  "a2-09-sportlich-sportlich": "a2-09-sport-und-fitness",
  "a2-10-zusammen-leben": "a2-10-wer-im-haus-wohnt",
  "a2-11-wie-die-zeit-vergeht": "a2-11-termine-und-uhrzeiten",
  "a2-12-gute-unterhaltung": "a2-12-medien-im-alltag",
  "b1-01-gute-reise": "b1-01-reisen-und-unterkuenfte",
  "b1-02-das-ist-ja-praktisch": "b1-02-technik-die-hilft",
  "b1-03-veraenderungen": "b1-03-veraenderungen-im-leben",
  "b1-04-arbeitswelt": "b1-04-arbeit-und-zusammenarbeit",
  "b1-05-umweltfreundlich": "b1-05-umwelt-und-muell",
  "b1-06-blick-nach-vorn": "b1-06-plaene-fuer-die-zukunft",
  "b1-07-zwischenmenschliches": "b1-07-streit-und-versoehnung",
  "b1-08-rund-um-koerper-und-geist": "b1-08-koerper-und-gesundheit",
  "b1-09-kunststuecke": "b1-09-musik-und-kunst",
  "b1-10-miteinander": "b1-10-zusammen-im-haus",
  "b1-11-stadt-land-fluss": "b1-11-stadt-und-land",
  "b1-12-geld-regiert-die-welt": "b1-12-geld-und-konsum",
  "b2-01-heimat-ist": "b2-01-woher-ich-komme",
  "b2-02-sprich-mit-mir": "b2-02-gute-gespraeche-fuehren",
  "b2-03-arbeit-ist-das-halbe-leben": "b2-03-arbeit-und-freizeit",
  "b2-04-zusammen-leben": "b2-04-nebeneinander-wohnen",
  "b2-05-wer-wissen-schafft-macht-wissenschaft": "b2-05-forschung-und-wissen",
  "b2-06-fit-fuer": "b2-06-vor-der-pruefung",
  "b2-07-kulturwelten": "b2-07-kunst-und-kultur",
  "b2-08-das-macht-e-geschichte": "b2-08-geschichte-und-erinnerung",
  "b2-09-mit-viel-gefuehl": "b2-09-gefuehle-und-beziehungen",
  "b2-10-ein-blick-in-die-zukunft": "b2-10-was-danach-kommt"
};
