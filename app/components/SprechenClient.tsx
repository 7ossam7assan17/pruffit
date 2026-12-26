"use client";

import { useEffect, useRef, useState } from "react";

// An examiner who speaks German, hears the answer and marks it against the four
// Goethe speaking criteria. The voice is the browser's own; the questions are a
// scripted Goethe part, and the marking is rule-based, so nothing calls a model.

type Frage = { id: string; de: string; ar: string; punkte: string[] };

const TEIL_1: Frage[] = [
  { id: "name", de: "Wie heißen Sie?", ar: "الاسم", punkte: ["heiße", "bin", "name"] },
  { id: "alter", de: "Wie alt sind Sie?", ar: "العمر", punkte: ["jahre", "alt", "zwanzig", "dreißig"] },
  { id: "wohnort", de: "Wo wohnen Sie?", ar: "مكان السكن", punkte: ["wohne", "in", "stadt"] },
  { id: "beruf", de: "Was machen Sie von Beruf?", ar: "المهنة", punkte: ["arbeite", "beruf", "techniker", "ingenieur"] },
  { id: "sprachen", de: "Welche Sprachen sprechen Sie?", ar: "اللغات", punkte: ["spreche", "arabisch", "deutsch", "englisch"] },
  { id: "hobby", de: "Was machen Sie gern in Ihrer Freizeit?", ar: "وقت الفراغ", punkte: ["gern", "freizeit", "spiele", "lese", "sport"] },
];

const KRITERIEN = [
  { key: "erfuellung", name: "Erfüllung", ar: "استيفاء المطلوب" },
  { key: "kohaerenz", name: "Kohärenz", ar: "ترابط الكلام" },
  { key: "wortschatz", name: "Wortschatz", ar: "المفردات" },
  { key: "strukturen", name: "Strukturen", ar: "التراكيب" },
  { key: "aussprache", name: "Aussprache", ar: "الطلاقة والنطق" },
] as const;

type Ergebnis = {
  punkte: Record<string, number>;
  gruende: Record<string, string>;
  saetze: Record<string, string>;
  gesamt: number;
};

const VERBINDER = ["und", "aber", "weil", "dann", "auch", "denn"];

function bewerten(antworten: { frage: Frage; text: string; sekunden: number }[]): Ergebnis {
  const alle = antworten.map((a) => a.text.trim()).filter(Boolean);
  const woerter = alle.join(" ").toLowerCase().split(/\s+/).filter(Boolean);

  const getroffen = antworten.filter((a) => {
    const text = a.text.toLowerCase();
    return a.frage.punkte.some((p) => text.includes(p)) || text.split(/\s+/).length >= 3;
  }).length;
  const erfuellung = Math.max(0, Math.min(4, Math.round((getroffen / antworten.length) * 4)));

  const mitVerbindern = alle.filter((s) => VERBINDER.some((v) => s.toLowerCase().includes(` ${v} `))).length;
  // Two answers joined by one connector is not full marks: the ladder is by how
  // much of the answer set actually links up.
  const kohaerenz = mitVerbindern >= 4 ? 4 : mitVerbindern >= 3 ? 3 : mitVerbindern >= 2 ? 2 : mitVerbindern >= 1 ? 1 : 0;

  const eindeutig = new Set(woerter).size;
  const quote = woerter.length ? eindeutig / woerter.length : 0;
  const wortschatz = quote >= 0.75 ? 4 : quote >= 0.65 ? 3 : quote >= 0.55 ? 2 : quote >= 0.45 ? 1 : 0;

  const fehlerSatz: string[] = [];
  const falscherKasus = alle.filter((s) => /\bmit der (bus|zug|auto)\b/i.test(s));
  const falscheStellung = alle.filter((s) => /\b(letzte woche|am montag|heute morgen) ich\b/i.test(s));
  falscherKasus.forEach((s) => fehlerSatz.push(s));
  falscheStellung.forEach((s) => fehlerSatz.push(s));
  const strukturen = Math.max(0, 4 - falscherKasus.length - falscheStellung.length);

  const wpm = antworten.reduce((s, a) => s + a.text.split(/\s+/).filter(Boolean).length, 0) /
    Math.max(1, antworten.reduce((s, a) => s + a.sekunden, 0) / 60);
  const tempoHinweis =
    wpm < 40 ? "الكلام كان بطيء جدًا وفي وقفات طويلة." : wpm > 170 ? "الكلام كان سريعًا لدرجة صعوبة المتابعة." : "سرعة الكلام مناسبة.";
  const aussprache = wpm < 25 ? 0 : wpm < 40 ? 1 : wpm < 60 ? 2 : wpm <= 170 ? 4 : wpm <= 200 ? 3 : 2;

  const gruende: Record<string, string> = {
    erfuellung: `جاوبت على ${getroffen} من ${antworten.length} أسئلة بالمحتوى المطلوب.`,
    kohaerenz: `استخدمت روابط (${VERBINDER.filter((v) => alle.join(" ").toLowerCase().includes(` ${v} `)).join(" · ") || "مفيش"}) في ${mitVerbindern} جملة.`,
    wortschatz: `نسبة الكلمات المختلفة ${Math.round(quote * 100)}% من كلامك.`,
    aussprache: tempoHinweis,
    strukturen:
      fehlerSatz.length === 0
        ? "مفيش أخطاء حالة أو ترتيب في الجمل اللي قلتها."
        : `فيه ${fehlerSatz.length} جملة فيها خطأ: ${fehlerSatz.slice(0, 2).join(" · ")}`,
  };
  const saetze: Record<string, string> = {
    erfuellung: antworten.find((a) => a.text.trim().split(/\s+/).length < 2)?.text ?? "",
    kohaerenz: alle.find((s) => !VERBINDER.some((v) => s.toLowerCase().includes(` ${v} `))) ?? "",
    wortschatz: alle[0] ?? "",
    strukturen: fehlerSatz[0] ?? "",
    aussprache: alle.slice().sort((a, b) => a.split(/\s+/).length - b.split(/\s+/).length)[0] ?? "",
  };
  const gesamt = erfuellung + kohaerenz + wortschatz + strukturen + aussprache;
  return { punkte: { erfuellung, kohaerenz, wortschatz, strukturen, aussprache }, gruende, saetze, gesamt };
}

export default function SprechenClient() {
  const [schritt, setSchritt] = useState(-1);
  const [spricht, setSpricht] = useState(false);
  const [hoert, setHoert] = useState(false);
  const [text, setText] = useState("");
  const [antworten, setAntworten] = useState<{ frage: Frage; text: string; sekunden: number }[]>([]);
  const [ergebnis, setErgebnis] = useState<Ergebnis | null>(null);
  const [start, setStart] = useState(0);
  const [hinweis, setHinweis] = useState("");
  const recRef = useRef<any>(null);

  const frage = schritt >= 0 && schritt < TEIL_1.length ? TEIL_1[schritt] : null;

  const sprechen = (satz: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setHinweis("المتصفح ده مش بيدعم الصوت.");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(satz);
    u.lang = "de-DE";
    u.rate = 0.95;
    const de = window.speechSynthesis.getVoices().find((v) => v.lang.startsWith("de"));
    if (de) u.voice = de;
    u.onstart = () => setSpricht(true);
    u.onend = () => setSpricht(false);
    window.speechSynthesis.speak(u);
  };

  const starten = () => {
    setSchritt(0);
    setAntworten([]);
    setErgebnis(null);
    setStart(Date.now());
    sprechen("Guten Tag! Ich bin Frau Layl, Ihre Prüferin. Wir machen jetzt den mündlichen Teil. " + TEIL_1[0].de);
  };

  useEffect(() => {
    if (frage) sprechen(frage.de);
  }, [schritt]);

  const hoeren = () => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      setHinweis("المتصفح ده مش بيدعم التعرّف على الكلام — اكتب إجابتك تحت.");
      return;
    }
    const rec = new SR();
    rec.lang = "de-DE";
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = (e: any) => {
      const t = Array.from(e.results).map((r: any) => r[0].transcript).join(" ");
      setText(t);
    };
    rec.onend = () => setHoert(false);
    rec.onerror = () => {
      setHoert(false);
      setHinweis("التعرّف على الكلام وقف — اكتب إجابتك تحت.");
    };
    recRef.current = rec;
    setHoert(true);
    rec.start();
  };

  const weiter = () => {
    if (!frage) return;
    const sekunden = Math.max(3, (Date.now() - start) / 1000);
    const neu = [...antworten, { frage, text, sekunden }];
    setAntworten(neu);
    setText("");
    setStart(Date.now());
    if (schritt + 1 >= TEIL_1.length) {
      setSchritt(-2);
      setErgebnis(bewerten(neu));
      sprechen("Vielen Dank. Das war der mündliche Teil.");
    } else {
      setSchritt(schritt + 1);
    }
  };

  if (schritt === -1) {
    return (
      <div className="space-y-3">
        <p className="text-base font-extrabold text-[var(--ink)]">ممتحنة بتكلمك</p>
        <div className="app-card app-pad">
          <p className="text-sm leading-7 text-[var(--ink)]">
            فراو لايل هتسألك بالألماني زي امتحان Sprechen، وتسمع إجابتك، وفي الآخر تديك درجة على معايير جوته الأربعة.
          </p>
          <p className="mt-2 text-xs text-[var(--muted)]">A1 · Teil 1 · تعريف بالنفس · ٦ أسئلة</p>
        </div>
        <button type="button" onClick={starten} className="w-full rounded-2xl bg-[var(--ink)] px-4 py-3 text-sm font-bold text-[var(--paper)]">
          ابدأ
        </button>
      </div>
    );
  }

  if (schritt === -2 && ergebnis) {
    return (
      <div className="space-y-3">
        <div className="app-card app-pad text-center">
          <p className="text-sm font-bold text-[var(--ink)]">نتيجتك في المحادثة</p>
          <p className="mt-1 text-4xl font-extrabold text-[var(--green)]">{ergebnis.gesamt}/20</p>
          <p className="mt-1 text-xs text-[var(--muted)]">A1 · Sprechen Teil 1</p>
        </div>
        {KRITERIEN.map((k) => (
          <div key={k.key} className="app-card app-pad">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-[var(--ink)]">
                <bdi dir="ltr">{k.name}</bdi> · {k.ar}
              </p>
              <span className="text-sm font-bold text-[var(--green)]">{ergebnis.punkte[k.key]}/4</span>
            </div>
            <p className="mt-1 text-xs leading-6 text-[var(--muted)]">{ergebnis.gruende[k.key]}</p>
            {ergebnis.saetze[k.key] ? (
              <p dir="ltr" className="mt-1 rounded-lg bg-[var(--line)] px-2 py-1 text-[11px] text-[var(--ink)]">
                {ergebnis.saetze[k.key]}
              </p>
            ) : null}
          </div>
        ))}
        <button
          type="button"
          onClick={() => {
            setSchritt(-1);
            setErgebnis(null);
          }}
          className="w-full rounded-2xl bg-[var(--ink)] px-4 py-3 text-sm font-bold text-[var(--paper)]"
        >
          جرّب تاني
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-extrabold text-[var(--ink)]">فراو لايل · ممتحنة</p>
        <span className="text-xs text-[var(--muted)]">سؤال {schritt + 1} من {TEIL_1.length}</span>
      </div>

      <div className="app-card app-pad">
        <p className="text-[11px] font-bold text-[var(--muted)]">{spricht ? "بتتكلم…" : "سألت"}</p>
        <p dir="ltr" className="mt-1 text-base font-semibold leading-8 text-[var(--ink)]">{frage?.de}</p>
        <button
          type="button"
          onClick={() => frage && sprechen(frage.de)}
          className="mt-2 rounded-full bg-[var(--icon-bg)] px-3 py-1.5 text-xs font-bold text-[var(--green)]"
        >
          أعيد السؤال
        </button>
      </div>

      <div className="app-card app-pad">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={hoeren}
            disabled={hoert}
            className="flex-1 rounded-2xl bg-[var(--green)] px-4 py-3 text-sm font-bold text-white disabled:opacity-50"
          >
            {hoert ? "بسمعك…" : "اتكلم"}
          </button>
          <button
            type="button"
            onClick={() => {
              if (recRef.current) recRef.current.stop();
            }}
            className="rounded-2xl border border-[var(--line)] px-4 py-3 text-sm font-bold text-[var(--ink)]"
          >
            وقف
          </button>
        </div>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          dir="ltr"
          placeholder="Ich heiße …"
          className="mt-2 w-full rounded-xl border border-[var(--line)] px-3 py-2 text-sm text-[var(--ink)]"
        />
        {hinweis ? <p className="mt-1 text-[11px] leading-6 text-[var(--muted)]">{hinweis}</p> : null}
      </div>

      <button
        type="button"
        onClick={weiter}
        disabled={!text.trim()}
        className="w-full rounded-2xl bg-[var(--ink)] px-4 py-3 text-sm font-bold text-[var(--paper)] disabled:opacity-40"
      >
        {schritt + 1 >= TEIL_1.length ? "خلّص الامتحان" : "السؤال اللي بعده"}
      </button>
    </div>
  );
}
