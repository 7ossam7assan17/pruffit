// Who speaks in a chapter, and what they look like. The art is the same Fluent 3D
// set the word cards use, so a face on the dialogue and a face on a card belong
// to the same world. A person keeps one picture everywhere because the picture is
// picked from the name, not from the chapter.

export interface Person {
  /** The name as it is written on the page. */
  name: string;
  /** File under /charaktere, without the extension. */
  bild: string;
}

const BILDER = [
  "leila", "tobias", "sara", "omar", "mona", "lina", "tarek",
  "lehrer", "lehrerin", "studentin", "weber", "kind", "person",
] as const;

// The cast of the chapters written so far. A new name is not a new picture: it
// falls back to the same list, so nothing ever renders without a face.
const BEKANNT: Record<string, string> = {
  "ليلى": "leila",
  "توبياس": "tobias",
  "سارة": "sara",
  "عمر": "omar",
  "منى": "mona",
  "لينا": "lina",
  "طارق": "tarek",
  "الأستاذ": "lehrer",
  "المدرسة": "lehrerin",
  "مدام فيبر": "weber",
  "طفل": "kind",
};

export function bildVon(name: string): string {
  const direkt = BEKANNT[name.trim()];
  if (direkt) return `/charaktere/${direkt}.webp`;
  let sum = 0;
  for (const ch of name) sum = (sum + ch.codePointAt(0)!) % 9973;
  return `/charaktere/${BILDER[sum % BILDER.length]}.webp`;
}
