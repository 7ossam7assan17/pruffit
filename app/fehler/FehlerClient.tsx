"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { allResults, syncResults, type SavedResult } from "@/lib/results";
import { allCards, type CorrectionCard } from "@/lib/cards";
import { CATEGORIES, classify, type MistakeCategory } from "@/lib/mistakes";
import { SectionIcon, type SectionKey } from "@/app/components/Section";
import Mark from "@/app/components/Mark";

interface MistakePair {
  id: string;
  wrong: string;
  right: string;
  note: string;
  source: string;
  category: MistakeCategory;
}

function pairsFromCards(cards: CorrectionCard[]): MistakePair[] {
  return cards.map((card) => ({
    id: card.id,
    wrong: card.wrong,
    right: card.right,
    note: card.note,
    source: card.source,
    category: classify(card.wrong, card.right),
  }));
}

// Corrections are also stored inside each graded attempt, so the map still has
// data if the card deck was cleared on this device.
function pairsFromResults(results: SavedResult[]): MistakePair[] {
  const out: MistakePair[] = [];
  for (const result of results) {
    const corrections = (result.detail as { corrections?: unknown })?.corrections;
    if (!Array.isArray(corrections)) continue;
    corrections.forEach((raw, index) => {
      const item = raw as { original?: unknown; corrected?: unknown; explanation_ar?: unknown };
      if (typeof item?.original !== "string" || typeof item?.corrected !== "string") return;
      if (!item.original.trim() || !item.corrected.trim()) return;
      out.push({
        id: `${result.id}-${index}`,
        wrong: item.original,
        right: item.corrected,
        note: typeof item.explanation_ar === "string" ? item.explanation_ar : "",
        source: result.kind,
        category: classify(item.original, item.corrected),
      });
    });
  }
  return out;
}

const SOURCE_AR: Record<string, string> = {
  schreiben: "Schreiben",
  sprechen: "Sprechen",
  teil2: "Sprechen Teil 2",
  lesen: "Lesen",
  hoeren: "Hören",
  modellsatz: "Modellsatz",
};

export default function FehlerClient() {
  const [results, setResults] = useState<SavedResult[]>([]);
  const [cards, setCards] = useState<CorrectionCard[]>([]);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<MistakeCategory | null>(null);

  useEffect(() => {
    let active = true;
    const load = () => {
      setResults(allResults());
      setCards(allCards());
    };
    load();
    setReady(true);
    void syncResults().then(() => {
      if (active) load();
    });
    return () => {
      active = false;
    };
  }, []);

  const pairs = useMemo(() => {
    if (!ready) return [];
    const fromCards = pairsFromCards(cards);
    const seen = new Set(fromCards.map((pair) => `${pair.wrong.trim().toLowerCase()}=>${pair.right.trim().toLowerCase()}`));
    const extra = pairsFromResults(results).filter(
      (pair) => !seen.has(`${pair.wrong.trim().toLowerCase()}=>${pair.right.trim().toLowerCase()}`),
    );
    return [...fromCards, ...extra];
  }, [ready, cards, results]);

  const counts = useMemo(() => {
    const map = new Map<MistakeCategory, number>();
    for (const pair of pairs) map.set(pair.category, (map.get(pair.category) ?? 0) + 1);
    return [...map.entries()]
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count);
  }, [pairs]);

  const total = pairs.length;
  const top = counts[0];
  const maxCount = top?.count ?? 1;

  const bySource = useMemo(() => {
    const map = new Map<string, number>();
    for (const pair of pairs) map.set(pair.source, (map.get(pair.source) ?? 0) + 1);
    return [...map.entries()].sort((a, b) => b[1] - a[1]);
  }, [pairs]);

  // Comprehension misses are not grammar mistakes, so they are counted apart:
  // a wrong answer in Lesen or Hören is a reading or listening miss.
  const comprehension = useMemo(() => {
    const out: Partial<Record<SectionKey, number>> = {};
    for (const result of results) {
      if (result.section !== "lesen" && result.section !== "hoeren") continue;
      const wrong = (result.detail as { wrong?: unknown })?.wrong;
      const count = Array.isArray(wrong) ? wrong.length : Math.max(0, result.maxScore - result.score);
      out[result.section] = (out[result.section] ?? 0) + count;
    }
    return out;
  }, [results]);

  const shown = selected ? pairs.filter((pair) => pair.category === selected) : [];

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="font-bold text-[var(--green)] text-lg shrink-0">PrüfFit</Link>
            <span className="text-xs font-medium bg-rose-50 text-rose-700 min-h-11 min-h-11 px-4 py-2 rounded-full">
            خريطة الأخطاء
            </span>
          </div>
          <div className="hidden min-[1025px]:flex flex-wrap items-center gap-x-4 gap-y-2 min-w-0 pb-2 text-xs [&_a]:text-xs sm:flex-nowrap sm:overflow-x-auto sm:whitespace-nowrap sm:pb-0 sm:text-xs sm:[&_a]:text-xs">
            <Link href="/fortschritt" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-[var(--green)]">
              تقدمي
            </Link>
            <Link href="/mein-plan" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-[var(--green)]">
              خطتي
            </Link>
            <Link href="/karten" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-[var(--green)]">
              بطاقاتي
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 mt-8 space-y-4">
        <div>
          <h1 className="text-lg font-bold">خريطة الأخطاء</h1>
          <p className="text-xs text-slate-500 mt-2">
            كل خطأ يُسجَّل عليك، مصنَّفًا بعدد. التصنيف بقواعد لغوية على تصحيح المصحح نفسه — لا تخمين ولا أرقام مزوّقة.
          </p>
        </div>

        {total === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center card-soft">
            <Mark className="w-12 mx-auto mb-4" />
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              لا توجد أخطاء مسجلة بعد. أول موضوع تكتبه في مصحح Schreiben أو تسجّله في Sprechen، سيتحول كل تصحيح هنا
              إلى خريطة تُريك أكثر أنواع الأخطاء تكرارًا.
            </p>
            <Link
              href="/grader"
              className="inline-block bg-[var(--green-deep)] hover:bg-[var(--green-lift)] text-white font-semibold px-6 py-4 rounded-xl transition"
            >
              ابدأ بموضوع Schreiben
            </Link>
          </div>
        ) : (
          <>
            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft animate-rise">
              <div className="flex items-center gap-6">
                <div className="shrink-0 text-center">
                  <div className="text-3xl font-extrabold text-slate-900">{total}</div>
                  <div className="text-xs text-slate-500 mt-2">خطأ مسجَّل</div>
                </div>
                <div className="flex-1 text-sm">
                  {top ? (
                    <p className="leading-relaxed">
                      أكثر نوع تكرره:{" "}
                      <span className="font-bold">{CATEGORIES[top.category].ar}</span> —{" "}
                      <span className="font-bold">{top.count}</span> من {total} (
                      {Math.round((top.count / total) * 100)}%).{" "}
                      <span className="text-slate-500">{CATEGORIES[top.category].hint}.</span>
                    </p>
                  ) : null}
                  <div className="flex flex-wrap gap-2 mt-4">
                    <Link href="/karten" className="min-h-11 text-xs font-semibold bg-white border border-slate-300 hover:bg-slate-50 min-h-11 min-h-11 px-4 py-2 rounded-lg transition">
                      راجع البطاقات
                    </Link>
                    <Link href="/grader" className="min-h-11 text-xs font-semibold bg-[var(--green-deep)] hover:bg-[var(--green-lift)] text-white min-h-11 min-h-11 px-4 py-2 rounded-lg transition">
                      اكتب موضوعًا جديدًا
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
              <h2 className="font-bold mb-2">أخطاؤك حسب النوع</h2>
              <p className="text-xs text-slate-500 mb-4">اضغط على أي نوع لترى الأخطاء نفسها.</p>
              <div className="space-y-2">
                {counts.map(({ category, count }) => {
                  const isSelected = selected === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelected(isSelected ? null : category)}
                      className={`w-full text-right rounded-xl px-4 py-2 transition border ${isSelected ? "bg-[var(--icon-bg)] border-[var(--line)]" : "bg-slate-50 border-slate-200 hover:border-[var(--line)]"}`}
                    >
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <span className="text-sm font-semibold">
                          {CATEGORIES[category].ar}
                          <span dir="ltr" className="text-xs font-normal text-slate-400 mr-2"> {CATEGORIES[category].de}</span>
                        </span>
                        <span dir="ltr" className="text-xs font-bold text-slate-700 shrink-0">{count}</span>
                      </div>
                      <span className="block h-2 rounded-full bg-slate-200 overflow-hidden">
                        <span
                          className="block h-full rounded-full bg-rose-400"
                          style={{ width: `${Math.max(6, Math.round((count / maxCount) * 100))}%` }}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {selected && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold">{CATEGORIES[selected].ar} — {shown.length} خطأ</h2>
                  <button type="button" onClick={() => setSelected(null)} className="text-xs text-slate-500 hover:text-[var(--green)]">
                    إغلاق
                  </button>
                </div>
                <ul className="space-y-2">
                  {shown.map((pair) => (
                    <li key={pair.id} className="bg-slate-50 rounded-xl p-4 text-sm">
                      <div dir="ltr" className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="text-rose-600 line-through">{pair.wrong}</span>
                        <span className="text-slate-400">→</span>
                        <span className="text-emerald-700 font-bold">{pair.right}</span>
                      </div>
                      {pair.note && <p className="text-xs text-slate-600 mt-2 leading-relaxed">{pair.note}</p>}
                      <p className="text-xs text-slate-400 mt-2">{SOURCE_AR[pair.source] ?? pair.source}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
                <h2 className="font-bold mb-4">الأخطاء قادمة من أين</h2>
                <div className="space-y-2">
                  {bySource.map(([source, count]) => (
                    <div key={source} className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-2">
                      <span dir="ltr" className="text-sm font-semibold text-slate-700">{SOURCE_AR[source] ?? source}</span>
                      <span dir="ltr" className="text-sm font-bold">{count}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
                <h2 className="font-bold mb-2">أخطاء الفهم (Lesen و Hören)</h2>
                <p className="text-xs text-slate-500 mb-4">هذه ليست أخطاء قواعد، فتُحسب وحدها: إجابات خاطئة في القراءة والاستماع.</p>
                <div className="space-y-2">
                  {(["lesen", "hoeren"] as const).map((section) => (
                    <div key={section} className="flex items-center gap-4 bg-slate-50 rounded-xl px-4 py-2">
                      <SectionIcon section={section} className="w-4 h-4 text-slate-500" />
                      <span dir="ltr" className="text-sm font-semibold flex-1">{section === "lesen" ? "Lesen" : "Hören"}</span>
                      <span dir="ltr" className="text-sm font-bold">
                        {comprehension[section] ?? 0}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        <p className="text-xs text-slate-400 leading-relaxed">
          التصنيف يعمل على كل تصحيح محفوظ عندك: يقارن ما كتبته بما هو مفترض، ويحدد نوع الخطأ (أداة، حرف جر،
          ترتيب، تصريف، إملاء…). إن لم يكن نوع الخطأ واضحًا يُحسب «أشياء أخرى» بدل التخمين.
        </p>
      </div>
    </main>
  );
}
