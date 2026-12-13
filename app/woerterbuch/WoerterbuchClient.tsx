"use client";

import { useState } from "react";
import Link from "next/link";
import { addCorrections } from "@/lib/cards";
import { speakGerman, unlockAudio } from "@/lib/speech";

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

const SUGGESTIONS = ["Termin", "Wohnung", "Bewerbung", "Verspätung", "Behörde", "Krankenkasse"];

export default function WoerterbuchClient() {
  const [query, setQuery] = useState("");
  const [entry, setEntry] = useState<Entry | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<string | null>(null);
  const [voiceState, setVoiceState] = useState<"idle" | "loading" | "failed">("idle");

  async function search(term: string) {
    const value = term.trim();
    if (!value) return;
    setLoading(true);
    setError("");
    setSaved(null);
    setEntry(null);
    try {
      const response = await fetch(`/api/dict?q=${encodeURIComponent(value)}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "فشل البحث");
      setEntry(data.entry as Entry);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "فشل الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  }

  function saveWord(current: Entry) {
    if (current.meanings.length === 0) return;
    addCorrections(
      [
        {
          original: `${current.article ? current.article + " " : ""}${current.word}`,
          corrected: current.meanings[0],
          explanation_ar: current.plural ? `الجمع: ${current.plural}` : "كلمة من القاموس",
        },
      ],
      "woerterbuch",
    );
    setSaved(current.word);
  }

  async function play() {
    if (!entry) return;
    unlockAudio();
    setVoiceState("loading");
    const outcome = await speakGerman(entry.word);
    setVoiceState(outcome === "failed" ? "failed" : "idle");
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="font-bold text-blue-600 text-lg">PrüfFit</Link>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border bg-slate-50 text-slate-600 border-slate-200">
              قاموس · Wörterbuch
            </span>
            <Link href="/karten" className="text-xs font-medium text-slate-600 hover:text-blue-600">
              بطاقاتي
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 mt-8">
        <h1 className="text-xl font-bold mb-1">القاموس</h1>
        <p className="text-sm text-slate-600 mb-5 leading-relaxed">
          بحث ألماني ↔ عربي. المصدر ويكشنري الألماني (de.wiktionary.org) ومكتوب تحت كل كلمة، ومفيش أي معنى متألّف من
          موديل. لو الكلمة مش موجودة بنقولك بصراحة.
        </p>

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
            className="flex-1 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold px-6 py-3 rounded-xl transition"
          >
            {loading ? "بيدوّر…" : "دوّر"}
          </button>
        </form>

        <div className="flex flex-wrap gap-2 mt-3">
          {SUGGESTIONS.map((word) => (
            <button
              key={word}
              type="button"
              onClick={() => {
                setQuery(word);
                void search(word);
              }}
              className="text-xs px-3 py-1.5 rounded-full border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700 transition"
            >
              {word}
            </button>
          ))}
        </div>

        {error && <p className="mt-4 text-sm text-red-600 bg-red-50 p-3 rounded-xl">{error}</p>}

        {entry && (
          <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 card-soft animate-rise">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p dir="ltr" className="text-2xl font-extrabold text-slate-900">
                  {entry.article ? `${entry.article} ` : ""}
                  {entry.word}
                </p>
                {entry.plural && (
                  <p dir="ltr" className="text-xs text-slate-500 mt-1">
                    Plural: {entry.plural}
                  </p>
                )}
                {entry.ipa && (
                  <p dir="ltr" className="text-xs text-slate-400 mt-0.5">
                    [{entry.ipa}]
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => void play()}
                disabled={voiceState === "loading"}
                className="shrink-0 text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 px-3 py-2 rounded-lg disabled:text-slate-400"
              >
                {voiceState === "loading" ? "بيجهز…" : "🔊 اسمع"}
              </button>
            </div>

            {entry.found ? (
              <>
                <p className="mt-4 text-sm font-semibold text-slate-700">المعنى بالعربي</p>
                <p className="text-lg text-slate-900 mt-1">{entry.meanings.join(" ، ")}</p>
                {entry.examples.length > 0 && (
                  <div className="mt-4 bg-slate-50 rounded-xl p-3">
                    <p className="text-xs font-semibold text-slate-600 mb-1">مثال من المصدر</p>
                    <p dir="ltr" className="text-sm text-slate-800">{entry.examples[0].de}</p>
                  </div>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => saveWord(entry)}
                    className="text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg transition"
                  >
                    {saved === entry.word ? "اتضافت لبطاقاتك ✓" : "ضيفها لبطاقات المراجعة"}
                  </button>
                  {saved === entry.word && (
                    <Link href="/karten" className="text-xs text-blue-600 underline">
                      افتح بطاقاتي
                    </Link>
                  )}
                </div>
              </>
            ) : (
              <p className="mt-4 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-3 leading-relaxed">
                {entry.note_ar ?? "مالقيناش معنى عربي للكلمة دي في المصدر."}
              </p>
            )}

            <p className="mt-4 text-xs text-slate-400">
              المصدر:{" "}
              <a href={entry.sourceUrl} target="_blank" rel="noreferrer" className="underline">
                {entry.source}
              </a>
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
