"use client";

import { useState } from "react";

import AudioButton from "@/app/components/AudioButton";
import { emojiFor } from "@/lib/wort-emoji";

export interface KursWort {
  id: string;
  wort: string;
  artikel?: string;
  plural?: string;
  arabisch: string;
  beispiel: string;
  beispielAr: string;
  thema: string;
}

function Karte({ wort }: { wort: KursWort }) {
  const [offen, setOffen] = useState(false);
  const voll = `${wort.artikel ? `${wort.artikel} ` : ""}${wort.wort}`;

  return (
    <li className="min-w-0">
      <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-2.5">
        <div className="flex items-start gap-1.5">
          <button
            type="button"
            onClick={() => setOffen((value) => !value)}
            className="min-w-0 flex-1 text-right"
            aria-expanded={offen}
          >
            <span className="block truncate text-[15px] font-bold leading-6 text-slate-900">
              <span dir="ltr">{voll}</span>
            </span>
            {wort.plural ? (
              <span dir="ltr" className="mt-0.5 block truncate text-[11px] text-slate-400">
                {wort.plural}
              </span>
            ) : null}
            <span className="mt-1 block truncate text-[13px] leading-5 text-slate-600">{wort.arabisch}</span>
          </button>
          <AudioButton text={voll} label="اسمع الكلمة" compact />
        </div>

        {offen ? (
          <div className="mt-2 border-t border-slate-100 pt-2">
            <p dir="ltr" className="text-right text-xs leading-6 text-slate-800">
              {wort.beispiel}
            </p>
            <p className="mt-0.5 text-xs leading-6 text-slate-500">{wort.beispielAr}</p>
            <div className="mt-1">
              <AudioButton text={wort.beispiel} label="اسمع المثال" />
            </div>
          </div>
        ) : null}
      </div>
    </li>
  );
}

export default function KursWoerter({ titel, worte }: { titel: string; worte: KursWort[] }) {
  return (
    <section aria-label={titel}>
      <h3 className="text-sm font-bold text-slate-900">{titel}</h3>
      <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {worte.map((wort) => (
          <Karte key={wort.id} wort={wort} />
        ))}
      </ul>
    </section>
  );
}

export function wortEmoji(wort: KursWort): string {
  return emojiFor(wort.wort, wort.thema);
}
