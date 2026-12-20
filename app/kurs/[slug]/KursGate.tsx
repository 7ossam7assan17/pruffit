"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { istOffen } from "@/lib/kurs-progress";

// A lesson opens when the one before it is finished. The list already hides the
// link, and this guard covers someone who opens the address directly.
export default function KursGate({
  lektionId,
  vorherige,
  children,
}: {
  lektionId: string;
  vorherige: string[];
  children: React.ReactNode;
}) {
  const [state, setState] = useState<"wait" | "open" | "locked">("wait");

  useEffect(() => {
    const check = () => setState(istOffen(lektionId, vorherige) ? "open" : "locked");
    check();
    window.addEventListener("pruffit:kurs", check);
    return () => window.removeEventListener("pruffit:kurs", check);
  }, [lektionId, vorherige]);

  if (state === "locked") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
        <p className="text-sm font-bold text-slate-900">الدرس ده مقفول</p>
        <p className="mt-2 text-sm leading-7 text-slate-600">
          الدرس بيفتح لما تخلص اللي قبله. خلّص تمرين الدرس السابق وبعدها هيفتح لوحده.
        </p>
        <Link
          href="/kurs"
          className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-slate-900 px-4 text-sm font-bold text-white"
        >
          رجوع لقايمة الدروس
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
