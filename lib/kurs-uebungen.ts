// A lesson is words, a dialogue, rules and verb forms, so it is practised the
// same way: each part of the lesson gets its own bank of questions, built from
// the lesson itself instead of written by hand once and reused. A chapter of 178
// words no longer ends in the same ten questions every time: the words alone
// carry a question each, the rules carry one per example, the conjugation table
// carries one per person, and the general exercise at the end draws from all of
// them except the dialogue, which has its own step.
//
// Everything here is derived from material the lesson already teaches: the word
// cards (with their Arabic meaning and their own example), the dialogue lines
// with their translation, the rule examples and the conjugation table. Nothing
// is invented, so a question can never disagree with the lesson.

import type { KursFrage, KursLektion } from "./kurs";
import { BEISPIELE_EXTRA } from "./kurs-beispiele-extra";

export interface KursWortKarte {
  wort: string;
  artikel?: string;
  plural?: string;
  arabisch?: string;
  beispiel?: string;
  beispielAr?: string;
}

export interface KursUebungen {
  /** One or more questions per core word: article, meaning, and one more. */
  wortschatz: KursFrage[];
  /** What a line says and what answers it. Kept out of the general exercise. */
  dialog: KursFrage[];
  /** Word order and the article a sentence needs. */
  grammatik: KursFrage[];
  /** Every verb of the lesson with every person. */
  konjugation: KursFrage[];
}

const PERSONEN = ["ich", "du", "er", "wir", "ihr", "sie"] as const;

const PERSONEN_AR: Record<string, string> = {
  ich: "أنا",
  du: "أنت",
  er: "هو",
  wir: "نحن",
  ihr: "أنتم",
  sie: "هم",
};

const ENDUNG: Record<string, string> = { ich: "-e", du: "-st", er: "-t", wir: "-en", ihr: "-t", sie: "-en" };
// The same endings without the dash, for building the form itself.
const ENDUNG_OHNE: Record<string, string> = { ich: "e", du: "st", er: "t", wir: "en", ihr: "t", sie: "en" };

const ARTIKEL_AR: Record<string, string> = {
  der: "مذكر",
  die: "مؤنث",
  das: "محايد",
  den: "مفعول به",
};

const GENUS_AR: Record<string, string> = { der: "مذكر", die: "مؤنث", das: "محايد" };

// A stem rule is only used when it agrees with the word in front of it, so the
// line under the answer never explains a gender the word does not have.
const ENDUNG_REGELN: { endungen: string[]; genus: "der" | "die" | "das"; grund: string; beispiele: string[] }[] = [
  { endungen: ["ung"], genus: "die", grund: "الكلمات المنتهية بـ-ung مؤنثة دائمًا", beispiele: ["die Wohnung", "die Zeitung"] },
  { endungen: ["heit"], genus: "die", grund: "الكلمات المنتهية بـ-heit مؤنثة دائمًا", beispiele: ["die Freiheit", "die Gesundheit"] },
  { endungen: ["keit"], genus: "die", grund: "الكلمات المنتهية بـ-keit مؤنثة دائمًا", beispiele: ["die Möglichkeit", "die Schwierigkeit"] },
  { endungen: ["schaft"], genus: "die", grund: "الكلمات المنتهية بـ-schaft مؤنثة دائمًا", beispiele: ["die Mannschaft", "die Freundschaft"] },
  { endungen: ["tion"], genus: "die", grund: "الكلمات المنتهية بـ-tion مؤنثة دائمًا", beispiele: ["die Information", "die Station"] },
  { endungen: ["tät"], genus: "die", grund: "الكلمات المنتهية بـ-tät مؤنثة دائمًا", beispiele: ["die Universität", "die Qualität"] },
  { endungen: ["chen", "lein"], genus: "das", grund: "الكلمات المنتهية بـ-chen أو -lein محايدة دائمًا", beispiele: ["das Mädchen", "das Brötchen"] },
  { endungen: ["ment"], genus: "das", grund: "الكلمات المنتهية بـ-ment محايدة غالبًا", beispiele: ["das Dokument", "das Medikament"] },
  { endungen: ["um"], genus: "das", grund: "الكلمات المنتهية بـ-um محايدة", beispiele: ["das Museum", "das Zentrum"] },
  { endungen: ["nis"], genus: "das", grund: "الكلمات المنتهية بـ-nis محايدة غالبًا", beispiele: ["das Ergebnis", "das Zeugnis"] },
  { endungen: ["ling"], genus: "der", grund: "الكلمات المنتهية بـ-ling مذكرة", beispiele: ["der Lehrling", "der Frühling"] },
  { endungen: ["ist"], genus: "der", grund: "الكلمات المنتهية بـ-ist مذكرة", beispiele: ["der Tourist", "der Polizist"] },
  { endungen: ["er"], genus: "der", grund: "أسماء المهن والأدوات المنتهية بـ-er مذكرة غالبًا", beispiele: ["der Lehrer", "der Computer"] },
];

/** A stable hash, so the same lesson always builds the same questions. */
function h32(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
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

/** Three wrong options that are really wrong, in a new order every time. */
function baueOptionen(richtig: string, kandidaten: string[], seed: string): { options: string[]; correct: number } | null {
  const falsch: string[] = [];
  for (const kandidat of kandidaten) {
    if (falsch.length === 3) break;
    if (!kandidat || kandidat === richtig || falsch.includes(kandidat)) continue;
    falsch.push(kandidat);
  }
  if (falsch.length < 3) return null;
  const options = mischen([richtig, ...falsch], seed);
  return { options, correct: options.indexOf(richtig) };
}

/** A rule example can start on a lower-case verb form; as a sentence of its own
 *  it takes a capital, the way the book prints it. */
function gross(text: string): string {
  return text ? text[0].toUpperCase() + text.slice(1) : text;
}

function leer(count: number): string[] {
  return Array.from({ length: count }, () => "");
}

function artikelErklaerung(wort: KursWortKarte): NonNullable<KursFrage["erklaerung"]> {
  const artikel = wort.artikel ?? "die";
  const klein = wort.wort.toLowerCase();
  const treffer = ENDUNG_REGELN.find((regel) => regel.genus === artikel && regel.endungen.some((endung) => klein.endsWith(endung)));
  const genus = GENUS_AR[artikel] ?? "مؤنث";
  return {
    regel: treffer
      ? `${wort.wort} ${genus} لأن ${treffer.grund}، مثل`
      : `${wort.wort} ${genus}، ولا نهاية في الكلمة تدل عليه، فيُحفظ مع أداة التعريف.`,
    regelListe: treffer ? treffer.beispiele : undefined,
    beispiel: wort.beispiel,
    beispielAr: wort.beispielAr,
    falsch: "الأدوات الأخرى لا تصلح مع هذا الاسم.",
  };
}

function artikelFrage(wort: KursWortKarte): KursFrage | null {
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
    whyWrong: leer(4),
    erklaerung: artikelErklaerung(wort),
    typ: "wort",
  };
}

function bedeutungFrage(wort: KursWortKarte, andere: KursWortKarte[], seed: string): KursFrage | null {
  if (!wort.arabisch) return null;
  const gebaut = baueOptionen(
    wort.arabisch,
    mischen(andere, seed).map((item) => item.arabisch ?? ""),
    seed,
  );
  if (!gebaut) return null;
  return {
    q: `Was bedeutet «${wort.wort}»?`,
    qAr: `ما معنى هذه الكلمة؟`,
    options: gebaut.options,
    correct: gebaut.correct,
    whyWrong: leer(4),
    erklaerung: {
      regel: `«${wort.wort}» تعني «${wort.arabisch}».`,
      beispiel: wort.beispiel,
      beispielAr: wort.beispielAr,
      falsch: "بقية الاختيارات معاني كلمات أخرى من الدرس.",
    },
    typ: "wort",
  };
}

function rueckFrage(wort: KursWortKarte, andere: KursWortKarte[], seed: string): KursFrage | null {
  if (!wort.arabisch) return null;
  // Two words that share one Arabic meaning would make the question answerable
  // twice, so it is only asked when the meaning belongs to a single word.
  if (andere.some((item) => item.arabisch && item.arabisch === wort.arabisch)) return null;
  const gebaut = baueOptionen(
    wort.wort,
    mischen(andere, seed).map((item) => item.wort),
    seed,
  );
  if (!gebaut) return null;
  return {
    // The Arabic sits inside a German line: an isolate keeps the closing quote
    // and the question mark on the German side of it.
    q: `Welches deutsche Wort bedeutet «\u2067${wort.arabisch}\u2069»?`,
    qAr: `أي كلمة ألمانية تحمل هذا المعنى؟`,
    options: gebaut.options,
    correct: gebaut.correct,
    whyWrong: leer(4),
    erklaerung: {
      regel: `الكلمة التي تعني «${wort.arabisch}» هي ${wort.artikel ? `${wort.artikel} ` : ""}${wort.wort}.`,
      beispiel: wort.beispiel,
      beispielAr: wort.beispielAr,
      falsch: "بقية الكلمات لها معانٍ أخرى في هذا الدرس.",
    },
    typ: "wort",
  };
}

function pluralFrage(wort: KursWortKarte, andere: KursWortKarte[], seed: string): KursFrage | null {
  const plural = (wort.plural ?? "").trim();
  if (!plural || plural === "-") return null;
  const artikel = wort.artikel ?? "die";
  const richtig = `die ${plural}`;
  const kandidaten = mischen(andere, seed)
    .filter((item) => item.plural && item.plural !== "-" && item.plural !== plural)
    .map((item) => `die ${item.plural}`);
  const gebaut = baueOptionen(richtig, kandidaten, seed);
  if (!gebaut) return null;
  return {
    q: `Wie lautet der Plural von «${wort.wort}»?`,
    qAr: `ما جمع هذه الكلمة؟`,
    options: gebaut.options,
    correct: gebaut.correct,
    whyWrong: leer(4),
    erklaerung: {
      regel: `جمع ${artikel} ${wort.wort} هو die ${plural}.`,
      falsch: "بقية الصيغ جمع كلمات أخرى من الدرس.",
    },
    typ: "wort",
  };
}

function satzBedeutungFrage(wort: KursWortKarte, andere: KursWortKarte[], seed: string): KursFrage | null {
  if (!wort.beispiel || !wort.beispielAr) return null;
  const kandidaten = mischen(andere, seed)
    .map((item) => item.beispielAr ?? "")
    .filter((satz) => satz !== wort.beispielAr);
  const gebaut = baueOptionen(wort.beispielAr, kandidaten, seed);
  if (!gebaut) return null;
  return {
    q: `Was bedeutet dieser Satz? — «${gross(wort.beispiel)}»`,
    qAr: "ما معنى الجملة؟",
    options: gebaut.options,
    correct: gebaut.correct,
    whyWrong: leer(4),
    erklaerung: {
      regel: `الجملة تعني: ${wort.beispielAr}`,
      beispiel: wort.beispiel,
      falsch: "بقية الجمل ترجمة جمل أخرى من الدرس.",
    },
    typ: "wort",
  };
}

// A sentence put back together from its words: the punctuation stays at the end
// of the sentence, where a learner expects it, so the wrong orders read as wrong
// orders and not as broken text.
const SATZ_START = new Set(["Die", "Der", "Das", "Den", "Dem", "Ein", "Eine", "Einen", "Ich", "Du", "Er", "Es", "Wir", "Ihr", "Man", "Heute", "Gestern", "Morgen", "Aber", "Und", "Wenn", "Weil", "Dann", "Doch"]);
// «Sie» keeps its capital inside a sentence: it is the polite address, and a
// lower-case «sie» in the middle of a wrong order would read as a typo.
const BLEIBT_GROSS = new Set(["Sie", "Ihr", "Ihnen", "Ihre", "Ihren", "Ihrem"]);

function ordnungFrage(satz: string, arabisch: string | undefined, seed: string): KursFrage | null {
  const schluss = (satz.match(/[.!?]+$/) ?? [""])[0];
  const teile = satz
    .replace(/[.!?]+$/, "")
    .split(" ")
    .map((wort) => wort.replace(/[,;:]+$/, ""))
    .filter(Boolean);
  if (teile.length < 4 || teile.length > 12) return null;

  const ordnen = (worte: string[]) =>
    worte
      .map((wort, position) =>
        position > 0 && SATZ_START.has(wort) && !BLEIBT_GROSS.has(wort) ? wort.toLowerCase() : wort,
      )
      .map((wort, position) => (position === 0 && wort ? wort[0].toUpperCase() + wort.slice(1) : wort))
      .join(" ") + schluss;
  const richtig = ordnen(teile);
  const falsch: string[] = [];
  for (let i = 1; i <= 8 && falsch.length < 3; i += 1) {
    const kandidat = ordnen(mischen(teile, `${satz}-${i}`));
    if (kandidat !== richtig && !falsch.includes(kandidat)) falsch.push(kandidat);
  }
  if (falsch.length < 3) return null;
  const options = mischen([richtig, ...falsch], seed);
  // The words are shown in a fixed mixed order that is never the right one, so
  // the learner reads what to arrange and every question keeps its own title.
  let aufgabe = mischen(teile, `${seed}-aufgabe`).join(" · ");
  if (aufgabe === teile.join(" · ")) aufgabe = [...teile].reverse().join(" · ");
  return {
    q: `Ordne die Wörter: ${aufgabe}`,
    qAr: "رتّب الكلمات لتكوين جملة صحيحة.",
    options,
    correct: options.indexOf(richtig),
    whyWrong: leer(4),
    erklaerung: {
      regel: "الفعل في الجملة الألمانية يأتي في المكان الثاني دائمًا.",
      beispiel: richtig,
      beispielAr: arabisch,
      falsch: "أي ترتيب آخر يخرج بالفعل من مكانه الثاني، فتصير الجملة خطأ.",
    },
    typ: "ordnung",
  };
}

// The article a sentence needs: the gap asks for the form the case demands, so
// the answer is the grammar of the line, not a guess at its meaning.
function kasusFrage(satz: string, seed: string): KursFrage | null {
  const teile = satz.split(" ");
  const stellen = teile
    .map((wort, index) => ({ wort: wort.replace(/[.,!?;:]$/, ""), index }))
    .filter((stelle) => ["der", "die", "das", "den"].includes(stelle.wort))
    // only in front of a noun: a «der» that opens a relative clause is not an article
    .filter((stelle) => /^[A-ZÄÖÜ]/.test(teile[stelle.index + 1] ?? ""));
  if (stellen.length === 0) return null;
  const stelle = stellen[0];
  const richtig = stelle.wort;
  const options = ["der", "die", "das", "den"];
  const luecke = teile.map((wort, index) => (index === stelle.index ? wort.replace(stelle.wort, "____") : wort)).join(" ");
  return {
    q: `Welcher Artikel fehlt? — «${luecke}»`,
    qAr: "أي أداة تعريف يكمل الفراغ؟",
    options,
    optionsAr: options.map((option) => ARTIKEL_AR[option]),
    correct: options.indexOf(richtig),
    whyWrong: leer(4),
    erklaerung: {
      regel: `الصيغة الصحيحة هنا ${richtig}، وهي الأداة التي يطلبها موضع الاسم في الجملة.`,
      beispiel: satz,
      falsch: "بقية الأدوات لا تناسب حالة الاسم في هذا الموضع.",
    },
    typ: "luecke",
  };
}

// What a rule example says, in Arabic: a learner who cannot yet build the
// sentence can still show that the rule made sense to him.
function beispielBedeutungFrage(satz: string, arabisch: string, andere: string[], seed: string): KursFrage | null {
  if (!satz || !arabisch) return null;
  const gebaut = baueOptionen(
    arabisch,
    mischen(andere.filter((item) => item !== arabisch), seed),
    seed,
  );
  if (!gebaut) return null;
  return {
    q: `Was bedeutet dieser Satz? — «${gross(satz)}»`,
    qAr: "ما معنى الجملة؟",
    options: gebaut.options,
    correct: gebaut.correct,
    whyWrong: leer(4),
    erklaerung: {
      regel: `الجملة تعني: ${arabisch}`,
      beispiel: satz,
      falsch: "بقية الجمل ترجمة أمثلة أخرى من شرح الدرس.",
    },
    typ: "regel",
  };
}

const TRENNBAR = ["auseinander", "zurück", "zusammen", "herunter", "hinunter", "an", "auf", "aus", "ein", "mit", "zu", "ab", "bei", "nach", "vor", "weg", "her", "hin", "los", "fest", "frei", "teil", "statt", "wieder", "kennen"];

function konjugationFragen(lektion: KursLektion): KursFrage[] {
  const out: KursFrage[] = [];
  for (const verb of lektion.konjugation) {
    const formen = Array.from(new Set(PERSONEN.map((person) => verb[person]).filter(Boolean)));
    if (formen.length < 4) continue;
    for (const person of PERSONEN) {
      const richtig = verb[person];
      if (!richtig) continue;
      const seed = `${verb.verb}-${person}`;
      const gebaut = baueOptionen(
        richtig,
        mischen(formen.filter((form) => form !== richtig), seed),
        seed,
      );
      if (!gebaut) continue;
      // A separable verb sends its first part to the end of the sentence, and
      // that is what the learner sees in the answer: «rufe an», not «anrufe».
      const basis = verb.verb.replace(/^sich\s+/, "");
      const trenner = TRENNBAR.find((teil) => basis.startsWith(teil) && richtig.endsWith(` ${teil}`));
      const ohneTeil = trenner ? richtig.slice(0, -(trenner.length + 1)) : richtig;
      const stamm = (trenner ? basis.slice(trenner.length) : basis).replace(/en$/, "");
      const wechsel = stamm + (ENDUNG_OHNE[person] ?? "") !== ohneTeil;
      // A form that belongs to one person only can be asked from the other
      // side: «fährst» is du, and nothing else.
      const besitzer = PERSONEN.filter((p) => verb[p] === richtig);
      if (besitzer.length === 1) {
        const wer = baueOptionen(
          person,
          mischen(PERSONEN.filter((p) => p !== person), `${seed}-w`),
          `${seed}-w`,
        );
        if (wer) {
          out.push({
            q: `«${richtig}» — welche Person?`,
            qAr: `أي ضمير يأخذ هذه الصيغة من الفعل «${verb.verb}»؟`,
            options: wer.options,
            optionsAr: wer.options.map((option) => PERSONEN_AR[option] ?? option),
            correct: wer.correct,
            whyWrong: leer(4),
            erklaerung: {
              regel: `الصيغة «${richtig}» تخص «${person}» وحدها مع الفعل «${verb.verb}».`,
              falsch: "بقية الضمائر لها صيغ أخرى في نفس الجدول.",
            },
            typ: "verb",
          });
        }
      }
      out.push({
        q: `«${verb.verb}» mit «${person}» → ____`,
        qAr: `صيغة الفعل «${verb.verb}» مع الضمير «${person}».`,
        options: gebaut.options,
        optionsAr: gebaut.options.map(
          (option) => `صيغة ${PERSONEN.filter((p) => verb[p] === option).map((p) => PERSONEN_AR[p] ?? p).join(" / ")}`,
        ),
        correct: gebaut.correct,
        whyWrong: leer(4),
        erklaerung: {
          regel:
            person === "wir" || person === "sie"
              ? `مع «${person}» يبقى الفعل على صيغة المصدر ${richtig}.`
              : `مع «${person}» يأخذ الفعل النهاية ${ENDUNG[person]}${wechsel ? "، ويتغيّر حرف العلة في الجذر" : ""}${
                  trenner ? `، وينفصل المقطع «${trenner}» ويأتي في آخر الجملة` : ""
                }.`,
          falsch: `بقية الصيغ تخص أشخاصًا آخرين، فلا تصلح مع «${person}».`,
        },
        typ: "verb",
      });
    }
  }
  return out;
}

function dialogFragen(lektion: KursLektion): KursFrage[] {
  const out: KursFrage[] = [];
  const teile = lektion.dialoge ?? [{ titelDe: lektion.titelDe, titelAr: lektion.titelAr, bild: "", zeilen: lektion.dialog ?? [] }];
  for (const [teilIndex, teil] of teile.entries()) {
    const zeilen = teil.zeilen;
    if (zeilen.length < 3) continue;
    const alleAr = Array.from(new Set(zeilen.map((zeile) => zeile.ar).filter(Boolean)));
    const alleDe = Array.from(new Set(zeilen.map((zeile) => zeile.de).filter(Boolean)));
    // Every line is asked, in both directions: what it says, which German line
    // says it, and what answers it. A short dialogue then still carries enough
    // questions for a drill of its own.
    zeilen.forEach((zeile, index) => {
      const seed = `${lektion.id}-d${teilIndex}-${index}`;
      const gebaut = baueOptionen(
        zeile.ar,
        mischen(alleAr.filter((satz) => satz !== zeile.ar), seed),
        seed,
      );
      if (gebaut) {
        out.push({
          q: `«${gross(zeile.de)}» — Was bedeutet diese Zeile?`,
          qAr: "ما معنى هذه الجملة من الحوار؟",
          options: gebaut.options,
          correct: gebaut.correct,
          whyWrong: leer(4),
          erklaerung: {
            regel: `الجملة تعني: ${zeile.ar}`,
            beispiel: zeile.de,
            falsch: "بقية الاختيارات ترجمة جمل أخرى من الحوار نفسه.",
          },
          typ: "dialog",
        });
      }
      const gebautDe = baueOptionen(
        zeile.de,
        mischen(alleDe.filter((satz) => satz !== zeile.de), seed),
        `${seed}-de`,
      );
      if (gebautDe) {
        out.push({
          q: `Welche Zeile im Dialog bedeutet «\u2067${zeile.ar}\u2069»?`,
          qAr: "أي جملة في الحوار تحمل هذا المعنى؟",
          options: gebautDe.options,
          correct: gebautDe.correct,
          whyWrong: leer(4),
          erklaerung: {
            regel: `الجملة الألمانية هي: «${zeile.de}»`,
            falsch: "بقية الجمل أسطر أخرى من الحوار نفسه.",
          },
          typ: "dialog",
        });
      }
      const naechste = zeilen[index + 1];
      if (naechste && naechste.speaker !== zeile.speaker) {
        const antworten = Array.from(new Set(zeilen.filter((z) => z.speaker === naechste.speaker).map((z) => z.de)));
        const gebaut2 = baueOptionen(
          naechste.de,
          mischen(antworten.filter((satz) => satz !== naechste.de), seed),
          `${seed}-a`,
        );
        if (gebaut2) {
          out.push({
            q: `«${gross(zeile.de)}» — Was antwortet die andere Person im Dialog?`,
            qAr: "أي جملة ردّت بها الشخصية الأخرى في الحوار؟",
            options: gebaut2.options,
            correct: gebaut2.correct,
            whyWrong: leer(4),
            erklaerung: {
              regel: `الرد في الحوار: «${naechste.de}» — ${naechste.ar}`,
              falsch: "بقية الاختيارات ردود أخرى في الحوار نفسه، فلا تأتي بعد هذه الجملة.",
            },
            typ: "dialog",
          });
        }
      }
    });
  }
  return out;
}

function entdopple(fragen: KursFrage[]): KursFrage[] {
  const gesehen = new Set<string>();
  const out: KursFrage[] = [];
  for (const frage of fragen) {
    const schluessel = frage.q.trim().toLowerCase();
    if (gesehen.has(schluessel)) continue;
    gesehen.add(schluessel);
    out.push(frage);
  }
  return out;
}

/** The four banks a chapter practises with, all built from the chapter itself. */
export function uebungenFuer(lektion: KursLektion, woerter: KursWortKarte[]): KursUebungen {
  const wortschatz: KursFrage[] = [];
  const eindeutig = woerter.filter((wort) => wort.wort && wort.arabisch);
  eindeutig.forEach((wort, index) => {
    const andere = eindeutig.filter((item) => item.wort !== wort.wort);
    const seed = `${lektion.id}-w-${wort.wort}-${index}`;
    const artikel = artikelFrage(wort);
    if (artikel) wortschatz.push(artikel);
    const bedeutung = bedeutungFrage(wort, andere, `${seed}-b`);
    if (bedeutung) wortschatz.push(bedeutung);
    // The third question changes with the word, so a lesson is not made of one
    // template repeated: a plural where the word has one, a sentence meaning
    // where it has an example, and the way back from Arabic where neither fits.
    const dritte = h32(seed) % 3;
    const extra =
      (dritte === 0 ? pluralFrage(wort, andere, `${seed}-p`) : null) ??
      (dritte === 1 ? satzBedeutungFrage(wort, andere, `${seed}-s`) : null) ??
      (dritte === 2 ? rueckFrage(wort, andere, `${seed}-r`) : null) ??
      pluralFrage(wort, andere, `${seed}-p2`) ??
      satzBedeutungFrage(wort, andere, `${seed}-s2`) ??
      rueckFrage(wort, andere, `${seed}-r2`);
    if (extra) wortschatz.push(extra);
  });

  // The examples the lesson shows are the ones the page prints, including the
  // extra sentence the rule carries, so a question never asks about a line the
  // learner cannot find under the rule.
  const zusatzBeispiele = BEISPIELE_EXTRA[lektion.id] ?? {};
  const alleBeispiele = lektion.abschnitte.flatMap((abschnitt, abschnittIndex) => [
    ...abschnitt.beispiele,
    ...(zusatzBeispiele[abschnittIndex] ?? []),
  ]);
  const alleAr = alleBeispiele.map((beispiel) => beispiel.ar).filter(Boolean);
  const grammatik: KursFrage[] = [];
  alleBeispiele.forEach((beispiel, index) => {
    const seed = `${lektion.id}-g-${index}`;
    const ordnung = ordnungFrage(beispiel.de, beispiel.ar, seed);
    if (ordnung) grammatik.push(ordnung);
    const kasus = kasusFrage(beispiel.de, `${seed}-k`);
    if (kasus) grammatik.push(kasus);
    const bedeutung = beispielBedeutungFrage(beispiel.de, beispiel.ar, alleAr, `${seed}-b`);
    if (bedeutung) grammatik.push(bedeutung);
  });

  const wortschatzFinal = entdopple(wortschatz);
  // A rule example can be the same sentence a word card carries, so a question
  // about it is asked once, in the words, and never again among the rules.
  const wortschatzFragen = new Set(wortschatzFinal.map((frage) => frage.q.trim().toLowerCase()));
  return {
    wortschatz: wortschatzFinal,
    dialog: entdopple(dialogFragen(lektion)),
    grammatik: entdopple(grammatik).filter((frage) => !wortschatzFragen.has(frage.q.trim().toLowerCase())),
    konjugation: entdopple(konjugationFragen(lektion)),
  };
}
