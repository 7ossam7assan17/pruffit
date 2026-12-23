"use client";

// A per-route error boundary keeps the header and the footer: a broken page
// shows one message with a way back instead of a blank screen.

import { useEffect } from "react";
import Link from "next/link";

export default function RouteError({
  error,
  reset,
  title = "هذه الصفحة تعطلت",
}: {
  error: Error & { digest?: string };
  reset: () => void;
  title?: string;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main dir="rtl" className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      <p className="mt-4 text-base text-slate-600">
        حدثت مشكلة أثناء عرض الصفحة. جرّب مرة أخرى، وإن استمرت، ارجع إلى الصفحة الرئيسية وابدأ من هناك.
      </p>
      <div className="mt-6 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={reset}
          className="flex min-h-11 items-center rounded-lg bg-[var(--green-deep)] px-6 py-2 text-sm font-bold text-white hover:bg-[var(--green-lift)]"
        >
          حاول مرة أخرى
        </button>
        <Link
          href="/"
          className="flex min-h-11 items-center rounded-lg border border-slate-300 px-6 py-2 text-sm font-bold text-slate-800 hover:border-slate-500"
        >
          الرئيسية
        </Link>
      </div>
    </main>
  );
}
