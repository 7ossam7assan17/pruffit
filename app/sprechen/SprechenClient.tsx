"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { toWav } from "@/lib/audio";
import { addCorrections } from "@/lib/cards";
import { saveResult } from "@/lib/results";
import AskGrader from "@/app/components/AskGrader";
import SloganBand from "@/app/components/SloganBand";
import { SectionChip } from "@/app/components/Section";

const LEVEL = "B1" as const;
const MAX_SECONDS = 90;

const TASK_DE =
  "Stellen Sie sich vor. Sie können über folgende Punkte sprechen: Name, Alter, Herkunft und Wohnort, Beruf, Sprachen, Familie, Hobbys und warum Sie Deutsch lernen.";

const KEYWORDS: { de: string; ar: string }[] = [
  { de: "Name", ar: "الاسم" },
  { de: "Alter", ar: "السن" },
  { de: "Herkunft / Wohnort", ar: "البلد ومكان السكن" },
  { de: "Beruf", ar: "الشغل" },
  { de: "Sprachen", ar: "اللغات" },
  { de: "Familie", ar: "العيلة" },
  { de: "Hobbys", ar: "الهوايات" },
  { de: "Warum Deutsch?", ar: "ليه بتتعلم ألماني" },
];

const CRITERIA_LABELS: Record<string, string> = {
  erfuellung: "إتمام المهمة (Erfüllung)",
  aussprache: "النطق والتنغيم (Aussprache)",
  wortschatz: "المفردات (Wortschatz)",
  strukturen: "القواعد والتراكيب (Strukturen)",
};

interface Correction {
  original: string;
  corrected: string;
  explanation_ar: string;
}

interface SprechenResult {
  total_score: number;
  passed: boolean;
  criteria: Record<string, { score: number; max: number; comment_ar: string }>;
  transcript_de: string;
  corrections: Correction[];
  feedback_ar: string;
}

type Status = "idle" | "recording" | "processing" | "ready" | "submitting";

export default function SprechenClient() {
  const [status, setStatus] = useState<Status>("idle");
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [result, setResult] = useState<SprechenResult | null>(null);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const wavRef = useRef<Blob | null>(null);
  const urlRef = useRef("");

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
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

  function resetTake() {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = "";
    wavRef.current = null;
    setAudioUrl("");
    setResult(null);
    setError("");
    setSeconds(0);
    setStatus("idle");
  }

  async function startRecording() {
    setError("");
    setResult(null);
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = "";
    wavRef.current = null;
    setAudioUrl("");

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
          wavRef.current = wav;
          const url = URL.createObjectURL(wav);
          urlRef.current = url;
          setAudioUrl(url);
          setStatus("ready");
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

  async function submit() {
    const wav = wavRef.current;
    if (!wav) {
      setError("سجّل إجابتك الأول.");
      return;
    }

    setStatus("submitting");
    setError("");

    try {
      const form = new FormData();
      form.append("audio", wav, "sprechen.wav");
      form.append("level", LEVEL);
      form.append("taskPrompt", TASK_DE);

      const response = await fetch("/api/sprechen", { method: "POST", body: form });
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "حدث خطأ أثناء التقييم");

      const graded = data as SprechenResult;
      setResult(graded);
      addCorrections(graded.corrections, "sprechen");
      saveResult({
        kind: "sprechen",
        section: "sprechen",
        level: "B1",
        score: Number(graded.total_score) || 0,
        maxScore: 100,
        detail: { criteria: graded.criteria ?? {}, corrections: graded.corrections ?? [] },
      });
      setStatus("ready");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "مفيش اتصال. اتأكد من النت وجرّب تاني.");
      setStatus("ready");
    }
  }

  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="font-bold text-blue-600 text-lg shrink-0">PrüfFit</Link>
            <SectionChip section="sprechen" />
          </div>
          <div className="hidden min-[1025px]:flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0 pb-0.5 text-[11px] [&_a]:text-[11px] sm:flex-nowrap sm:overflow-x-auto sm:whitespace-nowrap sm:pb-0 sm:text-xs sm:[&_a]:text-xs">
            <Link href="/grader" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              مصحح Schreiben
            </Link>
            <Link href="/sprechen/planen" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              gemeinsam planen
            </Link>
            <Link href="/gespraech" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              دروس المحادثة
            </Link>
            <Link href="/lesen" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              محاكي القراءة
            </Link>
            <Link href="/fortschritt" className="text-[11px] sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              تقدمي
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 mt-6">
        <SloganBand compact />
      </div>

      <div className="max-w-5xl mx-auto px-4 mt-6 grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-6 space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <span className="inline-block text-xs font-bold bg-amber-50 text-amber-700 px-2.5 py-1 rounded-md mb-3">
              تمرين تسخين — مش جزء رسمي
            </span>
            <h1 className="text-xl font-bold mb-3">قدّم نفسك (Sich vorstellen)</h1>
            <p className="text-[11px] text-slate-500 leading-relaxed mb-3 bg-slate-50 border border-slate-200 rounded-lg p-2">
              ده تسخين للسانك قبل الامتحان: تقديم نفسك مش جزء من Goethe B1 الرسمي. الجزء الرسمي الأول في B1 هو
              التخطيط المشترك (gemeinsam planen) — موجود في{" "}
              <Link href="/sprechen/planen" className="text-blue-600 font-semibold">صفحة التخطيط</Link> وفي{" "}
              <Link href="/pruefer" className="text-blue-600 font-semibold">ممتحن Sprechen</Link> اللي بيمشي على
              ترتيب الامتحان كامل.
            </p>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              في الامتحان بيتكلم الطالب دقيقتين تقريباً عن نفسه. سجّل إجابتك بصوتك هنا، اسمعها، وبعدين ابعت التقييم.
            </p>

            <div dir="ltr" className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm leading-7 text-slate-800">
              {TASK_DE}
            </div>

            <div className="mt-4">
              <p className="text-sm font-semibold mb-2">النقاط اللي المفروض تتكلم عنها:</p>
              <ul className="grid grid-cols-2 gap-2">
                {KEYWORDS.map((item) => (
                  <li key={item.de} className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                    <span dir="ltr" className="font-semibold text-slate-800">{item.de}</span>
                    <span className="text-slate-500"> — {item.ar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold">تسجيل إجابتك</h2>
              <span dir="ltr" className="text-xs font-mono bg-slate-100 px-3 py-1 rounded-full font-bold">
                {minutes}:{secs} / 01:30
              </span>
            </div>

            {status === "idle" && (
              <button
                type="button"
                onClick={startRecording}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition"
              >
                ابدأ التسجيل
              </button>
            )}

            {status === "recording" && (
              <button
                type="button"
                onClick={stopRecording}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3.5 rounded-xl transition"
              >
                وقّف التسجيل
              </button>
            )}

            {status === "processing" && (
              <p className="text-sm text-slate-500 text-center py-3">بنجهز التسجيل…</p>
            )}

            {(status === "ready" || status === "submitting") && audioUrl && (
              <div className="space-y-3">
                <audio controls src={audioUrl} className="w-full" />
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={submit}
                    disabled={status === "submitting"}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3 rounded-xl transition"
                  >
                    {status === "submitting" ? "بنصحح..." : "قيّم إجابتي"}
                  </button>
                  <button
                    type="button"
                    onClick={resetTake}
                    disabled={status === "submitting"}
                    className="flex-1 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold py-3 rounded-xl transition"
                  >
                    سجّل تاني
                  </button>
                </div>
              </div>
            )}

            {error && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg mt-3">{error}</p>}

            <p className="text-xs text-slate-500 mt-3 leading-relaxed">
              التسجيل بيتعمل في المتصفح، ومش بيتبعت لأي مكان غير لما تضغط "أرسل التقييم".
            </p>
          </div>
        </section>

        <section className="lg:col-span-6 space-y-4">
          {!result && (
            <div className="bg-white p-8 rounded-2xl border border-dashed border-slate-300 text-center text-slate-500">
              سجّل إجابتك وابعت التقييم، وهتلاقي هنا الدرجة والنص اللي اتسمع والأخطاء.
            </div>
          )}

          {result && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-sm text-slate-500 block">درجة تدريب (مش درجة جوته الرسمية)</span>
                  <span dir="ltr" className="text-4xl font-extrabold text-slate-900">
                    {result.total_score} <span className="text-base font-normal text-slate-400">/ 100</span>
                  </span>
                </div>
                <span
                  className={`px-4 py-1.5 rounded-full text-sm font-bold ${
                    result.passed ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {result.passed ? "فوق حد النجاح في التدريب (60%+)" : "تحت حد النجاح في التدريب"}
                </span>
              </div>

              <div className="space-y-3">
                <h2 className="font-bold text-sm text-slate-700">تقييم المعايير الأربعة:</h2>
                {Object.entries(result.criteria).map(([key, item]) => (
                  <div key={key} className="bg-slate-50 p-3 rounded-xl">
                    <div className="flex justify-between text-sm font-semibold mb-1">
                      <span>{CRITERIA_LABELS[key] || key}</span>
                      <span dir="ltr" className="text-blue-600">{item.score} / {item.max}</span>
                    </div>
                    <p className="text-xs text-slate-600">{item.comment_ar}</p>
                  </div>
                ))}
              </div>

              <div>
                <h2 className="font-bold text-sm text-slate-700 mb-2">النص اللي اتسمع:</h2>
                <p dir="ltr" className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm leading-relaxed text-slate-800 whitespace-pre-line">
                  {result.transcript_de || "—"}
                </p>
              </div>

              {result.corrections?.length > 0 && (
                <div className="space-y-2.5">
                  <h2 className="font-bold text-sm text-slate-700">الأخطاء والتصحيح:</h2>
                  {result.corrections.map((correction, index) => (
                    <div key={index} className="p-3 rounded-xl border border-slate-200 text-sm space-y-1">
                      <div dir="ltr" className="text-red-600 line-through">{correction.original}</div>
                      <div dir="ltr" className="text-emerald-700 font-semibold">{correction.corrected}</div>
                      <p className="text-xs text-slate-600 pt-1">{correction.explanation_ar}</p>
                    </div>
                  ))}
                </div>
              )}

              {result.feedback_ar && (
                <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100 text-sm text-slate-700 leading-relaxed">
                  {result.feedback_ar}
                </div>
              )}

              {result.corrections?.length > 0 && (
                <AskGrader text={result.transcript_de} level={LEVEL} corrections={result.corrections} />
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
