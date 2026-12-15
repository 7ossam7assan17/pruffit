"use client";

import { useEffect, useState } from "react";

// Days until the exam, counted on the device so the server HTML and the first
// client render never disagree. Before hydration we show a dash, not a number
// that could be a day off.
function daysBetween(target: string): number {
  const [y, m, d] = target.split("-").map(Number);
  const exam = new Date(y, m - 1, d);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((exam.getTime() - today.getTime()) / 86400000);
}

export default function DaysLeft({ date }: { date: string }) {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    setDays(daysBetween(date));
  }, [date]);

  if (days === null) {
    return <span className="text-xs text-slate-400">—</span>;
  }
  if (days < 0) {
    return <span className="text-xs text-slate-400">الموعد عدّى</span>;
  }
  if (days === 0) {
    return <span className="text-xs font-bold text-red-600">النهاردة</span>;
  }
  return (
    <span className={`text-xs font-bold ${days <= 30 ? "text-amber-700" : "text-slate-700"}`}>
      باقي <span dir="ltr">{days}</span> يوم
    </span>
  );
}
