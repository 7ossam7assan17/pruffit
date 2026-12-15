"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { toWav } from "@/lib/audio";
import Aussprache from "@/app/components/Aussprache";
import { addCorrections } from "@/lib/cards";
import { saveResult } from "@/lib/results";
import { speakGerman, stopSpeaking, unlockAudio } from "@/lib/speech";
import { SCENARIOS, type GespraechScenario } from "@/lib/gespraech-data";
import { SectionChip } from "@/app/components/Section";
import Mark from "@/app/components/Mark";

const MAX_TURNS = 6;
const MAX_SECONDS = 45;

const CRITERIA_LABELS: Record<string, string> = {
  erfuellung: "إتمام الموقف (Erfüllung)",
  ausdruck: "التعبير والطلاقة (Ausdruck)",
  interaktion: "التفاعل (Interaktion)",
  strukturen: "القواعد (Strukturen)",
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

interface GespraechResult {
  total_score: number;
  passed: boolean;
  criteria: Record<string, { score: number; max: number; comment_ar: string }>;
  transcript_de: string;
  partner_de: string;
  corrections: Correction[];
  feedback_ar: string;
  scene_ar: string;
}

type Status = "idle" | "recording" | "processing" | "submitting";

export default function GespraechClient() {
  const [scenario, setScenario] = useState<GespraechScenario | null>(null);
  const [history, setHistory] = useState<Turn[]>([]);
  const [turn, setTurn] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState("");
  const [finalArmed, setFinalArmed] = useState(false);
  const [result, setResult] = useState<GespraechResult | null>(null);
  const [voiceState, setVoiceState] = useState<"idle" | "loading" | "playing">("idle");
  const [audioDown, setAudioDown] = useState(false);
  const [typed, setTyped] = useState("");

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
    const outcome = await speakGerman(text);
    setAudioDown(outcome === "unavailable");
    setVoiceState(outcome === "failed" || outcome === "unavailable" ? "idle" : "playing");
    if (outcome === "audio") window.setTimeout(() => setVoiceState("idle"), 1500);
  }

  function startScene(next: GespraechScenario) {
    unlockAudio();
    const opening: Turn = { role: "partner", text: next.openingDe };
    historyRef.current = [opening];
    turnRef.current = 0;
    setScenario(next);
    setHistory([opening]);
    setTurn(0);
    setResult(null);
    setError("");
    setFinalArmed(false);
    speak(opening.text);
  }

  function leaveScene() {
    stopSpeaking();
    historyRef.current = [];
    turnRef.current = 0;
    setScenario(null);
    setHistory([]);
    setTurn(0);
    setResult(null);
    setError("");
    setFinalArmed(false);
    setSeconds(0);
    setStatus("idle");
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
        const recorded = new Blob(chunksRef.current, { type: chunksRef.current[0]?.type || "audio/webm" });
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
      setError("المتصفح مش مسموح له بالميكروفون. اضغط على أيقونة القفل جنب العنوان، اسمح بالميكروفون، وبعدها جرّب تاني.");
      setStatus("idle");
    }
  }

  function stopRecording() {
    if (recorderRef.current && recorderRef.current.state !== "inactive") recorderRef.current.stop();
  }

  async function sendTyped() {
    const text = typed.trim();
    if (!text || !scenario) return;
    setTyped("");
    await sendTurn(null, text);
  }

  async function sendTurn(wav: Blob | null, typedText?: string) {
    if (!scenario) return;
    const nextTurn = turnRef.current + 1;
    const action = finalArmed || nextTurn >= MAX_TURNS ? "final" : "reply";

    setStatus("submitting");
    setError("");

    try {
      const form = new FormData();
      form.append("action", action);
      if (wav) form.append("audio", wav, "gespraech.wav");
      if (typedText) form.append("textDe", typedText);
      form.append("level", scenario.level);
      form.append("roleDe", scenario.roleDe);
      form.append("situationDe", scenario.situationDe);
      form.append("openingDe", scenario.openingDe);
      form.append("goalsDe", JSON.stringify(scenario.goalsDe));
      form.append("history", JSON.stringify(historyRef.current));

      const response = await fetch("/api/gespraech", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "حدث خطأ أثناء المحادثة");

      const studentTurn: Turn = { role: "student", text: data.transcript_de || "…" };
      const partnerTurn: Turn = { role: "partner", text: data.partner_de || "…" };
      const updated = [...historyRef.current, studentTurn, partnerTurn];
      historyRef.current = updated;
      setHistory(updated);
      setTurn(nextTurn);
      turnRef.current = nextTurn;
      speak(partnerTurn.text);

      if (action === "final") {
        const graded = data as GespraechResult;
        setResult(graded);
        addCorrections(graded.corrections, "gespraech");
        saveResult({
          kind: "gespraech",
          section: "sprechen",
          level: scenario.level,
          score: Number(graded.total_score) || 0,
          maxScore: 100,
          detail: {
            criteria: graded.criteria ?? {},
            corrections: graded.corrections ?? [],
            scenario: scenario.id,
          },
        });
      }

      setStatus("idle");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "مفيش اتصال. اتأكد من النت وجرّب تاني.");
      setStatus("idle");
    }
  }

  const busy = status === "processing" || status === "submitting";
  const remaining = Math.max(0, MAX_TURNS - turn);

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="font-bold text-blue-600 text-lg shrink-0">PrüfFit</Link>
            <SectionChip section="sprechen" />
          </div>
          <div className="hidden min-[1025px]:flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0 pb-0.5 text-[11px] [&_a]:text-[11px] sm:flex-nowrap sm:overflow-x-auto sm:whitespace-nowrap sm:pb-0 sm:text-xs sm:[&_a]:text-xs">
            <Link href="/sprechen" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              Sprechen
            </Link>
            <Link href="/pruefer" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              ممتحن Sprechen
            </Link>
            <Link href="/plan" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              خطة الأسبوع
            </Link>
            <Link href="/fortschritt" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              تقدمي
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 mt-8">
        {!scenario && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
              <div className="flex items-start gap-5">
                <Mark className="w-10 shrink-0" />
                <div>
                  <h1 className="text-xl font-bold mb-2">دروس المحادثة</h1>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    مواقف حقيقية من الحياة في ألمانيا. الـAI بيلعب الطرف التاني بالألماني، وانت بترد بصوتك، وهو بيرد
                    عليك في الشخصية زي ما بيحصل فعلاً. في الآخر بتاخد تصحيح كامل: الموقف اتعمل ولا لأ، وكل غلطة
                    بالصح بتاعها.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {SCENARIOS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => startScene(item)}
                  className="text-right bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-4 transition card-soft"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span dir="ltr" className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                      {item.level}
                    </span>
                    <span className="text-[10px] text-slate-400">{item.placeAr}</span>
                  </div>
                  <p className="font-bold text-sm mb-1">{item.titleAr}</p>
                  <p dir="ltr" className="text-[11px] text-slate-500 mb-2 text-left">{item.titleDe}</p>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{item.goalsDe.length} مهام في الموقف</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {scenario && !result && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 card-soft">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <p className="font-bold">{scenario.titleAr}</p>
                  <p dir="ltr" className="text-[11px] text-slate-500 text-left">{scenario.titleDe}</p>
                </div>
                <button type="button" onClick={leaveScene} className="text-xs text-slate-500 hover:text-blue-600 shrink-0">
                  مشهد تاني
                </button>
              </div>
              <p dir="ltr" className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3 text-left leading-relaxed">
                {scenario.situationDe}
              </p>
              <ul className="mt-3 space-y-1">
                {scenario.goalsDe.map((goal) => (
                  <li key={goal} dir="ltr" className="text-[11px] text-slate-500 text-left">• {goal}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 card-soft space-y-3">
              {audioDown && (
                <p className="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800 text-center">
                  الصوت مش متاح دلوقتي، النص مكتوب تحت — كمّل عادي.
                </p>
              )}
              {history.map((item, index) => (
                <div key={index} className={`flex ${item.role === "student" ? "justify-start" : "justify-end"}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                      item.role === "student"
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-900"
                    }`}
                  >
                    <p dir="ltr" className="text-left leading-relaxed">{item.text}</p>
                    {item.role === "partner" && !audioDown && (
                      <button
                        type="button"
                        onClick={() => speak(item.text)}
                        className="text-[10px] text-blue-600 mt-1 hover:underline"
                      >
                        {voiceState === "playing" ? "بيتكلم…" : "اسمع تاني"}
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {busy && (
                <p className="text-xs text-slate-500 text-center py-2">
                  {status === "processing" ? "بنجهز التسجيل…" : "بنسأل الطرف التاني…"}
                </p>
              )}
            </div>

            <Aussprache
              target={
                [...history].reverse().find((item) => item.role === "partner")?.text || scenario.openingDe
              }
              labelAr="نطق جملة من الحوار — اقراها بصوتك"
            />

            <div className="bg-white border border-slate-200 rounded-2xl p-4 card-soft">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                <span>دور {Math.min(turn + 1, MAX_TURNS)} من {MAX_TURNS}</span>
                <span>{finalArmed ? "دي آخر جملة" : `فاضل ${remaining} أدوار`}</span>
              </div>

              {status === "recording" ? (
                <button
                  type="button"
                  onClick={stopRecording}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3.5 rounded-xl transition"
                >
                  وقّف وسلّم ({MAX_SECONDS - seconds} ثانية)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={startRecording}
                  disabled={busy}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl transition"
                >
                  {finalArmed ? "سجّل جملة الختام" : "سجّل ردك بالألماني"}
                </button>
              )}

              {!busy && (
                <div className="mt-2 flex gap-2">
                  <input
                    value={typed}
                    onChange={(event) => setTyped(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") void sendTyped();
                    }}
                    dir="ltr"
                    placeholder="…أو اكتب ردك بالألماني"
                    className="flex-1 text-sm border border-slate-300 rounded-xl px-3 py-2.5 text-left"
                  />
                  <button
                    type="button"
                    onClick={() => void sendTyped()}
                    disabled={!typed.trim()}
                    className="text-xs font-semibold bg-slate-900 disabled:opacity-40 text-white px-4 py-2.5 rounded-xl transition"
                  >
                    ابعت
                  </button>
                </div>
              )}

              {!finalArmed && !busy && (
                <button
                  type="button"
                  onClick={() => setFinalArmed(true)}
                  className="w-full mt-2 text-xs font-semibold text-slate-600 hover:text-blue-600 py-2"
                >
                  خلّص الحوار وخد التصحيح
                </button>
              )}

              {error && <p className="text-xs text-red-600 mt-3">{error}</p>}
              <p className="text-[10px] text-slate-400 mt-3 leading-relaxed">
                اتكلم ألماني بس. الطرف التاني مش بيصحح في النص — التصحيح كله في الآخر عشان تفضل في جو المحادثة.
              </p>
            </div>
          </div>
        )}

        {scenario && result && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft animate-rise">
              <p className="text-xs text-slate-500 mb-1">نتيجة المحادثة — {scenario.titleAr}</p>
              <div className="flex items-end gap-3 mb-2">
                <span dir="ltr" className="text-4xl font-extrabold text-slate-900">{result.total_score}</span>
                <span className="text-sm text-slate-400 mb-1">/ 100</span>
                <span className={`text-sm font-bold mb-1 ${result.passed ? "text-emerald-600" : "text-amber-600"}`}>
                  {result.passed ? "مستوى كويس" : "محتاج تمرين أكتر"}
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                دي درجة تدريب على موقف واحد، مش درجة جوته.
              </p>
              {result.scene_ar && (
                <p className="text-sm text-slate-700 leading-relaxed mt-3 bg-slate-50 rounded-xl p-3">{result.scene_ar}</p>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
              <h2 className="font-bold mb-3">المعايير</h2>
              <div className="space-y-2">
                {Object.entries(result.criteria ?? {}).map(([key, value]) => (
                  <div key={key} className="bg-slate-50 rounded-xl p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold">{CRITERIA_LABELS[key] ?? key}</span>
                      <span dir="ltr" className="text-sm font-bold text-slate-700">{value.score} / {value.max}</span>
                    </div>
                    {value.comment_ar && <p className="text-xs text-slate-600 leading-relaxed">{value.comment_ar}</p>}
                  </div>
                ))}
              </div>
            </div>

            {result.corrections.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
                <h2 className="font-bold mb-3">التصحيح ({result.corrections.length})</h2>
                <ul className="space-y-2">
                  {result.corrections.map((item, index) => (
                    <li key={index} className="bg-slate-50 rounded-xl p-3">
                      <p dir="ltr" className="text-xs text-rose-600 line-through text-left">{item.original}</p>
                      <p dir="ltr" className="text-xs text-emerald-700 font-bold text-left">{item.corrected}</p>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.explanation_ar}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.feedback_ar && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
                <h2 className="font-bold mb-2">ملاحظة أخيرة</h2>
                <p className="text-sm text-slate-700 leading-relaxed">{result.feedback_ar}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => startScene(scenario)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
              >
                نفس المشهد تاني
              </button>
              <button
                type="button"
                onClick={leaveScene}
                className="flex-1 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold py-3 rounded-xl transition"
              >
                مشهد تاني
              </button>
              <Link
                href="/karten"
                className="flex-1 text-center bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold py-3 rounded-xl transition"
              >
                راجع البطاقات
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
