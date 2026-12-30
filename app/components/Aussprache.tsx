"use client";

import { useEffect, useRef, useState } from "react";

import { PcmRecorder } from "@/lib/recorder";
import { toWav } from "@/lib/audio";
import { isInAppBrowser, micErrorMessage } from "@/lib/mic";
import { speakGerman } from "@/lib/speech";
import { reportPlanActivity } from "@/lib/plan-activity";

// Read the word or the sentence out loud and hear back which words came out
// wrong. The recording goes to the same provider the conversation lessons use,
// and only the words that were wrong come back for a second try.

interface WordCheck {
  target: string;
  heard: string;
  ok: boolean;
  tip_ar: string;
}

interface Result {
  transcript_de: string;
  score: number;
  words: WordCheck[];
  verdict_ar: string;
}

const MAX_SECONDS = 20;

export default function Aussprache({
  target,
  labelAr = "نطقك",
  compact = false,
  planKey,
}: {
  target: string;
  labelAr?: string;
  compact?: boolean;
  planKey?: string;
}) {
  const [status, setStatus] = useState<"idle" | "recording" | "processing">("idle");
  const [seconds, setSeconds] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [repeatTarget, setRepeatTarget] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(false);

  const recorderRef = useRef<PcmRecorder | null>(null);
  const timerRef = useRef<number | null>(null);

  const activeTarget = repeatTarget ?? target;

  const [inApp, setInApp] = useState(false);

  useEffect(() => {
    setResult(null);
    setRepeatTarget(null);
    setError(null);
  }, [target]);

  useEffect(() => {
    setInApp(isInAppBrowser());
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      recorderRef.current?.stream?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  async function start() {
    // From here to recorder.start() there is no await: iOS drops the user
    // gesture at the first one, and a permission request after it is refused.
    const tappedAt = performance.now();
    setError(null);
    setResult(null);
    if (!PcmRecorder.supported()) {
      setError("هذا المتصفح لا يسجل الصوت. جرّب من Chrome أو Safari.");
      return;
    }

    const recorder = PcmRecorder.create();
    recorderRef.current = recorder;
    recorder.onstop = () => {
      void submit(recorder);
    };

    // The permission is the one step that can fail for reasons the student owns,
    // so it is asked for alone and reported on its own.
    try {
      await recorder.start();
    } catch (error) {
      recorderRef.current = null;
      setError(micErrorMessage(error));
      return;
    }

    setSeconds(0);
    setStatus("recording");
    timerRef.current = window.setInterval(() => {
      setSeconds((value) => {
        if (value + 1 >= MAX_SECONDS) {
          stop();
          return MAX_SECONDS;
        }
        return value + 1;
      });
    }, 1000);
  }

  function stop() {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      setStatus("processing");
      recorder.stop();
    }
  }

  async function submit(recorder: PcmRecorder) {
    await submitBlob(recorder.wav());
  }

  async function submitBlob(blob: Blob) {
    try {
      const wav = blob.type === "audio/wav" ? blob : await toWav(blob);
      const form = new FormData();
      form.append("target", activeTarget);
      form.append("audio", wav, "aussprache.wav");
      const response = await fetch("/api/aussprache", { method: "POST", body: form });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data || typeof data.score !== "number") {
        setError(data?.error || "لا نستطيع سماع التسجيل. حاول مرة أخرى.");
        setStatus("idle");
        return;
      }
      setResult(data as Result);
      setStatus("idle");
      if (planKey) reportPlanActivity(planKey);
    } catch (error) {
      setError(
        error instanceof Error && error.name === "RecorderError"
          ? "لم يصل التسجيل من الميكروفون. أغلق أي تطبيق آخر يستخدم الميكروفون وحاول مرة أخرى."
          : "لم يصل التسجيل. حاول مرة أخرى.",
      );
      setStatus("idle");
    }
  }

  async function hear() {
    if (speaking) return;
    setSpeaking(true);
    await speakGerman(activeTarget, () => setSpeaking(false));
    setSpeaking(false);
  }

  const wrong = result?.words.filter((word) => !word.ok) ?? [];

  return (
    <div className={`rounded-xl border border-slate-200 bg-white ${compact ? "p-4" : "p-4"}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold text-slate-700">{labelAr}</p>
        <button
          type="button"
          onClick={() => void hear()}
          className="rounded-lg border border-slate-300 px-2 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          {speaking ? "يتكلم…" : "اسمع الصحيح"}
        </button>
      </div>

      <p dir="ltr" className="mt-2 text-sm font-semibold text-slate-900">{activeTarget}</p>

      <p className="mt-2 text-xs leading-5 text-slate-500">
        قبل أن تسجل: سيطلب المتصفح إذن الميكروفون، اختر «اسمح» مرة واحدة. اقرأ النص بصوت واضح، 20 ثانية كحد أقصى.
      </p>

      <div className="mt-2 flex flex-wrap gap-2">
        {status === "recording" ? (
          <button
            type="button"
            onClick={stop}
            className="min-h-11 rounded-xl bg-red-600 px-4 text-sm font-bold text-white hover:bg-red-700"
          >
            وقّف ({MAX_SECONDS - seconds} ثانية)
          </button>
        ) : (
          <button
            type="button"
            onClick={() => void start()}
            disabled={status === "processing"}
            className="min-h-11 rounded-xl bg-[var(--green-deep)] px-4 text-sm font-bold text-white hover:bg-[var(--green-lift)] disabled:opacity-50"
          >
            {status === "processing" ? "نسجل ونسمع…" : repeatTarget ? "سجّل الكلمات الخطأ فقط" : "سجّل نطقك"}
          </button>
        )}
        {repeatTarget && (
          <button
            type="button"
            onClick={() => {
              setRepeatTarget(null);
              setResult(null);
            }}
            className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            ارجع للنص كامل
          </button>
        )}
      </div>

      {inApp && !error && (
        <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-2 text-xs leading-5 text-amber-900">
          أنت فاتح الرابط من داخل تطبيق (واتساب أو انستجرام). الميكروفون لا يعمل داخل هذه التطبيقات — اضغط على «…» فوق
          واختر «افتح في Safari»، ثم سجّل من هناك.
        </p>
      )}

      {error && (
        <div className="mt-2">
          <p className="text-xs text-red-600">{error}</p>
          <label className="mt-2 inline-flex min-h-11 cursor-pointer items-center rounded-xl border border-[var(--line)] bg-white px-4 text-xs font-bold text-[var(--green)]">
            أو سجّل من مسجل الهاتف
            <input
              type="file"
              accept="audio/*"
              capture
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) {
                  setStatus("processing");
                  void submitBlob(file);
                }
              }}
            />
          </label>
          <details className="mt-1">
            <summary className="cursor-pointer text-xs font-semibold text-[var(--green)]">
              كيف أسمح بالميك على الآيفون؟
            </summary>
            <ol className="mt-1 list-decimal space-y-1 pr-5 text-xs leading-5 text-slate-600">
              <li>إذا كان الرابط مفتوحًا من واتساب أو إنستجرام: اضغط «…» واختر «افتح في Safari».</li>
              <li>في Safari اضغط على «aA» بجوار العنوان، ثم «إعدادات الموقع»، ثم الميكروفون، واختر «اسمح».</li>
              <li>إن لم تجدها: إعدادات الهاتف → Safari → الميكروفون → «اسأل» أو «اسمح».</li>
              <li>بعد السماح حدّث الصفحة، ثم اضغط «سجّل نطقك» مرة أخرى.</li>
            </ol>
          </details>
        </div>
      )}

      {result && (
        <div className="mt-4 rounded-xl bg-slate-50 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-4 py-2 text-sm font-bold ${
                result.score >= 80
                  ? "bg-[var(--icon-bg)] text-[var(--green)]"
                  : result.score >= 50
                    ? "bg-amber-100 text-amber-800"
                    : "bg-rose-100 text-rose-800"
              }`}
            >
              نطقك <span dir="ltr">{result.score}%</span>
              <span className="text-xs font-normal"> (تقدير)</span>
            </span>
            <span className="text-xs text-slate-500">
              <span dir="ltr">{result.words.filter((word) => word.ok).length}</span> من{" "}
              <span dir="ltr">{result.words.length}</span> كلمة صح
            </span>
          </div>

          {result.verdict_ar && <p className="mt-2 text-xs leading-6 text-slate-700">{result.verdict_ar}</p>}
          <p className="mt-2 text-xs leading-5 text-slate-500">
            هذا التقدير من الذي سمعه الـAI في تسجيلك، وليس تقييمًا رسميًا من جوته.
          </p>

          {result.words.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-2">
              {result.words.map((word, index) => (
                <li
                  key={`${word.target}-${index}`}
                  className={`rounded-lg px-2 py-2 text-xs font-semibold ${
                    word.ok ? "bg-[var(--icon-bg)] text-[var(--green)] ring-1 ring-emerald-200" : "bg-rose-50 text-rose-800 ring-1 ring-rose-200"
                  }`}
                >
                  <span dir="ltr">{word.target}</span>
                  {!word.ok && word.heard && (
                    <span className="text-rose-600"> ← <span dir="ltr">{word.heard}</span></span>
                  )}
                </li>
              ))}
            </ul>
          )}

          {wrong.length > 0 && (
            <div className="mt-2 space-y-2">
              {wrong.map((word, index) => (
                <p key={`${word.target}-tip-${index}`} className="text-xs leading-5 text-slate-600">
                  <span dir="ltr" className="font-bold text-slate-900">{word.target}</span>
                  {word.heard ? (
                    <span className="text-slate-500"> — سُمعت <span dir="ltr">{word.heard}</span></span>
                  ) : (
                    <span className="text-slate-500"> — لم تنطقها إطلاقًا</span>
                  )}
                  {word.tip_ar ? ` · ${word.tip_ar}` : ""}
                </p>
              ))}
              <button
                type="button"
                onClick={() => {
                  setRepeatTarget(wrong.map((word) => word.target).join(" "));
                  setResult(null);
                }}
                className="mt-2 min-h-11 rounded-xl bg-[var(--green-deep)] px-4 text-sm font-bold text-white hover:bg-slate-800"
              >
                أعد ما هو خطأ فقط
              </button>
            </div>
          )}

          {wrong.length === 0 && (
            <p className="mt-2 text-xs font-semibold text-emerald-700">جاءت كل الكلمات صحيحة. جرّب جملة أطول بعد ذلك.</p>
          )}
        </div>
      )}
    </div>
  );
}
