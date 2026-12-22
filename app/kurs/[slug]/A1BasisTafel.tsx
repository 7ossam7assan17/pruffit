"use client";

// The two things a beginner needs before any word: every letter with its own
// sound, and the pronouns with their meaning in Arabic.

import AudioButton from "@/app/components/AudioButton";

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
  { de: "wir", ar: "إحنا" },
  { de: "ihr", ar: "أنتوا" },
  { de: "sie", ar: "هم" },
  { de: "Sie", ar: "حضرتك (رسمي)" },
];

export default function A1BasisTafel() {
  return (
    <div className="tafel">
      <section className="tafel-block">
        <h3 className="tafel-titel">نطق الحروف · دوس على أي حرف تسمعه</h3>
        <div className="tafel-buchstaben">
          {BUCHSTABEN.map((buchstabe) => (
            <span key={buchstabe} className="tafel-buchstabe">
              <AudioButton text={buchstabe} label={buchstabe} compact />
              <span className="tafel-zeichen" dir="ltr">{buchstabe}</span>
            </span>
          ))}
        </div>
      </section>

      <section className="tafel-block">
        <h3 className="tafel-titel">الضمائر ومعناها</h3>
        <ul className="tafel-pronomen">
          {PRONOMEN.map((person) => (
            <li key={person.de + person.ar} className="tafel-person">
              <span className="tafel-de" dir="ltr">{person.de}</span>
              <span className="tafel-ar">{person.ar}</span>
              <AudioButton text={person.de} label="اسمع" compact />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
