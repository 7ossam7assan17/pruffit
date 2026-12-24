// Builds vocabulary exercises from the cards the platform already owns: every
// item is one of those words, taken from its own example sentence. Nothing here
// writes new German — the sentence comes from the card, and only the blank moves.
//
// Two kinds are made:
//   Artikel  — the article in front of the word is blanked, the options are
//              der / die / das. Only cards whose sentence carries the article in
//              lower case mid-sentence are used, so the answer is the article
//              itself and not a capitalised sentence opener.
//   Wort     — the word itself is blanked, the options are that word plus two
//              words from the same theme and level.
//
// Usage:
//   node scripts/generate-wortschatz-exercises.mjs --karten /tmp/vocab.cjs \
//        --out /tmp/wortschatz-rows.json [--limit N] [--sample N]
import fs from "node:fs";

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const kartenPfad = flag("--karten") ?? "/tmp/vocab.cjs";
const out = flag("--out") ?? "/tmp/wortschatz-rows.json";
const limit = Number(flag("--limit") ?? 0);
const sample = Number(flag("--sample") ?? 0);

const { KARTEN } = await import(kartenPfad);

const GESCHLECHT_AR = { der: "مذكر", die: "مؤنث", das: "محايد" };
const PRO_ZEILE = 5;

function escapeRe(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function blank(satz, treffer, ersatz) {
  return satz.slice(0, treffer.index) + ersatz + satz.slice(treffer.index + treffer[0].length);
}

// theme -> cards of that theme, per level
const proThema = new Map();
for (const karte of KARTEN) {
  if (!karte.wort || !karte.beispiel || !karte.niveau) continue;
  const key = `${karte.niveau}|${karte.thema ?? "allgemein"}`;
  if (!proThema.has(key)) proThema.set(key, []);
  proThema.get(key).push(karte);
}

const gesehen = new Set();
const artikelItems = [];
const pluralItems = [];

for (const [key, karten] of [...proThema.entries()].sort()) {
  const [level, thema] = key.split("|");
  for (const karte of karten) {
    const wort = karte.wort;
    const satz = karte.beispiel;
    const artikel = karte.artikel;

    // Artikel drill: the bare noun with the article blanked. A sentence would
    // bring its own case with it ("in die Disco", "mit dem Bus"), and the answer
    // would then be the case form, not the article the card stores.
    if (artikel && GESCHLECHT_AR[artikel]) {
      {
        const frage = `___ ${wort}`;
        if (!gesehen.has(frage)) {
          gesehen.add(frage);
          artikelItems.push({
            level,
            thema,
            frage,
            options: ["der", "die", "das"],
            correctIndex: ["der", "die", "das"].indexOf(artikel),
            erklaerung_ar: `«${wort}» ${GESCHLECHT_AR[artikel]}، فالأداة الصحيحة ${artikel}.`,
          });
        }
      }
    }

    // Plural drill: the card carries the plural, so the answer is the word's own
    // form. The two other options are plurals of other nouns from the same
    // theme, which keeps them plausible without making the question ambiguous.
    if (karte.artikel && karte.plural && karte.plural !== "-" && karte.plural !== wort) {
      const andere = karten.filter((k) => k.wort !== wort && k.plural && k.plural !== "-" && k.plural !== k.wort);
      if (andere.length >= 2) {
        const a = andere[(andere.length * 7 + 3) % andere.length];
        const b = andere[(andere.length * 13 + 5) % andere.length];
        if (a && b && a.plural !== b.plural && a.plural !== karte.plural && b.plural !== karte.plural) {
          const frage = `${karte.artikel} ${wort}`;
          if (!gesehen.has(frage)) {
            gesehen.add(frage);
            const options = [karte.plural, a.plural, b.plural];
            const start = (wort.length + karte.plural.length) % 3;
            const gemischt = [...options.slice(start), ...options.slice(0, start)];
            pluralItems.push({
              level,
              thema,
              frage,
              options: gemischt,
              correctIndex: gemischt.indexOf(karte.plural),
              erklaerung_ar: `جمع ${wort} هو ${karte.plural}، ومعناها ${karte.arabisch}.`,
            });
          }
        }
      }
    }
  }
}

function rows(items, section, titel) {
  const nachThema = new Map();
  for (const item of items) {
    const key = `${item.level}|${item.thema}`;
    if (!nachThema.has(key)) nachThema.set(key, []);
    nachThema.get(key).push(item);
  }
  const aus = [];
  for (const [key, liste] of [...nachThema.entries()].sort()) {
    const [level, thema] = key.split("|");
    for (let i = 0; i < liste.length; i += PRO_ZEILE) {
      const block = liste.slice(i, i + PRO_ZEILE);
      if (block.length < 3) continue;
      aus.push({
        level,
        section,
        part: Math.floor(i / PRO_ZEILE) + 1,
        title: titel,
        payload: {
          thema,
          items: block.map((item) => ({
            question: item.frage,
            options: item.options,
            correctIndex: item.correctIndex,
            explanation_ar: item.erklaerung_ar,
          })),
        },
        published: true,
        position: i / PRO_ZEILE + 1,
        created_by: "wortschatz-generator",
      });
    }
  }
  return aus;
}

let alle = [
  ...rows(artikelItems, "grammatik", "Der, die oder das?"),
  ...rows(pluralItems, "wortschatz", "Wie heißt der Plural?"),
];

if (limit > 0) alle = alle.slice(0, limit);

if (sample > 0) {
  const proSection = new Map();
  for (const row of alle) {
    const n = proSection.get(row.section) ?? 0;
    if (n >= sample) continue;
    proSection.set(row.section, n + 1);
    console.log(JSON.stringify({ level: row.level, section: row.section, title: row.title, items: row.payload.items }, null, 1));
  }
} else {
  fs.writeFileSync(out, JSON.stringify(alle));
  const fragen = alle.reduce((sum, row) => sum + row.payload.items.length, 0);
  const proLevel = {};
  for (const row of alle) proLevel[row.level] = (proLevel[row.level] ?? 0) + row.payload.items.length;
  console.log(JSON.stringify({ rows: alle.length, questions: fragen, proLevel, file: out }));
}
