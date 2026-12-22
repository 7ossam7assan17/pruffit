"use client";


import { useEffect, useState } from "react";
import Link from "next/link";
import { addCorrections } from "@/lib/cards";
import { lastSpeechDetail, speakGerman, unlockAudio } from "@/lib/speech";
import { consumeLimit } from "@/lib/limits";
import LimitNote from "@/app/components/LimitNote";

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

interface Machine {
  meanings: string[];
  example_de: string;
  example_ar: string;
}

const SUGGESTIONS = ["Termin", "Wohnung", "Bewerbung", "Verspätung", "Behörde", "Krankenkasse"];

// A page that opens on an empty search box needs something to press. These are
// the themes a B1/B2 student meets every week, and every word here is in the
// platform's own dictionary.
const TOPICS: { title: string; words: string[] }[] = [
  { title: "الشغل", words: ["Bewerbung", "Ausbildung", "Vertrag", "Termin"] },
  { title: "السكن والفلوس", words: ["Miete", "Rechnung", "Konto", "Versicherung"] },
  { title: "المدينة والبيئة", words: ["Umwelt", "Verkehr", "Nachbar", "Krankmeldung"] },
];

const LAST_KEY = "pruffit.dict.last";

// One short Arabic line, only when a tap did not play the file.
const REASONS: Record<string, string> = {
  quota: "خدمة الصوت مشغولة الآن",
  network: "لا يوجد اتصال بالسيرفر",
  refused: "المتصفح رفض تشغيل الملف",
  "empty-text": "لا يوجد نص",
};

export default function WoerterbuchClient() {
  const [query, setQuery] = useState("");
  const [entry, setEntry] = useState<Entry | null>(null);
  const [machine, setMachine] = useState<Machine | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<string | null>(null);
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    try {
      setRecent(JSON.parse(window.localStorage.getItem(LAST_KEY) ?? "[]"));
    } catch {
      setRecent([]);
    }
  }, []);
  const [voiceState, setVoiceState] = useState<"idle" | "loading" | "failed">("idle");
  const [voiceNote, setVoiceNote] = useState("");
  const [limitNote, setLimitNote] = useState("");

  // A word page links here with ?q=, so the search runs on arrival.
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("q");
    if (asked) void search(asked);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function search(term: string) {
    const value = term.trim();
    if (!value) return;
    try {
      const list: string[] = JSON.parse(window.localStorage.getItem(LAST_KEY) ?? "[]");
      const next = [value, ...list.filter((item) => item !== value)].slice(0, 5);
      window.localStorage.setItem(LAST_KEY, JSON.stringify(next));
      setRecent(next);
    } catch {
      // a browser with no storage still searches, it just does not remember
    }
    const gate = await consumeLimit("woerterbuch");
    if (!gate.allowed) {
      setLimitNote(gate.message ?? "");
      return;
    }
    setLimitNote("");
    setLoading(true);
    setError("");
    setSaved(null);
    setEntry(null);
    setMachine(null);
    try {
      const response = await fetch(`/api/dict?q=${encodeURIComponent(value)}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "فشل البحث");
      setEntry(data.entry as Entry);
      setMachine((data.machine as Machine | null) ?? null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "لا يوجد اتصال. تأكد من الشبكة وحاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }

  function saveWord(current: Entry, fallback: Machine | null) {
    const meanings = current.found ? current.meanings : fallback?.meanings ?? [];
    if (meanings.length === 0) return;
    addCorrections(
      [
        {
          original: `${current.article ? current.article + " " : ""}${current.word}`,
          corrected: meanings[0],
          explanation_ar: current.plural ? `الجمع: ${current.plural}` : "كلمة من القاموس",
        },
      ],
      "woerterbuch",
    );
    setSaved(current.word);
  }

  // The audio file is the path that is known to make sound on iPhone, so the
  // element is primed inside the tap and the file plays as soon as it arrives.
  // The device voice is only the fallback, and a failed tap says why.
  async function play() {
    if (!entry) return;
    unlockAudio();
    setVoiceState("loading");
    setVoiceNote("");
    const text = `${entry.article ? `${entry.article} ` : ""}${entry.word}`;
    const outcome = await speakGerman(text);
    setVoiceState(outcome === "failed" ? "failed" : "idle");
    if (outcome === "audio") return;
    const why = REASONS[lastSpeechDetail()] ?? "سبب غير معروف";
    setVoiceNote(
      outcome === "browser" || outcome === "unavailable"
        ? `الملف ماشتغلش (${why})، فنطقناها بصوت الجهاز.`
        : `لا يوجد صوت: ${why}، والجهاز ليس فيه صوت ألماني ننطق به.`,
    );
  }

  const hasDictionaryMeaning = Boolean(entry?.found);
  const hasMachine = Boolean(machine && machine.meanings.length > 0);

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <div className="max-w-3xl mx-auto px-4 mt-8">
        <p className="mb-4 max-w-[46ch] text-sm leading-7 text-slate-600">اكتب كلمة ألماني أو عربي، وخد معناها وأمثلتها.</p>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            void search(query);
          }}
          className="flex gap-2"
        >
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="اكتب كلمة بالألماني أو بالعربي…"
            className="flex-1 border border-slate-300 rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-[var(--green)] outline-none bg-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-[var(--green-deep)] hover:bg-[var(--green-lift)] disabled:bg-[var(--line)] text-white font-semibold px-6 py-4 rounded-xl transition"
          >
            {loading ? "بيدوّر…" : "دوّر"}
          </button>
        </form>

        <div className="flex flex-wrap gap-2 mt-4">
          {SUGGESTIONS.map((word) => (
            <button
              key={word}
              type="button"
              onClick={() => {
                setQuery(word);
                void search(word);
              }}
              className="text-xs min-h-11 min-h-11 px-4 py-2 rounded-full border border-slate-200 bg-white text-slate-600 hover:border-[var(--gold-soft)] hover:text-[var(--green)] transition"
            >
              {word}
            </button>
          ))}
        </div>

        {!entry && !loading && (
          <div className="mt-6 space-y-5">
            {recent.length > 0 && (
              <section>
                <h2 className="mb-2 text-sm font-bold text-slate-800">آخر بحث</h2>
                <div className="flex flex-wrap gap-2">
                  {recent.map((word) => (
                    <button
                      key={word}
                      type="button"
                      onClick={() => {
                        setQuery(word);
                        void search(word);
                      }}
                      className="min-h-11 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs text-slate-700 transition hover:border-emerald-300 hover:text-[var(--green)]"
                      dir="ltr"
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className="mb-2 text-sm font-bold text-slate-800">مواضيع تبدأ بيها</h2>
              <div className="grid gap-3 sm:grid-cols-3">
                {TOPICS.map((topic) => (
                  <div key={topic.title} className="rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="mb-2 text-xs font-bold text-slate-700">{topic.title}</p>
                    <div className="flex flex-wrap gap-2">
                      {topic.words.map((word) => (
                        <button
                          key={word}
                          type="button"
                          onClick={() => {
                            setQuery(word);
                            void search(word);
                          }}
                          className="min-h-9 rounded-lg bg-slate-50 px-3 py-1.5 text-xs text-slate-700 transition hover:bg-[var(--icon-bg)] hover:text-[var(--green)]"
                          dir="ltr"
                        >
                          {word}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {error && <p className="mt-4 text-sm text-red-600 bg-red-50 p-4 rounded-xl">{error}</p>}

        {entry && (
          <div className="mt-6 bg-white border border-slate-200 rounded-2xl overflow-hidden card-soft animate-rise">
            <div className="p-6 md:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p dir="ltr" className="text-3xl md:text-[2.5rem] font-extrabold text-slate-900 leading-tight break-words">
                    {entry.article && <span className="text-[var(--green)]">{entry.article} </span>}
                    {entry.word}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-slate-600">
                    {entry.article && (
                      <span className="bg-slate-100 rounded-md px-2 py-2">
                        <span dir="ltr">{entry.article}</span>
                      </span>
                    )}
                    {entry.plural && (
                      <span className="bg-slate-100 rounded-md px-2 py-2">
                        الجمع: <span dir="ltr" className="font-semibold">{entry.plural}</span>
                      </span>
                    )}
                    {entry.ipa && (
                      <span dir="ltr" className="bg-slate-100 rounded-md px-2 py-2 text-slate-500">
                        [{entry.ipa}]
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void play()}
                  disabled={voiceState === "loading"}
                  className="shrink-0 inline-flex items-center gap-2 text-xs font-semibold bg-[var(--icon-bg)] text-[var(--green)] border border-[var(--line)] min-h-11 min-h-11 px-4 py-2 rounded-lg disabled:text-slate-400 hover:bg-[var(--icon-bg)] transition"
                >
                  {voiceState === "loading" ? "بيجهز…" : "🔊 اسمع"}
                </button>
              </div>
              {limitNote ? <LimitNote text={limitNote} /> : null}
              {voiceNote ? (
                <p className="mt-2 text-xs leading-5 text-amber-800">{voiceNote}</p>
              ) : null}

              <div className="mt-6 border-t border-slate-100 pt-4">
                {hasDictionaryMeaning ? (
                  <>
                    <p className="text-xs font-semibold text-slate-500 mb-2">
                      {entry.source === "gemini"
                        ? "ترجمة آلية · Gemini (الكلمة غير موجودة في ويكشنري)"
                        : "المعنى بالعربي · من القاموس"}
                    </p>
                    <p className="text-lg font-bold text-slate-900 leading-snug">{entry.meanings.join(" ، ")}</p>
                    {entry.examples.length > 0 && (
                      <div className="mt-4 bg-slate-50 rounded-xl p-4.5">
                        <p className="text-xs font-semibold text-slate-600 mb-2">
                          {entry.source === "gemini" ? "مثال مترجم آليًا" : "مثال من المصدر"}
                        </p>
                        <p dir="ltr" className="text-sm text-slate-800 leading-relaxed">{entry.examples[0].de}</p>
                      </div>
                    )}
                  </>
                ) : null}

                {!hasDictionaryMeaning && !hasMachine && entry.note_ar ? (
                  <p className="mt-2 rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-6 text-slate-700">
                    {entry.note_ar}
                  </p>
                ) : null}

                {!hasDictionaryMeaning && hasMachine && machine && (
                  <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-4.5">
                    <p className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 bg-white border border-slate-200 rounded-full px-2 py-2 mb-2">
                      ترجمة آلية · ليست من القاموس
                    </p>
                    <p className="text-lg font-bold text-slate-800 leading-snug">{machine.meanings.join(" ، ")}</p>
                    {machine.example_de && (
                      <div className="mt-2">
                        <p dir="ltr" className="text-sm text-slate-700">{machine.example_de}</p>
                        <p className="text-xs text-slate-500 mt-2">{machine.example_ar}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 border-t border-slate-100 px-6 md:px-6 py-4">
              <button
                type="button"
                onClick={() => saveWord(entry, machine)}
                disabled={!hasDictionaryMeaning && !hasMachine}
                className="text-xs font-semibold bg-[var(--green-deep)] hover:bg-[var(--green-lift)] disabled:bg-slate-300 text-white min-h-11 min-h-11 px-4 py-2 rounded-lg transition"
              >
                {saved === entry.word ? "اتضافت لبطاقاتك ✓" : "ضيفها لبطاقات المراجعة"}
              </button>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                {saved === entry.word && (
                  <Link href="/karten" className="text-[var(--green)] underline">
                    افتح بطاقاتي
                  </Link>
                )}
                <a href={entry.sourceUrl} target="_blank" rel="noreferrer" className="underline">
                  المصدر: {entry.source}
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
