"use client";

import { useEffect, useState } from "react";

type Q = { id: string; text: string; options: string[]; correct: number; why: string };

export default function ProbeExam(props: {
  level: string;
  module: string;
  minutes: number;
  title: string;
  instruction: string;
  passage: string;
  questions: Q[];
}) {
  const [antworten, setAntworten] = useState<Record<string, number>>({});
  const [abgegeben, setAbgegeben] = useState(false);
  const [sekunden, setSekunden] = useState(props.minutes * 60);

  useEffect(() => {
    if (abgegeben) return;
    const t = window.setInterval(() => setSekunden((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => window.clearInterval(t);
  }, [abgegeben]);

  const richtig = props.questions.filter((q) => antworten[q.id] === q.correct).length;
  const falsch = props.questions.filter((q) => antworten[q.id] !== undefined && antworten[q.id] !== q.correct);
  const beantwortet = Object.keys(antworten).length;
  const uhr = `${String(Math.floor(sekunden / 60)).padStart(2, "0")}:${String(sekunden % 60).padStart(2, "0")}`;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-extrabold text-[var(--ink)]">امتحان النهاردة</p>
          <p className="text-xs text-[var(--muted)]">{props.level} · {props.module}</p>
        </div>
        <span className="rounded-full bg-[var(--icon-bg)] px-3 py-1.5 text-sm font-bold tabular-nums text-[var(--green)]">{uhr}</span>
      </div>

      <div className="flex gap-1.5">
        {["Lesen", "Hören", "Schreiben", "Sprechen"].map((m, i) => (
          <span
            key={m}
            className={[
              "flex-1 rounded-lg px-2 py-1 text-center text-[10px] font-bold",
              i === 0 ? "bg-[var(--ink)] text-[var(--paper)]" : "bg-[var(--line)] text-[var(--muted)]",
            ].join(" ")}
          >
            {m}
          </span>
        ))}
      </div>

      <div className="app-card app-pad">
        <p className="text-xs font-bold text-[var(--muted)]">{props.title}</p>
        <p className="mt-1 text-[11px] leading-6 text-[var(--muted)]">{props.instruction}</p>
        <p dir="ltr" className="mt-2 whitespace-pre-line text-sm leading-7 text-[var(--ink)]">{props.passage}</p>
      </div>

      <div className="app-card app-pad space-y-3">
        {props.questions.map((q) => (
          <div key={q.id}>
            <p dir="ltr" className="text-sm font-semibold leading-7 text-[var(--ink)]">{q.text}</p>
            <div className="mt-1.5 flex gap-2">
              {q.options.map((opt, i) => {
                const gewaehlt = antworten[q.id] === i;
                const istRichtig = abgegeben && i === q.correct;
                const istFalsch = abgegeben && gewaehlt && i !== q.correct;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={abgegeben}
                    onClick={() => setAntworten((a) => ({ ...a, [q.id]: i }))}
                    className={[
                      "flex-1 rounded-xl border px-2 py-2 text-xs font-bold",
                      istRichtig ? "border-emerald-500 bg-emerald-50 text-emerald-800" : "",
                      istFalsch ? "border-red-400 bg-red-50 text-red-800" : "",
                      !abgegeben && gewaehlt ? "border-[var(--ink)] bg-[var(--icon-bg)]" : "",
                      !abgegeben && !gewaehlt ? "border-[var(--line)] text-[var(--ink)]" : "",
                    ].join(" ")}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {abgegeben ? <p className="mt-1 text-[11px] leading-6 text-[var(--muted)]">{q.why}</p> : null}
          </div>
        ))}
      </div>

      {!abgegeben ? (
        <button
          type="button"
          disabled={beantwortet < props.questions.length}
          onClick={() => setAbgegeben(true)}
          className="w-full rounded-2xl bg-[var(--ink)] px-4 py-3 text-sm font-bold text-[var(--paper)] disabled:opacity-40"
        >
          تسليم
        </button>
      ) : (
        <div className="app-card app-pad">
          <p className="text-sm font-bold text-[var(--ink)]">نتيجتك: {richtig} من {props.questions.length}</p>
          <p className="mt-1 text-xs text-[var(--muted)]">
            {falsch.length === 0
              ? "مفيش أخطاء في الجزء ده."
              : `أخطاؤك من نوع: ${[...new Set(falsch.map((q) => q.id.split("-q")[0]))].length} نص، وهيتولّد منها تمرين بكرة.`}
          </p>
          {falsch.length > 0 ? (
            <ul className="mt-2 space-y-1">
              {falsch.map((q) => (
                <li key={q.id} dir="ltr" className="text-[11px] leading-6 text-red-700">{q.text}</li>
              ))}
            </ul>
          ) : null}
          <p className="mt-2 text-xs leading-6 text-[var(--green)]">بكرة: تمرين على نفس نوع الغلط، ومش امتحان كامل.</p>
        </div>
      )}
    </div>
  );
}
