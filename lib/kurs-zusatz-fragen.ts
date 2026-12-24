// Extra practice questions built from a lesson's own material, so the lesson
// quiz can draw a different ten every attempt without asking about another
// lesson. Everything here comes from the lesson itself: its words, its
// conjugation table and its example sentences.

import type { KursFrage, KursLektion } from "./kurs";

export interface KursWortQuelle {
  wort: string;
  artikel?: string;
  plural?: string;
  /** The card the word comes from: its Arabic meaning and its own example. */
  arabisch?: string;
  beispiel?: string;
  beispielAr?: string;
}

const PERSONEN = ["ich", "du", "er", "wir", "ihr", "sie"] as const;

const ARTIKEL_AR: Record<string, string> = {
  der: "مذكر",
  die: "مؤنث",
  das: "محايد",
  den: "مفعول به",
};

const GENUS_AR: Record<string, string> = { der: "مذكر", die: "مؤنث", das: "محايد" };

// One ending, one reason. A rule is only used when it agrees with the word in
// front of it, so the line never explains the wrong gender.
const ENDUNG_REGELN: { endungen: string[]; genus: "der" | "die" | "das"; grund: string; beispiele: string[] }[] = [
  { endungen: ["ung"], genus: "die", grund: "الكلمات المنتهية بـ-ung مؤنثة دائمًا", beispiele: ["die Wohnung", "die Zeitung"] },
  { endungen: ["heit"], genus: "die", grund: "الكلمات المنتهية بـ-heit مؤنثة دائمًا", beispiele: ["die Freiheit", "die Gesundheit"] },
  { endungen: ["keit"], genus: "die", grund: "الكلمات المنتهية بـ-keit مؤنثة دائمًا", beispiele: ["die Möglichkeit", "die Schwierigkeit"] },
  { endungen: ["schaft"], genus: "die", grund: "الكلمات المنتهية بـ-schaft مؤنثة دائمًا", beispiele: ["die Mannschaft", "die Freundschaft"] },
  { endungen: ["tion"], genus: "die", grund: "الكلمات المنتهية بـ-tion مؤنثة دائمًا", beispiele: ["die Information", "die Station"] },
  { endungen: ["tät"], genus: "die", grund: "الكلمات المنتهية بـ-tät مؤنثة دائمًا", beispiele: ["die Universität", "die Qualität"] },
  { endungen: ["ik"], genus: "die", grund: "الكلمات المنتهية بـ-ik مؤنثة غالبًا", beispiele: ["die Musik", "die Politik"] },
  { endungen: ["ie"], genus: "die", grund: "الكلمات المنتهية بـ-ie مؤنثة", beispiele: ["die Energie", "die Familie"] },
  { endungen: ["ei"], genus: "die", grund: "الكلمات المنتهية بـ-ei مؤنثة", beispiele: ["die Bäckerei", "die Polizei"] },
  { endungen: ["e"], genus: "die", grund: "الكلمات المنتهية بـ-e مؤنثة غالبًا", beispiele: ["die Tasche", "die Lampe"] },
  { endungen: ["chen", "lein"], genus: "das", grund: "الكلمات المنتهية بـ-chen أو -lein محايدة دائمًا", beispiele: ["das Mädchen", "das Brötchen"] },
  { endungen: ["ment"], genus: "das", grund: "الكلمات المنتهية بـ-ment محايدة غالبًا", beispiele: ["das Dokument", "das Medikament"] },
  { endungen: ["um"], genus: "das", grund: "الكلمات المنتهية بـ-um محايدة", beispiele: ["das Museum", "das Zentrum"] },
  { endungen: ["nis"], genus: "das", grund: "الكلمات المنتهية بـ-nis محايدة غالبًا", beispiele: ["das Ergebnis", "das Zeugnis"] },
  { endungen: ["ling"], genus: "der", grund: "الكلمات المنتهية بـ-ling مذكرة", beispiele: ["der Lehrling", "der Frühling"] },
  { endungen: ["ismus"], genus: "der", grund: "الكلمات المنتهية بـ-ismus مذكرة", beispiele: ["der Tourismus", "der Journalismus"] },
  { endungen: ["ist"], genus: "der", grund: "الكلمات المنتهية بـ-ist مذكرة", beispiele: ["der Tourist", "der Polizist"] },
  { endungen: ["ant"], genus: "der", grund: "الكلمات المنتهية بـ-ant مذكرة غالبًا", beispiele: ["der Praktikant", "der Elefant"] },
  { endungen: ["ent"], genus: "der", grund: "الكلمات المنتهية بـ-ent مذكرة غالبًا", beispiele: ["der Student", "der Patient"] },
  { endungen: ["or"], genus: "der", grund: "الكلمات المنتهية بـ-or مذكرة غالبًا", beispiele: ["der Motor", "der Doktor"] },
  { endungen: ["er"], genus: "der", grund: "أسماء المهن والأدوات المنتهية بـ-er مذكرة غالبًا", beispiele: ["der Lehrer", "der Computer"] },
];

function artikelErklaerung(wort: KursWortQuelle, falsche: string[]): {
  regel: string;
  regelListe?: string[];
  beispiel?: string;
  beispielAr?: string;
  falsch: string;
  falschListe?: string[];
} {
  const artikel = wort.artikel ?? "die";
  const klein = wort.wort.toLowerCase();
  const treffer = ENDUNG_REGELN.find((regel) => regel.genus === artikel && regel.endungen.some((endung) => klein.endsWith(endung)));
  const genus = GENUS_AR[artikel] ?? "مؤنث";
  // The German words go into their own element with dir=ltr on screen, so the
  // browser never reverses a list into «das و der و den».
  return {
    regel: treffer
      ? `${wort.wort} ${genus} لأن ${treffer.grund}، مثل`
      : `${wort.wort} ${genus}، ولا نهاية في الكلمة تدل عليه، فيُحفظ مع أداة التعريف.`,
    regelListe: treffer ? treffer.beispiele : undefined,
    beispiel: wort.beispiel,
    beispielAr: wort.beispielAr,
    falsch: `لا تصلح مع كلمة ${genus}:`,
    falschListe: falsche,
  };
}

function mischen<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    const j = Math.abs(h) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function artikelFrage(wort: KursWortQuelle): KursFrage | null {
  if (!wort.artikel || !ARTIKEL_AR[wort.artikel]) return null;
  const options = ["der", "die", "das", "den"];
  const correct = options.indexOf(wort.artikel);
  if (correct < 0) return null;
  return {
    q: `Welcher Artikel? — «${wort.wort}»`,
    qAr: `أي أداة تعريف تناسب «${wort.wort}»؟`,
    options,
    optionsAr: options.map((option) => ARTIKEL_AR[option]),
    correct,
    whyWrong: options.map(() => ""),
    erklaerung: artikelErklaerung(wort, options.filter((option) => option !== wort.artikel)),
    typ: "wort",
  };
}

function konjugationFrage(lektion: KursLektion, index: number): KursFrage | null {
  const verb = lektion.konjugation[index % Math.max(1, lektion.konjugation.length)];
  if (!verb) return null;
  const person = PERSONEN[(index * 3 + 1) % PERSONEN.length];
  const richtig = verb[person];
  const optionen = Array.from(new Set(PERSONEN.map((p) => verb[p])));
  if (optionen.length < 4) return null;
  const falsch = optionen.filter((form) => form !== richtig).slice(0, 3);
  const options = mischen([richtig, ...falsch], `${verb.verb}-${person}`);
  // Each option is one person's form, so the Arabic under it says whose form it
  // is. An empty line here reads as a broken translation button.
  const personenAr: Record<string, string> = { ich: "أنا", du: "أنت", er: "هو", wir: "نحن", ihr: "أنتم", sie: "هم" };
  const wer = (form: string) =>
    PERSONEN.filter((p) => verb[p] === form)
      .map((p) => personenAr[p] ?? p)
      .join(" / ");
  // Why this person takes this form: the ending alone, plus the stem change
  // when the verb has one (du nimmst, du fährst).
  const endung: Record<string, string> = { ich: "-e", du: "-st", er: "-t", wir: "-en", ihr: "-t", sie: "-en" };
  const stamm = verb.verb.replace(/^sich\s+/, "").replace(/en$/, "");
  const wechsel = stamm + (endung[person] ?? "") !== richtig;
  const regel =
    person === "wir" || person === "sie"
      ? `مع «${person}» يبقى الفعل على صيغة المصدر ${richtig}.`
      : `مع «${person}» يأخذ الفعل النهاية ${endung[person]}${wechsel ? "، ويتغيّر حرف العلة في الجذر" : ""}.`;
  return {
    q: `«${verb.verb}» mit «${person}» → ___`,
    qAr: `صيغة الفعل «${verb.verb}» مع الضمير «${person}».`,
    options,
    optionsAr: options.map((option) => `صيغة ${wer(option)}`),
    correct: options.indexOf(richtig),
    whyWrong: options.map(() => ""),
    erklaerung: {
      regel,
      falsch: `بقية الصيغ تخص أشخاصًا آخرين، فلا تصلح مع «${person}».`,
    },
    typ: "verb",
  };
}

// The article or pronoun that opens a German sentence keeps its capital only
// there; inside the sentence it is lower case, the way the word really appears.
const SATZ_START = new Set(["Die", "Der", "Das", "Den", "Dem", "Ein", "Eine", "Einen", "Ich", "Du", "Er", "Sie", "Es", "Wir", "Ihr", "Man", "Heute", "Gestern", "Morgen", "Aber", "Und", "Wenn", "Weil", "Dann", "Doch"]);

function satzFrage(satz: string, index: number, arabisch: string): KursFrage | null {
  const teile = satz.split(" ");
  if (teile.length < 4) return null;
  const richtig = satz;
  const falsch: string[] = [];
  // A scrambled sentence still reads as a sentence: the word that opens it takes
  // a capital, and the article or pronoun that only started the original line
  // goes back to lower case inside it.
  const ordnen = (worte: string[]) =>
    worte
      .map((wort, position) => (position > 0 && SATZ_START.has(wort) ? wort.toLowerCase() : wort))
      .map((wort, position) => (position === 0 && wort ? wort[0].toUpperCase() + wort.slice(1) : wort))
      .join(" ");
  for (let i = 1; i <= 6 && falsch.length < 3; i += 1) {
    const kandidat = ordnen(mischen(teile, `${satz}-${index}-${i}`));
    if (kandidat !== richtig && !falsch.includes(kandidat)) falsch.push(kandidat);
  }
  if (falsch.length < 3) return null;
  const options = mischen([richtig, ...falsch], `${satz}-${index}`);
  return {
    q: "Welche Reihenfolge ist richtig?",
    qAr: "أي ترتيب للكلمات صحيح؟",
    options,
    correct: options.indexOf(richtig),
    whyWrong: options.map(() => ""),
    erklaerung: {
      regel: "الفعل في الجملة الألمانية يأتي في المكان الثاني دائمًا.",
      falsch: "أي ترتيب آخر يخرج بالفعل من مكانه الثاني، فتصير الجملة خطأ.",
    },
    typ: "regel",
  };
}

export function zusatzFragen(lektion: KursLektion, woerter: KursWortQuelle[]): KursFrage[] {
  const out: KursFrage[] = [];

  for (const wort of woerter.slice(0, 6)) {
    const frage = artikelFrage(wort);
    if (frage) out.push(frage);
  }
  for (let i = 0; i < lektion.konjugation.length; i += 1) {
    const frage = konjugationFrage(lektion, i);
    if (frage) out.push(frage);
  }
  const beispiele = lektion.abschnitte.flatMap((abschnitt) => abschnitt.beispiele);
  for (const [index, satz] of beispiele.slice(0, 4).entries()) {
    const frage = satzFrage(satz.de, index, satz.ar);
    if (frage) out.push(frage);
  }
  return out;
}
