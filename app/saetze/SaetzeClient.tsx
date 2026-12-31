"use client";

import { useEffect, useMemo, useState } from "react";

import AudioButton from "@/app/components/AudioButton";
import type { Satz } from "@/lib/saetze";

const SPEICHER = "pruffit.saetze.gespeichert.v1";

export default function SaetzeClient({ saetze, themen }: { saetze: Satz[]; themen: readonly string[] }) {
  const [suche, setSuche] = useState("");
  const [thema, setThema] = useState<string | null>(null);
  const [nurGespeichert, setNurGespeichert] = useState(false);
  const [gespeichert, setGespeichert] = useState<string[]>([]);
  const [sichtbar, setSichtbar] = useState(60);

  useEffect(() => {
    try {
      const roh = window.localStorage.getItem(SPEICHER);
      const liste = roh ? (JSON.parse(roh) as unknown) : [];
      if (Array.isArray(liste)) setGespeichert(liste.filter((item): item is string => typeof item === "string"));
    } catch {
      // a blocked storage simply means nothing is saved yet
    }
  }, []);

  function merke(id: string) {
    setGespeichert((aktuell) => {
      const neu = aktuell.includes(id) ? aktuell.filter((item) => item !== id) : [...aktuell, id];
      try {
        window.localStorage.setItem(SPEICHER, JSON.stringify(neu));
      } catch {
        // ignore: the list still works for this visit
      }
      return neu;
    });
  }

  const gefiltert = useMemo(() => {
    const wort = suche.trim().toLowerCase();
    return saetze.filter((satz) => {
      if (nurGespeichert && !gespeichert.includes(satz.id)) return false;
      if (thema && satz.thema !== thema) return false;
      if (!wort) return true;
      return satz.de.toLowerCase().includes(wort) || satz.ar.includes(wort);
    });
  }, [saetze, suche, thema, nurGespeichert, gespeichert]);

  return (
    <div>
      <div className="mb-3">
        <input
          type="search"
          value={suche}
          onChange={(event) => {
            setSuche(event.target.value);
            setSichtbar(60);
          }}
          placeholder="ابحث بالألماني أو بالعربي"
          aria-label="ابحث في الجمل"
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 py-3 text-sm outline-none focus:border-[var(--green)]"
        />
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setThema(null)}
          className={`rounded-full px-3 py-1.5 text-xs font-bold ${thema === null ? "bg-[var(--green-deep)] text-white" : "border border-[var(--line)] text-[var(--ink)]"}`}
        >
          الكل
        </button>
        {themen.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => {
              setThema(thema === name ? null : name);
              setSichtbar(60);
            }}
            className={`rounded-full px-3 py-1.5 text-xs font-bold ${thema === name ? "bg-[var(--green-deep)] text-white" : "border border-[var(--line)] text-[var(--ink)]"}`}
          >
            {name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setNurGespeichert((wert) => !wert)}
          className={`rounded-full px-3 py-1.5 text-xs font-bold ${nurGespeichert ? "bg-[var(--gold)] text-white" : "border border-[var(--line)] text-[var(--ink)]"}`}
        >
          المحفوظة ({gespeichert.length})
        </button>
      </div>

      <p className="mb-2 text-xs text-[var(--muted)]">
        {gefiltert.length} جملة من {saetze.length}
      </p>

      <ul className="grid gap-3 sm:grid-cols-2">
        {gefiltert.slice(0, sichtbar).map((satz) => {
          const gemerkt = gespeichert.includes(satz.id);
          return (
            <li key={satz.id} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
              <div className="flex items-start gap-2">
                <p dir="ltr" className="min-w-0 flex-1 text-right text-[15px] font-bold leading-7 text-[var(--ink)]">
                  {satz.de}
                </p>
                <AudioButton text={satz.de} label="اسمع الجملة" compact />
                <button
                  type="button"
                  onClick={() => merke(satz.id)}
                  aria-label={gemerkt ? "إزالة من المحفوظة" : "احفظ الجملة"}
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-sm ${gemerkt ? "border-[var(--gold)] text-[var(--gold)]" : "border-[var(--line)] text-[var(--muted)]"}`}
                >
                  {gemerkt ? "★" : "☆"}
                </button>
              </div>
              <p className="mt-1 text-[13px] leading-7 text-[var(--ink-soft)]">{satz.ar}</p>
              <p className="mt-1 text-[10.5px] text-[var(--muted)]">{satz.thema}</p>
            </li>
          );
        })}
      </ul>

      {gefiltert.length > sichtbar ? (
        <button
          type="button"
          onClick={() => setSichtbar((wert) => wert + 60)}
          className="mt-4 w-full rounded-xl border border-[var(--line)] py-3 text-sm font-bold text-[var(--ink)]"
        >
          اعرض المزيد
        </button>
      ) : null}
    </div>
  );
}
