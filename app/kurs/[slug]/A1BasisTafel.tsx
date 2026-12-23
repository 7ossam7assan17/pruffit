"use client";

// The three tables a beginner needs before any word: every letter with its own
// sound, the pronouns with their meaning in Arabic, and the numbers. Each table
// can play itself from top to bottom while the row being spoken lights up.

import { useEffect, useRef, useState } from "react";

import AudioButton from "@/app/components/AudioButton";
import { speakGerman, stopSpeaking, unlockAudio } from "@/lib/speech";

const BUCHSTABEN = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
  "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
  "Ä", "Ö", "Ü", "ß",
];

const PRONOMEN: { de: string; ar: string }[] = [
  { de: "ich", ar: "أنا" },
  { de: "du", ar: "أنت (لواحد تعرفه)" },
  { de: "er", ar: "هو" },
  { de: "sie", ar: "هي" },
  { de: "es", ar: "هو/هي (للمحايد)" },
  { de: "wir", ar: "نحن" },
  { de: "ihr", ar: "أنتم" },
  { de: "sie", ar: "هم" },
  { de: "Sie", ar: "حضرتك (رسمي)" },
];

const ZAHLEN: { de: string; ar: string }[] = [
  { de: "null", ar: "صفر" },
  { de: "eins", ar: "واحد" },
  { de: "zwei", ar: "اثنان" },
  { de: "drei", ar: "ثلاثة" },
  { de: "vier", ar: "أربعة" },
  { de: "fünf", ar: "خمسة" },
  { de: "sechs", ar: "ستة" },
  { de: "sieben", ar: "سبعة" },
  { de: "acht", ar: "ثمانية" },
  { de: "neun", ar: "تسعة" },
  { de: "zehn", ar: "عشرة" },
  { de: "elf", ar: "أحد عشر" },
  { de: "zwölf", ar: "اثنا عشر" },
  { de: "dreizehn", ar: "ثلاثة عشر" },
  { de: "vierzehn", ar: "أربعة عشر" },
  { de: "fünfzehn", ar: "خمسة عشر" },
  { de: "sechzehn", ar: "ستة عشر" },
  { de: "siebzehn", ar: "سبعة عشر" },
  { de: "achtzehn", ar: "تمانتاشر" },
  { de: "neunzehn", ar: "تسعة عشر" },
  { de: "zwanzig", ar: "عشرين" },
  { de: "dreißig", ar: "ثلاثون" },
  { de: "vierzig", ar: "أربعون" },
  { de: "fünfzig", ar: "خمسون" },
  { de: "sechzig", ar: "ستون" },
  { de: "siebzig", ar: "سبعون" },
  { de: "achtzig", ar: "ثمانون" },
  { de: "neunzig", ar: "تسعون" },
  { de: "hundert", ar: "مائة" },
];

type Reihe = "buchstaben" | "pronomen" | "zahlen";

export default function A1BasisTafel() {
  const [laeuft, setLaeuft] = useState<Reihe | null>(null);
  const [aktiv, setAktiv] = useState<string | null>(null);
  const stopp = useRef(false);

  useEffect(() => {
    return () => {
      stopp.current = true;
      stopSpeaking();
    };
  }, []);

  function spieleReihe(reihe: Reihe, woerter: string[]) {
    unlockAudio();
    stopp.current = true;
    stopSpeaking();
    stopp.current = false;
    setLaeuft(reihe);
    const weiter = (index: number) => {
      if (stopp.current || index >= woerter.length) {
        setLaeuft(null);
        setAktiv(null);
        return;
      }
      setAktiv(woerter[index]);
      void speakGerman(woerter[index], () => {
        window.setTimeout(() => weiter(index + 1), 180);
      });
    };
    weiter(0);
  }

  function stoppe() {
    stopp.current = true;
    stopSpeaking();
    setLaeuft(null);
    setAktiv(null);
  }

  function kopf(reihe: Reihe, titel: string, woerter: string[]) {
    const laeuftGerade = laeuft === reihe;
    return (
      <div className="tafel-kopf">
        <h3 className="tafel-titel">{titel}</h3>
        {laeuftGerade ? (
          <button type="button" className="tafel-alle is-stop" onClick={stoppe}>
            وقّف
          </button>
        ) : (
          <button type="button" className="tafel-alle" onClick={() => spieleReihe(reihe, woerter)}>
            اسمع الكل
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="tafel">
      <section className="tafel-block">
        {kopf("buchstaben", "نطق الحروف · اضغط على أي حرف لتسمعه", BUCHSTABEN)}
        <div className="tafel-buchstaben">
          {BUCHSTABEN.map((buchstabe) => (
            <span
              key={buchstabe}
              className={`tafel-buchstabe${aktiv === buchstabe ? " is-aktiv" : ""}`}
            >
              <AudioButton text={buchstabe} label={buchstabe} compact />
              <span className="tafel-zeichen" dir="ltr">{buchstabe}</span>
            </span>
          ))}
        </div>
      </section>

      <section className="tafel-block">
        {kopf("pronomen", "الضمائر ومعناها", PRONOMEN.map((p) => p.de))}
        <ul className="tafel-pronomen">
          {PRONOMEN.map((person) => (
            <li
              key={person.de + person.ar}
              className={`tafel-person${aktiv === person.de ? " is-aktiv" : ""}`}
            >
              <span className="tafel-de" dir="ltr">{person.de}</span>
              <span className="tafel-ar">{person.ar}</span>
              <AudioButton text={person.de} label="اسمع" compact />
            </li>
          ))}
        </ul>
      </section>

      <section className="tafel-block">
        {kopf("zahlen", "الأرقام من صفر لـمية", ZAHLEN.map((z) => z.de))}
        <ul className="tafel-pronomen">
          {ZAHLEN.map((zahl) => (
            <li
              key={zahl.de}
              className={`tafel-person${aktiv === zahl.de ? " is-aktiv" : ""}`}
            >
              <span className="tafel-de" dir="ltr">{zahl.de}</span>
              <span className="tafel-ar">{zahl.ar}</span>
              <AudioButton text={zahl.de} label="اسمع" compact />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
