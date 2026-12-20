// Sentence rotation: every visit draws a sentence the student has not seen yet,
// and a family only starts over once its whole bank has been used. The last
// sentence is always kept out, so nothing repeats back to back.

const KEY = "pruffit.rotation.v1";

interface Stand {
  gesehen: string[];
  letzte: string | null;
}

function read(): Record<string, Stand> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : {};
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return parsed as Record<string, Stand>;
  } catch {
    return {};
  }
}

export function zieheVariante(gruppe: string, pool: string[]): string {
  if (pool.length === 0) return "";
  if (typeof window === "undefined") return pool[0];

  const alle = read();
  const stand = alle[gruppe] ?? { gesehen: [], letzte: null };
  let gesehen = stand.gesehen.filter((id) => pool.includes(id));
  let kandidaten = pool.filter((id) => !gesehen.includes(id) && id !== stand.letzte);

  if (kandidaten.length === 0) {
    // the bank has been seen end to end: start a new round, keeping the last one out
    gesehen = stand.letzte ? [stand.letzte] : [];
    kandidaten = pool.filter((id) => id !== stand.letzte);
  }
  if (kandidaten.length === 0) kandidaten = pool;

  const gewaehlt = kandidaten[Math.floor(Math.random() * kandidaten.length)];
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ ...alle, [gruppe]: { gesehen: [...gesehen, gewaehlt], letzte: gewaehlt } }));
  } catch {
  }
  return gewaehlt;
}

export function gesehenAnzahl(gruppe: string, pool: string[]): number {
  const stand = read()[gruppe];
  if (!stand) return 0;
  return stand.gesehen.filter((id) => pool.includes(id)).length;
}
