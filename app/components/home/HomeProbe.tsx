"use client";

import Link from "next/link";
import { useState } from "react";

import AudioButton from "@/app/components/AudioButton";

// A taste of a real lesson on the front page: three words from the first lesson,
// each with its own sound, then one question from that lesson's own bank. The
// visitor answers, sees the answer at once, and walks into the full lesson.

export interface ProbeWort {
  id: string;
  wort: string;
  artikel?: string;
  arabisch: string;
  beispiel: string;
}

export interface ProbeFrage {
  q: string;
  options: string[];
  optionsAr?: string[];
  correct: number;
  warum: string;
}

export default function HomeProbe({
  worte,
  frage,
  lektionHref,
  lektionName,
}: {
  worte: ProbeWort[];
  frage: ProbeFrage;
  lektionHref: string;
  lektionName: string;
}) {
  const [gewaehlt, setGewaehlt] = useState<number | null>(null);
  const beantwortet = gewaehlt !== null;
  const richtig = gewaehlt === frage.correct;

  return (
    <section id="home-probe" className="home-try" aria-labelledby="home-probe-titel">
      <h2 id="home-probe-titel" className="home-try-titel">
        جرّب درسًا الآن
      </h2>
      <p className="home-try-hinweis">
        ثلاث كلمات من درس «{lektionName}»، تسمع كل واحدة وتقرأ معناها، ثم سؤال واحد من أسئلة الدرس.
      </p>

      <ul className="home-try-worte">
        {worte.map((wort) => {
          const voll = wort.artikel ? `${wort.artikel} ${wort.wort}` : wort.wort;
          return (
            <li key={wort.id} className="home-try-wort">
              <span className="home-try-wort-de" dir="ltr">
                {voll}
              </span>
              <span className="home-try-wort-ar">{wort.arabisch}</span>
              <span className="home-try-wort-beispiel" dir="ltr">
                {wort.beispiel}
              </span>
              <div className="home-try-audio">
                <AudioButton text={voll} label="اسمع الكلمة" compact />
              </div>
            </li>
          );
        })}
      </ul>

      <div className="home-try-frage">
        <p className="home-try-frage-text" dir="ltr">
          {frage.q}
        </p>
        <div className="home-try-optionen">
          {frage.options.map((option, index) => {
            const state = !beantwortet
              ? "offen"
              : index === frage.correct
                ? "richtig"
                : index === gewaehlt
                  ? "daneben"
                  : "offen";
            return (
              <button
                key={option}
                type="button"
                className="home-try-option"
                data-state={state}
                disabled={beantwortet}
                onClick={() => setGewaehlt(index)}
              >
                <span dir="ltr">{option}</span>
                {frage.optionsAr?.[index] ? <span className="home-try-option-ar">{frage.optionsAr[index]}</span> : null}
              </button>
            );
          })}
        </div>
        {beantwortet ? (
          <p className="home-try-ergebnis" data-art={richtig ? "richtig" : "daneben"}>
            {richtig ? (
              "إجابة صحيحة."
            ) : (
              <>
                الإجابة الصحيحة: <bdi dir="ltr">{frage.options[frage.correct]}</bdi>.
              </>
            )}
            {frage.warum ? ` ${frage.warum}` : ""}
          </p>
        ) : null}
      </div>

      {beantwortet ? (
        <Link href={lektionHref} className="home-try-knopf">
          كمّل الدرس
        </Link>
      ) : null}
    </section>
  );
}
