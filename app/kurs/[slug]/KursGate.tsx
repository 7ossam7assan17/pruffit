"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { levelBestanden } from "@/lib/kurs-progress";
import { SPERREN_AKTIV } from "@/lib/kurs-lock";

const NAMEN: Record<string, string> = { A1: "A1", A2: "A2", B1: "B1", B2: "B2" };

// Lessons inside a level are open together; what gates a level is the exam of
// the level before it. A1 has nothing before it, so it is always open.
export default function KursGate({
  level,
  vorheriges,
  children,
}: {
  level: string;
  vorheriges: string | null;
  children: React.ReactNode;
}) {
  const [state, setState] = useState<"wait" | "open" | "locked">("wait");

  useEffect(() => {
    const check = () => {
      if (!SPERREN_AKTIV || !vorheriges) return setState("open");
      setState(levelBestanden(vorheriges) ? "open" : "locked");
    };
    check();
    window.addEventListener("pruffit:kurs", check);
    return () => window.removeEventListener("pruffit:kurs", check);
  }, [vorheriges]);

  if (state === "locked") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
        <p className="text-sm font-bold text-slate-900">مستوى {level} مغلق</p>
        <p className="mt-2 text-sm leading-7 text-slate-600">
          المستوى يُفتح حين تجتاز امتحان {NAMEN[vorheriges ?? ""] ?? vorheriges}. كل دروس المستوى الذي اجتزته
          مفتوحة، فيمكنك الرجوع إلى أي درس منها.
        </p>
        <Link
          href={`/kurs/pruefung/${(vorheriges ?? "a1").toLowerCase()}`}
          className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-[var(--green-deep)] px-4 text-sm font-bold text-white"
        >
          امتحان {NAMEN[vorheriges ?? ""] ?? vorheriges}
        </Link>
        <Link href="/kurs" className="mt-3 block text-xs font-semibold text-slate-600 underline">
          رجوع لقايمة الدروس
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
