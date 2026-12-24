"use client";

import Link from "next/link";
import { arMitDeutsch } from "@/lib/bidi";
import { useCallback, useEffect, useState } from "react";

import { cheerFor } from "@/lib/encourage";

// The front page shows one real grammar question from the platform's own bank:
// the full sentence with its gap, the choices, and the reason in Arabic the
// moment it is answered. Every question carries its level on the card, and a
// new one is drawn on every visit and on demand.

export interface GrammarItem {
  id: string;
  level: string;
  frage: string;
  options: string[];
  correctIndex: number;
  erklaerung_ar: string;
}

const LAST_KEY = "pruffit.homegrammar.last";

function pick(items: GrammarItem[], avoid: string | null): GrammarItem {
  const pool = avoid && items.length > 1 ? items.filter((item) => item.id !== avoid) : items;
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function HomeGrammar({ items }: { items: GrammarItem[] }) {
  const [item, setItem] = useState<GrammarItem>(items[0]);
  const [picked, setPicked] = useState<number | null>(null);

  const draw = useCallback(
    (avoid?: string | null) => {
      const next = pick(items, avoid ?? null);
      setItem(next);
      setPicked(null);
      try {
        window.localStorage.setItem(LAST_KEY, next.id);
      } catch {
        // storage blocked: the draw still works, it just cannot avoid repeats
      }
    },
    [items],
  );

  // A different question on every load, never the one this visitor saw last.
  useEffect(() => {
    let last: string | null = null;
    try {
      last = window.localStorage.getItem(LAST_KEY);
    } catch {
      last = null;
    }
    draw(last);
  }, [draw]);

  const answered = picked !== null;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 text-right sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-normal text-slate-500">سؤال جرامر حقيقي من بنك المنصة</span>
        <span className="text-xs font-normal text-slate-500">
          <span dir="ltr">{item.level}</span> · Grammatik
        </span>
      </div>

      <p dir="ltr" lang="de" className="mt-4 text-[17px] font-bold leading-8 text-slate-900">
        {item.frage}
      </p>

      <div className="mt-4 grid gap-2">
        {item.options.map((option, index) => {
          const isPicked = picked === index;
          const isRight = index === item.correctIndex;
          const tone = !answered
            ? "border-slate-200 bg-white text-slate-800 hover:border-[var(--green)]"
            : isRight
              ? "border-emerald-600 bg-[var(--icon-bg)] font-semibold text-[var(--green)]"
              : isPicked
                ? "border-rose-500 bg-rose-50 font-semibold text-rose-900"
                : "border-slate-200 bg-white text-slate-400";
          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => setPicked(index)}
              className={`w-full min-h-12 rounded-xl border-2 px-4 py-2 text-right text-base transition ${tone}`}
            >
              <span dir="ltr">{option}</span>
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-700">
          <p className={`mb-1 font-bold ${picked === item.correctIndex ? "text-emerald-700" : "text-rose-700"}`}>
            {picked === item.correctIndex ? "إجابة صحيحة ✓" : "إجابة خاطئة ✗"}
          </p>
          {arMitDeutsch(item.erklaerung_ar)}
          {picked === item.correctIndex && (
            <p dir="ltr" lang="de" className="mt-2 text-xs font-semibold text-[var(--green)]">
              {cheerFor(item.id.length).de} —{" "}
              <span dir="rtl" className="font-normal text-slate-600">{cheerFor(item.id.length).ar}</span>
            </p>
          )}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Link
          href="/einstufung"
          className="flex min-h-12 items-center rounded-xl bg-[var(--green-deep)] px-5 text-sm font-bold text-white hover:bg-[var(--green-lift)]"
        >
          اعرف مستواك في ١٥ سؤال
        </Link>
        <button
          type="button"
          onClick={() => draw(item.id)}
          className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          سؤال آخر
        </button>
      </div>
    </div>
  );
}
