"use client";

import PageIntro from "@/app/components/PageIntro";
import MobileMenu from "@/app/components/MobileMenu";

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

// One short Arabic line, only when a tap did not play the file.
const REASONS: Record<string, string> = {
  quota: "خدمة الصوت مشغولة دلوقتي",
  network: "مفيش اتصال بالسيرفر",
  refused: "المتصفح رفض تشغيل الملف",
  "empty-text": "مفيش نص",
};

export default function WoerterbuchClient() {
  const [query, setQuery] = useState("");
  const [entry, setEntry] = useState<Entry | null>(null);
  const [machine, setMachine] = useState<Machine | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<string | null>(null);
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
      setError(err instanceof Error ? err.message : "مفيش اتصال. اتأكد من النت وجرّب تاني.");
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
    const why = REASONS[lastSpeechDetail()] ?? "سبب مش معروف";
    setVoiceNote(
      outcome === "browser" || outcome === "unavailable"
        ? `الملف ماشتغلش (${why})، فنطقناها بصوت الجهاز.`
        : `مفيش صوت: ${why}، والجهاز مفيهوش صوت ألماني ننطق بيه.`,
    );
  }

  const hasDictionaryMeaning = Boolean(entry?.found);
  const hasMachine = Boolean(machine && machine.meanings.length > 0);

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <Link href="/" className="font-bold text-blue-600 text-lg shrink-0">PrüfFit</Link>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold min-h-11 min-h-11 px-4 py-2 rounded-full border bg-slate-50 text-slate-600 border-slate-200">
              قاموس · Wörterbuch
            </span>
            <Link href="/karten" className="inline-flex min-h-6 items-center px-2 text-xs font-medium text-slate-600 hover:text-blue-600 sm:text-xs">
              بطاقاتي
            </Link>
            <Link href="/fortschritt" className="inline-flex min-h-6 items-center px-2 text-xs font-medium text-slate-600 hover:text-blue-600 sm:text-xs">
              تقدمي
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 mt-8">
        <PageIntro
          kicker="WÖRTERBUCH"
          title="القاموس الألماني العربي"
          lead="اكتب كلمة ألماني أو عربي، وخد معناها وأمثلتها."
        />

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
            className="flex-1 border border-slate-300 rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold px-6 py-4 rounded-xl transition"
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
              className="text-xs min-h-11 min-h-11 px-4 py-2 rounded-full border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700 transition"
            >
              {word}
            </button>
          ))}
        </div>

        {error && <p className="mt-4 text-sm text-red-600 bg-red-50 p-4 rounded-xl">{error}</p>}

        {entry && (
          <div className="mt-6 bg-white border border-slate-200 rounded-2xl overflow-hidden card-soft animate-rise">
            <div className="p-6 md:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p dir="ltr" className="text-3xl md:text-[2.5rem] font-extrabold text-slate-900 leading-tight break-words">
                    {entry.article && <span className="text-blue-600">{entry.article} </span>}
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
                        Plural: <span dir="ltr" className="font-semibold">{entry.plural}</span>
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
                  className="shrink-0 inline-flex items-center gap-2 text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 min-h-11 min-h-11 px-4 py-2 rounded-lg disabled:text-slate-400 hover:bg-blue-100 transition"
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
                        ? "ترجمة آلية · Gemini (الكلمة مش في ويكشنري)"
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
                      ترجمة آلية · مش من القاموس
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
                className="text-xs font-semibold bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-300 text-white min-h-11 min-h-11 px-4 py-2 rounded-lg transition"
              >
                {saved === entry.word ? "اتضافت لبطاقاتك ✓" : "ضيفها لبطاقات المراجعة"}
              </button>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                {saved === entry.word && (
                  <Link href="/karten" className="text-blue-600 underline">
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
