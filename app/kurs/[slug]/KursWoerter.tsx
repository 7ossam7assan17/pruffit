"use client";

import { useEffect, useState } from "react";

import AudioButton from "@/app/components/AudioButton";
import { emojiFor } from "@/lib/wort-emoji";
import { mischen } from "@/lib/rotation";
import { useSektionFertig } from "./KursLektion";

const GESEHEN_KEY = "pruffit.kurs.woerter.v1";

function gelesen(lektionId: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(GESEHEN_KEY);
    const alle = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    const liste = alle?.[lektionId];
    return Array.isArray(liste) ? liste.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function merke(lektionId: string, wortId: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(GESEHEN_KEY);
    const alle = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    const liste = Array.isArray(alle?.[lektionId]) ? (alle[lektionId] as string[]) : [];
    if (liste.includes(wortId)) return liste;
    const neu = [...liste, wortId];
    window.localStorage.setItem(GESEHEN_KEY, JSON.stringify({ ...alle, [lektionId]: neu }));
    return neu;
  } catch {
    return [];
  }
}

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

function Karte({ wort, onOeffnen }: { wort: KursWort; onOeffnen: () => void }) {
  const [offen, setOffen] = useState(false);
  const voll = `${wort.artikel ? `${wort.artikel} ` : ""}${wort.wort}`;

  function toggle() {
    const neu = !offen;
    setOffen(neu);
    if (neu) onOeffnen();
  }

  return (
    <li className="min-w-0">
      <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-2.5">
        <div className="flex items-start gap-1.5">
          <button
            type="button"
            onClick={toggle}
            className="min-w-0 flex-1 text-right"
            aria-expanded={offen}
          >
            <span className="block break-words text-[15px] font-bold leading-6 text-slate-900 [overflow-wrap:anywhere]">
              <bdi dir="ltr">{voll}</bdi>
            </span>
            {wort.plural ? (
              <span className="mt-0.5 block break-words text-[11px] text-slate-400 [overflow-wrap:anywhere]">
                <bdi dir="ltr">{wort.plural}</bdi>
              </span>
            ) : null}
            <span className="mt-1 block break-words text-[13px] leading-5 text-slate-600">{wort.arabisch}</span>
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

export default function KursWoerter({
  titel,
  worte,
  lektionId,
  gesamt,
  einklappbar = false,
}: {
  titel: string;
  worte: KursWort[];
  lektionId: string;
  gesamt: number;
  einklappbar?: boolean;
}) {
  const sektion = useSektionFertig();
  const [offen, setOffen] = useState(!einklappbar);
  const [reihe, setReihe] = useState<KursWort[]>(worte);

  // the cards come in a different order on every visit
  useEffect(() => {
    setReihe(mischen(worte, `${lektionId}:${titel}:${Date.now()}`));
  }, [worte, lektionId, titel]);

  function geoeffnet(wortId: string) {
    const liste = merke(lektionId, wortId);
    if (gesamt > 0 && liste.length >= gesamt) sektion?.fertig();
  }

  if (einklappbar) {
    return (
      <section aria-label={titel}>
        <button
          type="button"
          onClick={() => setOffen((alt) => !alt)}
          aria-expanded={offen}
          className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-bold text-slate-800"
        >
          <span>{titel}</span>
          <span aria-hidden className="text-slate-400">{offen ? "▲" : "▼"}</span>
        </button>
        {offen ? (
          <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-3">
            {reihe.map((wort) => (
              <Karte key={wort.id} wort={wort} onOeffnen={() => geoeffnet(wort.id)} />
            ))}
          </ul>
        ) : null}
      </section>
    );
  }

  return (
    <section aria-label={titel}>
      <h3 className="text-sm font-bold text-slate-900">{titel}</h3>
      <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-3">
        {reihe.map((wort) => (
          <Karte key={wort.id} wort={wort} onOeffnen={() => geoeffnet(wort.id)} />
        ))}
      </ul>
    </section>
  );
}

export function wortEmoji(wort: KursWort): string {
  return emojiFor(wort.wort, wort.thema);
}
