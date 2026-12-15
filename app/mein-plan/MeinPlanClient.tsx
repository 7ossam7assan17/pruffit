"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

import MobileMenu from "@/app/components/MobileMenu";
import FehlerheftClient from "@/app/fehlerheft/FehlerheftClient";
import {
  balanceDay,
  dateKey,
  daysLeft,
  KIND_META,
  parseDateKey,
  type PlanItem,
  type PlanLevel,
  type PlanPools,
} from "@/lib/examplan";

const KEY = "pruffit.examplan.v1";

interface Stored {
  examDate?: string;
  level: PlanLevel;
  startedAt?: string;
  done: Record<string, true>;
}

function readStored(): Stored {
  if (typeof window === "undefined") return { level: "B1", done: {} };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { level: "B1", done: {} };
    const parsed = JSON.parse(raw) as Partial<Stored>;
    return {
      examDate: typeof parsed.examDate === "string" ? parsed.examDate : undefined,
      startedAt: typeof parsed.startedAt === "string" ? parsed.startedAt : undefined,
      level: parsed.level === "B2" ? "B2" : "B1",
      done: parsed.done && typeof parsed.done === "object" ? (parsed.done as Record<string, true>) : {},
    };
  } catch {
    return { level: "B1", done: {} };
  }
}

function saveStored(value: Stored) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    // storage blocked: the plan still shows for this visit
  }
}

// Arabic month names with Latin digits, the way the rest of the site writes
// numbers: two digit systems on one screen read as a mistake.
function arabicDate(date: Date): string {
  return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function MeinPlanClient({ pools }: { pools: PlanPools }) {
  const [tab, setTab] = useState<"plan" | "fehler">("plan");
  const [stored, setStored] = useState<Stored>({ level: "B1", done: {} });
  const [loaded, setLoaded] = useState(false);
  const [draftDate, setDraftDate] = useState("");
  const [draftLevel, setDraftLevel] = useState<PlanLevel>("B1");

  useEffect(() => {
    const value = readStored();
    if (!value.startedAt) {
      value.startedAt = dateKey(new Date());
      saveStored(value);
    }
    setStored(value);
    setDraftDate(value.examDate ?? "");
    setDraftLevel(value.level);
    setLoaded(true);
  }, []);

  const today = useMemo(() => new Date(), []);
  const todayKey = dateKey(today);
  const level = stored.level;

  const isDone = useCallback(
    (date: string, key: string) => Boolean(stored.done[`${date}|${key}`]),
    [stored.done],
  );

  const day = useMemo(
    () => balanceDay(pools, level, today, isDone, stored.startedAt),
    [pools, level, today, isDone, stored.startedAt],
  );

  const remaining = stored.examDate ? daysLeft(stored.examDate, today) : null;
  const examDateLabel = stored.examDate ? parseDateKey(stored.examDate) : null;

  const doneToday = [...day.fresh, ...day.carried.map((entry) => entry.item)].filter((item) =>
    isDone(todayKey, item.key),
  ).length;
  const totalToday = day.fresh.length + day.carried.length;

  function toggle(item: PlanItem, date = todayKey) {
    setStored((current) => {
      const key = `${date}|${item.key}`;
      const done = { ...current.done };
      if (done[key]) delete done[key];
      else done[key] = true;
      const next = { ...current, done };
      saveStored(next);
      return next;
    });
  }

  function saveExamDate() {
    const next: Stored = {
      ...stored,
      examDate: draftDate || undefined,
      level: draftLevel,
      startedAt: stored.startedAt ?? dateKey(new Date()),
    };
    setStored(next);
    saveStored(next);
  }

  function clearExamDate() {
    const next: Stored = { ...stored, examDate: undefined };
    setStored(next);
    saveStored(next);
    setDraftDate("");
  }

  function changeLevel(value: PlanLevel) {
    setDraftLevel(value);
    const next: Stored = { ...stored, level: value };
    setStored(next);
    saveStored(next);
  }

  const countdown =
    remaining === null
      ? null
      : remaining > 1
        ? `باقي ${remaining} يوم`
        : remaining === 1
          ? "باقي يوم واحد"
          : remaining === 0
            ? "امتحانك النهارده"
            : `الامتحان كان قبله ${Math.abs(remaining)} يوم`;

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 pb-16 text-slate-900">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
        <div className="mx-auto flex min-h-14 max-w-3xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <Link href="/" className="text-lg font-bold text-blue-600">PrüfFit</Link>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">خطتي</span>
        </div>
      </header>

      <div className="mx-auto mt-4 max-w-3xl px-4">
        <div className="flex gap-2 rounded-2xl border border-slate-200 bg-white p-1.5">
          <button
            type="button"
            onClick={() => setTab("plan")}
            className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-bold transition ${tab === "plan" ? "bg-blue-700 text-white" : "text-slate-600 hover:bg-slate-50"}`}
          >
            خطة النهارده
          </button>
          <button
            type="button"
            onClick={() => setTab("fehler")}
            className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-bold transition ${tab === "fehler" ? "bg-blue-700 text-white" : "text-slate-600 hover:bg-slate-50"}`}
          >
            دفتر الأخطاء
          </button>
        </div>

        {tab === "fehler" && (
          <div className="mt-4">
            <FehlerheftClient embedded />
          </div>
        )}

        {tab === "plan" && (
          <div className="mt-4 space-y-4">
            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h1 className="text-xl font-bold">النهارده</h1>
                <span className="text-xs text-slate-500">{loaded ? arabicDate(today) : ""}</span>
              </div>

              {countdown ? (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-bold ${
                      remaining !== null && remaining <= 7 && remaining >= 0
                        ? "bg-rose-50 text-rose-700"
                        : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    {countdown}
                  </span>
                  {examDateLabel && (
                    <span className="text-xs text-slate-600">
                      امتحان <span dir="ltr" className="font-bold">{level}</span> — {arabicDate(examDateLabel)}
                    </span>
                  )}
                </div>
              ) : (
                <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-600">
                  حدد تاريخ امتحانك والمستوى تحت، والخطة هتتظبط على الأيام اللي فاضلة. الخطة شغالة من غير تاريخ برضه،
                  والتاريخ اختياري ومش بيمنعك من أي حاجة.
                </p>
              )}

              {totalToday > 0 && (
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>خلصت <span dir="ltr" className="font-bold">{doneToday}</span> من <span dir="ltr" className="font-bold">{totalToday}</span></span>
                    <span>حوالي <span dir="ltr">{day.fresh.reduce((sum, item) => sum + item.minutes, 0)}</span> دقيقة</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all"
                      style={{ width: `${totalToday ? Math.round((doneToday / totalToday) * 100) : 0}%` }}
                    />
                  </div>
                </div>
              )}
            </section>

            {day.note && (
              <p className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-sm leading-6 text-amber-900">{day.note}</p>
            )}

            {day.carried.length > 0 && (
              <section className="rounded-2xl border border-amber-200 bg-white p-4">
                <h2 className="text-base font-bold text-amber-900">ناقص من الأيام اللي فاتت</h2>
                <ul className="mt-3 space-y-2">
                  {day.carried.map(({ item, from }) => (
                    <li key={`${from}-${item.key}`}>
                      <PlanRow item={item} done={isDone(todayKey, item.key)} onToggle={() => toggle(item)} note={`فايت من ${arabicDate(parseDateKey(from) ?? today)}`} />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="rounded-2xl border border-slate-200 bg-white p-4">
              <h2 className="text-base font-bold">خطة النهارده</h2>
              <ul className="mt-3 space-y-2">
                {day.fresh.map((item) => (
                  <li key={item.key}>
                    <PlanRow item={item} done={isDone(todayKey, item.key)} onToggle={() => toggle(item)} />
                  </li>
                ))}
              </ul>
              {day.fresh.length === 0 && (
                <p className="mt-3 text-sm text-slate-600">مفيش عناصر متاحة للمستوى ده دلوقتي.</p>
              )}
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-base font-bold">تاريخ الامتحان والمستوى</h2>
              <div className="mt-3 flex flex-wrap items-end gap-3">
                <label className="flex-1 min-w-[180px] text-xs font-semibold text-slate-600">
                  تاريخ الامتحان
                  <input
                    type="date"
                    value={draftDate}
                    onChange={(event) => setDraftDate(event.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal text-slate-900"
                  />
                </label>
                <div className="text-xs font-semibold text-slate-600">
                  المستوى
                  <div className="mt-1 flex gap-2">
                    {(["B1", "B2"] as PlanLevel[]).map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => changeLevel(value)}
                        className={`min-h-11 rounded-xl border px-4 text-sm font-bold ${
                          level === value ? "border-blue-700 bg-blue-700 text-white" : "border-slate-300 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <span dir="ltr">{value}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={saveExamDate}
                  className="min-h-11 rounded-xl bg-blue-700 px-5 text-sm font-bold text-white hover:bg-blue-800"
                >
                  احفظ
                </button>
                {stored.examDate && (
                  <button
                    type="button"
                    onClick={clearExamDate}
                    className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    امسح التاريخ
                  </button>
                )}
              </div>
              <p className="mt-3 text-[11px] leading-5 text-slate-500">
                الخطة بتتغير كل يوم لوحدها من محتوى الموقع. لو فاتك يوم أو يومين، الناقص بيرجع معاك والنهارده بيبقى أقصر
                بدل ما يتكدس عليك.
              </p>
            </section>

            <p className="text-center text-xs text-slate-500">
              غلطت في سؤال؟ هيتسجل لوحده في{" "}
              <button type="button" onClick={() => setTab("fehler")} className="font-bold text-blue-700 underline">
                دفتر الأخطاء
              </button>
              .
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

function PlanRow({
  item,
  done,
  onToggle,
  note,
}: {
  item: PlanItem;
  done: boolean;
  onToggle: () => void;
  note?: string;
}) {
  return (
    <div className={`flex items-start gap-3 rounded-xl border p-3 ${done ? "border-emerald-200 bg-emerald-50" : "border-slate-200 bg-slate-50"}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={done}
        aria-label={done ? "شيل علامة الإنجاز" : "علّم كمنجز"}
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-bold ${
          done ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-400 bg-white text-transparent"
        }`}
      >
        ✓
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-slate-600 ring-1 ring-slate-200">
            {item.labelAr}
          </span>
          <span className="text-[10px] text-slate-400">{KIND_META[item.kind].de}</span>
        </div>
        <p dir="auto" className={`mt-1 text-sm font-semibold ${done ? "text-emerald-900 line-through" : "text-slate-900"}`}>
          {item.title}
        </p>
        <p className="mt-0.5 text-xs leading-5 text-slate-600">{item.detail}</p>
        {note && <p className="mt-1 text-[10px] font-semibold text-amber-700">{note}</p>}
        <Link href={item.href} className="mt-2 inline-block text-xs font-bold text-blue-700 underline">
          افتح التدريب
        </Link>
      </div>
    </div>
  );
}
