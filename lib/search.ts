// One search over what the platform actually holds: the lessons, the word
// cards, the grammar map, and the reading and listening texts. It runs on the
// server against the same data the pages render, so a hit always opens the
// thing it names.

import { KNOTEN } from "./grammatik";
import { KURS_LEKTIONEN } from "./kurs";
import { ALL_WORTBILDER } from "./wortbilder-data";
import { wordSlug } from "./word-slug";
import { READING_TESTS } from "./lesen-data";
import { PRACTICE_TEXTS } from "./hoeren-data";

export type HitKind = "lektion" | "wort" | "regel" | "lesen" | "hoeren";

export interface Hit {
  kind: HitKind;
  title: string;
  sub: string;
  href: string;
}

export const KIND_LABEL: Record<HitKind, string> = {
  lektion: "درس",
  wort: "كلمة",
  regel: "قاعدة",
  lesen: "قراءة",
  hoeren: "استماع",
};

// Arabic is typed with and without hamza, with a ta marbuta or a ha, and often
// without its short vowels. German gets its umlauts folded the same way, so
// "ubung" finds "Übung" and "مسطره" finds "مسطرة".
function fold(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[äàâ]/g, "a")
    .replace(/[öô]/g, "o")
    .replace(/[üû]/g, "u")
    .replace(/ß/g, "ss")
    .replace(/\s+/g, " ")
    .trim();
}

interface Entry extends Hit {
  haystack: string;
  head: string;
}

let index: Entry[] | null = null;

function buildIndex(): Entry[] {
  const entries: Entry[] = [];

  for (const lektion of KURS_LEKTIONEN) {
    const level = lektion.id.slice(0, 2).toUpperCase();
    entries.push({
      kind: "lektion",
      title: lektion.titelAr,
      sub: `درس ${level} · ${lektion.titelDe}`,
      href: `/kurs/${lektion.slug}`,
      head: fold(`${lektion.titelAr} ${lektion.titelDe}`),
      haystack: fold(`${lektion.titelAr} ${lektion.titelDe} ${lektion.kern.join(" ")}`),
    });
  }

  for (const wort of ALL_WORTBILDER) {
    const de = `${wort.artikel ? `${wort.artikel} ` : ""}${wort.wort}`;
    entries.push({
      kind: "wort",
      title: de,
      sub: `${wort.arabisch} · ${wort.niveau}`,
      href: `/wort/${wordSlug(wort.wort)}`,
      head: fold(`${wort.wort} ${wort.arabisch}`),
      haystack: fold(`${wort.wort} ${wort.arabisch} ${de}`),
    });
  }

  for (const knoten of KNOTEN) {
    entries.push({
      kind: "regel",
      title: knoten.labelAr,
      sub: `قاعدة ${knoten.labelDe}`,
      href: `/grammatik?knoten=${knoten.id}`,
      head: fold(`${knoten.labelAr} ${knoten.labelDe}`),
      haystack: fold(`${knoten.labelAr} ${knoten.labelDe} ${knoten.kurz_ar}`),
    });
  }

  for (const test of READING_TESTS) {
    entries.push({
      kind: "lesen",
      title: test.title,
      sub: `نص قراءة · ${test.level}`,
      href: `/lesen#${test.id}`,
      head: fold(test.title),
      haystack: fold(test.title),
    });
  }

  for (const text of PRACTICE_TEXTS) {
    entries.push({
      kind: "hoeren",
      title: text.title,
      sub: `نص استماع · ${text.level}`,
      href: `/hoeren#${text.id}`,
      head: fold(text.title),
      haystack: fold(text.title),
    });
  }

  return entries;
}

export function search(query: string, limit = 40): Hit[] {
  const needle = fold(query);
  if (needle.length < 2) return [];
  if (!index) index = buildIndex();

  const scored: { entry: Entry; score: number }[] = [];
  for (const entry of index) {
    let score = 0;
    if (entry.head.startsWith(needle)) score = 100;
    else if (entry.head.includes(needle)) score = 70;
    else if (entry.haystack.includes(needle)) score = 40;
    if (score === 0) continue;
    // A word card that starts with what was typed beats a long lesson title
    // that only mentions it somewhere in its word list.
    if (entry.kind === "wort") score += 6;
    scored.push({ entry, score });
  }

  scored.sort((a, b) => b.score - a.score || a.entry.title.length - b.entry.title.length);
  return scored.slice(0, limit).map(({ entry }) => ({
    kind: entry.kind,
    title: entry.title,
    sub: entry.sub,
    href: entry.href,
  }));
}
