"use client";

import { useState } from "react";

export default function CopyWallet({ number }: { number: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(number);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-semibold text-slate-500">رقم فودافون كاش</p>
      <p dir="ltr" className="mt-2 text-2xl font-extrabold tracking-wide text-slate-900">
        {number}
      </p>
      <button
        type="button"
        onClick={() => void copy()}
        className="mt-3 min-h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-slate-800 hover:bg-slate-100"
      >
        {copied ? "اتنسخ ✓" : "انسخ الرقم"}
      </button>
    </div>
  );
}
