"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { allResults, syncResults, percentOf, type SavedResult, type Section } from "@/lib/results";
import { allCards, dueCards } from "@/lib/cards";
import { allStudy, syncStudy, type StudyEntry } from "@/lib/study-log";
import { SECTIONS, SectionIcon, type SectionKey } from "@/app/components/Section";
import Mark from "@/app/components/Mark";

const WEIGHTS: Record<SectionKey, number> = { lesen: 25, hoeren: 25, schreiben: 25, sprechen: 25 };
const MIN_ATTEMPTS = 3;

interface Criterion {
  score?: number;
  max?: number;
  comment_ar?: string;
}

function criteriaOf(result: SavedResult): Record<string, Criterion> {
  const detail = result.detail as { criteria?: Record<string, Criterion> };
  return detail?.criteria ?? {};
}

export default function FortschrittClient() {
  const [results, setResults] = useState<SavedResult[]>([]);
  const [study, setStudy] = useState<StudyEntry[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    setResults(allResults());
    setStudy(allStudy());
    setReady(true);
    void Promise.all([syncResults(), syncStudy()]).then(() => {
      if (active) {
        setResults(allResults());
        setStudy(allStudy());
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const cards = useMemo(() => (ready ? allCards() : []), [ready]);
  const due = useMemo(() => (ready ? dueCards() : []), [ready]);

  const byLevel = useMemo(() => {
    const map = new Map<string, SavedResult[]>();
    for (const result of results) {
      const level = result.level ?? "B1";
      if (!map.has(level)) map.set(level, []);
      map.get(level)!.push(result);
    }
    return map;
  }, [results]);

  const bySection = useMemo(() => {
    const map = new Map<SectionKey, SavedResult[]>();
    for (const key of Object.keys(WEIGHTS) as SectionKey[]) map.set(key, []);
    for (const result of results) {
      const section = (result.section as Section) ?? "schreiben";
      if (map.has(section as SectionKey)) map.get(section as SectionKey)!.push(result);
    }
    return map;
  }, [results]);

  const averages = useMemo(() => {
    const out: Partial<Record<SectionKey, { pct: number; count: number }>> = {};
    for (const [key, list] of bySection) {
      if (list.length === 0) continue;
      const pct = Math.round(list.reduce((sum, item) => sum + percentOf(item), 0) / list.length);
      out[key] = { pct, count: list.length };
    }
    return out;
  }, [bySection]);

  const levelStats = useMemo(() => {
    const out: Partial<Record<"B1" | "B2", { pct: number; count: number }>> = {};
    for (const [level, list] of byLevel) {
      if (level !== "B1" && level !== "B2") continue;
      if (list.length === 0) continue;
      out[level] = {
        pct: Math.round(list.reduce((sum, item) => sum + percentOf(item), 0) / list.length),
        count: list.length,
      };
    }
    return out;
  }, [byLevel]);

  const covered = (Object.keys(averages) as SectionKey[]);
  const readiness = useMemo(() => {
    if (covered.length === 0) return null;
    const weightSum = covered.reduce((sum, key) => sum + WEIGHTS[key], 0);
    const weighted = covered.reduce((sum, key) => sum + (averages[key]?.pct ?? 0) * WEIGHTS[key], 0);
    return Math.round(weighted / weightSum);
  }, [covered, averages]);

  const weakest = useMemo(() => {
    if (covered.length === 0) return null;
    return covered.reduce((lowest, key) =>
      (averages[key]?.pct ?? 100) < (averages[lowest]?.pct ?? 100) ? key : lowest,
    covered[0]);
  }, [covered, averages]);

  const weakestCriteria = useMemo(() => {
    const totals = new Map<string, { score: number; max: number }>();
    for (const result of results) {
      for (const [key, value] of Object.entries(criteriaOf(result))) {
        if (typeof value?.score !== "number") continue;
        const current = totals.get(key) ?? { score: 0, max: 0 };
        current.score += value.score;
        current.max += typeof value.max === "number" ? value.max : 25;
        totals.set(key, current);
      }
    }
    const list = [...totals.entries()]
      .map(([key, value]) => ({ key, pct: value.max > 0 ? Math.round((value.score / value.max) * 100) : 0 }))
      .sort((a, b) => a.pct - b.pct);
    return list[0] ?? null;
  }, [results]);

  const trend = useMemo(() => [...results].reverse().slice(-12), [results]);

  // What the student actually did in the first-week path: tasks ticked and
  // grammar nodes drilled. Both come from the study trail, not from guesses.
  const studyStats = useMemo(() => {
    const tasks = study.filter((entry) => entry.kind === "plan-task");
    const grammar = study.filter((entry) => entry.kind === "grammatik");
    const days = [...new Set(tasks.map((entry) => entry.day))].sort();
    const grammarCorrect = grammar.reduce((sum, entry) => sum + (entry.score ?? 0), 0);
    const grammarTotal = grammar.reduce((sum, entry) => sum + (entry.maxScore ?? 0), 0);
    return {
      tasks: tasks.length,
      days: days.length,
      lastDay: days[days.length - 1] ?? null,
      grammar: grammar.length,
      grammarPct: grammarTotal > 0 ? Math.round((grammarCorrect / grammarTotal) * 100) : null,
    };
  }, [study]);

  const CRITERIA_AR: Record<string, string> = {
    erfuellung: "إتمام المهمة",
    kohaerenz: "ترابط الأفكار",
    wortschatz: "المفردات",
    strukturen: "القواعد",
    aussprache: "النطق",
    aufgabenerfuellung: "إتمام المهمة",
  };

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <Link href="/" className="font-bold text-blue-600 text-lg shrink-0">PrüfFit</Link>
          <div className="hidden min-[1025px]:flex items-center gap-4 text-xs font-medium text-slate-600">
            <Link href="/modellsatz" className="hover:text-blue-600">تدريب بالوقت</Link>
            <Link href="/karten" className="hover:text-blue-600">بطاقاتي</Link>
            <Link href="/mein-plan" className="hover:text-blue-600">خطتي</Link>
            <Link href="/fehler" className="hover:text-blue-600">خريطة الأخطاء</Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 mt-8 space-y-4">
        <h1 className="text-lg font-bold">تقدمي</h1>

        <Link
          href="/start"
          className="flex items-center justify-between gap-4 rounded-2xl border border-blue-200 bg-gradient-to-l from-blue-50 to-white p-4"
        >
          <div>
            <p className="font-semibold text-slate-900">أول أسبوع</p>
            <p className="text-xs text-slate-600">
              {studyStats.tasks === 0
                ? "لسه مبدأتش. امتحان مستوى قصير وبعده خطة أسبوع على أضعف نقاطك."
                : `${studyStats.tasks} تاسك خلصت في ${studyStats.days} ${studyStats.days === 1 ? "يوم" : "أيام"}، و${studyStats.grammar} تدريب جرامر${studyStats.grammarPct !== null ? ` بمتوسط ${studyStats.grammarPct}%` : ""}.`}
            </p>
          </div>
          <span className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white">افتح المسار</span>
        </Link>

        <Link
          href="/grammatik"
          className="flex items-center justify-between gap-4 rounded-2xl border border-indigo-200 bg-gradient-to-l from-indigo-50 to-white p-4"
        >
          <div>
            <p className="font-semibold text-slate-900">خريطة الجرامر</p>
            <p className="text-xs text-slate-600">
              كل قواعد B1 وB2 على خريطة واحدة، والعقدة بتتلون حسب مستواك فيها.
            </p>
          </div>
          <span className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">افتح الخريطة</span>
        </Link>

        {results.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center card-soft">
            <Mark className="w-12 mx-auto mb-4" />
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              لسه مفيش نتايج متسجلة. اعمل تدريب بالوقت أو صحح موضوع، وأول ما تخلص هتلاقي هنا تقدير جاهزيتك
              وإيه اللي محتاج شغل.
            </p>
            <Link
              href="/modellsatz"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-4 rounded-xl transition"
            >
              ابدأ تدريب بالوقت
            </Link>
          </div>
        ) : (
          <>
            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft animate-rise">
              <div className="flex items-center gap-6">
                <div className="relative w-28 h-28 shrink-0">
                  <svg viewBox="0 0 36 36" className="w-28 h-28 -rotate-90">
                    <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--map-grid)" strokeWidth="3.5" />
                    <circle
                      cx="18"
                      cy="18"
                      r="15.5"
                      fill="none"
                      stroke="var(--gold)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray={`${((readiness ?? 0) / 100) * 97.4} 97.4`}
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-2xl font-extrabold text-slate-900">
                    {readiness ?? 0}%
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-bold mb-2">درجة PrüfFit (تقدير من تدريبك)</p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    محسوبة من {results.length} محاولة تدريب مسجلة عندك: كل قسم بوزن متساوي (٢٥٪)، والأقسام اللي عندك
                    فيها نتايج بس هي اللي داخلة في الحساب. مفيش رقم متألّف — وده تقدير من تدريب، مش تنبؤ بنتيجة
                    الامتحان الحقيقي.
                  </p>
                  <Link
                    href="/zertifikat"
                    className="mt-2 inline-block text-xs font-bold text-blue-700 underline"
                  >
                    شهادة PrüfFit — بتتفتح عند ٦٠ في الأجزاء الأربعة
                  </Link>
                  {results.length < MIN_ATTEMPTS && (
                    <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-2 mt-2">
                      الرقم ده تقريبي دلوقتي لأن محاولاتك أقل من {MIN_ATTEMPTS}. كتر المحاولات يخليه أدق.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
              <h2 className="font-bold mb-4">إيه اللي بيشد الرقم لتحت؟</h2>
              <ul className="space-y-2 text-sm">
                {weakest && (
                  <li className="bg-slate-50 rounded-xl p-4">
                    أضعف قسم عندك دلوقتي:{" "}
                    <span className="font-bold">{SECTIONS[weakest].de} ({SECTIONS[weakest].ar})</span> بمتوسط{" "}
                    <span dir="ltr" className="font-bold">{averages[weakest]?.pct}%</span> في{" "}
                    {averages[weakest]?.count} محاولة.
                  </li>
                )}
                {weakestCriteria && (
                  <li className="bg-slate-50 rounded-xl p-4">
                    أضعف معيار في التصحيح:{" "}
                    <span className="font-bold">{CRITERIA_AR[weakestCriteria.key] ?? weakestCriteria.key}</span> بمتوسط{" "}
                    <span dir="ltr" className="font-bold">{weakestCriteria.pct}%</span>.
                  </li>
                )}
                <li className="bg-slate-50 rounded-xl p-4">
                  عندك <span className="font-bold">{cards.length}</span> بطاقة مراجعة
                  {cards.length > 0
                    ? ` — منها ${due.length} مستحقة للمراجعة النهارده، ودي أكتر حاجة هتفرق في القواعد والمفردات.`
                    : " — ابدأ تجمع أخطاءك في البطاقات."}
                </li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {weakest && (
                  <Link
                    href={SECTIONS[weakest].href}
                    className="min-h-11 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white min-h-11 min-h-11 px-4 py-2 rounded-lg transition"
                  >
                    اتمرن على {SECTIONS[weakest].de}
                  </Link>
                )}
                <Link
                  href="/karten"
                  className="min-h-11 text-xs font-semibold bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 min-h-11 min-h-11 px-4 py-2 rounded-lg transition"
                >
                  راجع البطاقات
                </Link>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
              <h2 className="font-bold mb-4">درجاتك في كل قسم</h2>
              <div className="space-y-2">
                {(Object.keys(SECTIONS) as SectionKey[]).map((key) => {
                  const stat = averages[key];
                  return (
                    <div key={key} className="flex items-center gap-4 bg-slate-50 rounded-xl px-4 py-2">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border ${SECTIONS[key].chip}`}>
                        <SectionIcon section={key} className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-semibold flex-1">{SECTIONS[key].de}</span>
                      {stat ? (
                        <span dir="ltr" className="text-sm font-bold text-slate-700">
                          {stat.pct}% <span className="text-xs font-normal text-slate-400">({stat.count})</span>
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">لسه مفيش نتايج</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
              <h2 className="font-bold mb-2">جاهزيتك لكل مستوى</h2>
              <p className="text-xs text-slate-500 mb-4">نفس الحساب، بس على نتايج كل مستوى لوحده.</p>
              <div className="space-y-2">
                {(["B1", "B2"] as const).map((level) => {
                  const stat = levelStats[level];
                  return (
                    <div key={level} className="flex items-center gap-4 bg-slate-50 rounded-xl px-4 py-2">
                      <span dir="ltr" className="text-sm font-extrabold text-slate-700 w-8">
                        {level}
                      </span>
                      <span className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
                        <span
                          className={`block h-full rounded-full ${stat && stat.pct >= 60 ? "bg-emerald-500" : "bg-amber-400"}`}
                          style={{ width: `${stat ? Math.max(3, stat.pct) : 0}%` }}
                        />
                      </span>
                      {stat ? (
                        <span dir="ltr" className="text-sm font-bold text-slate-700">
                          {stat.pct}% <span className="text-xs font-normal text-slate-400">({stat.count})</span>
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">لسه مفيش نتايج</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
              <h2 className="font-bold mb-4">آخر {trend.length} محاولة</h2>
              <div className="flex items-end gap-2 h-24">
                {trend.map((result) => {
                  const pct = Math.max(4, percentOf(result));
                  return (
                    <div
                      key={result.id}
                      title={`${result.kind} — ${pct}%`}
                      className={`flex-1 rounded-t ${pct >= 60 ? "bg-emerald-500" : "bg-amber-400"}`}
                      style={{ height: `${pct}%` }}
                    />
                  );
                })}
              </div>
              <p className="text-xs text-slate-500 mt-2">الأخضر من 60% وأعلى، والعنبري أقل من كده.</p>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
