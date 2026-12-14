"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { toWav } from "@/lib/audio";
import { addCorrections } from "@/lib/cards";
import { saveResult } from "@/lib/results";
import { speakGerman, stopSpeaking, unlockAudio } from "@/lib/speech";
import { PRUEFER, type PrueferLevel, type PrueferPhase } from "@/lib/pruefer-data";
import { SectionChip } from "@/app/components/Section";
import Mark from "@/app/components/Mark";

const MAX_SECONDS = 90;

const CRITERIA_LABELS: Record<string, string> = {
  erfuellung: "إتمام المهمة (Erfüllung)",
  ausdruck: "التعبير والطلاقة (Ausdruck)",
  interaktion: "التفاعل مع الممتحن (Interaktion)",
  strukturen: "القواعد (Strukturen)",
};

const KIND_LABELS: Record<string, string> = {
  frage: "سؤال متابعة",
  einwand: "اعتراض",
  unterbrechung: "قطع الكلام",
  hinweis: "توجيه",
  aussage: "تعليق",
};

interface Turn {
  role: "partner" | "student";
  text: string;
  kind?: string;
}

interface Correction {
  original: string;
  corrected: string;
  explanation_ar: string;
}

interface PrueferResult {
  total_score: number;
  passed: boolean;
  criteria: Record<string, { score: number; max: number; comment_ar: string }>;
  corrections: Correction[];
  feedback_ar: string;
  scene_ar: string;
}

type Status = "idle" | "recording" | "processing" | "submitting";

export default function PrueferClient() {
  const [level, setLevel] = useState<PrueferLevel | null>(null);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [taskOverride, setTaskOverride] = useState<string | null>(null);
  const [history, setHistory] = useState<Turn[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState("");
  const [typed, setTyped] = useState("");
  const [finalArmed, setFinalArmed] = useState(false);
  const [result, setResult] = useState<PrueferResult | null>(null);
  const [turns, setTurns] = useState(0);
  const [audioDown, setAudioDown] = useState(false);

  const historyRef = useRef<Turn[]>([]);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);

  const config = level ? PRUEFER[level] : null;
  const phase: PrueferPhase | null = config ? config.phases[phaseIndex] ?? null : null;
  const isLastPhase = config ? phaseIndex === config.phases.length - 1 : false;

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
    const outcome = await speakGerman(text);
    setAudioDown(outcome === "unavailable");
  }

  function beginLevel(next: PrueferLevel) {
    unlockAudio();
    const first = PRUEFER[next].phases[0];
    const opening: Turn = { role: "partner", text: first.openingDe, kind: "aussage" };
    historyRef.current = [opening];
    setLevel(next);
    setPhaseIndex(0);
    setTaskOverride(null);
    setHistory([opening]);
    setTurns(0);
    setResult(null);
    setError("");
    setFinalArmed(false);
    speak(opening.text);
  }

  function nextPhase() {
    if (!config) return;
    const next = config.phases[phaseIndex + 1];
    if (!next) return;
    const marker: Turn = {
      role: "partner",
      text: next.openingDe,
      kind: "aussage",
    };
    const updated = [...historyRef.current, marker];
    historyRef.current = updated;
    setHistory(updated);
    setPhaseIndex(phaseIndex + 1);
    setTaskOverride(null);
    setFinalArmed(false);
    speak(marker.text);
  }

  function reset() {
    stopSpeaking();
    historyRef.current = [];
    setLevel(null);
    setPhaseIndex(0);
    setTaskOverride(null);
    setHistory([]);
    setTurns(0);
    setResult(null);
    setError("");
    setFinalArmed(false);
    setStatus("idle");
    setSeconds(0);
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
    if (!text) return;
    setTyped("");
    await sendTurn(null, text);
  }

  async function sendTurn(wav: Blob | null, typedText?: string) {
    if (!phase || !config) return;
    const action = finalArmed && isLastPhase ? "final" : "reply";

    setStatus("submitting");
    setError("");

    try {
      const form = new FormData();
      form.append("action", action);
      if (wav) form.append("audio", wav, "pruefer.wav");
      if (typedText) form.append("textDe", typedText);
      form.append("level", config.level);
      form.append("roleDe", phase.examinerRoleDe);
      form.append("situationDe", taskOverride ?? phase.taskDe);
      form.append("openingDe", phase.openingDe);
      form.append("goalsDe", JSON.stringify(phase.goalsDe));
      form.append("history", JSON.stringify(historyRef.current));

      const response = await fetch("/api/gespraech", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "حدث خطأ أثناء المحادثة");

      const studentTurn: Turn = { role: "student", text: data.transcript_de || "…" };
      const partnerTurn: Turn = { role: "partner", text: data.partner_de || "…", kind: data.kind };
      const updated = [...historyRef.current, studentTurn, partnerTurn];
      historyRef.current = updated;
      setHistory(updated);
      setTurns((value) => value + 1);
      speak(partnerTurn.text);

      if (action === "final") {
        const graded = data as PrueferResult;
        setResult(graded);
        addCorrections(graded.corrections, "pruefer");
        saveResult({
          kind: "pruefer",
          section: "sprechen",
          level: config.level,
          score: Number(graded.total_score) || 0,
          maxScore: 100,
          detail: { criteria: graded.criteria ?? {}, corrections: graded.corrections ?? [] },
        });
      }

      setStatus("idle");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "مفيش اتصال. اتأكد من النت وجرّب تاني.");
      setStatus("idle");
    }
  }

  const busy = status === "processing" || status === "submitting";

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
            <Link href="/sprechen" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">Sprechen</Link>
            <Link href="/gespraech" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">دروس المحادثة</Link>
            <Link href="/fortschritt" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">تقدمي</Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 mt-8">
        {!level && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft">
              <div className="flex items-start gap-5">
                <Mark className="w-10 shrink-0" />
                <div>
                  <h1 className="text-xl font-bold mb-2">ممتحن Sprechen</h1>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    ممتحن بيتصرف زي اللجنة الحقيقية: بيقطعك لو طولت، بيسأل أسئلة متابعة، بيعترض على الكلام العام
                    اللي من غير دليل، ويلعب دور الشريك في التخطيط والمناقشة. المراحل على ترتيب جوته الرسمي.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {(["B1", "B2"] as PrueferLevel[]).map((option) => {
                const info = PRUEFER[option];
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => beginLevel(option)}
                    className="text-right bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-4 transition card-soft"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span dir="ltr" className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{option}</span>
                      <span className="text-[10px] text-slate-400">{info.phases.length} مراحل</span>
                    </div>
                    <p className="font-bold text-sm mb-1">{option === "B1" ? "جوته B1 — تلات أجزاء" : "جوته B2 — جزئين"}</p>
                    <ul className="space-y-1 mt-2">
                      {info.phases.map((item) => (
                        <li key={item.id} className="text-[11px] text-slate-500">• {item.titleAr} ({item.minutes} د)</li>
                      ))}
                    </ul>
                    <p className="text-[10px] text-slate-400 mt-2 leading-relaxed">{info.noteAr}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {level && phase && !result && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 card-soft">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <p className="font-bold">{phase.titleAr}</p>
                  <p dir="ltr" className="text-[11px] text-slate-500 text-left">{phase.titleDe}</p>
                </div>
                <button type="button" onClick={reset} className="text-xs text-slate-500 hover:text-blue-600 shrink-0">
                  خروج
                </button>
              </div>
              <p dir="ltr" className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3 text-left leading-relaxed">
                {taskOverride ?? phase.taskDe}
              </p>
              {phase.altTopicsDe && phase.altTopicsDe.length > 0 && (
                <select
                  value={taskOverride ?? ""}
                  onChange={(e) => setTaskOverride(e.target.value || null)}
                  className="mt-2 w-full text-xs border border-slate-200 rounded-lg px-2 py-2 bg-white"
                >
                  <option value="">الموضوع الأساسي</option>
                  {phase.altTopicsDe.map((topic, index) => (
                    <option key={topic} value={topic}>
                      موضوع تاني {index + 1}
                    </option>
                  ))}
                </select>
              )}
              <div className="flex items-center gap-3 mt-3">
                <span className="text-[10px] text-slate-400">مرحلة {phaseIndex + 1} من {config?.phases.length}</span>
                <span className="text-[10px] text-slate-400">≈ {phase.minutes} دقيقة</span>
                <div className="flex-1 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-500"
                    style={{ width: `${config ? ((phaseIndex + 1) / config.phases.length) * 100 : 0}%` }}
                  />
                </div>
              </div>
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
                      item.role === "student" ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-900"
                    }`}
                  >
                    {item.role === "partner" && item.kind && KIND_LABELS[item.kind] && (
                      <span className="inline-block text-[9px] font-bold bg-white text-slate-600 border border-slate-200 px-1.5 py-0.5 rounded mb-1">
                        {KIND_LABELS[item.kind]}
                      </span>
                    )}
                    <p dir="ltr" className="text-left leading-relaxed">{item.text}</p>
                    {item.role === "partner" && !audioDown && (
                      <button type="button" onClick={() => speak(item.text)} className="text-[10px] text-blue-600 mt-1 hover:underline">
                        اسمع
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {busy && (
                <p className="text-xs text-slate-500 text-center py-2">
                  {status === "processing" ? "بنجهز التسجيل…" : "الممتحن بيرد…"}
                </p>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 card-soft">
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
                  {finalArmed && isLastPhase ? "سجّل جملة الختام" : "سجّل إجابتك بالألماني"}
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
                    placeholder="…أو اكتب إجابتك بالألماني"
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

              <div className="flex flex-wrap gap-2 mt-3">
                {!isLastPhase && (
                  <button
                    type="button"
                    onClick={nextPhase}
                    disabled={busy || turns === 0}
                    className="text-xs font-semibold bg-white border border-slate-300 disabled:opacity-40 hover:bg-slate-50 px-3 py-2 rounded-lg transition"
                  >
                    المرحلة اللي بعدها
                  </button>
                )}
                {isLastPhase && !finalArmed && (
                  <button
                    type="button"
                    onClick={() => setFinalArmed(true)}
                    className="text-xs font-semibold bg-white border border-slate-300 hover:bg-slate-50 px-3 py-2 rounded-lg transition"
                  >
                    خلّص وخد التقييم
                  </button>
                )}
                {finalArmed && isLastPhase && (
                  <span className="text-[11px] text-indigo-600 font-semibold py-2">سجّل جملة الختام وهنجهز التقييم</span>
                )}
              </div>

              {error && <p className="text-xs text-red-600 mt-3">{error}</p>}
              <p className="text-[10px] text-slate-400 mt-3 leading-relaxed">
                الممتحن مش بيصحح في النص عشان تفضل في جو الامتحان. لو قطعك، ده مقصود — دي طريقة اللجنة الحقيقية.
              </p>
            </div>
          </div>
        )}

        {level && result && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 card-soft animate-rise">
              <p className="text-xs text-slate-500 mb-1">تقييم الممتحن — {level}</p>
              <div className="flex items-end gap-3 mb-2">
                <span dir="ltr" className="text-4xl font-extrabold text-slate-900">{result.total_score}</span>
                <span className="text-sm text-slate-400 mb-1">/ 100</span>
                <span className={`text-sm font-bold mb-1 ${result.passed ? "text-emerald-600" : "text-amber-600"}`}>
                  {result.passed ? "مستوى كويس" : "محتاج تمرين أكتر"}
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">ده تقييم تدريبي من ممتحن محاكي، مش درجة جوته.</p>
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
                <h2 className="font-bold mb-2">ملاحظة الممتحن</h2>
                <p className="text-sm text-slate-700 leading-relaxed">{result.feedback_ar}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => beginLevel(level)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
              >
                جرّب تاني
              </button>
              <button
                type="button"
                onClick={reset}
                className="flex-1 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold py-3 rounded-xl transition"
              >
                مستوى تاني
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
