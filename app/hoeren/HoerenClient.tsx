"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { saveResult } from "@/lib/results";

interface HoerenItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation_ar: string;
}

interface HoerenText {
  id: string;
  title: string;
  audioSrc: string;
  transcript_de: string;
  items: HoerenItem[];
}

// Goethe B1 Hören Teil 1: five short texts, each played twice, two items per text.
const TEXTS: HoerenText[] = [
  {
    id: "t1",
    title: "Text 1 — Ansage am Bahnhof",
    audioSrc: "/audio/hoeren/b1-teil1-1.mp3",
    transcript_de:
      "Liebe Fahrgäste, der ICE 574 nach Hamburg fährt heute nicht von Gleis 7, sondern von Gleis 12 ab. Der Zug hat außerdem zwanzig Minuten Verspätung. Fahrgäste nach Bremen können in Hannover umsteigen.",
    items: [
      {
        id: "t1-a",
        question: "Der Zug fährt heute von Gleis 7 ab.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — الإعلان بيقول إن القطر هيمشي من رصيف ١٢ مش ٧.",
      },
      {
        id: "t1-b",
        question: "Wie viel Verspätung hat der Zug?",
        options: ["a) zehn Minuten", "b) zwanzig Minuten", "c) dreißig Minuten"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الإعلان قال zwanzig Minuten Verspätung.",
      },
    ],
  },
  {
    id: "t2",
    title: "Text 2 — Gespräch in der Sprachschule",
    audioSrc: "/audio/hoeren/b1-teil1-2.mp3",
    transcript_de:
      "Frau Berger: Guten Tag, ich möchte mich für einen Deutschkurs anmelden. Herr Klein: Gerne. Der Abendkurs beginnt am dritten September und ist zweimal pro Woche, dienstags und donnerstags, von 18 bis 19.30 Uhr. Frau Berger: Und was kostet der Kurs? Herr Klein: Zweihundertfünfzig Euro für drei Monate. Das Buch müssen Sie selbst kaufen.",
    items: [
      {
        id: "t2-a",
        question: "Der Kurs findet dreimal pro Woche statt.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — الكورس مرتين في الأسبوع: الثلاثاء والخميس (zweimal pro Woche).",
      },
      {
        id: "t2-b",
        question: "Was muss Frau Berger selbst kaufen?",
        options: ["a) das Buch", "b) die Fahrkarte", "c) den Kurs"],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — الموظف قال: Das Buch müssen Sie selbst kaufen.",
      },
    ],
  },
  {
    id: "t3",
    title: "Text 3 — Ansage im Geschäft",
    audioSrc: "/audio/hoeren/b1-teil1-3.mp3",
    transcript_de:
      "Liebe Kundinnen und Kunden, unser Geschäft schließt heute wegen einer Schulung schon um 18 Uhr. Ab morgen sind wir wieder wie gewohnt von 9 bis 20 Uhr für Sie da. Die Bäckerei im Erdgeschoss bleibt heute den ganzen Tag geschlossen.",
    items: [
      {
        id: "t3-a",
        question: "Das Geschäft schließt heute früher als sonst.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — المحل بيقفل الساعة ٦ النهارده بدل ٨.",
      },
      {
        id: "t3-b",
        question: "Warum schließt das Geschäft früher?",
        options: ["a) wegen eines Feiertags", "b) wegen einer Schulung", "c) wegen eines Umbaus"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — wegen einer Schulung (بسبب تدريب للعاملين).",
      },
    ],
  },
  {
    id: "t4",
    title: "Text 4 — Nachricht auf dem Anrufbeantworter",
    audioSrc: "/audio/hoeren/b1-teil1-4.mp3",
    transcript_de:
      "Hallo Sara, hier ist Nadia. Ich kann leider morgen nicht zum Sport kommen, weil ich zum Arzt muss. Können wir uns am Donnerstag treffen? Ich schicke dir später noch eine Nachricht. Tschüss!",
    items: [
      {
        id: "t4-a",
        question: "Nadia sagt das Treffen für morgen ab.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — قالت إنها مش هتقدر تيجي بكرة.",
      },
      {
        id: "t4-b",
        question: "Warum kann Nadia nicht kommen?",
        options: ["a) Sie muss zum Arzt.", "b) Sie muss arbeiten.", "c) Sie fährt in den Urlaub."],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — weil ich zum Arzt muss (عندها موعد مع الدكتور).",
      },
    ],
  },
  {
    id: "t5",
    title: "Text 5 — Verkehrsmeldung im Radio",
    audioSrc: "/audio/hoeren/b1-teil1-5.mp3",
    transcript_de:
      "Und nun der Verkehr: Auf der A3 zwischen Nürnberg und Würzburg gibt es einen Stau von etwa acht Kilometern Länge. Ursache ist ein Unfall. Wenn Sie in Richtung Frankfurt fahren, empfehlen wir die Umleitung über die B8. Der Stau löst sich wahrscheinlich erst am frühen Abend auf.",
    items: [
      {
        id: "t5-a",
        question: "Der Stau ist etwa acht Kilometer lang.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — sagte acht Kilometern Länge.",
      },
      {
        id: "t5-b",
        question: "Was empfiehlt der Sprecher den Fahrern nach Frankfurt?",
        options: ["a) eine Pause", "b) die Umleitung über die B8", "c) die Fahrt am Abend"],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — نصح بالتحويلة عن طريق B8.",
      },
    ],
  },
];

const ALL_ITEMS = TEXTS.flatMap((text) => text.items);
const MAX_PLAYS = 2;

export default function HoerenClient() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [plays, setPlays] = useState<Record<string, number>>({});
  const [missing, setMissing] = useState<Record<string, boolean>>({});
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});

  const answered = Object.keys(answers).length;
  const correctCount = ALL_ITEMS.filter((item) => answers[item.id] === item.correctIndex).length;
  const total = ALL_ITEMS.length;
  const scorePct = Math.round((correctCount / total) * 100);

  function play(textId: string) {
    const audio = audioRefs.current[textId];
    if (!audio) return;

    const used = plays[textId] ?? 0;
    if (used >= MAX_PLAYS) return;

    setPlays((prev) => ({ ...prev, [textId]: (prev[textId] ?? 0) + 1 }));
    audio.currentTime = 0;
    void audio.play().catch(() => setMissing((prev) => ({ ...prev, [textId]: true })));
  }

  function reset() {
    setAnswers({});
    setSubmitted(false);
    setPlays({});
    Object.values(audioRefs.current).forEach((audio) => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    });
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-bold text-blue-600 text-lg">PrüfFit</Link>
            <Link href="/grader" className="text-xs font-medium text-slate-600 hover:text-blue-600">
              مصحح Schreiben
            </Link>
            <Link href="/lesen" className="text-xs font-medium text-slate-600 hover:text-blue-600">
              محاكي القراءة
            </Link>
            <Link href="/sprechen" className="text-xs font-medium text-slate-600 hover:text-blue-600">
              محاكي المحادثة
            </Link>
          </div>
          <span className="text-xs font-medium bg-purple-50 text-purple-700 px-3 py-1 rounded-full">
            محاكي الاستماع (Hören)
          </span>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 mt-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-block text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md mb-2">
                Goethe B1 – Hören Teil 1
              </span>
              <h1 className="text-xl font-bold">خمسة نصوص قصيرة، كل نص تسمعه مرتين</h1>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                كل نص معاه سؤالين. استخدم زر التشغيل مرتين بس زي الامتحان، وبعد ما تخلص كل الأسئلة اعتمد الإجابات عشان تشوف النص والشرح.
              </p>
            </div>
            <div className="text-sm text-slate-500">
              اتجاوبت {answered} من {total}
            </div>
          </div>
        </div>

        {submitted && (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 mb-6 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-500 block">نتيجتك في القسم</span>
              <span dir="ltr" className="text-2xl font-extrabold">
                {correctCount} / {total} ({scorePct}%)
              </span>
            </div>
            <button
              type="button"
              onClick={reset}
              className="text-sm font-semibold text-blue-600 hover:underline"
            >
              إعادة المحاولة
            </button>
          </div>
        )}

        <div className="space-y-5">
          {TEXTS.map((text) => {
            const used = plays[text.id] ?? 0;
            const isMissing = missing[text.id];
            return (
              <section key={text.id} className="bg-white p-5 rounded-2xl border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <h2 dir="ltr" className="font-bold text-sm text-slate-800">{text.title}</h2>
                  <div className="flex items-center gap-2">
                    <audio
                      ref={(element) => {
                        audioRefs.current[text.id] = element;
                      }}
                      src={text.audioSrc}
                      preload="none"
                      onError={() => setMissing((prev) => ({ ...prev, [text.id]: true }))}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => play(text.id)}
                      disabled={used >= MAX_PLAYS || isMissing}
                      className="px-4 py-2 rounded-xl text-sm font-semibold border transition bg-blue-600 text-white border-blue-600 disabled:bg-slate-200 disabled:text-slate-500 disabled:border-slate-200"
                    >
                      شغّل التسجيل ({used}/{MAX_PLAYS})
                    </button>
                  </div>
                </div>

                {isMissing && (
                  <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
                    الملف الصوتي للنص ده لسه مش مرفوع على الموقع ({text.audioSrc})، فالتشغيل مش هيعمل حاجة دلوقتي. الأسئلة موجودة تحت ويمكن حلّها.
                  </p>
                )}

                <div className="space-y-4">
                  {text.items.map((item) => {
                    const selected = answers[item.id];
                    return (
                      <div key={item.id} className="border-t border-slate-100 pt-4 first:border-0 first:pt-0">
                        <p dir="ltr" className="font-semibold text-sm text-slate-900 mb-2">
                          {item.question}
                        </p>
                        <div className="space-y-2">
                          {item.options.map((option, index) => {
                            const isSelected = selected === index;
                            const isCorrect = index === item.correctIndex;
                            let style = "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100";
                            if (!submitted && isSelected) style = "bg-blue-50 border-blue-600 text-blue-800 font-semibold";
                            else if (submitted) {
                              if (isCorrect) style = "bg-emerald-50 border-emerald-600 text-emerald-800 font-semibold";
                              else if (isSelected) style = "bg-red-50 border-red-500 text-red-700";
                            }

                            return (
                              <button
                                key={index}
                                type="button"
                                disabled={submitted}
                                onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: index }))}
                                className={`w-full text-right px-4 py-2.5 rounded-xl border text-sm transition ${style}`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                        {submitted && (
                          <div className="mt-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                            <strong>الشرح:</strong> {item.explanation_ar}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-4">
                    <h3 className="text-xs font-bold text-slate-500 mb-1">النص اللي اتسمع:</h3>
                    <p dir="ltr" className="text-sm leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-4">
                      {text.transcript_de}
                    </p>
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {!submitted && (
          <button
            type="button"
            onClick={() => {
              setSubmitted(true);
              saveResult({
                kind: "hoeren",
                section: "hoeren",
                level: "B1",
                score: ALL_ITEMS.filter((item) => answers[item.id] === item.correctIndex).length,
                maxScore: ALL_ITEMS.length,
                detail: {
                  wrong: ALL_ITEMS.filter((item) => answers[item.id] !== item.correctIndex).map((item) => ({
                    id: item.id,
                    chosen: answers[item.id] ?? null,
                    correct: item.correctIndex,
                  })),
                },
              });
            }}
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition"
          >
            اعتماد الإجابات وعرض النصوص والشرح
          </button>
        )}
      </div>
    </main>
  );
}
