"use client";

import { useState } from "react";

import { addCorrections } from "@/lib/cards";
import { supabase } from "@/lib/supabase";

// German text where every word is tappable: it opens the dictionary entry and
// the learner can save the word to their review cards without leaving the
// exercise. Used on reading passages, listening transcripts and the drill.

interface DictEntry {
  word: string;
  article: string | null;
  plural: string | null;
  meanings: string[];
  ipa: string | null;
  found: boolean;
  note_ar?: string;
}

interface Machine {
  meanings: string[];
  example_de: string;
  example_ar: string;
}

const TOKEN = /^([^A-Za-zÄÖÜäöüß]*)([A-Za-zÄÖÜäöüß-]{2,})([^A-Za-zÄÖÜäöüß]*)$/;

export default function TapWords({
  text,
  className = "",
  hint = true,
}: {
  text: string;
  className?: string;
  hint?: boolean;
}) {
  const [word, setWord] = useState<string | null>(null);
  const [entry, setEntry] = useState<DictEntry | null>(null);
  const [machine, setMachine] = useState<Machine | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  async function look(next: string) {
    setWord(next);
    setEntry(null);
    setMachine(null);
    setError("");
    setSaved(false);
    setLoading(true);
    try {
      // The session goes with the lookup so a paid account is not held to the
      // guest cap; the route asks the database what the plan is.
      let token: string | null = null;
      try {
        const sb = supabase();
        if (sb) token = (await sb.auth.getSession()).data.session?.access_token ?? null;
      } catch {
        token = null;
      }
      const response = await fetch(`/api/dict?q=${encodeURIComponent(next)}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "لا نستطيع إحضار معنى الكلمة");
      setEntry((data.entry as DictEntry) ?? null);
      setMachine((data.machine as Machine) ?? null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "لا نستطيع إحضار معنى الكلمة");
    } finally {
      setLoading(false);
    }
  }

  function close() {
    setWord(null);
    setEntry(null);
    setMachine(null);
    setError("");
  }

  const meaning = entry?.meanings?.length ? entry.meanings.join(" / ") : machine?.meanings?.join(" / ") ?? "";

  function save() {
    if (!word || !meaning) return;
    addCorrections(
      [{ original: word, corrected: meaning, explanation_ar: `من القاموس: ${word}` }],
      "woerterbuch",
    );
    setSaved(true);
  }

  const tokens = text.split(/(\s+)/);

  return (
    <div>
      <p dir="ltr" className={`text-left whitespace-pre-line ${className}`}>
        {tokens.map((token, index) => {
          const match = token.match(TOKEN);
          if (!match) return <span key={index}>{token}</span>;
          const [, before, bare, after] = match;
          return (
            <span key={index}>
              {before}
              <button
                type="button"
                onClick={() => void look(bare)}
                className="rounded px-2 -mx-2 hover:bg-[var(--icon-bg)] active:bg-[var(--line)] transition-colors"
              >
                {bare}
              </button>
              {after}
            </span>
          );
        })}
      </p>

      {hint && (
        <p className="text-xs text-slate-500 mt-2">اضغط على أي كلمة ألمانية لترى معناها وتحفظها في بطاقاتك.</p>
      )}

      {word && (
        <div className="fixed inset-x-0 bottom-0 z-50 bg-white border-t border-slate-200 shadow-[0_-8px_30px_rgba(15,23,42,0.12)] rounded-t-2xl p-4 max-h-[60vh] overflow-y-auto">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div dir="ltr" className="text-left">
              <p className="font-bold text-slate-900">
                {entry?.article ? `${entry.article} ` : ""}
                {word}
              </p>
              {entry?.ipa && <p className="text-xs text-slate-400">{entry.ipa}</p>}
              {entry?.plural && <p className="text-xs text-slate-400">Plural: {entry.plural}</p>}
            </div>
            <button type="button" onClick={close} className="text-xs text-slate-500 hover:text-[var(--green)] shrink-0">
              إغلاق
            </button>
          </div>

          {loading && <p className="text-xs text-slate-500 py-2">ندوّر على الكلمة…</p>}
          {error && <p className="text-xs text-rose-600 py-2">{error}</p>}

          {!loading && !error && (
            <>
              {meaning ? (
                <p className="text-sm text-slate-800 leading-relaxed">{meaning}</p>
              ) : (
                <p className="text-xs text-slate-500 leading-relaxed">
                  لا يوجد معنى جاهز لهذه الكلمة في القاموس. جرّب الكلمة من غير نهاية (مثلاً Wohnung بدل Wohnungen).
                </p>
              )}

              {machine?.example_de && (
                <div dir="ltr" className="mt-2 text-left text-xs text-slate-600 bg-slate-50 rounded-lg p-2">
                  <p>{machine.example_de}</p>
                  <p className="text-slate-500">{machine.example_ar}</p>
                  <p className="text-xs text-slate-500 mt-2">ترجمة آلية</p>
                </div>
              )}
              {entry?.found && (
                <p className="text-xs text-slate-500 mt-2">
                  المعنى من ويكشنري الألماني (de.wiktionary.org).
                </p>
              )}

              <div className="flex gap-2 mt-4">
                <button
                  type="button"
                  onClick={save}
                  disabled={!meaning || saved}
                  className="min-h-11 flex-1 text-xs font-semibold bg-[var(--green-deep)] disabled:bg-[var(--icon-bg)]0 text-white py-2 rounded-lg transition"
                >
                  {saved ? "اتحفظت في البطاقات ✓" : "احفظ الكلمة في البطاقات"}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
