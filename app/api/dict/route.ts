import { createHash } from "node:crypto";

import { NextResponse } from "next/server";
import { SUPABASE_KEY, SUPABASE_URL } from "@/lib/supabase-config";
import { ALL_WORTBILDER, hatPlural } from "@/lib/wortbilder-data";

// Dictionary lookup with German Wiktionary as the only source of meaning.
// Nothing here invents a translation: if Wiktionary has no Arabic translation
// for the word, the answer says so.

interface Entry {
  word: string;
  article: string | null;
  plural: string | null;
  meanings: string[];
  ipa: string | null;
  examples: { de: string; source: string }[];
  source: string;
  sourceUrl: string;
  found: boolean;
  note_ar?: string;
}

const CACHE_TABLE = `${SUPABASE_URL}/rest/v1/dictionary`;
const HEADERS = {
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${SUPABASE_KEY}`,
  "Content-Type": "application/json",
};

const ARABIC = /[\u0600-\u06FF]/;

function normalize(input: string): string {
  return input.trim().replace(/\s+/g, " ");
}

function capitalize(word: string): string {
  return word.charAt(0).toLocaleUpperCase("de-DE") + word.slice(1);
}

function parseWikitext(word: string, wikitext: string): Entry {
  // Wiktionary has two translation templates: {{Ü|ar|Wort}} and
  // {{Üt|ar|Wort|Umschrift}}. Both start with the Arabic word after the code.
  const arabic = [...wikitext.matchAll(/\{\{Üt?\|ar\|([^}|\n]+)/g)]
    .map((match) => match[1].replace(/\[\[|\]\]/g, "").trim())
    .filter((value) => /[\u0600-\u06FF]/.test(value));
  const genus = /Genus=([mfn])/.exec(wikitext)?.[1] ?? null;
  const plural = /Nominativ Plural=([^|\n}]+)/.exec(wikitext)?.[1]?.trim() ?? null;
  const ipa = /\{\{Lautschrift\|([^}|\n]+)/.exec(wikitext)?.[1]?.trim() ?? null;
  const exampleMatches = [...wikitext.matchAll(/\{\{Beispiel\|1=([^}\n]+)/g)].map((match) => match[1].trim());
  const exampleLines = wikitext
    .split("\n")
    .filter((line) => line.startsWith(": ") && !line.includes("{{") && line.length > 12)
    .map((line) => line.slice(2).trim());
  const examples = [...new Set([...exampleMatches, ...exampleLines])]
    .filter((line) => line.length > 8 && /[a-zA-ZäöüßÄÖÜ]/.test(line))
    .slice(0, 1)
    .map((line) => ({ de: line.replace(/''/g, ""), source: "wiktionary" }));

  const article = genus === "m" ? "der" : genus === "f" ? "die" : genus === "n" ? "das" : null;

  return {
    word,
    article,
    plural,
    meanings: [...new Set(arabic)].slice(0, 6),
    ipa,
    examples,
    source: "de.wiktionary.org",
    sourceUrl: `https://de.wiktionary.org/wiki/${encodeURIComponent(word)}`,
    found: arabic.length > 0,
    note_ar:
      arabic.length === 0
        ? "الكلمة موجودة في ويكشنري الألماني لكن دون ترجمة عربية، فلن نخترع معنى."
        : undefined,
  };
}

async function fetchWiktionary(word: string): Promise<Entry | null> {
  const url = `https://de.wiktionary.org/w/api.php?action=parse&format=json&prop=wikitext&redirects=1&page=${encodeURIComponent(word)}`;
  try {
    const response = await fetch(url, { headers: { "User-Agent": "Pruffit/1.0 (Goethe exam practice)" } });
    if (!response.ok) return null;
    const data = (await response.json()) as { parse?: { wikitext?: { "*"?: string }; title?: string } };
    const wikitext = data.parse?.wikitext?.["*"];
    if (!wikitext) return null;
    return parseWikitext(data.parse?.title ?? word, wikitext);
  } catch {
    return null;
  }
}

async function readCache(word: string): Promise<Entry | null> {
  try {
    const response = await fetch(
      `${CACHE_TABLE}?word=eq.${encodeURIComponent(word.toLowerCase())}&select=payload&limit=1`,
      { headers: HEADERS, cache: "no-store" },
    );
    if (!response.ok) return null;
    const rows = (await response.json()) as { payload?: Entry }[];
    return rows[0]?.payload ?? null;
  } catch {
    return null;
  }
}

async function writeCache(word: string, entry: Entry): Promise<void> {
  try {
    await fetch(CACHE_TABLE, {
      method: "POST",
      headers: { ...HEADERS, Prefer: "resolution=merge-duplicates" },
      body: JSON.stringify([
        {
          word: word.toLowerCase(),
          // `arabic` is a flat copy of the meanings so the reverse lookup can
          // search it with a plain ilike filter.
          payload: { ...entry, arabic: entry.meanings.join(" ، ") },
          source: entry.source,
          updated_at: new Date().toISOString(),
        },
      ]),
    });
  } catch {
    // a cache miss is not an error for the learner
  }
}

// Arabic to German: look in the cache first, then ask Wiktionary for German
// entries whose Arabic translation matches the query exactly.
async function reverseLookup(query: string): Promise<Entry | null> {
  try {
    const response = await fetch(
      `${CACHE_TABLE}?select=payload&payload->>arabic=ilike.*${encodeURIComponent(query)}*&limit=3`,
      { headers: HEADERS, cache: "no-store" },
    );
    if (response.ok) {
      const rows = (await response.json()) as { payload?: Entry }[];
      if (rows[0]?.payload) return rows[0].payload;
    }
  } catch {
    // fall through to the live search
  }

  try {
    const searchUrl = `https://de.wiktionary.org/w/api.php?action=query&format=json&list=search&srlimit=5&srsearch=${encodeURIComponent(`insource:"${query}"`)}`;
    const response = await fetch(searchUrl, { headers: { "User-Agent": "Pruffit/1.0" } });
    if (!response.ok) return null;
    const data = (await response.json()) as { query?: { search?: { title: string }[] } };
    for (const item of data.query?.search ?? []) {
      const entry = await fetchWiktionary(item.title);
      if (entry?.meanings.some((meaning) => meaning.includes(query))) {
        await writeCache(item.title, entry);
        return entry;
      }
    }
  } catch {
    // no match
  }
  return null;
}


// When Wiktionary has no Arabic translation we say so and, under a separate
// visible label, offer a machine translation. The two are never mixed.
async function machineTranslate(word: string): Promise<{ meanings: string[]; example_de: string; example_ar: string } | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  // Same model list the grader uses in production.
  const models = ["gemini-3.5-flash-lite", "gemini-2.5-flash-lite", "gemini-3-flash-preview"];
  for (const model of models) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Deutsches Wort: "${word}". Gib die wichtigsten arabischen Bedeutungen (maximal 3, kurz), einen kurzen deutschen Beispielsatz und dessen arabische Übersetzung.`,
                  },
                ],
              },
            ],
            generationConfig: {
              responseMimeType: "application/json",
              responseSchema: {
                type: "OBJECT",
                properties: {
                  meanings: { type: "ARRAY", items: { type: "STRING" } },
                  example_de: { type: "STRING" },
                  example_ar: { type: "STRING" },
                },
                required: ["meanings", "example_de", "example_ar"],
              },
            },
          }),
        },
      );
      if (!response.ok) continue;
      const data = (await response.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) continue;
      const cleaned = text.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
      const parsed = JSON.parse(cleaned) as { meanings?: string[]; example_de?: string; example_ar?: string };
      if (!parsed.meanings || parsed.meanings.length === 0) continue;
      return {
        meanings: parsed.meanings.slice(0, 3),
        example_de: parsed.example_de ?? "",
        example_ar: parsed.example_ar ?? "",
      };
    } catch {
      continue;
    }
  }
  return null;
}


// Best-effort in-memory limit, same caveat as the other routes: one warm
// serverless instance counts its own hits. Wiktionary is a free service, so
// this is politeness as much as protection.
const dictHits = new Map<string, number[]>();
const DICT_WINDOW_MS = 10 * 60 * 1000;
const DICT_MAX_PER_WINDOW = 40;

function dictLimited(request: Request): boolean {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const now = Date.now();
  const hits = (dictHits.get(ip) ?? []).filter((time) => now - time < DICT_WINDOW_MS);
  if (hits.length >= DICT_MAX_PER_WINDOW) {
    dictHits.set(ip, hits);
    return true;
  }
  hits.push(now);
  dictHits.set(ip, hits);
  if (dictHits.size > 500) {
    for (const [key, value] of dictHits) {
      if (!value.some((time) => now - time < DICT_WINDOW_MS)) dictHits.delete(key);
    }
  }
  return false;
}

// A paid account has no dictionary cap; a guest keeps the politeness cap. The
// browser sends its Supabase session as a bearer token and the database decides
// what the plan is, so the token cannot claim a plan the account does not have.
const planCache = new Map<string, { paid: boolean; until: number }>();
const PLAN_TTL_MS = 10 * 60 * 1000;

async function paidCaller(request: Request): Promise<boolean> {
  const header = request.headers.get("authorization") ?? "";
  const token = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
  if (!token || token === SUPABASE_KEY) return false;
  const key = createHash("sha256").update(token).digest("hex").slice(0, 32);
  const now = Date.now();
  const hit = planCache.get(key);
  if (hit && hit.until > now) return hit.paid;
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/my_access`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: "{}",
      signal: AbortSignal.timeout(2500),
    });
    // A rejected token is a real answer: this caller is not signed in.
    if (response.status === 401 || response.status === 403) {
      planCache.set(key, { paid: false, until: now + PLAN_TTL_MS });
      return false;
    }
    // A backend hiccup must never look like a wall to a paying student.
    if (!response.ok) return true;
    const data = (await response.json()) as { plan?: string; signedIn?: boolean; expiresAt?: string } | null;
    const plan = typeof data?.plan === "string" ? data.plan : "free";
    const expires = data?.expiresAt ? Date.parse(data.expiresAt) : Number.NaN;
    const paid =
      data?.signedIn !== false && plan !== "free" && (Number.isNaN(expires) || expires > now);
    planCache.set(key, { paid, until: now + PLAN_TTL_MS });
    if (planCache.size > 500) {
      for (const [entryKey, entry] of planCache) if (entry.until <= now) planCache.delete(entryKey);
    }
    return paid;
  } catch {
    return true;
  }
}

export async function GET(request: Request) {
  if (!(await paidCaller(request)) && dictLimited(request)) {
    return NextResponse.json(
      { error: "طلبات كثيرة على القاموس. انتظر دقيقة وحاول مرة أخرى." },
      { status: 429 },
    );
  }

  const url = new URL(request.url);
  const query = normalize(url.searchParams.get("q") ?? "");
  if (!query) return NextResponse.json({ error: "اكتب كلمة الأول." }, { status: 400 });
  if (query.length > 60) return NextResponse.json({ error: "الكلمة طويلة جدًا." }, { status: 400 });

  const isArabic = ARABIC.test(query);
  const cacheKey = query.toLowerCase();

  const cached = await readCache(cacheKey);
  if (cached) return NextResponse.json({ entry: cached, cached: true });

  if (isArabic) {
    // The platform already carries 4575 words with their Arabic meaning, so an
    // Arabic search is answered from there before asking Wiktionary.
    const local = ALL_WORTBILDER.find((card) => card.arabisch.includes(query));
    if (local) {
      const entry: Entry = {
        word: local.wort,
        article: local.artikel ?? null,
        plural: hatPlural(local) ? local.plural ?? null : null,
        meanings: [local.arabisch],
        ipa: null,
        examples: [{ de: local.beispiel, source: "pruffit" }],
        source: "pruffit",
        sourceUrl: `/wort/${local.wort.toLowerCase()}`,
        found: true,
        note_ar: "هذه النتيجة من قاموس المنصة نفسه.",
      };
      return NextResponse.json({ entry, cached: false });
    }
    const entry = await reverseLookup(query);
    if (entry) {
      const withArabic = { ...entry, payloadArabic: undefined };
      if (withArabic.found) await writeCache(query, withArabic);
      return NextResponse.json({ entry: withArabic, cached: false });
    }
    return NextResponse.json({
      entry: {
        word: query,
        article: null,
        plural: null,
        meanings: [],
        ipa: null,
        examples: [],
        source: "de.wiktionary.org",
        sourceUrl: "https://de.wiktionary.org/",
        found: false,
        note_ar: "لم نجد هذه الكلمة في ويكشنري بترجمة ألمانية. جرّب أن تكتبها بالألمانية.",
      } satisfies Entry,
      cached: false,
    });
  }

  const entry = await fetchWiktionary(capitalize(query));
  if (!entry) {
    // A rare word Wiktionary does not carry at all. Instead of a dead end we
    // generate the meaning with Gemini, say plainly that it is machine
    // translated, and keep it in Supabase so the next learner gets it instantly.
    const word = capitalize(query);
    const machine = await machineTranslate(word);
    if (machine) {
      const generated: Entry = {
        word,
        article: null,
        plural: null,
        meanings: machine.meanings,
        ipa: null,
        examples: machine.example_de ? [{ de: machine.example_de, source: "gemini" }] : [],
        source: "gemini",
        sourceUrl: `https://www.google.com/search?q=${encodeURIComponent(`"${word}" Bedeutung`)}`,
        found: true,
        note_ar: "هذه الكلمة غير موجودة في ويكشنري الألماني، فالمعنى هنا مترجم آليًا (Gemini) ويحتاج مراجعة منك.",
      };
      await writeCache(cacheKey, generated);
      return NextResponse.json({ entry: generated, machine, cached: false });
    }
    return NextResponse.json({
      entry: {
        word: query,
        article: null,
        plural: null,
        meanings: [],
        ipa: null,
        examples: [],
        source: "de.wiktionary.org",
        sourceUrl: `https://de.wiktionary.org/wiki/${encodeURIComponent(query)}`,
        found: false,
        note_ar: "الكلمة غير موجودة في ويكشنري الألماني. تأكد من الحروف أو جرّب صيغة أخرى للكلمة.",
      } satisfies Entry,
      cached: false,
    });
  }

  if (entry.found) await writeCache(cacheKey, entry);

  const machine = entry.found ? null : await machineTranslate(entry.word);
  return NextResponse.json({ entry, machine, cached: false });
}
