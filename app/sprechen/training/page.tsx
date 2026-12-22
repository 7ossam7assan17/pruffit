"use client";

// Talking practice that grades itself in the browser. The microphone is recorded
// so the learner can hear themselves, the browser turns the speech into text, and
// the text is checked against the phrases the examiners actually look for. Nothing
// leaves the phone, which is why it can stay free.

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

type Aufgabe = {
  id: string;
  teil: string;
  titel: string;
  prompt: string;
  sekunden: number;
  redemittel: { de: string; ar: string }[];
  modell: string;
};

const AUFGABEN: Aufgabe[] = [
  {
    id: "vorstellen",
    teil: "Teil 1 · sich vorstellen",
    titel: "عرّف نفسك",
    prompt:
      "Stellen Sie sich vor: Name, Alter, Herkunft, Wohnort, Beruf, Sprachen, Familie, Hobby und warum Sie Deutsch lernen.",
    sekunden: 90,
    redemittel: [
      { de: "ich heiße", ar: "اسمي" },
      { de: "ich komme aus", ar: "أنا من" },
      { de: "ich wohne in", ar: "أنا ساكن في" },
      { de: "ich arbeite als", ar: "بشتغل" },
      { de: "ich spreche", ar: "تكلم" },
      { de: "mein Hobby ist", ar: "هوايتي" },
      { de: "ich lerne Deutsch", ar: "تعلم ألماني" },
    ],
    modell:
      "Ich heiße Lena und ich komme aus Polen. Ich wohne seit drei Jahren in Hamburg. Ich arbeite als Verkäuferin und ich spreche Polnisch, Englisch und ein bisschen Deutsch. Ich bin verheiratet und habe eine Tochter. Mein Hobby ist Schwimmen. Ich lerne Deutsch, weil ich hier eine Ausbildung machen möchte.",
  },
  {
    id: "planen",
    teil: "Teil 1 · gemeinsam planen",
    titel: "اتفق مع شريكك",
    prompt:
      "Sie möchten mit Ihrer Partnerin ein Fest für die Nachbarn planen. Sprechen Sie über Ort, Zeit, Essen und wer was mitbringt.",
    sekunden: 120,
    redemittel: [
      { de: "was hältst du von", ar: "ماذا رأيك في" },
      { de: "ich schlage vor", ar: "أنا أقترح" },
      { de: "wie wäre es mit", ar: "ماذا رأيك لو" },
      { de: "das finde ich gut", ar: "هذا يعجبني" },
      { de: "einverstanden", ar: "موافق" },
      { de: "sollen wir", ar: "تحب نعمل" },
      { de: "ich kann", ar: "أنا أقدر" },
    ],
    modell:
      "Also, wir planen ein Fest für die Nachbarn. Was hältst du von Samstagabend im Hof? Ich schlage achtzehn Uhr vor. Wie wäre es mit einem Buffet, jeder bringt etwas mit? Ich kann Getränke besorgen und du kümmerst dich um den Salat. Einverstanden?",
  },
  {
    id: "praesentieren",
    teil: "Teil 2 · etwas präsentieren",
    titel: "اعرض موضوع",
    prompt:
      "Präsentieren Sie das Thema „Handy im Alltag“: Situation, Vor- und Nachteile, Ihre Meinung.",
    sekunden: 150,
    redemittel: [
      { de: "ich möchte über", ar: "أريد أن أتكلم عن" },
      { de: "ein Vorteil ist", ar: "ميزة هي" },
      { de: "ein Nachteil ist", ar: "عيب هو" },
      { de: "meiner Meinung nach", ar: "في رأيي" },
      { de: "zum Beispiel", ar: "مثلاً" },
      { de: "zusammenfassend", ar: "في الخلاصة" },
      { de: "deshalb", ar: "لذلك" },
    ],
    modell:
      "Ich möchte über das Handy im Alltag sprechen. Ein Vorteil ist, dass man immer erreichbar ist und schnell Informationen findet. Ein Nachteil ist, dass viele Leute zu viel Zeit am Bildschirm verbringen. Meiner Meinung nach braucht man klare Regeln, zum Beispiel kein Handy beim Essen. Zusammenfassend finde ich das Handy nützlich, aber man muss aufpassen.",
  },
];

type Erkennung = {
  start: () => void;
  stop: () => void;
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: { resultIndex: number; results: { length: number; [i: number]: { isFinal: boolean; 0: { transcript: string } } } }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

const SPEICHER = "pruffit.sprechen.training.v1";

type Versuch = { id: string; datum: string; punkte: number; sekunden: number; woerter: number; abdeckung: number };

// Numbers read better in the same script as the sentence around them.
function ar(n: number) {
  return String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}

function normal(s: string) {
  return s
    .toLowerCase()
    .replace(/[.,!?;:„“"]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function SprechenTrainingPage() {
  const [aufgabe, setAufgabe] = useState<Aufgabe>(AUFGABEN[0]);
  const [laeuft, setLaeuft] = useState(false);
  const [sekunden, setSekunden] = useState(0);
  const [text, setText] = useState("");
  const [zwischen, setZwischen] = useState("");
  const [fehler, setFehler] = useState("");
  const [erkannt, setErkannt] = useState<boolean | null>(null);
  const [audioUrl, setAudioUrl] = useState("");
  const [verlauf, setVerlauf] = useState<Versuch[]>([]);
  const [fertig, setFertig] = useState(false);

  const rekorder = useRef<MediaRecorder | null>(null);
  const spur = useRef<MediaStream | null>(null);
  const erkennung = useRef<Erkennung | null>(null);
  const stuecke = useRef<Blob[]>([]);
  const uhr = useRef<number | null>(null);

  useEffect(() => {
    const roh = window.localStorage.getItem(SPEICHER);
    if (roh) {
      try {
        setVerlauf(JSON.parse(roh) as Versuch[]);
      } catch {
        setVerlauf([]);
      }
    }
  }, []);

  useEffect(() => {
    return () => {
      if (uhr.current) window.clearInterval(uhr.current);
      spur.current?.getTracks().forEach((s) => s.stop());
      erkennung.current?.stop();
    };
  }, []);

  const woerter = useMemo(() => normal(text).split(" ").filter(Boolean), [text]);
  const redezeit = Math.max(1, sekunden);
  const tempo = Math.round((woerter.length / redezeit) * 60);
  const treffer = useMemo(() => {
    const gesagt = " " + normal(text) + " ";
    return aufgabe.redemittel.map((r) => {
      const teile = normal(r.de).split(" ").filter((w) => w.length > 2);
      const da = teile.length > 0 && teile.every((w) => gesagt.includes(w));
      return { ...r, da };
    });
  }, [text, aufgabe]);
  const abdeckung = treffer.length ? treffer.filter((t) => t.da).length / treffer.length : 0;
  const fuellwoerter = useMemo(() => {
    const g = normal(text).match(/\b(äh|ähm|also|halt|irgendwie|quasi)\b/g);
    return g ? g.length : 0;
  }, [text]);

  // The phrases the examiners listen for carry the score, because that is what a
  // learner can act on. Length and pace only adjust around them, and using every
  // required phrase can never come out looking like a fail.
  const punkte = useMemo(() => {
    if (!text.trim() && sekunden < 3) return 0;
    const phrasen = abdeckung * 55;
    const dauer = Math.min(1, sekunden / (aufgabe.sekunden * 0.6)) * 20;
    const tempoTeil = tempo === 0 ? 0 : Math.max(0, 15 - Math.max(0, Math.abs(tempo - 110) - 30) * 0.2);
    const fluessig = Math.max(0, 10 - fuellwoerter * 1.2);
    const roh = phrasen + dauer + tempoTeil + fluessig;
    const mitBoden = abdeckung >= 0.999 ? Math.max(roh, 75) : roh;
    return Math.round(Math.min(100, mitBoden));
  }, [abdeckung, tempo, sekunden, fuellwoerter, text, aufgabe]);

  const jahresSchnitt = verlauf.length
    ? Math.round(verlauf.slice(-5).reduce((s, v) => s + v.punkte, 0) / Math.min(5, verlauf.length))
    : 0;

  async function starten() {
    setFehler("");
    setFertig(false);
    setText("");
    setZwischen("");
    setSekunden(0);
    try {
      const strom = await navigator.mediaDevices.getUserMedia({ audio: true });
      spur.current = strom;
      stuecke.current = [];
      const rec = new MediaRecorder(strom);
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) stuecke.current.push(e.data);
      };
      rec.onstop = () => {
        const blob = new Blob(stuecke.current, { type: stuecke.current[0]?.type || "audio/webm" });
        setAudioUrl(URL.createObjectURL(blob));
        setFertig(true);
      };
      rec.start();
      rekorder.current = rec;
    } catch {
      setFehler("المتصفح لا يسمح بالميكروفون. من إعدادات الموقع اسمح بالميكروفون وحاول مرة أخرى.");
      return;
    }

    const Ctor =
      (window as unknown as { SpeechRecognition?: new () => Erkennung; webkitSpeechRecognition?: new () => Erkennung })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => Erkennung }).webkitSpeechRecognition;
    if (!Ctor) {
      setErkannt(false);
    } else {
      const r = new Ctor();
      r.lang = "de-DE";
      r.continuous = true;
      r.interimResults = true;
      r.onresult = (e) => {
        let fest = "";
        let offen = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const t = e.results[i][0].transcript;
          if (e.results[i].isFinal) fest += t + " ";
          else offen += t;
        }
        if (fest) setText((alt) => (alt + " " + fest).trim());
        setZwischen(offen);
      };
      r.onerror = () => setErkannt(false);
      r.onend = () => {
        if (laeuft) {
          try {
            r.start();
          } catch {
            /* the engine ends on silence; a restart is enough */
          }
        }
      };
      r.start();
      erkennung.current = r;
      setErkannt(true);
    }

    setLaeuft(true);
    uhr.current = window.setInterval(() => {
      setSekunden((s) => {
        if (s + 1 >= aufgabe.sekunden + 30) {
          stoppen();
          return s;
        }
        return s + 1;
      });
    }, 1000);
  }

  function stoppen() {
    setLaeuft(false);
    if (uhr.current) window.clearInterval(uhr.current);
    uhr.current = null;
    erkennung.current?.stop();
    erkennung.current = null;
    rekorder.current?.stop();
    spur.current?.getTracks().forEach((s) => s.stop());
  }

  function speichern() {
    const neu: Versuch = {
      id: `${Date.now()}`,
      datum: new Date().toISOString().slice(0, 10),
      punkte,
      sekunden,
      woerter: woerter.length,
      abdeckung: Math.round(abdeckung * 100),
    };
    const liste = [...verlauf, neu].slice(-40);
    setVerlauf(liste);
    window.localStorage.setItem(SPEICHER, JSON.stringify(liste));
  }

  function vorlesen() {
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(aufgabe.modell);
    u.lang = "de-DE";
    u.rate = 0.95;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "16px 16px 60px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 14 }}>
        <Link href="/sprechen" style={{ fontSize: 14, color: "var(--green)", textDecoration: "none" }}>
          ← رجوع
        </Link>
        <span style={{ fontSize: 13, color: "#6b7280" }}>تصحيح فوري · من غير سيرفر</span>
      </div>

      <h1 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 6px" }}>اتكلم واتصحّح في نفس اللحظة</h1>
      <p style={{ fontSize: 14, lineHeight: 1.8, color: "#4b5563", margin: "0 0 16px" }}>
        اختار مهمة، اضغط سجّل، واتكلم بالألماني. المتصفح يحول كلامك إلى نص، ونقيس عليه: العبارات التي قالها الممتحن يبحث عنها، سرعة الكلام، والوقت، وكام كلمة حشو.
      </p>

      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 6, marginBottom: 16 }}>
        {AUFGABEN.map((a) => (
          <button
            key={a.id}
            onClick={() => {
              if (laeuft) return;
              setAufgabe(a);
              setText("");
              setSekunden(0);
              setFertig(false);
              setAudioUrl("");
            }}
            style={{
              flex: "0 0 auto",
              padding: "8px 12px",
              borderRadius: 12,
              fontSize: 13,
              fontWeight: 700,
              border: `1px solid ${a.id === aufgabe.id ? "var(--green)" : "var(--line)"}`,
              background: a.id === aufgabe.id ? "var(--icon-bg)" : "transparent",
              color: a.id === aufgabe.id ? "var(--green)" : "#374151",
            }}
          >
            {a.titel}
          </button>
        ))}
      </div>

      <section style={{ border: "1px solid var(--line)", borderRadius: 18, padding: 16, marginBottom: 16 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "var(--green)", marginBottom: 6 }}>{aufgabe.teil}</div>
        <p dir="ltr" style={{ fontSize: 15, lineHeight: 1.7, margin: "0 0 10px", textAlign: "left" }}>
          {aufgabe.prompt}
        </p>
        <div style={{ fontSize: 13, color: "#6b7280" }}>
          الوقت المتوقع {aufgabe.sekunden} ثانية · {aufgabe.redemittel.length} عبارة مطلوبة
        </div>
      </section>

      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <button
          onClick={laeuft ? stoppen : starten}
          style={{
            padding: "12px 20px",
            borderRadius: 14,
            border: "none",
            fontSize: 15,
            fontWeight: 800,
            color: "#fff",
            background: laeuft ? "#b91c1c" : "var(--green-deep)",
          }}
        >
          {laeuft ? "وقّف" : "سجّل"}
        </button>
        <span style={{ fontSize: 20, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
          {String(Math.floor(sekunden / 60)).padStart(2, "0")}:{String(sekunden % 60).padStart(2, "0")}
        </span>
        {laeuft && <span style={{ fontSize: 13, color: "#b91c1c", fontWeight: 700 }}>● شغال</span>}
      </div>

      {fehler && (
        <p style={{ background: "#fef2f2", color: "#991b1b", padding: 12, borderRadius: 12, fontSize: 14, lineHeight: 1.7 }}>{fehler}</p>
      )}

      {erkannt === false && (
        <p style={{ background: "#fffbeb", color: "#92400e", padding: 12, borderRadius: 12, fontSize: 13, lineHeight: 1.7 }}>
          هذا المتصفح لا يدعم تحويل الكلام إلى نص. التسجيل يعمل والوقت يُقاس، لكن العبارات والكلمات لن تُحتسب. جرّب من كروم أو إيدج.
        </p>
      )}

      {(text || zwischen) && (
        <section style={{ border: "1px solid var(--line)", borderRadius: 18, padding: 16, marginBottom: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#6b7280", marginBottom: 8 }}>الذي سُمع</div>
          <p dir="ltr" style={{ fontSize: 15, lineHeight: 1.8, margin: 0, textAlign: "left" }}>
            {text} <span style={{ color: "#9ca3af" }}>{zwischen}</span>
          </p>
        </section>
      )}

      {audioUrl && (
        <audio controls src={audioUrl} style={{ width: "100%", marginBottom: 16 }} />
      )}

      {(text || fertig) && (
        <section style={{ border: "1px solid var(--line)", borderRadius: 18, padding: 16, marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 34, fontWeight: 900, color: "var(--green-deep)" }}>{ar(punkte)}</span>
            <span style={{ fontSize: 14, color: "#6b7280" }}>/ ١٠٠ · درجة تدريب لا درجة جوته</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8, marginBottom: 12, fontSize: 13 }}>
            <span>كلمات: <b>{ar(woerter.length)}</b></span>
            <span>سرعة: <b>{ar(tempo)}</b> كلمة/دقيقة</span>
            <span>عبارات: <b>{ar(Math.round(abdeckung * 100))}٪</b></span>
            <span>حشو: <b>{ar(fuellwoerter)}</b></span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
            {treffer.map((t) => (
              <span
                key={t.de}
                dir="ltr"
                style={{
                  fontSize: 12,
                  padding: "5px 9px",
                  borderRadius: 999,
                  border: "1px solid",
                  borderColor: t.da ? "#86efac" : "#fecaca",
                  background: t.da ? "#f0fdf4" : "#fef2f2",
                  color: t.da ? "#166534" : "#991b1b",
                }}
                title={t.ar}
              >
                {t.de}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button onClick={speichern} style={{ padding: "10px 14px", borderRadius: 12, border: "none", background: "var(--green-deep)", color: "#fff", fontWeight: 700 }}>
              احفظ المحاولة
            </button>
            <button onClick={vorlesen} style={{ padding: "10px 14px", borderRadius: 12, border: "1px solid var(--line)", background: "transparent", fontWeight: 700 }}>
              اسمع نموذج إجابة
            </button>
          </div>
          <details style={{ marginTop: 12 }}>
            <summary style={{ fontSize: 13, fontWeight: 700, color: "var(--green)", cursor: "pointer" }}>نموذج الإجابة</summary>
            <p dir="ltr" style={{ fontSize: 14, lineHeight: 1.8, textAlign: "left", marginTop: 8 }}>{aufgabe.modell}</p>
          </details>
        </section>
      )}

      {verlauf.length > 0 && (
        <section style={{ border: "1px solid var(--line)", borderRadius: 18, padding: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>
            جاهزيتك الشفوية: {ar(jahresSchnitt)} / ١٠٠ — متوسط آخر {ar(Math.min(5, verlauf.length))}{" "}
            {Math.min(5, verlauf.length) === 1 ? "محاولة" : "محاولات"}
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 60 }}>
            {verlauf.slice(-14).map((v) => (
              <span
                key={v.id}
                title={`${v.datum} · ${v.punkte} · ${v.sekunden}s`}
                style={{ flex: 1, height: `${Math.max(6, v.punkte)}%`, background: v.punkte >= 60 ? "#93d3b3" : "#fca5a5", borderRadius: 4 }}
              />
            ))}
          </div>
          <p style={{ fontSize: 12, color: "#6b7280", margin: "8px 0 0", lineHeight: 1.7 }}>
            كل عمود = محاولة واحدة، وطوله = درجتها من ١٠٠. العمود الأخضر ٦٠ أو أكثر، والأحمر أقل من ٦٠.
            <br />
            {ar(verlauf.length)} محاولة محفوظة على هذا الجهاز، لا على السيرفر.
          </p>
        </section>
      )}
    </main>
  );
}
