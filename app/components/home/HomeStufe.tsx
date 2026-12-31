"use client";

import Link from "next/link";
import { useState } from "react";

// Five questions from the platform's own banks, one per level and two from A1,
// graded on the spot. The verdict is only a starting point: it says which level
// fits where the visitor stands today, and it says so without pretending to be
// an exam.

export interface StufeFrage {
  id: string;
  level: string;
  levelName: string;
  q: string;
  options: string[];
  optionsAr?: string[];
  correct: number;
  warum: string;
}

const ORDNUNG = ["a1", "a2", "b1", "b2"];

export default function HomeStufe({ fragen, hrefBase }: { fragen: StufeFrage[]; hrefBase: string }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [richtig, setRichtig] = useState<boolean[]>(() => fragen.map(() => false));
  const [fertig, setFertig] = useState(false);

  const frage = fragen[index];
  const beantwortet = picked !== null;

  function waehlen(choice: number) {
    if (beantwortet || !frage) return;
    setPicked(choice);
    setRichtig((current) => current.map((value, position) => (position === index ? choice === frage.correct : value)));
  }

  function weiter() {
    if (index + 1 >= fragen.length) {
      setFertig(true);
      return;
    }
    setIndex(index + 1);
    setPicked(null);
  }

  function neu() {
    setIndex(0);
    setPicked(null);
    setRichtig(fragen.map(() => false));
    setFertig(false);
  }

  const treffer = richtig.filter(Boolean).length;
  // A level counts as reached only when its own question is right and every
  // level below it was answered right too, so «3 من 5» never claims B2.
  const stufe = (() => {
    let erreicht = 0;
    for (let position = 0; position < ORDNUNG.length; position += 1) {
      const level = ORDNUNG[position];
      const stellen = fragen.map((item, index) => (item.level === level ? richtig[index] : null)).filter((value) => value !== null);
      if (stellen.length === 0 || !stellen.every(Boolean)) break;
      erreicht = position;
    }
    return ORDNUNG[erreicht];
  })();
  const stufeName = stufe.toUpperCase();

  return (
    <section id="home-stufe" className="home-try" aria-labelledby="home-stufe-titel">
      <h2 id="home-stufe-titel" className="home-try-titel">
        اعرف مستواك في دقيقة
      </h2>
      <p className="home-try-hinweis">خمسة أسئلة من بنك أسئلة المنصة، من A1 إلى B2. تجيب وتنتقل، وفي الآخر ترى من أين تبدأ.</p>

      {fertig ? (
        <div className="home-try-fazit">
          <span className="home-try-fazit-label">أقرب نقطة بداية</span>
          <span className="home-try-fazit-level" dir="ltr">
            {stufeName}
          </span>
          <span className="home-try-fazit-zaehler">
            أجبت إجابة صحيحة على {treffer} من {fragen.length}.
          </span>
          <p className="home-try-fazit-hinweis">
            هذا تقدير مبدئي من خمسة أسئلة، وليس امتحان مستوى معتمدًا. ابدأ من المستوى الأقرب لك، وتقدّم منه.
          </p>
          <Link href={`${hrefBase}${stufe}`} className="home-try-knopf">
            ابدأ خطتك
          </Link>
          <button type="button" className="home-try-wieder" onClick={neu}>
            أعد الأسئلة
          </button>
        </div>
      ) : (
        <>
          <div className="home-try-schritt">
            <span>
              سؤال {index + 1} من {fragen.length}
            </span>
            <span className="home-try-marke" dir="ltr">
              {frage.levelName}
            </span>
          </div>
          <div className="home-try-frage">
            <p className="home-try-frage-text" dir="ltr">
              {frage.q}
            </p>
            <div className="home-try-optionen">
              {frage.options.map((option, position) => {
                const state = !beantwortet
                  ? "offen"
                  : position === frage.correct
                    ? "richtig"
                    : position === picked
                      ? "daneben"
                      : "offen";
                return (
                  <button
                    key={option}
                    type="button"
                    className="home-try-option"
                    data-state={state}
                    disabled={beantwortet}
                    onClick={() => waehlen(position)}
                  >
                    <span dir="ltr">{option}</span>
                    {frage.optionsAr?.[position] ? <span className="home-try-option-ar">{frage.optionsAr[position]}</span> : null}
                  </button>
                );
              })}
            </div>
            {beantwortet ? (
              <p className="home-try-ergebnis" data-art={picked === frage.correct ? "richtig" : "daneben"}>
                {picked === frage.correct ? (
                  "إجابة صحيحة."
                ) : (
                  <>
                    الإجابة الصحيحة: <bdi dir="ltr">{frage.options[frage.correct]}</bdi>.
                  </>
                )}
                {frage.warum ? ` ${frage.warum}` : ""}
              </p>
            ) : null}
            {beantwortet ? (
              <button type="button" className="home-try-weiter" onClick={weiter}>
                {index + 1 >= fragen.length ? "شوف النتيجة" : "السؤال التالي"}
              </button>
            ) : null}
          </div>
        </>
      )}
    </section>
  );
}
