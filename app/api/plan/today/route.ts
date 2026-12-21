import { NextResponse } from "next/server";

import { planDays, todayIndex, planForDay, type PlanGoal, type PlanLevel, type PlanSettings } from "@/lib/dayplan";

// Today's slice of the student's plan. The settings live on the device, the
// lesson and word index lives on the server, so the card asks here instead of
// pulling the whole course into the browser.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const goal = url.searchParams.get("goal");
  const level = url.searchParams.get("level");
  const startedAt = url.searchParams.get("startedAt");

  if ((goal !== "exam" && goal !== "learn") || !level || !startedAt) {
    return NextResponse.json({ ok: false, reason: "settings_missing" }, { status: 400 });
  }

  const settings: PlanSettings = {
    goal: goal as PlanGoal,
    level: level as PlanLevel,
    startedAt,
    examDate: url.searchParams.get("examDate") ?? undefined,
    days: Number(url.searchParams.get("days")) || undefined,
    hoursPerDay: Number(url.searchParams.get("hoursPerDay")) || undefined,
  };

  const now = new Date();
  const day = planForDay(settings, todayIndex(settings, now), now);

  return NextResponse.json({
    ok: true,
    days: planDays(settings, now),
    dayIndex: day.dayIndex,
    lessons: day.lessons,
    exercises: day.exercises,
    minutes: day.minutes,
    total: day.items.length,
    first: day.items[0] ?? null,
    keys: day.items.map((item) => item.key),
    items: day.items.slice(0, 5),
  });
}
