"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { toWav } from "@/lib/audio";
import { addCorrections } from "@/lib/cards";
import { saveResult } from "@/lib/results";
import AskGrader from "@/app/components/AskGrader";
import { speakGerman, stopSpeaking, unlockAudio } from "@/lib/speech";

const LEVEL = "B1" as const;
const MAX_TURNS = 4;
const MAX_SECONDS = 45;

const TASK_DE =
  "Gemeinsam planen: Eine Klassenfahrt für die Klasse. Entscheidet zusammen, wann und wohin ihr fahrt, wie ihr fahrt, was ihr mitbringt und wer was organisiert.";

const KEYWORDS: { de: string; ar: string }[] = [
  { de: "Wann?", ar: "إمتى؟" },
  { de: "Wohin?", ar: "فين؟" },
  { de: "Wie fahren wir?", ar: "نروح إزاي؟" },
  { de: "Was mitbringen?", ar: "نجيب إيه معانا؟" },
  { de: "Wer macht was?", ar: "مين يعمل إيه؟" },
  { de: "Kosten?", ar: "التكلفة؟" },
];

const OPENING_DE =
  "Hallo! Wir sollen ja zusammen eine Klassenfahrt planen. Hast du schon eine Idee, wohin wir fahren wollen?";

const CRITERIA_LABELS: Record<string, string> = {
  erfuellung: "إتمام المهمة (Erfüllung)",
  aussprache: "النطق والتنغيم (Aussprache)",
  wortschatz: "المفردات (Wortschatz)",
  strukturen: "القواعد والتراكيب (Strukturen)",
};

interface Turn {
  role: "partner" | "student";
  text: string;
}

interface Correction {
  original: string;
  corrected: string;
  explanation_ar: string;
}

interface Teil2Result {
  total_score: number;
  passed: boolean;
  criteria: Record<string, { score: number; max: number; comment_ar: string }>;
  transcript_de: string;
  partner_de: string;
  corrections: Correction[];
  feedback_ar: string;
  cooperation_ar: string;
}

type Status = "idle" | "recording" | "processing" | "submitting";

export default function Teil2Client() {
  const [started, setStarted] = useState(false);
  const [history, setHistory] = useState<Turn[]>([]);
  const [turn, setTurn] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState("");
  const [voiceState, setVoiceState] = useState<"idle" | "loading" | "playing">("idle");
  const [voiceError, setVoiceError] = useState("");
  const [result, setResult] = useState<Teil2Result | null>(null);
  const [askText, setAskText] = useState("");

  const historyRef = useRef<Turn[]>([]);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const turnRef = useRef(0);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    };
  }, []);

  useEffect(() => {
    if (status !== "recording") return;

    const timer = window.setInterval(() => {
      setSeconds((prev) => {
        if (prev + 1 >= MAX_SECONDS) {
          window.clearInterval(timer);
          recorderRef.current?.stop();
          setStatus("processing");
          return MAX_SECONDS;
        }
        return prev + 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [status]);

  async function speak(text: string) {
    if (!text.trim()) return;
    setVoiceState("loading");
    setVoiceError("");
    const outcome = await speakGerman(text);
    setVoiceState(outcome === "failed" || outcome === "unavailable" ? "idle" : "playing");
    if (outcome === "unavailable") {
      setVoiceError("الصوت مش متاح دلوقتي، النص مكتوب تحت — كمّل عادي.");
    } else if (outcome === "failed") {
      setVoiceError(
        "الصوت مش شغال على الجهاز ده دلوقتي. لو انت على آيفون اتأكد إن زرار الصامت (الجنب) مش مقفول، وجرّب زرار \"اسمع تاني\". النص الألماني مكتوب تحت تقدر تقراه.",
      );
    }
    if (outcome === "audio") {
      window.setTimeout(() => setVoiceState("idle"), 1500);
    }
  }

  function startConversation() {
    // Runs inside the tap so iOS lets the audio element play afterwards.
    unlockAudio();
    const opening: Turn = { role: "partner", text: OPENING_DE };
    historyRef.current = [opening];
    setHistory([opening]);
    setStarted(true);
    setTurn(0);
    turnRef.current = 0;
    setResult(null);
    setError("");
    speak(OPENING_DE);
  }

  async function startRecording() {
    setError("");
    if (typeof window !== "undefined") window.speechSynthesis?.cancel();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];

      const mimeType = MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "";
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      recorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        setStatus("processing");

        const recorded = new Blob(chunksRef.current, {
          type: chunksRef.current[0]?.type || "audio/webm",
        });

        try {
          const wav = await toWav(recorded);
          await sendTurn(wav);
        } catch {
          setError("مش عارفين نجهز التسجيل. جرّب تسجّل تاني.");
          setStatus("idle");
        }
      };

      recorder.start();
      setSeconds(0);
      setStatus("recording");
    } catch {
      setError(
        "المتصفح مش مسموح له بالميكروفون. اضغط على أيقونة القفل جنب العنوان، اسمح بالميكروفون، وبعدها جرّب تاني.",
      );
      setStatus("idle");
    }
  }

  function stopRecording() {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
  }

  async function sendTurn(wav: Blob) {
    const nextTurn = turnRef.current + 1;
    const action = nextTurn >= MAX_TURNS ? "final" : "reply";

    setStatus("submitting");
    setError("");

    try {
      const form = new FormData();
      form.append("action", action);
      form.append("audio", wav, "teil2.wav");
      form.append("level", LEVEL);
      form.append("taskPrompt", TASK_DE);
      form.append("history", JSON.stringify(historyRef.current));

      const response = await fetch("/api/sprechen-teil2", { method: "POST", body: form });
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "حدث خطأ أثناء التقييم");

      const studentTurn: Turn = { role: "student", text: data.transcript_de || "…" };
      const partnerTurn: Turn = { role: "partner", text: data.partner_de || "…" };
      const updated = [...historyRef.current, studentTurn, partnerTurn];

      historyRef.current = updated;
      setHistory(updated);
      setTurn(nextTurn);
      turnRef.current = nextTurn;
      speak(partnerTurn.text);

      if (action === "final") {
        const graded = data as Teil2Result;
        setResult(graded);
        addCorrections(graded.corrections, "teil2");
        saveResult({
          kind: "teil2",
          section: "sprechen",
          level: "B1",
          score: Number(graded.total_score) || 0,
          maxScore: 100,
          detail: { criteria: graded.criteria ?? {}, corrections: graded.corrections ?? [] },
        });
        setAskText(
          updated
            .map((item) => `${item.role === "partner" ? "Partner" : "Kandidat"}: ${item.text}`)
            .join("\n"),
        );
      }

      setStatus("idle");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "مفيش اتصال. اتأكد من النت وجرّب تاني.");
      setStatus("idle");
    }
  }

  function restart() {
    stopSpeaking();
    historyRef.current = [];
    turnRef.current = 0;
    setHistory([]);
    setTurn(0);
    setStarted(false);
    setResult(null);
    setError("");
    setSeconds(0);
    setStatus("idle");
  }

  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  const busy = status === "processing" || status === "submitting";

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="font-bold text-blue-600 text-lg shrink-0">PrüfFit</Link>
            <span className="text-xs font-medium bg-emerald-50 text-emerald-700 min-h-11 min-h-11 px-4 py-2 rounded-full">
            gemeinsam planen — Teil 1 الرسمي
            </span>
          </div>
          <div className="hidden min-[1025px]:flex flex-wrap items-center gap-x-4 gap-y-2 min-w-0 pb-2 text-xs [&_a]:text-xs sm:flex-nowrap sm:overflow-x-auto sm:whitespace-nowrap sm:pb-0 sm:text-xs sm:[&_a]:text-xs">
            <Link href="/sprechen" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              Sprechen Teil 1
            </Link>
            <Link href="/grader" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              مصحح Schreiben
            </Link>
            <Link href="/fortschritt" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              تقدمي
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 mt-8 grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <span className="inline-block text-xs font-bold bg-blue-50 text-blue-700 px-2 py-2 rounded-md mb-4">
              زي Goethe B1 – Teil 1: gemeinsam planen
            </span>
            <h1 className="text-lg font-bold mb-4">خطّطوا مع بعض (Etwas gemeinsam planen)</h1>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              الشريك في الامتحان بيسألك ويقترح، وإنت بتردّ وتقترح. هنا الشريك ذكاء اصطناعي: بيكلّمك بالألماني بصوت، وبيردّ على اللي إنت قلته بالظبط. أربع جولات وبعدها التقييم.
            </p>

            <div dir="ltr" className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm leading-7 text-slate-800">
              {TASK_DE}
            </div>

            <div className="mt-4">
              <p className="text-sm font-semibold mb-2">النقاط اللي المفروض تتفقوا عليها:</p>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {KEYWORDS.map((item) => (
                  <li key={item.de} className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-4 py-2">
                    <span dir="ltr" className="font-semibold text-slate-800">{item.de}</span>
                    <span className="text-slate-500"> — {item.ar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold">المحادثة</h2>
              {started && (
                <span className="text-xs font-medium bg-slate-100 min-h-11 min-h-11 px-4 py-2 rounded-full">
                  الجولة {Math.min(turn + (result ? 0 : 1), MAX_TURNS)} من {MAX_TURNS}
                </span>
              )}
            </div>

            {!started && (
              <button
                type="button"
                onClick={startConversation}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition"
              >
                ابدأ المحادثة
              </button>
            )}

            {started && (
              <div className="space-y-4">
                {history.map((item, index) => (
                  <div
                    key={index}
                    className={
                      item.role === "partner"
                        ? "p-4.5 rounded-xl bg-blue-50/70 border border-blue-100"
                        : "p-4.5 rounded-xl bg-slate-50 border border-slate-200"
                    }
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-slate-500">
                        {item.role === "partner" ? "الشريك" : "إجابتك"}
                      </span>
                      {item.role === "partner" && (
                        <button
                          type="button"
                          onClick={() => void speak(item.text)}
                          disabled={voiceState === "loading"}
                          className="text-xs font-semibold text-blue-600 hover:underline disabled:text-slate-400 disabled:no-underline"
                        >
                          {voiceState === "loading" ? "بنجهز الصوت…" : "اسمع تاني"}
                        </button>
                      )}
                    </div>
                    <p dir="ltr" className="text-sm leading-relaxed text-slate-800">{item.text}</p>
                  </div>
                ))}
                {busy && <p className="text-sm text-slate-500">لحظة…</p>}
                {voiceError && (
                  <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-4 leading-relaxed">
                    {voiceError}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        <section className="lg:col-span-5 space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold">دورك</h2>
              <span dir="ltr" className="text-xs font-mono bg-slate-100 min-h-11 min-h-11 px-4 py-2 rounded-full font-bold">
                {minutes}:{secs} / 00:45
              </span>
            </div>

            {!started && <p className="text-sm text-slate-500">ابدأ المحادثة الأول، وبعدها سجّل ردّك في كل جولة.</p>}

            {started && !result && status === "idle" && (
              <button
                type="button"
                onClick={startRecording}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition"
              >
                سجّل ردّك
              </button>
            )}

            {status === "recording" && (
              <button
                type="button"
                onClick={stopRecording}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 rounded-xl transition"
              >
                وقّف التسجيل
              </button>
            )}

            {busy && <p className="text-sm text-slate-500 text-center py-4">بنجهز رد الشريك…</p>}

            {result && (
              <button
                type="button"
                onClick={restart}
                className="w-full bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold py-4 rounded-xl transition"
              >
                ابدأ محادثة جديدة
              </button>
            )}

            {error && <p className="text-sm text-red-600 bg-red-50 p-4 rounded-lg mt-4">{error}</p>}

            <p className="text-xs text-slate-500 mt-4 leading-relaxed">
              سجّل ٢٠–٤٥ ثانية في كل جولة: اقترح، ووافق أو اعترض، واسأل سؤال.
            </p>
          </div>

          {result && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-sm text-slate-500 block">درجة تدريب (مش درجة جوته الرسمية)</span>
                  <span dir="ltr" className="text-[2.5rem] font-extrabold text-slate-900">
                    {result.total_score} <span className="text-base font-normal text-slate-400">/ 100</span>
                  </span>
                </div>
                <span
                  className={`min-h-11 min-h-11 px-4 py-2 rounded-full text-sm font-bold ${
                    result.passed ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {result.passed ? "فوق حد النجاح في التدريب (60%+)" : "تحت حد النجاح في التدريب"}
                </span>
              </div>

              <div className="space-y-4">
                <h2 className="font-bold text-sm text-slate-700">تقييم المعايير الأربعة:</h2>
                {Object.entries(result.criteria).map(([key, item]) => (
                  <div key={key} className="bg-slate-50 p-4 rounded-xl">
                    <div className="flex justify-between text-sm font-semibold mb-2">
                      <span>{CRITERIA_LABELS[key] || key}</span>
                      <span dir="ltr" className="text-blue-600">{item.score} / {item.max}</span>
                    </div>
                    <p className="text-xs text-slate-600">{item.comment_ar}</p>
                  </div>
                ))}
              </div>

              {result.cooperation_ar && (
                <div>
                  <h2 className="font-bold text-sm text-slate-700 mb-2">التعاون والتفاعل:</h2>
                  <p className="p-4.5 rounded-xl bg-emerald-50/60 border border-emerald-100 text-sm text-slate-700 leading-relaxed">
                    {result.cooperation_ar}
                  </p>
                </div>
              )}

              {result.corrections?.length > 0 && (
                <div className="space-y-2">
                  <h2 className="font-bold text-sm text-slate-700">الأخطاء والتصحيح:</h2>
                  {result.corrections.map((correction, index) => (
                    <div key={index} className="p-4 rounded-xl border border-slate-200 text-sm space-y-2">
                      <div dir="ltr" className="text-red-600 line-through">{correction.original}</div>
                      <div dir="ltr" className="text-emerald-700 font-semibold">{correction.corrected}</div>
                      <p className="text-xs text-slate-600 pt-2">{correction.explanation_ar}</p>
                    </div>
                  ))}
                </div>
              )}

              {result.feedback_ar && (
                <div className="p-4.5 rounded-xl bg-blue-50/60 border border-blue-100 text-sm text-slate-700 leading-relaxed">
                  {result.feedback_ar}
                </div>
              )}

              {result.corrections?.length > 0 && (
                <AskGrader text={askText} level={LEVEL} corrections={result.corrections} />
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
