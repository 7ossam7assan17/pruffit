"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { readSettings, type PlanSettings } from "@/lib/plan-settings";
import { currentWeek, readActiveDays, streakCount, type WeekCell } from "@/lib/streak";
import { doneTodayKeys } from "@/lib/plan-progress";

// The first thing on the home screen: what today actually asks of the student.
// The numbers come from the plan itself (a server answer, because the lesson
// index is too heavy for the browser), and the ring and the week strip come from
// what has been done, which is kept in the account.

interface TodaySummary {
  lessons: number;
  exercises: number;
  minutes: number;
  total: number;
  firstHref: string | null;
  keys: string[];
  dayIndex: number;
  days: number;
}

export default function PlanCard() {
  const [summary, setSummary] = useState<TodaySummary | null>(null);
  const [settings, setSettings] = useState<PlanSettings | null>(null);
  const [ready, setReady] = useState(false);
  const [week, setWeek] = useState<WeekCell[]>([]);
  const [streak, setStreak] = useState(0);
  const [done, setDone] = useState(0);

  useEffect(() => {
    const stored = readSettings();
    setSettings(stored);

    let active = true;
    void readActiveDays().then((days) => {
      if (!active) return;
      setWeek(currentWeek(days));
      setStreak(streakCount(days));
    });

    if (!stored) {
      setReady(true);
      return () => {
        active = false;
      };
    }

    const params = new URLSearchParams({
      goal: stored.goal,
      level: stored.level,
      startedAt: stored.startedAt,
    });
    if (stored.examDate) params.set("examDate", stored.examDate);
    if (stored.days) params.set("days", String(stored.days));
    if (stored.hoursPerDay) params.set("hoursPerDay", String(stored.hoursPerDay));

    fetch(`/api/plan/today?${params.toString()}`)
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!active || !data?.ok) return;
        const doneKeys = doneTodayKeys();
        setDone(Array.isArray(data.keys) ? data.keys.filter((key: string) => doneKeys.includes(key)).length : 0);
        setSummary({
          lessons: data.lessons,
          exercises: data.exercises,
          minutes: data.minutes,
          total: data.total,
          firstHref: data.first?.href ?? null,
          keys: Array.isArray(data.keys) ? data.keys : [],
          dayIndex: data.dayIndex,
          days: data.days,
        });
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setReady(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const percent = summary && summary.total > 0 ? Math.round((Math.min(done, summary.total) / summary.total) * 100) : 0;

  return (
    <section className={`plan-card${settings ? "" : " plan-card-empty"}`} aria-label="خطة اليوم">
      <div className="plan-top">
        <div>
          <h1 className="plan-title">خطتك النهاردة</h1>
          <p className="plan-line">
            {!ready ? (
              "نجهز خطة اليوم…"
            ) : !settings ? (
              "لا توجد خطة بعد — حدد هدفك ومستواك في دقيقة"
            ) : summary ? (
              <>
                <span>{summary.lessons} دروس</span>
                <span aria-hidden="true">·</span>
                <span>{summary.exercises} تمارين</span>
                <span aria-hidden="true">·</span>
                <span>{summary.minutes} دقيقة</span>
              </>
            ) : (
              "خطتك محفوظة، نحسب اليوم…"
            )}
          </p>
        </div>

        {settings ? (
          <div
            className="plan-ring"
            style={{ background: `conic-gradient(#D8C48A 0 ${percent}%, rgba(255,255,255,0.12) ${percent}% 100%)` }}
            role="img"
            aria-label={`خلصت ${percent}% من النهاردة`}
          >
            <span>{percent}%</span>
          </div>
        ) : null}
      </div>

      {settings ? (
        <div className="plan-week" aria-label="أسبوعك">
          {week.map((cell) => (
            <div
              key={cell.key}
              className={`plan-day${cell.done ? " is-done" : ""}${cell.today ? " is-today" : ""}`}
              title={cell.key}
            >
              {cell.label}
            </div>
          ))}
        </div>
      ) : null}

      {settings && streak > 1 ? <p className="plan-streak">{streak} أيام ورا بعض</p> : null}

      <Link href={settings ? (summary?.firstHref ?? "/mein-plan") : "/mein-plan"} className="plan-cta">
        {settings ? "اذهب إلى الجزء الذي توقفت عنده" : "اعمل خطتك"}
      </Link>
    </section>
  );
}
