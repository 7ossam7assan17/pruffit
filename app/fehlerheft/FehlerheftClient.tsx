"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

import {
  readFehler,
  reviewEntry,
  SKILL_META,
  type FehlerEntry,
  type FehlerSkill,
} from "@/lib/fehlerheft";

type Mode = "list" | "quiz";

const SKILL_ORDER: FehlerSkill[] = ["lesen", "hoeren", "wortschatz", "grammatik", "schreiben"];

export default function FehlerheftClient({ embedded = false }: { embedded?: boolean } = {}) {
  const [entries, setEntries] = useState<FehlerEntry[]>([]);
  const [mode, setMode] = useState<Mode>("list");
  const [queue, setQueue] = useState<FehlerEntry[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [reviewedThisRun, setReviewedThisRun] = useState(0);

  const refresh = useCallback(() => setEntries(readFehler()), []);

  useEffect(() => {
    refresh();
    const onChange = () => refresh();
    window.addEventListener("pruffit-fehlerheft", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("pruffit-fehlerheft", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, [refresh]);

  const grouped = useMemo(() => {
    const map = new Map<FehlerSkill, FehlerEntry[]>();
    for (const entry of entries) {
      const list = map.get(entry.skill) ?? [];
      list.push(entry);
      map.set(entry.skill, list);
    }
    return SKILL_ORDER.filter((skill) => map.has(skill)).map((skill) => ({ skill, list: map.get(skill) ?? [] }));
  }, [entries]);

  function startQuiz() {
    const shuffled = [...entries].sort(() => Math.random() - 0.5);
    setQueue(shuffled);
    setIndex(0);
    setPicked(null);
    setMessage(null);
    setReviewedThisRun(0);
    setMode("quiz");
  }

  function answer(choice: number) {
    const entry = queue[index];
    if (!entry || picked !== null) return;
    setPicked(choice);
    const correct = choice === entry.correct;
    const result = reviewEntry(entry.id, correct);
    setReviewedThisRun((value) => value + (correct ? 1 : 0));
    setMessage(
      correct
        ? result.cleared
          ? "صحيح — والسؤال خرج من الدفتر بعد إجابتين صحيحتين متتاليتين."
          : "صحيح. يحتاج إجابة صحيحة أخرى ليخرج السؤال من الدفتر."
        : "خطأ مرة أخرى — السؤال ظل في الدفتر وسيعود إليك.",
    );
    refresh();
  }

  function next() {
    setPicked(null);
    setMessage(null);
    if (index + 1 >= queue.length) {
      setMode("list");
      return;
    }
    setIndex(index + 1);
  }

  const current = queue[index];

  return (
    <main dir="rtl" className={embedded ? "text-slate-900" : "min-h-screen bg-slate-50 pb-16 text-slate-900"}>
      <div className={embedded ? "" : "mx-auto mt-6 max-w-3xl px-4"}>
        {mode === "list" && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="mt-2 text-sm leading-6 text-slate-600">
                كل سؤال أخطأت فيه في أي تدريب أو امتحان يُسجل هنا وحده، ومعه إجابتك والإجابة الصحيحة وسببها.
                السؤال يخرج من الدفتر حين تجيب عنه إجابة صحيحة مرتين متتاليتين.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-slate-100 px-4 py-2 text-slate-700">
                  في الدفتر: <span dir="ltr">{entries.length}</span>
                </span>
                <span className="rounded-full bg-[var(--icon-bg)] px-4 py-2 text-[var(--green)]">
                  تمت مراجعتها في هذه الجلسة: <span dir="ltr">{reviewedThisRun}</span>
                </span>
              </div>
              {entries.length > 0 ? (
                <button
                  type="button"
                  onClick={startQuiz}
                  className="mt-4 rounded-xl bg-[var(--green-deep)] px-6 py-4 text-sm font-bold text-white hover:bg-[var(--green-lift)]"
                >
                  راجع أخطائي
                </button>
              ) : (
                <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5">
                  <p className="text-sm font-bold text-slate-800">الدفتر فارغ بعد</p>
                  <p className="mt-2 max-w-[52ch] text-sm leading-6 text-slate-600">
                    ابدأ تدريبًا من الأسفل، وأول خطأ ستجده هنا بانتظارك.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link
                      href="/lesen"
                      className="inline-flex min-h-11 items-center rounded-xl bg-[var(--green-deep)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--green-lift)]"
                    >
                      ابدأ تدريب قراءة
                    </Link>
                    <Link
                      href="/hoeren"
                      className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                    >
                      تدريب استماع
                    </Link>
                    <Link
                      href="/grammatik"
                      className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                    >
                      تدريب جرامر
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {grouped.map(({ skill, list }) => (
              <section key={skill} className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold">
                    {SKILL_META[skill].ar} <span dir="ltr" className="text-xs font-normal text-slate-400">{SKILL_META[skill].de}</span>
                  </h2>
                  <span className="rounded-full bg-slate-100 px-2 py-2 text-xs text-slate-700" dir="ltr">{list.length}</span>
                </div>
                <ul className="mt-4 space-y-4">
                  {list.map((entry) => (
                    <li key={entry.id} className="rounded-xl bg-slate-50 p-4">
                      <p dir="ltr" className="text-sm font-semibold text-slate-900">{entry.question}</p>
                      <p className="mt-2 text-xs text-rose-700">
                        إجابتك: <span dir="ltr">{entry.options[entry.chosen] ?? "—"}</span>
                      </p>
                      <p className="mt-2 text-xs font-semibold text-emerald-700">
                        الصحيح: <span dir="ltr">{entry.options[entry.correct] ?? "—"}</span>
                      </p>
                      {entry.why && <p className="mt-2 text-xs leading-6 text-slate-600">{entry.why}</p>}
                      <p className="mt-2 text-xs text-slate-400">
                        {entry.source}
                        {entry.level ? ` · ${entry.level}` : ""}
                        {entry.streak > 0 ? ` · إجابات صحيحة متتالية: ${entry.streak}` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        {mode === "quiz" && current && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>سؤال <span dir="ltr">{index + 1}</span> من <span dir="ltr">{queue.length}</span></span>
                <span>{SKILL_META[current.skill].ar}</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-[var(--green-deep)]" style={{ width: `${((index + 1) / queue.length) * 100}%` }} />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p dir="ltr" className="text-base font-semibold leading-8 text-slate-900">{current.question}</p>
              <div className="mt-4 space-y-2">
                {current.options.map((option, i) => {
                  const isPicked = picked === i;
                  const isCorrect = i === current.correct;
                  const tone =
                    picked === null
                      ? "border-slate-200 bg-slate-50 hover:border-[var(--gold-soft)] hover:bg-[var(--icon-bg)]"
                      : isCorrect
                        ? "border-emerald-400 bg-[var(--icon-bg)]"
                        : isPicked
                          ? "border-rose-400 bg-rose-50"
                          : "border-slate-200 bg-slate-50";
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => answer(i)}
                      disabled={picked !== null}
                      className={`w-full rounded-xl border px-4 py-4 text-right text-sm font-medium transition ${tone}`}
                    >
                      <span dir="ltr" className="block">{option}</span>
                    </button>
                  );
                })}
              </div>
              {message && (
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                  {message}
                  {current.why && <p className="mt-2 text-xs leading-6 text-amber-800">{current.why}</p>}
                </div>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={next}
                  disabled={picked === null}
                  className="min-h-11 rounded-xl bg-[var(--green-deep)] px-4 py-2 text-sm font-semibold text-white disabled:bg-slate-300"
                >
                  {index + 1 >= queue.length ? "أنهيت المراجعة" : "السؤال التالي"}
                </button>
                <button
                  type="button"
                  onClick={() => setMode("list")}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  رجوع للدفتر
                </button>
              </div>
            </div>
          </div>
        )}

        {mode === "quiz" && !current && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-700">لا توجد أسئلة في الدفتر الآن.</p>
            <button type="button" onClick={() => setMode("list")} className="mt-4 rounded-xl bg-[var(--green-deep)] px-4 py-2 text-sm font-semibold text-white">
              رجوع للدفتر
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
