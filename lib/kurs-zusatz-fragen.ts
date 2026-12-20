// Extra practice questions built from a lesson's own material, so the lesson
// quiz can draw a different ten every attempt without asking about another
// lesson. Everything here comes from the lesson itself: its words, its
// conjugation table and its example sentences.

import type { KursFrage, KursLektion } from "./kurs";

export interface KursWortQuelle {
  wort: string;
  artikel?: string;
  plural?: string;
}

const PERSONEN = ["ich", "du", "er", "wir", "ihr", "sie"] as const;

const ARTIKEL_AR: Record<string, string> = {
  der: "مذكر",
  die: "مؤنث",
  das: "محايد",
  den: "مفعول به",
};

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
    options,
    optionsAr: options.map((option) => ARTIKEL_AR[option]),
    correct,
    whyWrong: options.map((option) =>
      option === wort.artikel
        ? ""
        : `«${option}» مش صح مع «${wort.wort}»: الصح ${wort.artikel}.`,
    ),
    typ: "wort",
  };
}

function pluralFrage(wort: KursWortQuelle, andere: string[]): KursFrage | null {
  if (!wort.plural) return null;
  const falsch = Array.from(new Set(andere.filter((form) => form && form !== wort.plural))).slice(0, 3);
  if (falsch.length < 3) return null;
  const options = mischen([wort.plural, ...falsch], wort.wort);
  return {
    q: `الجمع؟ — ${wort.artikel ? `${wort.artikel} ` : ""}${wort.wort} → ___`,
    options,
    optionsAr: options.map(() => ""),
    correct: options.indexOf(wort.plural),
    whyWrong: options.map((option) => (option === wort.plural ? "" : `الجمع الصح: ${wort.plural}.`)),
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
  const personenAr: Record<string, string> = { ich: "أنا", du: "انت", er: "هو", wir: "احنا", ihr: "انتم", sie: "هم" };
  const wer = (form: string) =>
    PERSONEN.filter((p) => verb[p] === form)
      .map((p) => personenAr[p] ?? p)
      .join(" / ");
  return {
    q: `«${verb.verb}» مع «${person}» → ___`,
    options,
    optionsAr: options.map((option) => `صيغة ${wer(option)}`),
    correct: options.indexOf(richtig),
    whyWrong: options.map((option) => (option === richtig ? "" : `الصح مع «${person}»: ${richtig}.`)),
    typ: "verb",
  };
}

function satzFrage(satz: string, index: number): KursFrage | null {
  const teile = satz.split(" ");
  if (teile.length < 4) return null;
  const richtig = satz;
  const falsch: string[] = [];
  for (let i = 1; i <= 6 && falsch.length < 3; i += 1) {
    const kandidat = mischen(teile, `${satz}-${index}-${i}`).join(" ");
    if (kandidat !== richtig && !falsch.includes(kandidat)) falsch.push(kandidat);
  }
  if (falsch.length < 3) return null;
  const options = mischen([richtig, ...falsch], `${satz}-${index}`);
  return {
    q: `أنهي ترتيب صح؟`,
    options,
    optionsAr: options.map(() => ""),
    correct: options.indexOf(richtig),
    whyWrong: options.map((option) => (option === richtig ? "" : `الترتيب الصح: ${richtig}`)),
    typ: "regel",
  };
}

export function zusatzFragen(lektion: KursLektion, woerter: KursWortQuelle[]): KursFrage[] {
  const out: KursFrage[] = [];
  const plurale = woerter.map((wort) => wort.plural ?? "").filter(Boolean);

  for (const wort of woerter.slice(0, 6)) {
    const frage = artikelFrage(wort);
    if (frage) out.push(frage);
  }
  for (const wort of woerter.slice(0, 4)) {
    const frage = pluralFrage(wort, plurale.filter((form) => form !== wort.plural));
    if (frage) out.push(frage);
  }
  for (let i = 0; i < lektion.konjugation.length; i += 1) {
    const frage = konjugationFrage(lektion, i);
    if (frage) out.push(frage);
  }
  const beispiele = lektion.abschnitte.flatMap((abschnitt) => abschnitt.beispiele.map((b) => b.de));
  for (const [index, satz] of beispiele.slice(0, 4).entries()) {
    const frage = satzFrage(satz, index);
    if (frage) out.push(frage);
  }
  return out;
}
