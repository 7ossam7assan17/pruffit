"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

import MobileMenu from "@/app/components/MobileMenu";
import { PremiumBadge } from "@/app/components/PlanState";
import FehlerheftClient from "@/app/fehlerheft/FehlerheftClient";
import { readFehler } from "@/lib/fehlerheft";
import { activityCovers, readPlanActivity } from "@/lib/plan-activity";
import { cheerFor } from "@/lib/encourage";
import { allResults } from "@/lib/results";
import {
  balanceDay,
  dateKey,
  daysLeft,
  dayNumber,
  KIND_META,
  parseDateKey,
  planForDay,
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
  const [activityTick, setActivityTick] = useState(0);
  const [draftDate, setDraftDate] = useState("");
  const [openDay, setOpenDay] = useState<string | null>(null);
  const [extraTasks, setExtraTasks] = useState(0);
  const [tune, setTune] = useState<"harder" | "lighter" | null>(null);
  const [wrongYesterday, setWrongYesterday] = useState(0);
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

  // Done means the learner really did the task: either a page reported the
  // activity, or an older manual tick is still stored from before that existed.
  const isDone = useCallback(
    (date: string, key: string) =>
      Boolean(stored.done[`${date}|${key}`]) || activityCovers(readPlanActivity(date), key),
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

  // One path for the day: what is still missing from earlier days comes first,
  // then today's tasks, so the student walks the line from the top.
  const todayItems = useMemo(
    () => planForDay(pools, level, dayNumber(today), { tune, extra: extraTasks }),
    [pools, level, today, tune, extraTasks],
  );
  const reviewItem: PlanItem = {
    key: "review:fehler",
    kind: "review",
    labelAr: "مراجعة أخطاء أمس",
    title: wrongYesterday > 0 ? `${wrongYesterday} غلطة من أمس` : "مفيش أخطاء مسجلة أمس",
    detail: "راجع اللي غلطت فيه أمس قبل ما تبدأ النهارده",
    href: "/fehlerheft",
    minutes: 5,
  };

  const roadmap = [
    ...day.carried.slice(0, 2).map(({ item, from }) => ({
      item,
      note: `فايت من ${arabicDate(parseDateKey(from) ?? today)}`,
    })),
    { item: reviewItem, note: undefined as string | undefined },
    ...todayItems.map((item) => ({ item, note: undefined as string | undefined })),
  ];
  const allDone = totalToday > 0 && doneToday === totalToday;

  // The whole course, not just today. Every day of it is open: a student can
  // work ahead, and a student who finishes today still has tomorrow in front of
  // them instead of an empty page.
  const COURSE_DAYS = 30;
  const course = useMemo(() => {
    const start = parseDateKey(stored.startedAt ?? todayKey) ?? today;
    const end = stored.examDate ? parseDateKey(stored.examDate) : null;
    const span = end ? dayNumber(end) - dayNumber(start) + 1 : COURSE_DAYS;
    const length = Math.max(1, Math.min(120, span));
    const todayNum = dayNumber(today);
    const days: {
      key: string;
      date: Date;
      items: PlanItem[];
      doneCount: number;
      state: "done" | "today" | "past" | "next";
    }[] = [];
    for (let i = 0; i < length; i += 1) {
      const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      const key = dateKey(date);
      const items = planForDay(pools, level, dayNumber(date));
      const doneCount = items.filter((item) => isDone(key, item.key)).length;
      const state =
        items.length > 0 && doneCount === items.length
          ? "done"
          : dayNumber(date) === todayNum
            ? "today"
            : dayNumber(date) < todayNum
              ? "past"
              : "next";
      days.push({ key, date, items, doneCount, state });
    }
    return days;
  }, [stored.startedAt, stored.examDate, pools, level, isDone, today, todayKey]);

  const courseDone = course.filter((day) => day.state === "done").length;
  const nextOpenDay = course.find((day) => day.state === "next" && day.key > todayKey);

  // Month → weeks → days. A week carries a subject taken from its own content,
  // and the weeks get harder: groundwork first, timed exam practice last.
  const WEEK_SHAPE = ["تأسيس", "بناء", "تدريب", "امتحان"];
  const weeks = useMemo(() => {
    const out: {
      index: number;
      days: typeof course;
      doneCount: number;
      pct: number;
      topic: string;
      shape: string;
    }[] = [];
    for (let i = 0; i < course.length; i += 7) {
      const days = course.slice(i, i + 7);
      const doneCount = days.filter((day) => day.state === "done").length;
      const firstItem = days.flatMap((day) => day.items)[0];
      const listening = days.flatMap((day) => day.items).find((item) => item.kind === "hoeren");
      out.push({
        index: i / 7,
        days,
        doneCount,
        pct: days.length ? Math.round((doneCount / days.length) * 100) : 0,
        topic: listening?.title ?? firstItem?.title ?? "أساسيات",
        shape: WEEK_SHAPE[Math.min(WEEK_SHAPE.length - 1, Math.floor(i / 7))] ?? "تدريب",
      });
    }
    return out;
  }, [course]);

  const currentWeek = weeks.findIndex((week) => week.days.some((day) => day.key === todayKey));
  const [openWeek, setOpenWeek] = useState<number | null>(null);
  useEffect(() => {
    if (openWeek === null && currentWeek >= 0) setOpenWeek(currentWeek);
  }, [currentWeek, openWeek]);

  // Mistakes recorded today become a review task on tomorrow, so the plan reacts
  // to what actually went wrong instead of only to the calendar.
  const [wrongToday, setWrongToday] = useState(0);
  useEffect(() => {
    const midnight = new Date();
    midnight.setHours(0, 0, 0, 0);
    const entries = readFehler();
    setWrongToday(entries.filter((entry) => entry.createdAt >= midnight.getTime()).length);
    const dayBefore = midnight.getTime() - 24 * 60 * 60 * 1000;
    setWrongYesterday(
      entries.filter((entry) => entry.createdAt >= dayBefore && entry.createdAt < midnight.getTime()).length,
    );

    // Yesterday's own results decide today's shape: a strong day adds a task, a
    // weak one swaps the writing task for going over the mistakes.
    const scored = allResults().filter((result) => {
      const at = result.createdAt;
      return at >= dayBefore && at < midnight.getTime() && result.maxScore > 0;
    });
    if (scored.length > 0) {
      const pct = scored.reduce((sum, result) => sum + (result.score / result.maxScore) * 100, 0) / scored.length;
      setTune(pct >= 80 ? "harder" : pct < 50 ? "lighter" : null);
    }
  }, []);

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

  useEffect(() => {
    const bump = () => setActivityTick((value) => value + 1);
    window.addEventListener("pruffit:plan-activity", bump);
    window.addEventListener("focus", bump);
    return () => {
      window.removeEventListener("pruffit:plan-activity", bump);
      window.removeEventListener("focus", bump);
    };
  }, []);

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
        <div className="mx-auto flex min-h-14 max-w-3xl items-center justify-between gap-2 px-4 py-2">
          <div className="min-[1025px]:hidden"><MobileMenu /></div>
          <Link href="/" className="shrink-0 text-base font-bold text-blue-600 sm:text-lg">PrüfFit</Link>
          <span className="flex min-w-0 items-center gap-1.5">
            <span className="flex min-h-11 shrink-0 items-center rounded-full bg-blue-700 px-5 text-sm font-bold text-white">
              خطتي
            </span>
            <PremiumBadge className="shrink-0 px-2 py-0.5 text-[10px]" />
          </span>
        </div>
      </header>

      <div className="mx-auto mt-4 max-w-3xl px-4">
        <div className="flex gap-2 rounded-2xl border border-slate-200 bg-white p-2">
          <button
            type="button"
            onClick={() => setTab("plan")}
            className={`flex-1 rounded-xl px-4 py-2 text-sm font-bold transition ${tab === "plan" ? "bg-blue-700 text-white" : "text-slate-600 hover:bg-slate-50"}`}
          >
            خطة النهارده
          </button>
          <button
            type="button"
            onClick={() => setTab("fehler")}
            className={`flex-1 rounded-xl px-4 py-2 text-sm font-bold transition ${tab === "fehler" ? "bg-blue-700 text-white" : "text-slate-600 hover:bg-slate-50"}`}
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
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h1 className="text-lg font-bold">النهارده</h1>
                <span className="text-xs text-slate-500">{loaded ? arabicDate(today) : ""}</span>
              </div>

              {countdown ? (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-4 py-2 text-sm font-bold ${
                      remaining !== null && remaining <= 7 && remaining >= 0
                        ? "bg-rose-50 text-rose-700"
                        : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    {countdown}
                  </span>
                  {examDateLabel && (
                    <span className="text-xs text-slate-600">
                      نهاية هدفك <span dir="ltr" className="font-bold">{level}</span> — {arabicDate(examDateLabel)}
                    </span>
                  )}
                </div>
              ) : (
                <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                  الخطة شغالة من غير أي تاريخ: 30 يوم من أول يوم بدأت فيه. لو عايز تخلص في تاريخ معين، حدده تحت
                  والكورس بيتوزّع على الأيام اللي لحد التاريخ ده.
                </p>
              )}

              {totalToday > 0 && (
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>خلصت <span dir="ltr" className="font-bold">{doneToday}</span> من <span dir="ltr" className="font-bold">{totalToday}</span></span>
                    <span>حوالي <span dir="ltr">{roadmap.reduce((sum, entry) => sum + entry.item.minutes, 0)}</span> دقيقة</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all"
                      style={{ width: `${totalToday ? Math.round((doneToday / totalToday) * 100) : 0}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setExtraTasks((value) => value + 2)}
                  className="min-h-11 rounded-xl border border-blue-300 bg-blue-50 px-4 text-xs font-bold text-blue-800"
                >
                  عايز أكتر
                </button>
                {extraTasks > 0 && (
                  <span className="text-xs text-slate-500">ضفت {extraTasks} تاسك زيادة على النهارده</span>
                )}
                {tune === "harder" && (
                  <span className="text-xs font-semibold text-emerald-700">أمس كان يوم قوي — زودنا تاسك</span>
                )}
                {tune === "lighter" && (
                  <span className="text-xs font-semibold text-amber-700">أمس كان فيه غلطات كتير — شلنا الكتابة وركزنا على المراجعة</span>
                )}
              </div>
            </section>

            {day.note && (
              <p className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">{day.note}</p>
            )}

            <section className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold">مسار النهارده</h2>
                <span dir="ltr" className={`text-xs font-bold ${allDone ? "text-emerald-700" : "text-slate-500"}`}>
                  {doneToday}/{totalToday}
                </span>
              </div>

              <div className="relative mt-5">
                <span
                  aria-hidden="true"
                  className={`absolute right-[21px] top-12 bottom-0 w-[3px] rounded-full transition-colors ${allDone ? "bg-emerald-500" : "bg-slate-200"}`}
                />
                <div className="flex items-start gap-4 pb-4">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors ${
                      allDone ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 bg-white text-slate-400"
                    }`}
                  >
                    {allDone ? "✓" : `${totalToday ? Math.round((doneToday / totalToday) * 100) : 0}%`}
                  </span>
                  <div className="pt-2">
                    <p className={`text-sm font-bold ${allDone ? "text-emerald-700" : "text-slate-900"}`}>
                      {allDone ? "خلصت خطة النهارده ✓" : "محطة النهارده"}
                    </p>
                    {allDone && (
                      <p dir="ltr" lang="de" className="mt-1 text-xs font-semibold text-emerald-800">
                        {cheerFor(doneToday).de} —{" "}
                        <span dir="rtl" className="font-normal text-slate-600">{cheerFor(doneToday).ar}</span>
                      </p>
                    )}
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {totalToday === 0
                        ? "مفيش عناصر متاحة للمستوى ده دلوقتي."
                        : `خلصت ${doneToday} من ${totalToday}. العلامة بتتحط لوحدها أول ما تخلص التمرين فعلًا.`}
                    </p>
                  </div>
                </div>

                <ul className="space-y-3">
                  {roadmap.map((entry, index) => (
                    <Station
                      key={entry.item.key}
                      item={entry.item}
                      done={isDone(todayKey, entry.item.key)}
                      note={entry.note}
                      isLast={index === roadmap.length - 1}
                    />
                  ))}
                </ul>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold">خطة الشهر</h2>
                <span dir="ltr" className="text-xs font-bold text-slate-500">
                  {courseDone}/{course.length}
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all"
                  style={{ width: `${course.length ? Math.round((courseDone / course.length) * 100) : 0}%` }}
                />
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                {stored.examDate && examDateLabel
                  ? `الكورس موزّع لحد ${arabicDate(examDateLabel)}: ${course.length} يوم في ${weeks.length} أسابيع.`
                  : `${course.length} يوم في ${weeks.length} أسابيع من أول يوم بدأت فيه. تقدر تحدد تاريخ نهاية تحت والكورس يتوزّع عليه.`}
                {" "}كل أسبوع بموضوعه، والصعوبة بتزيد كل أسبوع.
              </p>

              <ul className="mt-4 space-y-2">
                {weeks.map((week) => {
                  const open = openWeek === week.index;
                  const first = week.days[0];
                  const last = week.days[week.days.length - 1];
                  const isCurrent = week.index === currentWeek;
                  return (
                    <li
                      key={week.index}
                      className={`rounded-xl border ${isCurrent ? "border-blue-300 bg-blue-50" : "border-slate-200 bg-slate-50"}`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenWeek(open ? null : week.index)}
                        aria-expanded={open}
                        className="flex min-h-12 w-full items-center gap-3 p-3 text-right"
                      >
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-bold ${
                            week.pct === 100
                              ? "border-emerald-600 bg-emerald-600 text-white"
                              : isCurrent
                                ? "border-blue-600 bg-white text-blue-700"
                                : "border-slate-300 bg-white text-slate-500"
                          }`}
                        >
                          {week.pct === 100 ? "✓" : `${week.doneCount}/${week.days.length}`}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-bold text-slate-900">
                            الأسبوع {week.index + 1} · {first.date.getDate()}/{first.date.getMonth() + 1}
                            {last && last !== first ? ` – ${last.date.getDate()}/${last.date.getMonth() + 1}` : ""}
                          </span>
                          <span className="block truncate text-xs text-slate-500">
                            {week.shape} — موضوعه: <span dir="auto">{week.topic}</span>
                          </span>
                        </span>
                        <span aria-hidden="true" className="text-xs text-slate-400">{open ? "▲" : "▼"}</span>
                      </button>

                      {open && (
                        <div className="px-3 pb-3">
                          <div className="h-1.5 overflow-hidden rounded-full bg-white">
                            <div className="h-full rounded-full bg-emerald-500" style={{ width: `${week.pct}%` }} />
                          </div>
                          <ul className="mt-3 space-y-2">
                            {week.days.map((entry) => {
                              const isToday = entry.key === todayKey;
                              const dayOpen = openDay === entry.key;
                              const label =
                                entry.state === "done"
                                  ? "خلص"
                                  : isToday
                                    ? "النهارده"
                                    : entry.state === "past"
                                      ? "فات"
                                      : "لسه جاي";
                              const tone =
                                entry.state === "done"
                                  ? "border-emerald-300 bg-emerald-50"
                                  : isToday
                                    ? "border-blue-300 bg-white"
                                    : "border-slate-200 bg-white";
                              const dayIndex = course.indexOf(entry);
                              const reviewTask =
                                wrongToday > 0 && dayIndex > 0 && course[dayIndex - 1]?.key === todayKey;
                              return (
                                <li key={entry.key} className={`rounded-xl border ${tone}`}>
                                  <button
                                    type="button"
                                    onClick={() => setOpenDay(dayOpen ? null : entry.key)}
                                    aria-expanded={dayOpen}
                                    className="flex min-h-12 w-full items-center gap-3 p-3 text-right"
                                  >
                                    <span
                                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-bold ${
                                        entry.state === "done"
                                          ? "border-emerald-600 bg-emerald-600 text-white"
                                          : isToday
                                            ? "border-blue-600 bg-white text-blue-700"
                                            : "border-slate-300 bg-white text-slate-500"
                                      }`}
                                    >
                                      {entry.state === "done" ? "✓" : `${entry.doneCount}/${entry.items.length}`}
                                    </span>
                                    <span className="min-w-0 flex-1">
                                      <span className="block text-sm font-bold text-slate-900">
                                        {entry.date.toLocaleDateString("ar-EG", { weekday: "long" })} · {entry.date.getDate()}/{entry.date.getMonth() + 1}
                                      </span>
                                      <span className="block text-xs text-slate-500">
                                        {label} — {entry.items.length} تاسك
                                        {reviewTask ? " + مراجعة أخطاء" : ""}
                                      </span>
                                    </span>
                                    <span aria-hidden="true" className="text-xs text-slate-400">{dayOpen ? "▲" : "▼"}</span>
                                  </button>

                                  {dayOpen && (
                                    <ul className="space-y-2 px-3 pb-3">
                                      {reviewTask && (
                                        <li className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-3">
                                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-amber-400 bg-white text-xs font-bold text-amber-700">
                                            ↺
                                          </span>
                                          <div className="min-w-0 flex-1">
                                            <p className="text-xs font-semibold text-amber-900">
                                              مراجعة أخطاء أمس — {wrongToday} غلطة
                                            </p>
                                            <Link href="/fehlerheft" className="mt-1 inline-block text-xs font-bold text-amber-800 underline">
                                              افتح دفتر الأخطاء
                                            </Link>
                                          </div>
                                        </li>
                                      )}
                                      {entry.items.map((item) => {
                                        const done = isDone(entry.key, item.key);
                                        return (
                                          <li key={item.key} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3">
                                            <span
                                              aria-hidden={!done}
                                              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${
                                                done ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-200 bg-white text-slate-300"
                                              }`}
                                            >
                                              ✓
                                            </span>
                                            <div className="min-w-0 flex-1">
                                              <p className="text-xs font-semibold text-slate-900">
                                                {item.labelAr} · <span dir="auto">{item.title}</span>
                                              </p>
                                              <Link href={item.href} className="mt-1 inline-block text-xs font-bold text-blue-700 underline">
                                                افتح التدريب
                                              </Link>
                                            </div>
                                          </li>
                                        );
                                      })}
                                    </ul>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-base font-bold">تاريخ النهاية اللي مستهدفه والمستوى</h2>
              <div className="mt-4 flex flex-wrap items-end gap-4">
                <label className="flex-1 min-w-[180px] text-xs font-semibold text-slate-600">
                  تاريخ النهاية (اختياري)
                  <input
                    type="date"
                    value={draftDate}
                    onChange={(event) => setDraftDate(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-2 text-sm font-normal text-slate-900"
                  />
                </label>
                <div className="text-xs font-semibold text-slate-600">
                  المستوى
                  <div className="mt-2 flex gap-2">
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
                  className="min-h-11 rounded-xl bg-blue-700 px-6 text-sm font-bold text-white hover:bg-blue-800"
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
              <p className="mt-4 text-xs leading-5 text-slate-500">
                التاريخ ده اختياري ومالوش لازمة عشان تبدأ: لو حطيته، الكورس بيتوزّع على الأيام اللي لحد التاريخ ده.
                ولو سيبته فاضي، الكورس بيمشي 30 يوم من أول يوم بدأت فيه. ولو فاتك يوم أو يومين، الناقص بيرجع معاك
                والنهارده بيبقى أقصر بدل ما يتكدس عليك.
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

function Station({
  item,
  done,
  note,
  isLast,
}: {
  item: PlanItem;
  done: boolean;
  note?: string;
  isLast: boolean;
}) {
  return (
    <li className="relative pr-14">
      {!isLast && (
        <span
          aria-hidden="true"
          className={`absolute right-[21px] top-12 -bottom-3 w-[3px] rounded-full transition-colors ${done ? "bg-emerald-500" : "bg-slate-200"}`}
        />
      )}
      <span
        aria-hidden={!done}
        className={`absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border-2 text-base font-bold ${
          done ? "border-emerald-600 bg-emerald-600 text-white shadow-sm" : "border-slate-200 bg-white text-slate-300"
        }`}
      >
        ✓
      </span>
      <div
        className={`rounded-2xl border p-4 transition ${done ? "border-emerald-300 bg-emerald-50" : "border-slate-200 bg-slate-50"}`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-2 py-2 text-xs font-bold ring-1 ${
              done ? "bg-white text-emerald-700 ring-emerald-200" : "bg-white text-slate-600 ring-slate-200"
            }`}
          >
            {item.labelAr}
          </span>
          <span className="text-xs text-slate-400">{KIND_META[item.kind].de}</span>
        </div>
        <p dir="auto" className={`mt-2 text-sm font-semibold ${done ? "text-emerald-900 line-through" : "text-slate-900"}`}>
          {item.title}
        </p>
        <p className="mt-2 text-xs leading-5 text-slate-600">{item.detail}</p>
        {note && <p className="mt-2 text-xs font-semibold text-amber-700">{note}</p>}
        <Link href={item.href} className="mt-2 inline-block text-xs font-bold text-blue-700 underline">
          افتح التدريب
        </Link>
      </div>
    </li>
  );
}
