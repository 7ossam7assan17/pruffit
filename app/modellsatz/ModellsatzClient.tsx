"use client";

import MobileMenu from "@/app/components/MobileMenu";
import FrageTitel from "@/app/components/FrageTitel";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { micErrorMessage } from "@/lib/mic";
import { PcmRecorder } from "@/lib/recorder";
import { saveResult } from "@/lib/results";
import TapWords from "@/app/components/TapWords";

type Level = "A1" | "A2" | "B1" | "B2";
type Stage = "intro" | "lesen" | "hoeren" | "schreiben" | "sprechen" | "done";

interface SectionScore {
  key: "lesen" | "hoeren" | "schreiben" | "sprechen";
  label: string;
  points: number;
  max: number;
  detail?: string;
}

export interface PublicTest {
  id: string;
  level: "A1" | "A2" | "B1" | "B2";
  part: number;
  title: string;
  instruction_ar: string;
  passage: string;
  questions: { id: string; text: string; options: string[] }[];
}

export interface PublicText {
  id: string;
  level: "A1" | "A2" | "B1" | "B2";
  part: number;
  title: string;
  audioSrc: string;
  audioPending?: boolean;
  transcript_de: string;
  items: { id: string; question: string; options: string[] }[];
}

type KeyEntry = { correctIndex: number; why: string };

interface WrongItem {
  question: string;
  chosen: string;
  correct: string;
  why: string;
}

interface Correction {
  original: string;
  corrected: string;
  explanation_ar: string;
}

const SCHREIBEN_TASKS: Record<Level, { title: string; prompt: string; minutes: number }> = {
  A1: {
    title: "Schreiben – رسالة قصيرة (A1)",
    prompt:
      "Ihre Freundin Nadia heiratet am Samstag. Schreiben Sie ihr eine kurze Nachricht: Gratulieren Sie, sagen Sie, ob Sie kommen können, und fragen Sie nach der Uhrzeit. Schreiben Sie etwa 30 Wörter. (Im echten A1 füllen Sie außerdem ein Formular mit persönlichen Angaben aus.)",
    minutes: 20,
  },
  A2: {
    title: "Schreiben – SMS und E-Mail (A2)",
    prompt:
      "Sie sind am Freitag bei einer Kollegin eingeladen und können nicht kommen. Schreiben Sie ihr eine SMS (ca. 30 Wörter): Entschuldigen Sie sich, nennen Sie einen Grund und schlagen Sie einen neuen Termin vor.",
    minutes: 30,
  },
  B1: {
    title: "Schreiben – رسالة رسمية (B1)",
    prompt:
      "Ihre Deutschlehrerin hat Geburtstag und die Klasse möchte ihr ein Geschenk machen. Schreiben Sie eine E-Mail an die Klasse: Schlagen Sie ein Geschenk vor, erklären Sie warum, sagen Sie, wie viel jeder bezahlen soll, und schlagen Sie einen Termin für ein Treffen vor. (ca. 80 Wörter)",
    minutes: 20,
  },
  B2: {
    title: "Schreiben – منتدى (B2)",
    prompt:
      "Schreiben Sie einen Forumsbeitrag zum Thema „Homeoffice – Vor- und Nachteile“. Äußern Sie Ihre Meinung, nennen Sie Gründe für die steigende Beliebtheit und machen Sie Vorschläge für eine gute Work-Life-Balance. (ca. 150 Wörter)",
    minutes: 30,
  },
};

// Official Goethe durations, from the Durchführungsbestimmungen (B1: Lesen 65,
// Hören ca. 40, Schreiben 60, Sprechen ca. 15; B2: Lesen 65, Hören ca. 40,
// Schreiben 75, Sprechen ca. 15). The practice timings below are compressed on
// purpose, so both numbers are always shown together.
const OFFICIAL_MINUTES: Record<Level, { lesen: string; hoeren: string; schreiben: string; sprechen: string }> = {
  A1: { lesen: "25", hoeren: "~20", schreiben: "20", sprechen: "~15" },
  A2: { lesen: "30", hoeren: "30", schreiben: "30", sprechen: "~15" },
  B1: { lesen: "65", hoeren: "~40", schreiben: "60", sprechen: "~15" },
  B2: { lesen: "65", hoeren: "~40", schreiben: "75", sprechen: "~15" },
};

const LESEN_MINUTES = 12;
const HOEREN_MINUTES = 10;
const SPRECHEN_SECONDS = 120;
const MAX_PLAYS = 2;

// Teil 1 of the official paper, per level: B1 plans something together with the
// partner, B2 holds a short talk. "Sich vorstellen" is not a B1 part.
const SPRECHEN_TASK: Record<Level, string> = {
  A1: "Teil 1: Sich vorstellen. Erzählen Sie in etwa einer Minute: Wie heißen Sie? Wie alt sind Sie? Woher kommen Sie? Wo wohnen Sie? Welche Sprachen sprechen Sie? Was machen Sie beruflich? Was ist Ihr Hobby?",
  A2: "Teil 1: Fragen zur Person. Stellen Sie Ihrem Partner vier Fragen zu den Themen Freizeit, Wohnen, Arbeit und Familie, und antworten Sie danach auf seine vier Fragen.",
  B1: "Teil 1: Etwas gemeinsam planen. Sie möchten mit Ihrem Partner für die Klasse ein Abschiedsfest organisieren. Machen Sie Vorschläge zu Ort, Termin und Essen, und reagieren Sie auf die Vorschläge Ihres Partners.",
  B2: "Teil 1: Kurzvortrag. Halten Sie einen kurzen Vortrag zum Thema „Arbeiten im Homeoffice — Chance oder Risiko?“: Einleitung, Situation, Argumente mit Beispielen, eigene Meinung und Schluss.",
};

function fmt(seconds: number): string {
  const m = Math.floor(Math.max(0, seconds) / 60);
  const s = Math.max(0, seconds) % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function ModellsatzClient({
  lesenTests,
  hoerenTexts: hoerenTextsByLevel,
}: {
  lesenTests: PublicTest[];
  hoerenTexts: Record<Level, PublicText[]>;
}) {
  const [level, setLevel] = useState<Level>("B1");
  const [stage, setStage] = useState<Stage>("intro");
  const [secondsLeft, setSecondsLeft] = useState(0);

  const lesenTest = useMemo(
    () => lesenTests.find((test) => test.level === level) ?? lesenTests[0],
    [lesenTests, level],
  );
  // B1 uses the five Teil 1 texts; B2 uses its three practice texts, so the
  // drill covers all four sections at both levels.
  const hoerenTexts = hoerenTextsByLevel[level];

  const [lesenAnswers, setLesenAnswers] = useState<Record<string, number>>({});
  const [hoerenAnswers, setHoerenAnswers] = useState<Record<string, number>>({});
  const [plays, setPlays] = useState<Record<string, number>>({});
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});

  const [schreibenText, setSchreibenText] = useState("");
  const [schreibenScore, setSchreibenScore] = useState<number | null>(null);
  const [schreibenLoading, setSchreibenLoading] = useState(false);
  const [schreibenError, setSchreibenError] = useState("");
  const [schreibenCorrections, setSchreibenCorrections] = useState<Correction[]>([]);

  const [recording, setRecording] = useState(false);
  const [sprechenStatus, setSprechenStatus] = useState<"idle" | "recording" | "submitting">("idle");
  const [sprechenScore, setSprechenScore] = useState<number | null>(null);
  const [sprechenError, setSprechenError] = useState("");
  const [sprechenCorrections, setSprechenCorrections] = useState<Correction[]>([]);
  const recorderRef = useRef<PcmRecorder | null>(null);

  const [finalScores, setFinalScores] = useState<SectionScore[]>([]);
  const [wrongItems, setWrongItems] = useState<WrongItem[]>([]);

  const hoerenItems = hoerenTexts.flatMap((text) => text.items);
  const keyRef = useRef<Record<string, KeyEntry>>({});
  const [scoring, setScoring] = useState(false);

  function countCorrect(items: { id: string }[], answers: Record<string, number>, key: Record<string, KeyEntry>): number {
    return items.filter((item) => key[item.id] && answers[item.id] === key[item.id].correctIndex).length;
  }

  async function ensureKey(): Promise<Record<string, KeyEntry>> {
    if (Object.keys(keyRef.current).length) return keyRef.current;
    const merged: Record<string, KeyEntry> = {};
    const jobs: { kind: "lesen" | "hoeren"; answers: { id: string; choice: number }[] }[] = [
      {
        kind: "lesen",
        answers: lesenTest.questions
          .filter((q) => lesenAnswers[q.id] !== undefined)
          .map((q) => ({ id: q.id, choice: lesenAnswers[q.id] })),
      },
      {
        kind: "hoeren",
        answers: hoerenItems
          .filter((item) => hoerenAnswers[item.id] !== undefined)
          .map((item) => ({ id: item.id, choice: hoerenAnswers[item.id] })),
      },
    ];
    for (const job of jobs) {
      if (!job.answers.length) continue;
      try {
        const response = await fetch("/api/pruefen", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(job),
        });
        const data = await response.json().catch(() => null);
        if (data?.key) Object.assign(merged, data.key as Record<string, KeyEntry>);
      } catch {
        // a failed key only means no per-question review; the score still lands
      }
    }
    keyRef.current = merged;
    return merged;
  }

  async function scoreNow() {
    if (scoring) return;
    setScoring(true);
    const key = await ensureKey();
    setScoring(false);
    finish(
      buildScores(
        countCorrect(lesenTest.questions, lesenAnswers, key),
        lesenTest.questions.length,
        countCorrect(hoerenItems, hoerenAnswers, key),
        hoerenItems.length,
        schreibenScore,
        sprechenScore,
      ),
      collectWrong(key),
    );
  }

  const totalItems = lesenTest.questions.length + hoerenItems.length;

  const finish = useCallback(
    (scores: SectionScore[], wrong: WrongItem[]) => {
      const total = scores.reduce((sum, item) => sum + item.points, 0);
      const max = scores.reduce((sum, item) => sum + item.max, 0);
      saveResult({
        kind: "modellsatz",
        section: "lesen",
        level,
        score: Math.round(total),
        maxScore: Math.round(max),
        detail: {
          sections: scores,
          wrong,
          total: Math.round(total),
          max: Math.round(max),
          passed: max > 0 && (total / max) * 100 >= 60,
        },
      });
      setFinalScores(scores);
      setWrongItems(wrong);
      setStage("done");
    },
    [level],
  );

  const goToHoeren = useCallback(() => {
    if (hoerenItems.length === 0) {
      setStage("schreiben");
      setSecondsLeft(SCHREIBEN_TASKS[level].minutes * 60);
      return;
    }
    setStage("hoeren");
    setSecondsLeft(HOEREN_MINUTES * 60);
  }, [hoerenItems.length, level]);

  const goToSchreiben = useCallback(() => {
    setStage("schreiben");
    setSecondsLeft(SCHREIBEN_TASKS[level].minutes * 60);
  }, [level]);

  const goToSprechen = useCallback(() => {
    setStage("sprechen");
    setSecondsLeft(SPRECHEN_SECONDS);
  }, []);

  // One countdown drives every section; at zero the section ends by itself.
  useEffect(() => {
    if (stage === "intro" || stage === "done") return;
    const timer = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          if (stage === "lesen") goToHoeren();
          else if (stage === "hoeren") goToSchreiben();
          else if (stage === "schreiben") goToSprechen();
          else if (stage === "sprechen") {
            if (recorderRef.current && recorderRef.current.state !== "inactive") recorderRef.current.stop();
            void scoreNow();
          }
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [
    stage,
    goToHoeren,
    goToSchreiben,
    goToSprechen,
    finish,
    scoreNow,
    schreibenScore,
    sprechenScore,
  ]);

  function buildScores(
    lesenRight: number,
    lesenTotal: number,
    hoerenRight: number,
    hoerenTotal: number,
    schreiben: number | null,
    sprechen: number | null,
  ): SectionScore[] {
    const sections: SectionScore[] = [];
    const lesenMax = lesenTotal > 0 ? 25 : 0;
    const hoerenMax = hoerenTotal > 0 ? 25 : 0;
    const rest = 100 - lesenMax - hoerenMax;

    sections.push({
      key: "lesen",
      label: "Lesen (القراءة)",
      points: lesenTotal > 0 ? Math.round((lesenRight / lesenTotal) * lesenMax) : 0,
      max: lesenMax,
      detail: `${lesenRight} من ${lesenTotal}`,
    });
    if (hoerenMax > 0) {
      sections.push({
        key: "hoeren",
        label: "Hören (الاستماع)",
        points: Math.round((hoerenRight / hoerenTotal) * hoerenMax),
        max: hoerenMax,
        detail: `${hoerenRight} من ${hoerenTotal}`,
      });
    }
    sections.push({
      key: "schreiben",
      label: "Schreiben (الكتابة)",
      points: schreiben === null ? 0 : Math.round((schreiben / 100) * (rest / 2)),
      max: Math.round(rest / 2),
      detail: schreiben === null ? "لم تُسلّم" : `${schreiben} / 100`,
    });
    sections.push({
      key: "sprechen",
      label: "Sprechen (المحادثة)",
      points: sprechen === null ? 0 : Math.round((sprechen / 100) * (rest / 2)),
      max: rest - Math.round(rest / 2),
      detail: sprechen === null ? "لم تُسلّم" : `${sprechen} / 100`,
    });
    return sections;
  }

  function collectWrong(key: Record<string, KeyEntry>): WrongItem[] {
    const wrong: WrongItem[] = [];
    for (const question of lesenTest.questions) {
      const found = key[question.id];
      if (!found) continue;
      if (lesenAnswers[question.id] !== found.correctIndex) {
        wrong.push({
          question: question.text,
          chosen: lesenAnswers[question.id] === undefined ? "بدون إجابة" : question.options[lesenAnswers[question.id]] ?? "—",
          correct: question.options[found.correctIndex],
          why: found.why,
        });
      }
    }
    for (const item of hoerenItems) {
      const found = key[item.id];
      if (!found) continue;
      if (hoerenAnswers[item.id] !== found.correctIndex) {
        wrong.push({
          question: item.question,
          chosen: hoerenAnswers[item.id] === undefined ? "بدون إجابة" : item.options[hoerenAnswers[item.id]] ?? "—",
          correct: item.options[found.correctIndex],
          why: found.why,
        });
      }
    }
    return wrong;
  }

  async function submitSchreiben() {
    if (schreibenText.trim().split(/\s+/).length < 15) {
      setSchreibenError("اكتب 15 كلمة على الأقل قبل أن تُكمل القسم.");
      return;
    }
    setSchreibenLoading(true);
    setSchreibenError("");
    try {
      const response = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ level, taskPrompt: SCHREIBEN_TASKS[level].prompt, studentText: schreibenText }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "فشل التصحيح");
      setSchreibenScore(Number(data.total_score) || 0);
      setSchreibenCorrections(Array.isArray(data.corrections) ? data.corrections : []);
    } catch (err: unknown) {
      setSchreibenError(err instanceof Error ? err.message : "لا يوجد اتصال. تأكد من الشبكة وحاول مرة أخرى.");
    } finally {
      setSchreibenLoading(false);
    }
  }

  async function startRecording() {
    setSprechenError("");

    const recorder = PcmRecorder.create();
    recorderRef.current = recorder;
    try {
      await recorder.start();
    } catch (error) {
      recorderRef.current = null;
      setSprechenError(micErrorMessage(error));
      setSprechenStatus("idle");
      return;
    }

    recorder.onstop = async () => {
      try {
        await submitSprechen(recorder.wav());
      } catch {
        setSprechenError("لا نستطيع تجهيز التسجيل. جرّب أن تسجل مرة أخرى.");
        setSprechenStatus("idle");
      }
    };

    setRecording(true);
    setSprechenStatus("recording");
  }

  function stopRecording() {
    if (recorderRef.current && recorderRef.current.state !== "inactive") recorderRef.current.stop();
    setRecording(false);
  }

  async function submitSprechen(wav: Blob) {
    setSprechenStatus("submitting");
    try {
      const form = new FormData();
      form.append("audio", wav, "sprechen.wav");
      form.append("level", level);
      form.append("taskPrompt", SPRECHEN_TASK[level]);
      const response = await fetch("/api/sprechen", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "فشل التقييم");
      setSprechenScore(Number(data.total_score) || 0);
      setSprechenCorrections(Array.isArray(data.corrections) ? data.corrections : []);
    } catch (err: unknown) {
      setSprechenError(err instanceof Error ? err.message : "لا يوجد اتصال. تأكد من الشبكة وحاول مرة أخرى.");
    } finally {
      setSprechenStatus("idle");
    }
  }

  function start() {
    setStage("lesen");
    setSecondsLeft(LESEN_MINUTES * 60);
    setLesenAnswers({});
    setHoerenAnswers({});
    setPlays({});
    setSchreibenText("");
    setSchreibenScore(null);
    setSprechenScore(null);
    setFinalScores([]);
    setWrongItems([]);
  }

  const total = finalScores.reduce((sum, item) => sum + item.points, 0);
  const totalMax = finalScores.reduce((sum, item) => sum + item.max, 0);
  const pct = totalMax > 0 ? Math.round((total / totalMax) * 100) : 0;
  const passed = pct >= 60;

  const activeStage =
    stage === "lesen" || stage === "hoeren" || stage === "schreiben" || stage === "sprechen" ? stage : null;
  const officialForStage = activeStage ? OFFICIAL_MINUTES[level][activeStage] : "";
  const practiceForStage = activeStage
    ? activeStage === "lesen"
      ? LESEN_MINUTES
      : activeStage === "hoeren"
        ? HOEREN_MINUTES
        : activeStage === "schreiben"
          ? SCHREIBEN_TASKS[level].minutes
          : Math.round(SPRECHEN_SECONDS / 60)
    : 0;

  const header = (
    <header className="relative bg-white border-b border-slate-200 sticky top-0 z-20">
      <div className="max-w-4xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
        <Link href="/" className="font-bold text-[var(--green)] text-lg shrink-0">PrüFit</Link>
        {stage !== "intro" && stage !== "done" ? (
          <div className="flex items-center gap-2">
            <span className="text-xs leading-tight text-slate-500 text-left">
              تدريب <span dir="ltr" className="font-bold">{practiceForStage} د</span>
              <br />
              الرسمي <span dir="ltr" className="font-bold">{officialForStage} د</span>
            </span>
            <span
              dir="ltr"
              className={`text-sm font-mono font-bold min-h-11 min-h-11 px-4 py-2 rounded-full ${
                secondsLeft <= 60 ? "bg-red-50 text-red-600" : "bg-slate-100 text-slate-700"
              }`}
            >
              {fmt(secondsLeft)}
            </span>
          </div>
        ) : (
          <span className="text-xs font-medium bg-[var(--icon-bg)] text-[var(--green)] min-h-11 min-h-11 px-4 py-2 rounded-full">
            تدريب بالوقت — ليس امتحانًا كاملًا
          </span>
        )}
      </div>
    </header>
  );

  if (stage === "intro") {
    return (
      <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
        {header}
        <div className="max-w-3xl mx-auto px-4 mt-8 space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <h1 className="text-lg font-bold mb-2">تدريب بالوقت على ترتيب الامتحان (Modellsatz مصغّر)</h1>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              هذا <span className="font-bold">تدريب</span> على ترتيب امتحان جوته: Lesen ثم Hören ثم Schreiben ثم
              Sprechen، وكل قسم يُقفل عندما ينتهي وقته. الأوقات هنا مضغوطة لتتمكن من الإنهاء في نصف ساعة تقريبًا،
              <span className="font-bold"> وليست أوقات الامتحان الرسمي</span> — الأوقات الرسمية مكتوبة جنب كل قسم.
              الدرجة في الآخر تدريب، ليست درجة جوته ولا تنبؤًا بنتيجتك.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              {(["A1", "A2", "B1", "B2"] as Level[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setLevel(option)}
                  className={`p-4 rounded-xl border text-right transition ${
                    level === option
                      ? "border-[var(--green)] bg-[var(--icon-bg)] text-[var(--green)] font-bold"
                      : "border-slate-200 bg-white text-slate-700 hover:border-[var(--gold-soft)]"
                  }`}
                >
                  <span className="block text-lg">{option}</span>
                  <span className="block text-xs font-normal text-slate-500 mt-2">
                    {option === "B1" ? "الأقسام الأربعة كاملة" : "الأقسام الأربعة كاملة (Hören: ٣ نصوص تدريب)"}
                  </span>
                </button>
              ))}
            </div>
            <div className="text-xs text-slate-600 leading-relaxed bg-slate-50 rounded-xl p-4 mb-4">
              <p className="font-bold text-slate-700 mb-2">التوقيت: تدريب ↔ رسمي</p>
              <ul className="space-y-2">
                <li>• Lesen: <span dir="ltr" className="font-bold">{LESEN_MINUTES} د</span> تدريب ↔ <span dir="ltr" className="font-bold">{OFFICIAL_MINUTES[level].lesen} د</span> رسمي</li>
                {level === "B1" ? (
                  <li>• Hören: <span dir="ltr" className="font-bold">{HOEREN_MINUTES} د</span> تدريب ↔ <span dir="ltr" className="font-bold">{OFFICIAL_MINUTES[level].hoeren} د</span> رسمي</li>
                ) : (
                  <li>• Hören: <span dir="ltr" className="font-bold">{HOEREN_MINUTES} د</span> تدريب (٣ نصوص) ↔ <span dir="ltr" className="font-bold">{OFFICIAL_MINUTES[level].hoeren} د</span> رسمي</li>
                )}
                <li>• Schreiben: <span dir="ltr" className="font-bold">{SCHREIBEN_TASKS[level].minutes} د</span> تدريب ↔ <span dir="ltr" className="font-bold">{OFFICIAL_MINUTES[level].schreiben} د</span> رسمي</li>
                <li>• Sprechen: <span dir="ltr" className="font-bold">2 د</span> تدريب ↔ <span dir="ltr" className="font-bold">{OFFICIAL_MINUTES[level].sprechen} د</span> رسمي</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={start}
              className="w-full bg-[var(--green-deep)] hover:bg-[var(--green-lift)] text-white font-semibold py-4 rounded-xl transition"
            >
              ابدأ التدريب
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (stage === "done") {
    return (
      <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
        {header}
        <div className="max-w-3xl mx-auto px-4 mt-8 space-y-4">
          <div
            className={`relative animate-rise p-6 rounded-2xl border text-center ${
              passed ? "celebrate bg-[var(--icon-bg)] border-[var(--line)]" : "bg-amber-50 border-amber-200"
            }`}
          >
            <p className="text-sm text-slate-600 mb-2">مجموع التدريب</p>
            <p dir="ltr" className="text-[2.5rem] font-extrabold text-slate-900">
              {total} <span className="text-lg font-normal text-slate-400">/ {totalMax}</span>
            </p>
            <p className={`mt-2 font-bold ${passed ? "text-emerald-700" : "text-amber-700"}`}>
              {passed ? "فوق حد النجاح في التدريب 🎉" : "يحتاج تحسينًا — حاول مرة أخرى بعد المراجعة"}
            </p>
            <p className="text-xs text-slate-500 mt-2">{pct}% — حد النجاح في التدريب 60%.</p>
          </div>

          <div className="animate-rise bg-white p-6 rounded-2xl border border-amber-200 bg-amber-50/60">
            <p className="text-sm font-bold text-amber-900 mb-2">هذه درجة تدريب، ليست درجة جوته</p>
            <p className="text-xs text-amber-900/80 leading-relaxed">
              الأوقات هنا مضغوطة، والمحتوى أقصر من الامتحان الرسمي، فهذا المجموع يقيس تدريبك لا مستواك النهائي وليس
              تنبؤ بنتيجتك في الامتحان.
              
            </p>
          </div>

          <div className="animate-rise bg-white p-6 rounded-2xl border border-slate-200 card-soft">
            <h2 className="font-bold mb-4">درجاتك في كل قسم</h2>
            <div className="space-y-2">
              {finalScores.map((item) => (
                <div key={item.key} className="flex items-center justify-between text-sm bg-slate-50 rounded-xl px-4 py-2">
                  <span className="font-semibold">{item.label}</span>
                  <span dir="ltr" className="text-slate-600">
                    {item.points} / {item.max} <span className="text-xs text-slate-400">({item.detail})</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {wrongItems.length > 0 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <h2 className="font-bold mb-4">مراجعة الأخطاء ({wrongItems.length})</h2>
              <div className="space-y-4">
                {wrongItems.map((item, index) => (
                  <div key={index} className="bg-slate-50 rounded-xl p-4 text-sm">
                    <FrageTitel text={item.question} className="mb-2 font-semibold" />
                    <p className="text-red-600 text-xs">إجابتك: {item.chosen}</p>
                    <p className="text-emerald-700 text-xs">الصحيح: {item.correct}</p>
                    <p className="text-slate-600 text-xs mt-2 leading-relaxed">{item.why}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(schreibenCorrections.length > 0 || sprechenCorrections.length > 0) && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <h2 className="font-bold mb-4">تصحيح الكتابة والمحادثة</h2>
              <div className="space-y-2">
                {[...schreibenCorrections, ...sprechenCorrections].map((item, index) => (
                  <div key={index} className="text-sm bg-slate-50 rounded-xl p-4">
                    <p className="text-red-600 text-xs" dir="ltr">{item.original}</p>
                    <p className="text-emerald-700 text-xs font-semibold" dir="ltr">{item.corrected}</p>
                    <p className="text-slate-600 text-xs mt-2">{item.explanation_ar}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={start}
              className="flex-1 bg-[var(--green-deep)] hover:bg-[var(--green-lift)] text-white font-semibold py-4 rounded-xl transition"
            >
              تدريب آخر
            </button>
            <Link
              href="/karten"
              className="flex-1 text-center bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold py-4 rounded-xl transition"
            >
              راجع بطاقاتك
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      {header}
      <div className="max-w-4xl mx-auto px-4 mt-6 space-y-4">
        {stage === "lesen" && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h1 className="font-bold text-lg">القسم 1: Lesen</h1>
              <span className="text-xs text-slate-500">{lesenTest.questions.length} أسئلة</span>
            </div>
            <p className="text-sm text-slate-600 mb-4">{lesenTest.instruction_ar}</p>
            <TapWords
              text={lesenTest.passage}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm leading-7 text-slate-800 mb-4"
            />
            <div className="space-y-4">
              {lesenTest.questions.map((question) => (
                <div key={question.id}>
                  <p dir="ltr" className="text-sm font-semibold mb-2 text-left">{question.text}</p>
                  <div className="flex flex-wrap gap-2">
                    {question.options.map((option, index) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setLesenAnswers((prev) => ({ ...prev, [question.id]: index }))}
                        dir="ltr"
                        className={`text-xs min-h-11 min-h-11 px-4 py-2 rounded-lg border transition ${
                          lesenAnswers[question.id] === index
                            ? "bg-[var(--green-deep)] border-[var(--green)] text-white font-semibold"
                            : "bg-white border-slate-300 text-slate-700 hover:border-blue-400"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={goToHoeren}
              className="w-full mt-6 bg-[var(--green-deep)] hover:bg-[var(--green-lift)] text-white font-semibold py-4 rounded-xl transition"
            >
              أنهيت القراءة — انتقل إلى الاستماع
            </button>
          </div>
        )}

        {stage === "hoeren" && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <h1 className="font-bold text-lg mb-4">القسم 2: Hören</h1>
            <p className="text-sm text-slate-600 mb-4">
              كل نص يتسمع مرتين فقط، مثل الامتحان. اسمع أولًا ثم أجب.
            </p>
            <div className="space-y-6">
              {hoerenTexts.map((text) => (
                <div key={text.id} className="border-b border-slate-100 pb-6 last:border-0">
                  <p className="text-sm font-semibold mb-2">{text.title}</p>
                  <audio
                    ref={(element) => {
                      audioRefs.current[text.id] = element;
                    }}
                    src={text.audioSrc}
                    preload="none"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const audio = audioRefs.current[text.id];
                      if (!audio) return;
                      const used = plays[text.id] ?? 0;
                      if (used >= MAX_PLAYS) return;
                      setPlays((prev) => ({ ...prev, [text.id]: (prev[text.id] ?? 0) + 1 }));
                      audio.currentTime = 0;
                      void audio.play();
                    }}
                    disabled={(plays[text.id] ?? 0) >= MAX_PLAYS}
                    className="text-xs bg-[var(--icon-bg)] text-[var(--green)] border border-[var(--line)] min-h-11 min-h-11 px-4 py-2 rounded-lg font-semibold disabled:bg-slate-100 disabled:text-slate-400 disabled:border-slate-200"
                  >
                    شغّل التسجيل ({plays[text.id] ?? 0}/{MAX_PLAYS})
                  </button>
                  <div className="space-y-4 mt-4">
                    {text.items.map((item) => (
                      <div key={item.id}>
                        <FrageTitel text={item.question} className="mb-2 text-sm" />
                        <div className="flex flex-wrap gap-2">
                          {item.options.map((option, index) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setHoerenAnswers((prev) => ({ ...prev, [item.id]: index }))}
                              className={`text-xs min-h-11 min-h-11 px-4 py-2 rounded-lg border transition ${
                                hoerenAnswers[item.id] === index
                                  ? "bg-[var(--green-deep)] border-[var(--green)] text-white font-semibold"
                                  : "bg-white border-slate-300 text-slate-700 hover:border-blue-400"
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={goToSchreiben}
              className="w-full mt-6 bg-[var(--green-deep)] hover:bg-[var(--green-lift)] text-white font-semibold py-4 rounded-xl transition"
            >
              أنهيت الاستماع — انتقل إلى الكتابة
            </button>
          </div>
        )}

        {stage === "schreiben" && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <h1 className="font-bold text-lg mb-2">القسم 3: Schreiben</h1>
            <p className="text-xs text-slate-500 mb-4">{SCHREIBEN_TASKS[level].title}</p>
            <div dir="ltr" className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm leading-7 text-slate-800 mb-4">
              {SCHREIBEN_TASKS[level].prompt}
            </div>
            <textarea
              value={schreibenText}
              onChange={(event) => setSchreibenText(event.target.value)}
              rows={10}
              dir="ltr"
              placeholder="Schreiben Sie hier…"
              className="w-full border border-slate-300 rounded-xl p-4 text-sm focus:ring-2 focus:ring-[var(--green)] outline-none"
            />
            <p className="text-xs text-slate-500 mt-2">
              {schreibenText.trim() ? schreibenText.trim().split(/\s+/).length : 0} كلمة
            </p>
            {schreibenError && <p className="text-sm text-red-600 bg-red-50 p-4 rounded-lg mt-2">{schreibenError}</p>}
            {schreibenScore !== null && (
              <p className="text-sm text-emerald-700 bg-[var(--icon-bg)] p-4 rounded-lg mt-2">
                صُحح: {schreibenScore} / 100 — التصحيحات في آخر الامتحان.
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-2 mt-4">
              <button
                type="button"
                onClick={() => void submitSchreiben()}
                disabled={schreibenLoading || schreibenScore !== null}
                className="flex-1 bg-[var(--green-deep)] hover:bg-[var(--green-lift)] disabled:bg-[var(--line)] text-white font-semibold py-4 rounded-xl transition"
              >
                {schreibenLoading ? "يُصحح…" : schreibenScore !== null ? "صُحح ✓" : "صحّح وسلّم"}
              </button>
              <button
                type="button"
                onClick={goToSprechen}
                className="flex-1 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold py-4 rounded-xl transition"
              >
                انتقل إلى المحادثة (Sprechen)
              </button>
            </div>
          </div>
        )}

        {stage === "sprechen" && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <h1 className="font-bold text-lg mb-2">القسم 4: Sprechen</h1>
            <p className="text-sm text-slate-600 mb-4">
              سجّل إجابتك في دقيقتين. إن انتهى الوقت قبل أن تسلّم، يتوقف التسجيل ويُرسل وحده.
            </p>
            <div dir="ltr" className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm leading-7 text-slate-800 mb-4">
              {SPRECHEN_TASK[level]}
            </div>
            {sprechenError && <p className="text-sm text-red-600 bg-red-50 p-4 rounded-lg mb-4">{sprechenError}</p>}
            {sprechenScore !== null ? (
              <p className="text-sm text-emerald-700 bg-[var(--icon-bg)] p-4 rounded-lg mb-4">
                اتقيّم: {sprechenScore} / 100 — التقييم في آخر الامتحان.
              </p>
            ) : sprechenStatus === "submitting" ? (
              <p className="text-sm text-slate-500 mb-4">يتقيّم…</p>
            ) : null}
            <div className="flex flex-col sm:flex-row gap-2">
              {!recording ? (
                <button
                  type="button"
                  onClick={() => void startRecording()}
                  disabled={sprechenStatus === "submitting" || sprechenScore !== null}
                  className="flex-1 bg-[var(--green-deep)] hover:bg-[var(--green-lift)] disabled:bg-[var(--line)] text-white font-semibold py-4 rounded-xl transition"
                >
                  ابدأ التسجيل
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopRecording}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-4 rounded-xl transition"
                >
                  وقّف وسلّم
                </button>
              )}
              <button
                type="button"
                onClick={() => void scoreNow()}
                className="flex-1 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold py-4 rounded-xl transition"
              >
                اعرض النتيجة
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-4">
              إجمالي أسئلة القراءة والاستماع: {totalItems}. التسجيل يتم في المتصفح ولا يُرسل إلا حين تسلّم.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
