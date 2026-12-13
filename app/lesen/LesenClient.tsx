"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation_ar: string;
}

interface ReadingPart {
  id: string;
  level: "B1" | "B2";
  title: string;
  instruction_ar: string;
  passage: string;
  questions: Question[];
}

const READING_TESTS: ReadingPart[] = [
  {
    id: "b1-teil1",
    level: "B1",
    title: "Goethe B1 – Lesen Teil 1 (مدونة عن السفر والعمل)",
    instruction_ar: "اقرأ النص التالي ثم اختر صح (Richtig) أو خطأ (Falsch) لكل جملة:",
    passage: `Mein Jahr als Au-pair in München

Hallo zusammen! Ich heiße Anna, bin 20 Jahre alt und komme aus Kairo. Letztes Jahr habe ich ein Jahr in München als Au-pair gewohnt. Am Anfang war es gar nicht leicht, weil mein Deutsch noch nicht so gut war und ich meine Familie sehr vermisst habe.

Meine Gastfamilie hatte zwei kleine Kinder, Leo (4) und Mia (6). Morgens habe ich die Kinder in den Kindergarten gebracht und danach hatte ich bis 15 Uhr frei. Diese Zeit habe ich genutzt, um dreimal pro Woche einen B1-Deutschkurs zu besuchen. Am Nachmittag habe ich mit den Kindern gespielt oder wir sind zusammen in den Park gegangen.

Am Wochenende musste ich nicht arbeiten. Deshalb bin ich oft mit anderen Au-pairs aus meiner Sprachschule in die Berge gefahren oder wir haben die Museen in München besucht. Das Beste war, dass ich am Ende des Jahres die B1-Prüfung mit 89 Punkten bestanden habe!`,
    questions: [
      {
        id: "b1-q1",
        text: "1. Anna hatte am Anfang in München überhaupt keine Probleme.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — آنا ذكرت إن البداية ما كانتش سهلة (gar nicht leicht) لأن ألمانيتها كانت ضعيفة واشتاقت لعيلتها.",
      },
      {
        id: "b1-q2",
        text: "2. Anna hat vormittags einen Deutschkurs besucht.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — بعد ما توصل الأطفال الصبح، كان عندها وقت فاضي لحد الساعة 3 عصراً استغلته في كورس ألماني 3 مرات أسبوعياً.",
      },
      {
        id: "b1-q3",
        text: "3. Am Wochenende musste Anna auf die Kinder aufpassen.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 1,
        explanation_ar: "خطأ — النص بيقول صراحةً: Am Wochenende musste ich nicht arbeiten (ما كانش عليها شغل في الويك إند).",
      },
      {
        id: "b1-q4",
        text: "4. Anna hat ihre B1-Prüfung erfolgreich bestanden.",
        options: ["Richtig (صح)", "Falsch (خطأ)"],
        correctIndex: 0,
        explanation_ar: "صح — نجحت في امتحان B1 بمجموع 89 نقطة في نهاية السنة.",
      },
    ],
  },
  {
    id: "b2-teil2",
    level: "B2",
    title: "Goethe B2 – Lesen Teil 2 (مقال عن العمل عن بُعد)",
    instruction_ar: "اقرأ المقال التالي واختر الإجابة الصحيحة (a أو b أو c) لكل سؤال:",
    passage: `Die Zukunft des Arbeitens: Flexibilität oder Isolation?

Immer mehr Unternehmen in Deutschland bieten ihren Angestellten die Möglichkeit, zumindest teilweise im Homeoffice zu arbeiten. Eine aktuelle Studie des Instituts für Arbeitsmarkt zeigt, dass rund 60 Prozent der Befragten diese Flexibilität sehr schätzen, da sie täglich bis zu zwei Stunden Pendelzeit sparen und Beruf und Familie besser vereinbaren können.

Allerdings warnen Psychologen vor den Schattenseiten der digitalen Arbeitswelt. Wer dauerhaft allein vor dem Bildschirm sitzt, verliert oft den spontanen Austausch mit Kollegen, der für Kreativität und Teamgeist entscheidend ist. Zudem fällt es vielen schwer, nach Feierabend wirklich abzuschalten, wenn das Wohnzimmer gleichzeitig das Büro ist.

Experten empfehlen daher das sogenannte hybride Modell: Zwei bis drei Tage im Büro für persönliche Meetings und kreative Teamarbeit, und die restliche Woche konzentriertes Arbeiten von zu Hause aus.`,
    questions: [
      {
        id: "b2-q1",
        text: "1. Welchen Hauptvorteil sehen viele Angestellte im Homeoffice?",
        options: [
          "a) Sie verdienen deutlich mehr Geld.",
          "b) Sie sparen Fahrtzeit und organisieren ihr Familienleben besser.",
          "c) Sie müssen weniger Stunden pro Woche arbeiten.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الدراسة وضحت إنهم بيوفروا لحد ساعتين مواصلات يومياً (Pendelzeit sparen) وبينظموا الشغل والأسرة أفضل.",
      },
      {
        id: "b2-q2",
        text: "2. Wovor warnen Psychologen beim dauerhaften Arbeiten von zu Hause?",
        options: [
          "a) Vor fehlendem Kontakt zu Kollegen und Schwierigkeiten beim Abschalten.",
          "b) Vor zu hohen Stromkosten für die Mitarbeiter.",
          "c) Vor schlechter Internetverbindung in Deutschland.",
        ],
        correctIndex: 0,
        explanation_ar: "الإجابة (a) — علماء النفس حذروا من فقدان التواصل التلقائي مع الزملاء وصعوبة الفصل بعد انتهاء الشغل (abzuschalten).",
      },
      {
        id: "b2-q3",
        text: "3. Was empfehlen Experten als beste Lösung?",
        options: [
          "a) Komplettes Verbot von Homeoffice.",
          "b) Eine Mischung aus Bürotagen und Arbeit von zu Hause.",
          "c) Nur noch von zu Hause zu arbeiten.",
        ],
        correctIndex: 1,
        explanation_ar: "الإجابة (b) — الخبراء نصحوا بالنموذج الهجين (hybride Modell): يومين أو تلاتة في المكتب والباقي من البيت.",
      },
    ],
  },
];

export default function LesenClient() {
  const [selectedTestId, setSelectedTestId] = useState(READING_TESTS[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);

  const currentTest = READING_TESTS.find((t) => t.id === selectedTestId) || READING_TESTS[0];

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted, selectedTestId]);

  function handleSelectTest(id: string) {
    setSelectedTestId(id);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(20 * 60);
  }

  const correctCount = currentTest.questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const totalQ = currentTest.questions.length;
  const scorePct = Math.round((correctCount / totalQ) * 100);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-bold text-blue-600 text-lg">PrüfFit</Link>
            <Link href="/grader" className="text-xs font-medium text-slate-600 hover:text-blue-600">
              مصحح Schreiben
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono bg-slate-100 px-3 py-1 rounded-full font-bold">
              {mins}:{secs}
            </span>
            <span className="text-xs font-medium bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">
              محاكي القراءة (Lesen)
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 mt-6">
        {/* Test Switcher */}
        <div className="flex flex-wrap gap-2 mb-6">
          {READING_TESTS.map((t) => (
            <button
              key={t.id}
              onClick={() => handleSelectTest(t.id)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition ${
                t.id === selectedTestId
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {t.title}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Reading Passage */}
          <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 h-fit">
            <span className="inline-block text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md mb-3">
              المستوى {currentTest.level}
            </span>
            <p className="text-sm text-slate-600 mb-4">{currentTest.instruction_ar}</p>
            <div
              dir="ltr"
              className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-sm leading-7 text-slate-800 whitespace-pre-line"
            >
              {currentTest.passage}
            </div>
          </div>

          {/* Questions */}
          <div className="lg:col-span-6 space-y-4">
            {submitted && (
              <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 block">نتيجتك في القسم</span>
                  <span className="text-2xl font-extrabold">
                    {correctCount} / {totalQ} ({scorePct}%)
                  </span>
                </div>
                <button
                  onClick={() => handleSelectTest(selectedTestId)}
                  className="text-sm font-semibold text-blue-600 hover:underline"
                >
                  إعادة المحاولة
                </button>
              </div>
            )}

            {currentTest.questions.map((q) => {
              const userAns = answers[q.id];
              return (
                <div key={q.id} className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                  <p dir="ltr" className="font-semibold text-sm text-slate-900">
                    {q.text}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, idx) => {
                      const isSelected = userAns === idx;
                      const isCorrect = idx === q.correctIndex;
                      let btnStyle = "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100";
                      if (!submitted && isSelected) {
                        btnStyle = "bg-blue-50 border-blue-600 text-blue-800 font-semibold";
                      } else if (submitted) {
                        if (isCorrect) btnStyle = "bg-emerald-50 border-emerald-600 text-emerald-800 font-semibold";
                        else if (isSelected && !isCorrect) btnStyle = "bg-red-50 border-red-500 text-red-700";
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                          className={`w-full text-right px-4 py-2.5 rounded-xl border text-sm transition ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                      <strong>الشرح:</strong> {q.explanation_ar}
                    </div>
                  )}
                </div>
              );
            })}

            {!submitted && (
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition"
              >
                اعتماد الإجابات وعرض الشرح
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}