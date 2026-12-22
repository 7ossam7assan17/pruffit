"use client";

import { useEffect, useState } from "react";

// Registration deadlines are checked against the device's Cairo date, so the
// page never shows a deadline that has already passed as if it were open.
function cairoTodayIso(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  return parts;
}

export function BookStatus({ bookTo }: { bookTo: string }) {
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    setToday(cairoTodayIso());
  }, []);

  if (today === null) {
    return <div className="text-xs text-slate-400">—</div>;
  }
  if (bookTo < today) {
    return <div className="text-xs text-slate-400">التسجيل قفل</div>;
  }
  return <div className="text-xs text-emerald-700">ما زال مفتوحًا</div>;
}

export function OpenCount({ bookTos }: { bookTos: string[] }) {
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    setToday(cairoTodayIso());
  }, []);

  if (today === null) {
    return <span className="rounded-full bg-slate-100 px-2 py-2 text-slate-700">التسجيل</span>;
  }
  const open = bookTos.filter((item) => item >= today).length;
  return (
    <span className="rounded-full bg-[var(--icon-bg)] px-2 py-2 text-[var(--green)]">
      ما زال مفتوحًا للتسجيل: <span dir="ltr">{open}</span>
    </span>
  );
}
