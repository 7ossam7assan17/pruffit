"use client";

import PageIntro from "@/app/components/PageIntro";
import { arMitDeutsch } from "@/lib/bidi";
import { useCallback, useEffect, useRef, useState } from "react";

import FrageTitel from "@/app/components/FrageTitel";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { rememberPlace } from "@/lib/resume";
import { recordAnswer, type ErrorType, type Skill } from "@/lib/mastery";

// Published exercises straight from the database. The panel writes them; this
// page reads them with the public key, and row level security decides what it
// may see. Nothing is invented here: if a row has no usable items, it is shown
// as a task without a quiz.

type Level = "A1" | "A2" | "B1" | "B2";

interface Item {
  question?: string;
  options?: string[];
  correctIndex?: number;
  explanation_ar?: string;
}

interface Row {
  id: string;
  level: Level;
  section: string;
  part: number;
  title: string;
  payload: Record<string, unknown>;
}

const SECTION_AR: Record<string, string> = {
  lesen: "قراءة",
  hoeren: "استماع",
  schreiben: "كتابة",
  sprechen: "محادثة",
  grammatik: "قواعد",
  wortschatz: "مفردات",
};

function items(payload: Record<string, unknown>): Item[] {
  const raw = payload.items;
  if (!Array.isArray(raw)) return [];
  return raw.filter((item): item is Item => Boolean(item) && typeof item === "object");
}

function text(payload: Record<string, unknown>, key: string): string {
  const value = payload[key];
  return typeof value === "string" ? value : "";
}

const SKILL_OF: Record<string, Skill> = {
  lesen: "lesen",
  hoeren: "hoeren",
  schreiben: "schreiben",
  grammatik: "grammatik",
  wortschatz: "wortschatz",
  sprechen: "schreiben",
};

// Which kind of mistake a card can produce. The title says what the card
// drills, so the diagnosis comes from the exercise itself.
function errorTypeOf(row: Row): ErrorType {
  if (row.title === "Der, die oder das?") return "artikel";
  if (row.title === "Wie heißt der Plural?") return "Genus";
  if (row.title === "Welche Verbform passt?") return "konjugation";
  return "sonstiges";
}

function Exercise({ row }: { row: Row }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [geprueft, setGeprueft] = useState(false);
  // A card stays one exercise: five items at most, then a single check.
  const quiz = items(row.payload).slice(0, 5);
  const passage = text(row.payload, "transcript_de") || text(row.payload, "passage_de");
  const task = text(row.payload, "task_de");
  const model = text(row.payload, "model_de");
  const audio = text(row.payload, "audioSrc");

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span dir="ltr" className="rounded-full bg-[var(--green-deep)] px-2 py-2 text-white">
          {row.level}
        </span>
        <span className="rounded-full border border-slate-200 px-2 py-2 text-slate-600">
          {SECTION_AR[row.section] ?? row.section}
        </span>
        {row.part > 0 && (
          <span dir="ltr" className="rounded-full border border-slate-200 px-2 py-2 text-slate-600">
            Teil {row.part}
          </span>
        )}
      </div>
      <FrageTitel
        text={row.title}
        className="mt-4 [&>p]:text-lg [&>p]:font-semibold [&>p]:text-slate-900"
      />

      {audio && (
        <audio controls src={audio} className="mt-4 w-full">
          <track kind="captions" />
        </audio>
      )}

      {passage && (
        <details className="mt-4 rounded-xl bg-slate-50 p-4">
          <summary className="cursor-pointer text-sm text-slate-600">النص (بعد أن تحاول)</summary>
          <p dir="ltr" className="mt-2 text-right leading-7 text-slate-700">
            {passage}
          </p>
        </details>
      )}

      {task && (
        <p dir="ltr" className="mt-4 whitespace-pre-line rounded-xl bg-amber-50 p-4 text-right leading-7 text-slate-800">
          {task}
        </p>
      )}

      {quiz.length > 0 && (
        <ol className="mt-4 divide-y divide-slate-100">
          {quiz.map((item, index) => {
            const chosen = picked[index];
            const answered = chosen !== undefined;
            const correct = answered && chosen === item.correctIndex;
            return (
              <li key={index} className="py-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <FrageTitel text={item.question ?? ""} />
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    {(item.options ?? []).map((option, optionIndex) => {
                      const isChosen = chosen === optionIndex;
                      const isRight = optionIndex === item.correctIndex;
                      const style = !geprueft
                        ? isChosen
                          ? "border-[var(--green-deep)] bg-[var(--green-deep)] text-white"
                          : "border-slate-200 hover:bg-slate-50"
                        : isRight
                          ? "border-emerald-300 bg-[var(--icon-bg)] text-emerald-800"
                          : isChosen
                            ? "border-rose-300 bg-rose-50 text-rose-700"
                            : "border-slate-200 text-slate-400";
                      return (
                        <button
                          key={optionIndex}
                          onClick={() => {
                            if (geprueft) return;
                            setPicked((prev) => ({ ...prev, [index]: optionIndex }));
                          }}
                          className={`rounded-lg border px-3 py-1.5 text-sm ${style}`}
                        >
                          <span dir="ltr">{option}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                {geprueft && (
                  <p className={`mt-2 text-xs ${correct ? "text-emerald-700" : "text-rose-700"}`}>
                    {arMitDeutsch(
                      item.explanation_ar || (correct ? "إجابة صحيحة." : "إجابة خاطئة."),
                    )}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      )}

      {quiz.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {!geprueft ? (
            <button
              onClick={() => {
                setGeprueft(true);
                // Every item feeds the mastery model: the skill, the topic of
                // the card, and the kind of mistake when it was wrong.
                const skill = SKILL_OF[row.section] ?? "grammatik";
                const topic = String((row.payload as Record<string, unknown>).thema ?? row.title);
                quiz.forEach((item, index) => {
                  const correct = picked[index] === item.correctIndex;
                  recordAnswer({ skill, topic, correct, errorType: correct ? undefined : errorTypeOf(row) });
                });
              }}
              disabled={Object.keys(picked).length === 0}
              className="min-h-10 rounded-xl bg-[var(--green-deep)] px-5 text-sm font-semibold text-white disabled:bg-slate-300"
            >
              تحقق
            </button>
          ) : (
            <>
              <span className="text-sm font-semibold text-slate-800">
                {quiz.filter((item, index) => picked[index] === item.correctIndex).length} من {quiz.length} صح
              </span>
              <button
                onClick={() => {
                  setPicked({});
                  setGeprueft(false);
                }}
                className="min-h-10 rounded-xl border border-slate-200 px-4 text-sm text-slate-700"
              >
                إعادة
              </button>
            </>
          )}
        </div>
      )}

      {model && (
        <details className="mt-4 rounded-xl bg-slate-50 p-4">
          <summary className="cursor-pointer text-sm text-slate-600">نموذج إجابة</summary>
          <p dir="ltr" className="mt-2 whitespace-pre-line text-right leading-7 text-slate-700">
            {model}
          </p>
        </details>
      )}
    </article>
  );
}

// The bank is close to a thousand rows now, so the page takes them a screenful
// at a time instead of all at once. The order is the same as before and the
// cards look the same: only how many of them are fetched and drawn up front has
// changed. A sentinel below the last card asks for the next page as the reader
// comes down to it.
const SEITE = 40;

export default function UebungenClient() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  const [fertig, setFertig] = useState(false);
  const [laedt, setLaedt] = useState(false);
  const sentinel = useRef<HTMLDivElement | null>(null);
  const laeuft = useRef(false);

  const lade = useCallback(async (ab: number) => {
    const sb = supabase();
    if (!sb) {
      setRows([]);
      setFertig(true);
      return;
    }
    if (laeuft.current) return;
    laeuft.current = true;
    setLaedt(true);
    const { data, error: loadError } = await sb
      .from("exercises")
      .select("id,level,section,part,title,payload")
      .order("level")
      .order("section")
      .order("part")
      .order("position")
      .order("id")
      .range(ab, ab + SEITE - 1);
    if (loadError) {
      setError(loadError.message);
      setRows((prev) => prev ?? []);
      setFertig(true);
    } else {
      const seite = (data ?? []) as Row[];
      setRows((prev) => [...(prev ?? []), ...seite]);
      if (seite.length < SEITE) setFertig(true);
    }
    laeuft.current = false;
    setLaedt(false);
  }, []);

  useEffect(() => {
    void lade(0);
    rememberPlace({ href: "/uebungen", label: "تمارين إضافية", sub: "من حيث وقفت" });
  }, [lade]);

  useEffect(() => {
    const knoten = sentinel.current;
    if (!knoten || fertig || !rows) return;
    const beobachter = new IntersectionObserver(
      (eintraege) => {
        if (eintraege.some((eintrag) => eintrag.isIntersecting)) {
          void lade(rows.length);
        }
      },
      { rootMargin: "800px 0px" },
    );
    beobachter.observe(knoten);
    return () => beobachter.disconnect();
  }, [rows, fertig, lade]);

  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-10">
      <PageIntro
        kicker="ÜBUNGEN"
        title="تمارين إضافية"
        lead="قراءة واستماع وكتابة، مع شرح عربي."
      />

      {rows === null && (
        <div className="mt-6 space-y-4" aria-hidden="true">
          {[0, 1, 2].map((platz) => (
            <div
              key={platz}
              className="animate-pulse rounded-2xl border border-slate-200 p-5"
            >
              <div className="h-3 w-24 rounded bg-slate-200" />
              <div className="mt-4 h-4 w-3/4 rounded bg-slate-200" />
              <div className="mt-3 h-3 w-1/2 rounded bg-slate-200" />
            </div>
          ))}
        </div>
      )}
      {error && <p className="mt-8 text-rose-700">مشكلة في التحميل: {error}</p>}
      {rows && rows.length === 0 && (
        <p className="mt-8 rounded-2xl border border-dashed border-slate-300 p-6 text-slate-500">
          لا توجد تمارين منشورة بعد. أول ما تنشر تمرين من اللوحة سيظهر هنا.
        </p>
      )}

      <div className="mt-6 space-y-4">
        {(rows ?? []).map((row) => (
          <Exercise key={row.id} row={row} />
        ))}
      </div>

      {rows && rows.length > 0 && !fertig && (
        <div ref={sentinel} className="mt-6 h-1" aria-hidden="true" />
      )}
      {rows && laedt && (
        <p className="mt-4 text-center text-sm text-slate-500">نحمّل…</p>
      )}

      <p className="mt-10 text-sm text-slate-500">
        <Link href="/hoeren" className="text-sky-700 hover:underline">
          رجوع للاستماع
        </Link>
      </p>
    </main>
  );
}
