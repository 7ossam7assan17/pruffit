"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { allResults, syncResults, type SavedResult } from "@/lib/results";
import { allCards, dueCards } from "@/lib/cards";
import { averagePct, buildWeek, sectionPriority, SECTION_DE, SECTION_NAME_AR, type PlanTask } from "@/lib/plan";
import { SectionIcon, type SectionKey } from "@/app/components/Section";
import Mascot from "@/app/components/Mascot";
import { LEIL_DE, leilIntroAr } from "@/lib/persona";

const STORAGE_KEY = "pruffit.plan.v1";

interface StoredPlan {
  weekStart: string;
  done: Record<string, boolean>;
}

function readDone(weekStart: string): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StoredPlan;
    if (!parsed || parsed.weekStart !== weekStart || typeof parsed.done !== "object") return {};
    return parsed.done ?? {};
  } catch {
    return {};
  }
}

function writeDone(weekStart: string, done: Record<string, boolean>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ weekStart, done }));
  } catch {
    // storage blocked: the plan still works, it just will not remember ticks
  }
}

const KIND_STYLE: Record<PlanTask["kind"], { chip: string; label: string }> = {
  lesen: { chip: "bg-sky-50 text-sky-700 border-sky-200", label: "Lesen" },
  hoeren: { chip: "bg-violet-50 text-violet-700 border-violet-200", label: "Hören" },
  schreiben: { chip: "bg-amber-50 text-amber-700 border-amber-200", label: "Schreiben" },
  sprechen: { chip: "bg-emerald-50 text-emerald-700 border-emerald-200", label: "Sprechen" },
  review: { chip: "bg-rose-50 text-rose-700 border-rose-200", label: "مراجعة" },
  exam: { chip: "bg-slate-900 text-white border-slate-900", label: "تدريب بالوقت" },
  grammatik: { chip: "bg-indigo-50 text-indigo-700 border-indigo-200", label: "جرامر" },
};

export default function PlanClient() {
  const [results, setResults] = useState<SavedResult[]>([]);
  const [cards, setCards] = useState(0);
  const [due, setDue] = useState(0);
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    const load = () => {
      setResults(allResults());
      setCards(allCards().length);
      setDue(dueCards().length);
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

  const week = useMemo(() => (ready ? buildWeek({ results, dueCount: due }) : []), [ready, results, due]);

  const weekStart = week[0]?.date ?? "";

  useEffect(() => {
    if (weekStart) setDone(readDone(weekStart));
  }, [weekStart]);

  const priority = useMemo(() => sectionPriority(results), [results]);

  const allTasks = useMemo(() => week.flatMap((day) => day.tasks), [week]);
  const doneCount = allTasks.filter((task) => done[task.id]).length;

  const readiness = useMemo(() => {
    const measured = priority
      .map((section) => ({ section, pct: averagePct(results, section) }))
      .filter((item): item is { section: SectionKey; pct: number } => item.pct !== null);
    if (measured.length === 0) return null;
    return Math.round(measured.reduce((sum, item) => sum + item.pct, 0) / measured.length);
  }, [priority, results]);

  function toggle(taskId: string) {
    const next = { ...done, [taskId]: !done[taskId] };
    setDone(next);
    writeDone(weekStart, next);
  }

  const weakest = priority[0];
  const weakestPct = averagePct(results, weakest);

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="font-bold text-blue-600 text-lg shrink-0">PrüfFit</Link>
            <span className="text-xs font-medium bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
            خطة الأسبوع
            </span>
          </div>
          <div className="hidden min-[1025px]:flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0 pb-0.5 text-[11px] [&_a]:text-[11px] sm:flex-nowrap sm:overflow-x-auto sm:whitespace-nowrap sm:pb-0 sm:text-xs sm:[&_a]:text-xs">
            <Link href="/fortschritt" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              تقدمي
            </Link>
            <Link href="/karten" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              بطاقاتي
            </Link>
            <Link href="/einstufung" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              تحديد المستوى
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 mt-8 space-y-4">
        <div>
          <h1 className="text-xl font-bold">خطة الأسبوع</h1>
          <p className="text-xs text-slate-500 mt-1">
            سبعة أيام، تاسك واضح كل يوم. الخطة بتتولد من نتايجك المحفوظة، وبتتحدث لوحدها أول ما تعمل محاولة جديدة.
            المدد المكتوبة جنب كل تاسك تقدير مننا لحجمه، مش وقت رسمي من جوته.
            <span className="mt-1 block text-[11px] text-slate-400">الخطة دي بيجهزها {LEIL_DE} من نتايجك.</span>
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft animate-rise">
          <h2 className="font-bold mb-3">الخطة دي جاية من فين</h2>
          <ul className="space-y-2 text-sm">
            <li className="bg-slate-50 rounded-xl p-3">
              {readiness === null ? (
                <>لسه مفيش نتايج محفوظة عندك، فالخطة دي بتغطي الأربع أقسام بالتساوي لحد أول محاولة.</>
              ) : (
                <>
                  جاهزيتك الحالية <span dir="ltr" className="font-bold">{readiness}%</span> من{" "}
                  <span className="font-bold">{results.length}</span> محاولة مسجلة.
                </>
              )}
            </li>
            <li className="bg-slate-50 rounded-xl p-3">
              الأولوية في الخطة لـ{" "}
              <span className="font-bold">
                <span dir="ltr">{SECTION_DE[weakest]}</span> — {SECTION_NAME_AR[weakest]}
              </span>
              {weakestPct === null ? " (لسه مفيش نتايج فيه، فبنقيسه الأول)." : (
                <> — أضعف قسم عندك بمتوسط <span dir="ltr" className="font-bold">{weakestPct}%</span>.</>
              )}
            </li>
            <li className="bg-slate-50 rounded-xl p-3">
              {due > 0 ? (
                <>عندك <span className="font-bold">{due}</span> بطاقة مستحقة النهارده من إجمالي {cards}، فدخلت في أيام الخطة.</>
              ) : cards > 0 ? (
                <>عندك <span className="font-bold">{cards}</span> بطاقة مراجعة، ومفيش ولا واحدة مستحقة النهارده.</>
              ) : (
                <>مفيش بطاقات مراجعة لسه — أول موضوع تصححه هيعمل بطاقات من أخطاءك.</>
              )}
            </li>
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 card-soft">
          <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
            <span>خلصت {doneCount} من {allTasks.length} تاسك</span>
            <span dir="ltr" className="font-bold">
              {allTasks.length > 0 ? Math.round((doneCount / allTasks.length) * 100) : 0}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{ width: `${allTasks.length > 0 ? (doneCount / allTasks.length) * 100 : 0}%` }}
            />
          </div>
        </div>

        {week.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center card-soft">
            <Mascot className="w-20 mx-auto mb-3" />
            <p className="text-sm text-slate-600">بنجهز الخطة…</p>
          </div>
        ) : (
          <div className="space-y-3">
            {week.map((day) => {
              const dayDone = day.tasks.length > 0 && day.tasks.every((task) => done[task.id]);
              return (
                <div
                  key={day.date}
                  className={`bg-white border rounded-2xl p-4 card-soft ${day.isToday ? "border-blue-300 ring-1 ring-blue-100" : "border-slate-200"}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm">{day.weekday}</span>
                      <span dir="ltr" className="text-xs text-slate-400">{day.date.slice(5)}</span>
                      {day.isToday && (
                        <span className="text-[10px] font-bold bg-blue-600 text-white px-2 py-0.5 rounded-full">النهارده</span>
                      )}
                    </div>
                    {dayDone && <span className="text-[11px] font-bold text-emerald-600">خلصت اليوم ✓</span>}
                  </div>

                  <div className="space-y-2">
                    {day.tasks.map((task) => {
                      const isDone = Boolean(done[task.id]);
                      const style = KIND_STYLE[task.kind];
                      return (
                        <div
                          key={task.id}
                          className={`flex items-start gap-3 rounded-xl border p-3 transition ${isDone ? "bg-emerald-50/60 border-emerald-200" : "bg-slate-50 border-slate-200"}`}
                        >
                          <button
                            type="button"
                            onClick={() => toggle(task.id)}
                            aria-label={isDone ? "إلغاء إن التاسك خلص" : "علّم التاسك كإنه خلص"}
                            className={`mt-0.5 w-6 h-6 shrink-0 rounded-md border flex items-center justify-center text-xs font-bold transition ${isDone ? "bg-emerald-500 border-emerald-500 text-white" : "bg-white border-slate-300 text-transparent hover:border-emerald-400"}`}
                          >
                            ✓
                          </button>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                              <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${style.chip}`}>
                                {task.kind === "lesen" || task.kind === "hoeren" || task.kind === "schreiben" || task.kind === "sprechen" ? (
                                  <SectionIcon section={task.kind as SectionKey} className="w-3 h-3" />
                                ) : null}
                                {style.label}
                              </span>
                              <span className="text-[10px] text-slate-400">{task.minutes} دقيقة</span>
                            </div>
                            <p className={`text-sm font-semibold ${isDone ? "line-through text-slate-400" : ""}`}>{task.title}</p>
                            <p className="text-xs text-slate-500 leading-relaxed mt-1">{task.detail}</p>
                          </div>
                          <Link
                            href={task.href}
                            className="shrink-0 self-center text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg transition"
                          >
                            ابدأ
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <p className="text-[11px] text-slate-400 leading-relaxed">
          علامة ✓ بتتحفظ على الجهاز، والأسبوع بيبدأ من أول يوم تفتح فيه الصفحة. أول ما تعمل تدريب بالوقت جديد،
          الخطة بتتغير لوحدها على أساس أضعف قسم عندك.
        </p>
      </div>
    </main>
  );
}
