"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

import { fertigeLektionen, geleseneSektionen, markiereSektion } from "@/lib/kurs-progress";

export interface KursSektion {
  id: string;
  titel: string;
  zaehler: string;
  inhalt: React.ReactNode;
}

// A section's content marks itself done when the learner actually finishes it:
// the dialogue when the audio ends, the words when every card was opened, the
// exercise when the ten questions are answered. Just opening a section is not
// an achievement, so nothing is ticked on open.
const SektionContext = createContext<{ fertig: () => void } | null>(null);

export function useSektionFertig() {
  return useContext(SektionContext);
}

const SELBST_MELDEND = new Set(["erklaerung", "konjugation"]);

export default function KursLektion({
  lektionId,
  sektionen,
}: {
  lektionId: string;
  sektionen: KursSektion[];
}) {
  const [offen, setOffen] = useState<string | null>(null);
  const [gelesen, setGelesen] = useState<string[]>([]);
  const [fertig, setFertig] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);
  const sektionIds = sektionen.map((sektion) => sektion.id).join(",");

  useEffect(() => {
    const check = () => {
      setGelesen(geleseneSektionen(lektionId));
      setFertig(fertigeLektionen().includes(lektionId));
    };
    check();
    const hash = window.location.hash.replace("#", "");
    if (hash && sektionIds.split(",").includes(hash)) setOffen(hash);
    window.addEventListener("pruffit:kurs", check);
    return () => window.removeEventListener("pruffit:kurs", check);
  }, [lektionId, sektionIds]);

  // reading sections count as done when their end has actually been on screen
  useEffect(() => {
    if (!offen || !SELBST_MELDEND.has(offen)) return;
    const el = endRef.current;
    if (!el) return;
    const beobachter = new IntersectionObserver(
      (eintraege) => {
        if (eintraege.some((eintrag) => eintrag.isIntersecting)) markiereSektion(lektionId, offen);
      },
      { threshold: 0.6 },
    );
    beobachter.observe(el);
    return () => beobachter.disconnect();
  }, [offen, lektionId]);

  function umschalten(id: string) {
    setOffen((aktuell) => (aktuell === id ? null : id));
  }

  return (
    <div className="mt-6 space-y-2.5">
      {sektionen.map((sektion, index) => {
        const istOffen = offen === sektion.id;
        const erledigt = gelesen.includes(sektion.id) || (sektion.id === "uebung" && fertig);
        return (
          <section
            key={sektion.id}
            id={sektion.id}
            className={`overflow-hidden rounded-2xl border bg-white transition ${
              istOffen ? "border-slate-300 shadow-sm" : "border-slate-200"
            }`}
          >
            <h2>
              <button
                type="button"
                onClick={() => umschalten(sektion.id)}
                aria-expanded={istOffen}
                aria-controls={`inhalt-${sektion.id}`}
                className={`flex min-h-[56px] w-full items-center gap-3 px-4 py-3 text-right transition ${
                  istOffen ? "bg-slate-50" : "bg-white"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${
                    erledigt ? "bg-[var(--icon-bg)] text-emerald-700" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {erledigt ? "✓" : index + 1}
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-bold leading-6 text-slate-900">
                  {sektion.titel}
                  <span className="font-medium text-slate-500"> · {sektion.zaehler}</span>
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${istOffen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 8l5 5 5-5" />
                </svg>
              </button>
            </h2>
            <div id={`inhalt-${sektion.id}`} hidden={!istOffen} className="border-t border-slate-100 px-4 pb-4 pt-4">
              <SektionContext.Provider value={{ fertig: () => markiereSektion(lektionId, sektion.id) }}>
                {sektion.inhalt}
              </SektionContext.Provider>
              <div ref={endRef} aria-hidden="true" className="h-1" />
            </div>
          </section>
        );
      })}
    </div>
  );
}
