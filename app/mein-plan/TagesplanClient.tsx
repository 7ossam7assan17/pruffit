"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { dateKey } from "@/lib/examplan";
import { lessonsFor, planDays, totalMinutes } from "@/lib/dayplan";
import { doneTodayKeys, setDoneToday } from "@/lib/plan-progress";
import { autoDoneToday } from "@/lib/plan-auto";
import { planFromModel, type SmartItem } from "@/lib/plan-smart";
import ContinueCard from "@/app/components/ContinueCard";
import { clearSettings, readSettings, writeSettings, type PlanGoal, type PlanLevel, type PlanSettings } from "@/lib/plan-settings";
import { currentWeek, readActiveDays, streakCount, type WeekCell } from "@/lib/streak";
import { useSignedIn } from "@/lib/use-signed-in";
import { readStoredPlacement, type StoredPlacement } from "@/lib/placement";

// One plan for the whole platform: two answers and the plan is there. What the
// student picks changes how the lessons and the practice are spread over the days,
// never which lessons they get — every lesson of the level lands on a day.

interface PlanItem {
  key: string;
  kind: "lektion" | "hoeren" | "lesen";
  title: string;
  sub: string;
  href: string;
  minutes: number;
}

interface Today {
  lessons: number;
  exercises: number;
  minutes: number;
  total: number;
  dayIndex: number;
  days: number;
  items: PlanItem[];
}

const LEVELS: { value: PlanLevel; label: string }[] = [
  { value: "A1", label: "A1" },
  { value: "A2", label: "A2" },
  { value: "B1", label: "B1" },
  { value: "B2", label: "B2" },
  { value: "C1", label: "C1" },
];

// What each kind of plan task is called on the row.
const KIND_AR: Record<string, string> = {
  lektion: "درس",
  hoeren: "حوار",
  lesen: "قراءة",
  schreiben: "كتابة",
  grammatik: "قواعد",
};

const LENGTHS = [30, 45, 60, 90];
const LOADS = [0.5, 1, 2];

// Arabic counts three ways: one, two, and three-to-ten. "١ دروس" reads wrong,
// so every count in the day line goes through this.
function zahlWort(n: number, eins: string, zwei: string, viele: string) {
  if (n === 1) return eins;
  if (n === 2) return zwei;
  return `${n} ${viele}`;
}

export default function TagesplanClient() {
  const [settings, setSettings] = useState<PlanSettings | null>(null);
  const [today, setToday] = useState<Today | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [auto, setAuto] = useState<string[]>([]);
  const [smart, setSmart] = useState<SmartItem[]>([]);
  const [week, setWeek] = useState<WeekCell[]>([]);
  const [streak, setStreak] = useState(0);
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(false);
  const [placement, setPlacement] = useState<StoredPlacement | null>(null);

  useEffect(() => setPlacement(readStoredPlacement()), []);

  const [goal, setGoal] = useState<PlanGoal>("learn");
  const [level, setLevel] = useState<PlanLevel>("B1");
  const [examDate, setExamDate] = useState("");
  const [length, setLength] = useState(60);
  const [load, setLoad] = useState(1);

  const refresh = useCallback(async (current: PlanSettings | null) => {
    setDone(doneTodayKeys());
    const days = await readActiveDays();
    setWeek(currentWeek(days));
    setStreak(streakCount(days));
    if (!current) {
      setToday(null);
      setReady(true);
      return;
    }
    const params = new URLSearchParams({ goal: current.goal, level: current.level, startedAt: current.startedAt });
    if (current.examDate) params.set("examDate", current.examDate);
    if (current.days) params.set("days", String(current.days));
    if (current.hoursPerDay) params.set("hoursPerDay", String(current.hoursPerDay));
    const response = await fetch(`/api/plan/today?${params.toString()}`);
    const data = response.ok ? await response.json() : null;
    if (data?.ok) {
      const items: PlanItem[] = data.items ?? [];
      setToday({
        lessons: data.lessons,
        exercises: data.exercises,
        minutes: data.minutes,
        total: data.total,
        dayIndex: data.dayIndex,
        days: data.days,
        items,
      });
      setAuto(autoDoneToday(items));
      setSmart(planFromModel());
    }
    setReady(true);
  }, []);

  useEffect(() => {
    const stored = readSettings();
    setSettings(stored);
    if (stored) {
      setGoal(stored.goal);
      setLevel(stored.level);
      if (stored.examDate) setExamDate(stored.examDate);
      if (stored.days) setLength(stored.days);
      if (stored.hoursPerDay) setLoad(stored.hoursPerDay);
    } else {
      // A fresh form opens on the level the test measured, not on a fixed guess.
      const getestet = readStoredPlacement();
      if (getestet) setLevel(getestet.level);
    }
    void refresh(stored);
  }, [refresh]);

  // A plan above A1 is only built on a level the student has actually tested for.
  const brauchtTest = level !== "A1" && !placement;

  function save() {
    if (brauchtTest) return;
    const next: PlanSettings = {
      goal,
      level,
      startedAt: dateKey(new Date()),
      ...(goal === "exam" && examDate ? { examDate } : {}),
      // The days are not an answer of their own: they follow from how much time
      // the student has each day, so the two can never disagree.
      ...(goal === "exam" ? {} : { hoursPerDay: load }),
    };
    writeSettings(next);
    setSettings(next);
    setEditing(false);
    setReady(false);
    void refresh(next);
  }

  function reset() {
    clearSettings();
    setSettings(null);
    setToday(null);
    setEditing(true);
  }

  function toggle(key: string) {
    const next = setDoneToday(key, !done.includes(key));
    setDone(next);
    void readActiveDays().then((days) => {
      setWeek(currentWeek(days));
      setStreak(streakCount(days));
    });
  }

  // What the work itself finished is written down as a tick, so the percentage
  // and the streak move the moment an exercise ends and the state is still there
  // when the learner comes back to the page.
  useEffect(() => {
    const fehlend = auto.filter((key) => !done.includes(key));
    if (fehlend.length === 0) return;
    let next = done;
    for (const key of fehlend) next = setDoneToday(key, true);
    setDone(next);
    void readActiveDays().then((days) => {
      setWeek(currentWeek(days));
      setStreak(streakCount(days));
    });
  }, [auto, done]);

  // Coming back from a lesson or a reading in the same tab does not reload the
  // page, so the plan looks again when the tab wakes up or an exercise reports.
  useEffect(() => {
    function nachsehen() {
      if (!today) return;
      setAuto(autoDoneToday(today.items));
      setDone(doneTodayKeys());
    }
    const events = ["pruffit:plan-activity", "pruffit:kurs", "focus", "visibilitychange"];
    for (const name of events) window.addEventListener(name, nachsehen);
    return () => {
      for (const name of events) window.removeEventListener(name, nachsehen);
    };
  }, [today]);

  const auth = useSignedIn();
  const kapitel = lessonsFor(level).length;
  // What the level holds and what the answer works out to, so the screen and the
  // saved plan always show the same number.
  const levelMinutes = totalMinutes({ goal, level, startedAt: dateKey(new Date()), hoursPerDay: load });
  const geplanteTage = planDays({ goal, level, startedAt: dateKey(new Date()), hoursPerDay: load });
  // A tick is the stored one or the one the work itself produced.
  const marked = useCallback(
    (key: string) => done.includes(key) || auto.includes(key),
    [done, auto],
  );
  const finished = today ? today.items.filter((item) => marked(item.key)).length : 0;
  const percent = today && today.total > 0 ? Math.round((finished / today.total) * 100) : 0;

  // The plan is kept in an account, so a plan is never built for a visitor who
  // has none: the screen asks for a sign-in first.
  if (auth === "out") {
    return (
      <section className="app-card app-pad mt-4">
        <h2 className="plan-q">الخطة تحتاج حسابًا</h2>
        <p className="plan-hint">
          تُحفظ الخطة في حسابك وتُفتح من أي جهاز، فأنشئ حسابًا مجانيًا أولًا ثم عد إلى هنا.
        </p>
        <Link
          href="/login?next=/mein-plan"
          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--green-deep)] px-5 text-sm font-bold text-white"
        >
          تسجيل الدخول أو إنشاء حساب
        </Link>
      </section>
    );
  }

  if (!ready) {
    return <p className="mt-8 text-sm text-[var(--muted)]">نجهز خطتك…</p>;
  }

  if (!settings || editing) {
    return (
      <div className="mt-4 space-y-4">
        <section className="app-card app-pad">
          <h2 className="plan-q">١. هدفك ماذا؟</h2>
          <div className="plan-choices">
            <button type="button" className={`plan-choice${goal === "exam" ? " is-on" : ""}`} onClick={() => setGoal("exam")}>
              عندي امتحان جوته
            </button>
            <button type="button" className={`plan-choice${goal === "learn" ? " is-on" : ""}`} onClick={() => setGoal("learn")}>
              تعلم من الصفر
            </button>
          </div>

          <h2 className="plan-q mt-5">مستواك</h2>
          <div className="plan-choices">
            {LEVELS.map((item) => (
              <button
                key={item.value}
                type="button"
                className={`plan-choice${level === item.value ? " is-on" : ""}`}
                onClick={() => setLevel(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="plan-hint">
            لا تعرف مستواك؟ <Link href="/einstufung">امتحان تحديد المستوى</Link> في 15 سؤال.
          </p>

          {goal === "exam" ? (
            <>
              <h2 className="plan-q mt-5">٢. تاريخ الامتحان</h2>
              <input
                type="date"
                value={examDate}
                onChange={(event) => setExamDate(event.target.value)}
                className="plan-date"
                aria-label="تاريخ الامتحان"
              />
              <p className="plan-hint">الخطة ستُوزع على الأيام المتبقية قبل هذا التاريخ.</p>
            </>
          ) : (
            <>
              <h2 className="plan-q mt-5">٢. وقتك في اليوم</h2>
              <div className="plan-choices">
                {LOADS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={`plan-choice${load === value ? " is-on" : ""}`}
                    onClick={() => setLoad(value)}
                  >
                    {value === 0.5 ? "نصف ساعة" : value === 1 ? "ساعة" : "ساعتين"}
                  </button>
                ))}
              </div>
              <p className="plan-hint">
                عدد الأيام يُحسب من وقتك في اليوم، لا تكتبه بنفسك: المستوى كله يحتاج{" "}
                <bdi dir="ltr">{Math.round(levelMinutes / 60)}</bdi> ساعة، ووقتك اليومي يحدد كم يومًا تأخذ.
              </p>
              <p className="plan-days-line">
                الخطة: <bdi dir="ltr">{geplanteTage}</bdi> يومًا
              </p>
              {geplanteTage < kapitel ? (
                <p className="plan-hint">
                  الخطة دي معناها أكثر من فصل في اليوم: المستوى فيه <bdi dir="ltr">{kapitel}</bdi> فصلًا.
                </p>
              ) : null}
            </>
          )}

          {brauchtTest ? (
            <p className="plan-hint">
              اخترت مستوى أعلى من A1، والخطة لا تُبنى على مستوى غير مُختبر.{" "}
              <Link href="/einstufung">حدّد مستواك أولًا</Link> في امتحان قصير، ثم عُد وأكمل.
            </p>
          ) : placement && level !== "A1" ? (
            <p className="plan-hint">مستواك حسب امتحان تحديد المستوى: {placement.level}.</p>
          ) : null}

          <button type="button" onClick={save} className="plan-save" disabled={brauchtTest || (goal === "exam" && !examDate)}>
            ابدأ الخطة
          </button>
        </section>
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-4">
      <ContinueCard />

      <section className="app-card app-pad">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[var(--ink)]">خطتك اليوم</h2>
            <p className="mt-1 text-xs text-[var(--muted)]">
              {smart.length > 0 ? (
                <>
                  يوم {today ? today.dayIndex + 1 : 1} من {today?.days ?? "—"} · مختار من نموذجك ·{" "}
                  {zahlWort(smart.length, "عنصر واحد", "عنصران", "عناصر")} ·{" "}
                  {smart.reduce((sum, item) => sum + item.minutes, 0)} دقيقة
                </>
              ) : (
                <>
                  يوم {today ? today.dayIndex + 1 : 1} من {today?.days ?? "—"} ·{" "}
                  {zahlWort(today?.lessons ?? 0, "درس واحد", "درسان", "دروس")} ·{" "}
                  {zahlWort(today?.exercises ?? 0, "تمرين واحد", "تمرينان", "تمارين")} · {today?.minutes ?? 0} دقيقة
                </>
              )}
            </p>
          </div>
          <span className="plan-score">{percent}%</span>
        </div>

        <div className="plan-week plan-week-light">
          {week.map((cell) => (
            <div key={cell.key} className={`plan-day-light${cell.done ? " is-done" : ""}${cell.today ? " is-today" : ""}`}>
              {cell.label}
            </div>
          ))}
        </div>
        {streak > 1 ? <p className="mt-2 text-xs text-[var(--muted)]">{streak} أيام متتالية</p> : null}
      </section>

      <section className="app-card">
        {smart.length > 0
          ? smart.map((item) => (
              <Link key={item.key} href={item.href} className="app-row">
                <span className="app-row-icon" aria-hidden="true">◆</span>
                <span className="app-row-text">
                  <span className="app-row-label">{item.title}</span>
                  <span className="app-row-sub">{item.why}</span>
                </span>
              </Link>
            ))
          : null}
        {smart.length === 0 && (today?.items ?? []).map((item) => {
          const checked = marked(item.key);
          return (
            <div key={item.key} className="app-row">
              <button
                type="button"
                onClick={() => toggle(item.key)}
                className={`plan-tick${checked ? " is-on" : ""}`}
                aria-pressed={checked}
                aria-label={checked ? "إزالة العلامة" : "تم"}
              >
                {checked ? "✓" : ""}
              </button>
              <Link href={item.href} className="app-row-text">
                <span className="app-row-label">{item.title}</span>
                <span className="app-row-sub">
                  {KIND_AR[item.kind] ?? "تمرين"} · {item.sub} · {item.minutes} دقيقة
                </span>
              </Link>
            </div>
          );
        })}
        {today && today.items.length === 0 ? <p className="app-pad text-sm text-[var(--muted)]">اليوم يوم راحة في خطتك.</p> : null}
      </section>

      <div className="flex gap-2">
        <button type="button" onClick={() => setEditing(true)} className="app-mini-btn app-mini-ghost">
          تعديل الخطة
        </button>
        <button type="button" onClick={reset} className="app-mini-btn app-mini-ghost">
          خطة جديدة
        </button>
      </div>
    </div>
  );
}
