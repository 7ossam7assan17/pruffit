"use client";

import { useEffect, useState } from "react";

import { fehlerStats } from "@/lib/fehlerheft";

// The quiet line under «الأخطاء» says how many mistakes are actually waiting
// there. It reads the notebook on the device, so a visitor with no mistakes
// still sees what the row is for.
export default function ErrorsLine({ fallback }: { fallback: string }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const stats = fehlerStats();
    setCount(stats.pending > 0 ? stats.pending : stats.total);
  }, []);

  if (count === null) return <span className="app-row-sub">{fallback}</span>;
  if (count === 0) return <span className="app-row-sub">لا توجد أخطاء مسجلة بعد</span>;
  return <span className="app-row-sub">{count} خطأ في انتظار المراجعة</span>;
}
