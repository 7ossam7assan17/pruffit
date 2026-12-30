"use client";

import { useState } from "react";
import { FRAGEN, NEUTRAL, type Profil } from "@/lib/profil";

// Fifteen short questions, one screen, no account: the answers become the
// material every lesson is written from.
export default function ProfilClient() {
  const [werte, setWerte] = useState<Partial<Profil>>({});
  const [schritt, setSchritt] = useState(0);
  const [fertig, setFertig] = useState(false);
  const frage = FRAGEN[schritt];
  const beantwortet = Object.values(werte).filter((v) => (v ?? "").trim()).length;

  if (fertig) {
    return (
      <div className="app-card app-pad text-center">
        <p className="text-sm font-bold text-[var(--ink)]">ملفك جاهز</p>
        <p className="mt-2 text-xs leading-6 text-[var(--muted)]">
          كل درس وكل نص وكل سؤال من هنا ورايح بيتكتب من الإجابات دي.
        </p>
        <a href="/probe/lesen" className="mt-4 block rounded-2xl bg-[var(--green-deep)] px-4 py-3 text-sm font-bold text-white">
          شوف درسك
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-base font-extrabold text-[var(--ink)]">ملفك</p>
        <span className="text-xs text-[var(--muted)]">{schritt + 1} من {FRAGEN.length}</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--line)]">
        <div className="h-full rounded-full bg-[var(--green-deep)]" style={{ width: `${((schritt + 1) / FRAGEN.length) * 100}%` }} />
      </div>

      <div className="app-card app-pad">
        <p className="text-sm font-bold text-[var(--ink)]">{frage.frage}</p>
        {frage.hinweis ? <p className="mt-1 text-[11px] text-[var(--muted)]">{frage.hinweis}</p> : null}
        <input
          value={werte[frage.key] ?? ""}
          onChange={(e) => setWerte((w) => ({ ...w, [frage.key]: e.target.value }))}
          placeholder={NEUTRAL[frage.key]}
          className="mt-3 w-full rounded-xl border border-[var(--line)] px-3 py-3 text-sm text-[var(--ink)] outline-none"
        />
        <p className="mt-2 text-[11px] leading-6 text-[var(--muted)]">
          اكتب بالألماني لو تقدر — الإجابة بتدخل جوه نص ألماني.
        </p>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setSchritt((n) => Math.max(0, n - 1))}
          disabled={schritt === 0}
          className="flex-1 rounded-2xl border border-[var(--line)] px-4 py-3 text-sm font-bold text-[var(--ink)] disabled:opacity-40"
        >
          السابق
        </button>
        <button
          type="button"
          onClick={() => {
            if (schritt + 1 >= FRAGEN.length) setFertig(true);
            else setSchritt((n) => n + 1);
          }}
          className="flex-1 rounded-2xl bg-[var(--green-deep)] px-4 py-3 text-sm font-bold text-white"
        >
          {schritt + 1 >= FRAGEN.length ? "خلاص" : "التالي"}
        </button>
      </div>
      <p className="text-center text-[11px] text-[var(--muted)]">{beantwortet} إجابة</p>
    </div>
  );
}
