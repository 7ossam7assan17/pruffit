"use client";

import PageIntro from "@/app/components/PageIntro";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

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

function Exercise({ row }: { row: Row }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const quiz = items(row.payload);
  const passage = text(row.payload, "transcript_de") || text(row.payload, "passage_de");
  const task = text(row.payload, "task_de");
  const model = text(row.payload, "model_de");
  const audio = text(row.payload, "audioSrc");

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span dir="ltr" className="rounded-full bg-slate-900 px-2 py-2 text-white">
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
      <h2 dir="ltr" className="mt-4 text-right text-lg font-semibold text-slate-900">
        {row.title}
      </h2>

      {audio && (
        <audio controls src={audio} className="mt-4 w-full">
          <track kind="captions" />
        </audio>
      )}

      {passage && (
        <details className="mt-4 rounded-xl bg-slate-50 p-4">
          <summary className="cursor-pointer text-sm text-slate-600">النص (بعد ما تحاول)</summary>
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
        <ol className="mt-4 space-y-4">
          {quiz.map((item, index) => {
            const chosen = picked[index];
            const answered = chosen !== undefined;
            const correct = answered && chosen === item.correctIndex;
            return (
              <li key={index}>
                <p dir="ltr" className="text-right font-medium text-slate-800">
                  {item.question}
                </p>
                <div className="mt-2 space-y-2">
                  {(item.options ?? []).map((option, optionIndex) => {
                    const isChosen = chosen === optionIndex;
                    const isRight = optionIndex === item.correctIndex;
                    const style = !answered
                      ? "border-slate-200 hover:bg-slate-50"
                      : isRight
                        ? "border-emerald-300 bg-emerald-50"
                        : isChosen
                          ? "border-rose-300 bg-rose-50"
                          : "border-slate-200";
                    return (
                      <button
                        key={optionIndex}
                        onClick={() => setPicked((prev) => ({ ...prev, [index]: optionIndex }))}
                        className={`block w-full rounded-lg border px-4 py-2 text-right text-sm ${style}`}
                      >
                        <span dir="ltr">{option}</span>
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <p className={`mt-2 text-sm ${correct ? "text-emerald-700" : "text-rose-700"}`}>
                    {item.explanation_ar || (correct ? "إجابة صح." : "إجابة غلط.")}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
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

export default function UebungenClient() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const sb = supabase();
    if (!sb) {
      setRows([]);
      return;
    }
    let active = true;
    sb.from("exercises")
      .select("id,level,section,part,title,payload")
      .order("level")
      .order("section")
      .order("part")
      .order("position")
      .then(({ data, error: loadError }) => {
        if (!active) return;
        if (loadError) {
          setError(loadError.message);
          setRows([]);
          return;
        }
        setRows((data ?? []) as Row[]);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-10">
      <PageIntro
        kicker="ÜBUNGEN"
        title="تمارين إضافية"
        lead="تمارين قراءة واستماع وكتابة ومحادثة بمستويات B1 وB2، مع الإجابة وشرحها بالعربي."
      />
      <p className="mt-2 text-slate-600">
        تمارين منشورة من لوحة التأليف. مش امتحانات جوته الرسمية — تدريب على نفس الشكل.
      </p>

      {rows === null && <p className="mt-8 text-slate-500">بنحمّل…</p>}
      {error && <p className="mt-8 text-rose-700">مشكلة في التحميل: {error}</p>}
      {rows && rows.length === 0 && (
        <p className="mt-8 rounded-2xl border border-dashed border-slate-300 p-6 text-slate-500">
          لسه مفيش تمارين منشورة. أول ما تنشر تمرين من اللوحة هيظهر هنا.
        </p>
      )}

      <div className="mt-6 space-y-4">
        {(rows ?? []).map((row) => (
          <Exercise key={row.id} row={row} />
        ))}
      </div>

      <p className="mt-10 text-sm text-slate-500">
        <Link href="/hoeren" className="text-sky-700 hover:underline">
          رجوع للاستماع
        </Link>
      </p>
    </main>
  );
}
