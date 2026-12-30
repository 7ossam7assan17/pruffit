"use client";

// A lesson the way a phone course gives it: four short steps instead of one
// long page. Each step is a few minutes, the bar shows where the learner is,
// and closing the app in the middle keeps the place for next time.

import { createContext, useContext, useEffect, useState } from "react";

import { fertigeLektionen, markiereFertig, markiereSektion, geleseneSektionen } from "@/lib/kurs-progress";
import { rememberPlace } from "@/lib/resume";

// Sections report their own end (the dialogue when the audio finishes, the words
// when every card was opened), so the step can be ticked honestly.
const SektionContext = createContext<{ fertig: () => void } | null>(null);

export function useSektionFertig() {
  return useContext(SektionContext);
}

export interface KursSektion {
  id: string;
  titel: string;
  zaehler: string;
  inhalt: React.ReactNode;
}

const SCHRITT_KEY = "pruffit.kurs.step.v1";

// The five sections of a lesson are bundled into four steps, so a step is one
// idea: the words, the rules behind them, the dialogue, and the exercise.
// A button says where it takes you. "Weiter" tells a learner nothing about what
// comes next, and the four steps are different enough to be named.
const WEITER_TEXT: Record<string, string> = {
  worte: "انتقل إلى الشرح",
  regeln: "انتقل إلى التمرين",
  uebung: "انتقل إلى الحوار",
  dialog: "أنهيت الدرس",
};

// The order the learner walks: the words, then the dialogue that uses them, then
// the rule behind them, then the exercise that tests the same three.
const SCHRITTE: { id: string; titel: string; sektionen: string[] }[] = [
  { id: "worte", titel: "المفردات", sektionen: ["worte"] },
  { id: "dialog", titel: "الحوار", sektionen: ["dialog"] },
  { id: "video", titel: "فيديو", sektionen: ["video"] },
  { id: "regeln", titel: "القواعد", sektionen: ["erklaerung", "konjugation"] },
  { id: "uebung", titel: "التمرين", sektionen: ["uebung"] },
];

function geleseneSchritte(): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(SCHRITT_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : {};
    return parsed && typeof parsed === "object" ? (parsed as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function merkeSchritt(lektionId: string, schritt: number) {
  if (typeof window === "undefined") return;
  try {
    const alle = geleseneSchritte();
    alle[lektionId] = schritt;
    window.localStorage.setItem(SCHRITT_KEY, JSON.stringify(alle));
  } catch {
  }
}

export default function KursLektion({
  lektionId,
  titelAr,
  sektionen,
  mini,
}: {
  lektionId: string;
  titelAr?: string;
  sektionen: KursSektion[];
  /** A three-question check that closes the two rule steps. */
  mini?: React.ReactNode;
}) {
  const [schritt, setSchritt] = useState(0);
  const [fertig, setFertig] = useState(false);
  const [gemeldet, setGemeldet] = useState<string[]>([]);

  const vorhanden = SCHRITTE.map((s) => ({
    ...s,
    teile: s.sektionen
      .map((id) => sektionen.find((sektion) => sektion.id === id))
      .filter((teil): teil is KursSektion => Boolean(teil)),
  })).filter((s) => s.teile.length > 0);

  useEffect(() => {
    const gespeichert = geleseneSchritte()[lektionId];
    if (typeof gespeichert === "number" && gespeichert >= 0 && gespeichert < vorhanden.length) {
      setSchritt(gespeichert);
    }
    setFertig(fertigeLektionen().includes(lektionId));
    setGemeldet(geleseneSektionen(lektionId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lektionId]);

  const aktuell = vorhanden[schritt];

  // The place the learner is at, so the home screen can offer it back.
  useEffect(() => {
    rememberPlace({
      href: typeof window === "undefined" ? "/kurs" : window.location.pathname,
      label: `درس: ${titelAr ?? lektionId}`,
      sub: `${aktuell?.titel ?? ""} · ${schritt + 1} من ${vorhanden.length}`,
    });
  }, [lektionId, titelAr, aktuell?.titel, schritt, vorhanden.length]);

  // Any step opens from the bar, finished or not: the order is a suggestion,
  // not a lock. A learner who wants the words again after the exercise gets
  // them without replaying the lesson.
  function gehe(zu: number) {
    if (zu < 0 || zu >= vorhanden.length || zu === schritt) return;
    setSchritt(zu);
    merkeSchritt(lektionId, zu);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function weiter() {
    if (!aktuell) return;
    aktuell.teile.forEach((teil) => markiereSektion(lektionId, teil.id));
    setGemeldet((alt) => [...alt, ...aktuell.teile.map((teil) => teil.id)]);
    if (schritt + 1 >= vorhanden.length) {
      markiereFertig(lektionId);
      setFertig(true);
      merkeSchritt(lektionId, schritt);
      return;
    }
    gehe(schritt + 1);
  }

  function zurueck() {
    gehe(schritt - 1);
  }

  if (!aktuell) return null;

  const naechster = vorhanden[schritt + 1];
  const uebungIndex = vorhanden.findIndex((s) => s.id === "uebung");

  return (
    <div className="kurs-schritte">
      <div className="kurs-bar">
        <div className="kurs-bar-text">
          <span>
            الخطوة {schritt + 1} من {vorhanden.length}
          </span>
          <span className="kurs-bar-name">{aktuell.titel}</span>
          {fertig && <span className="kurs-bar-done">أنجزت ✓</span>}
        </div>
        <div className="kurs-bar-track" role="tablist" aria-label="خطوات الدرس">
          {vorhanden.map((s, i) => {
            const erledigt = s.teile.every((teil) => gemeldet.includes(teil.id));
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === schritt}
                aria-current={i === schritt ? "step" : undefined}
                className={`kurs-bar-step${erledigt ? " is-done" : ""}${i === schritt ? " is-now" : ""}`}
                onClick={() => gehe(i)}
              >
                <span className="kurs-bar-nr" aria-hidden="true">{erledigt ? "✓" : i + 1}</span>
                <span className="kurs-bar-titel">{s.titel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Every step stays mounted, so going back to the words does not throw
          away the answers already given in the exercise. */}
      {vorhanden.map((s, i) => (
        <div key={s.id} hidden={i !== schritt}>
          {s.id === "worte" && uebungIndex > 0 && (
            <button type="button" className="kurs-schnell" onClick={() => gehe(uebungIndex)}>
              روح للتمرين مباشرة ←
            </button>
          )}
          {s.teile.map((teil) => (
            <section key={teil.id} id={teil.id} className="kurs-step">
              <h2 className="kurs-step-titel">
                {teil.titel}
                {teil.zaehler ? <span className="kurs-step-zaehler"> · {teil.zaehler}</span> : null}
              </h2>
              <div className="kurs-step-inhalt">
                <SektionContext.Provider value={{ fertig: () => markiereSektion(lektionId, teil.id) }}>
                  {teil.inhalt}
                </SektionContext.Provider>
              </div>
              {gemeldet.includes(teil.id) && <p className="kurs-step-ok">أنجزت هذا الجزء ✓</p>}
            </section>
          ))}

          {mini && (s.id === "worte" || s.id === "regeln") && (
            <section className="kurs-mini">
              <h3 className="kurs-mini-titel">تمرين سريع · ٣ أسئلة</h3>
              {mini}
            </section>
          )}
        </div>
      ))}

      <div className="kurs-nav">
        <button type="button" className="kurs-nav-zurueck" onClick={zurueck} disabled={schritt === 0}>
          السابق
        </button>
        <button type="button" className="kurs-nav-weiter" onClick={weiter}>
          {naechster ? `التالي: ${naechster.titel}` : "أنهيت الدرس"}
        </button>
      </div>
    </div>
  );
}
