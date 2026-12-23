"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("PrüfFit page error:", error.message);
  }, [error]);

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center card-soft">
        <h1 className="text-lg font-bold mb-2">حصلت مشكلة في الصفحة</h1>
        <p className="text-sm text-slate-600 leading-relaxed mb-6">
          بياناتك محفوظة، لم يضع شيء. جرّب تحميل الصفحة مرة أخرى، وإن استمرت المشكلة فارجع إلى الرئيسية.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 justify-center">
          <button
            type="button"
            onClick={reset}
            className="min-h-11 bg-[var(--green-deep)] hover:bg-[var(--green-lift)] text-white font-semibold px-6 py-2 rounded-xl transition"
          >
            حاول مرة أخرى
          </button>
          <Link href="/" className="min-h-11 bg-white border border-slate-300 hover:bg-slate-50 font-semibold px-6 py-2 rounded-xl transition">
            الرئيسية
          </Link>
        </div>
      </div>
    </main>
  );
}
