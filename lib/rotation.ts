// Sentence rotation: every visit draws a sentence the student has not seen yet,
// and a family only starts over once its whole bank has been used. The last
// sentence is always kept out, so nothing repeats back to back.

const KEY = "pruffit.rotation.v1";

interface Stand {
  gesehen: string[];
  letzte: string | null;
  /** The ids drawn last time, so the next draw never repeats that set. */
  letzteIds?: string[];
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

// A stable shuffle for a given seed: the same input and seed always give the
// same order, so a drawn paper does not reshuffle while the learner works.
export function mischen<T>(items: T[], seed: string): T[] {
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

// Draw n items the learner has not been asked yet. A round restarts only when
// the whole pool has been used, so nothing repeats between two attempts.
export function zieheAus<T>(gruppe: string, pool: T[], key: (item: T) => string, anzahl: number): T[] {
  if (pool.length === 0) return [];
  const n = Math.min(anzahl, pool.length);
  if (typeof window === "undefined") return pool.slice(0, n);

  const alle = read();
  const stand = alle[gruppe] ?? { gesehen: [], letzte: null };
  const ids = pool.map(key);
  const letzteIds = stand.letzteIds ?? (stand.letzte ? [stand.letzte] : []);
  let gesehen = stand.gesehen.filter((id) => ids.includes(id));
  let kandidaten = pool.filter((item) => !gesehen.includes(key(item)));
  if (kandidaten.length < n) {
    // the pool is used up: start a new round but keep last time's set out
    const frisch = pool.filter((item) => !letzteIds.includes(key(item)));
    kandidaten = frisch.length >= n ? frisch : [...pool];
    gesehen = [];
  }

  const gezogen = mischen(kandidaten, `${gruppe}:${Date.now()}`).slice(0, n);
  const neueIds = gezogen.map(key);
  try {
    window.localStorage.setItem(
      KEY,
      JSON.stringify({
        ...alle,
        [gruppe]: {
          gesehen: [...gesehen, ...neueIds],
          letzte: neueIds[neueIds.length - 1] ?? null,
          letzteIds: neueIds,
        },
      }),
    );
  } catch {
  }
  return gezogen;
}
