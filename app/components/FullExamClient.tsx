"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

import type { ReadingPart } from "@/lib/lesen-data";
import type { HoerenText } from "@/lib/hoeren-data";
import type { SchreibenTask } from "@/lib/schreiben-data";
import {
  MODEL_LABEL_AR,
  listeningTexts,
  listeningTotal,
  readingPart,
  readingPartsCount,
  writingTask,
  type ModelId,
} from "@/lib/exam-papers";
import { EXAM_PLANS, PASS_MARK, type ExamLevel, type ExamModule } from "@/lib/full-exam";
import { saveResult } from "@/lib/results";
import { consume, myAccess, reasonAr, type Access } from "@/lib/access";
import { toWav } from "@/lib/audio";
import TapWords from "@/app/components/TapWords";

async function authHeader(): Promise<Record<string, string>> {
  const { supabase } = await import("@/lib/supabase");
  const sb = supabase();
  if (!sb) return {};
  const { data } = await sb.auth.getSession();
  const token = data.session?.access_token;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

type Stage = "intro" | "lesen" | "hoeren" | "schreiben" | "sprechen" | "report";

interface ModuleResult {
  key: ExamModule["key"];
  points: number | null;
  detail: string;
  note?: string;
}

const HOEREN_TEXTS_IN_EXAM = 2;

function fmt(seconds: number): string {
  const safe = Math.max(0, seconds);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function FullExamClient() {
  const [level, setLevel] = useState<ExamLevel>("B1");
  const [model, setModel] = useState<ModelId>("1");
  const [stage, setStage] = useState<Stage>("intro");
  const [remaining, setRemaining] = useState(0);
  const [running, setRunning] = useState(false);

  const lesen = useMemo<ReadingPart>(() => readingPart(level, model), [level, model]);
  const hoerenTexts = useMemo<HoerenText[]>(
    () => listeningTexts(level, model, HOEREN_TEXTS_IN_EXAM),
    [level, model],
  );
  const schreibenTask = useMemo<SchreibenTask | undefined>(
    () => writingTask(level, model),
    [level, model],
  );
  const plan = EXAM_PLANS[level];

  const [lesenAnswers, setLesenAnswers] = useState<Record<string, number>>({});
  const [hoerenAnswers, setHoerenAnswers] = useState<Record<string, number>>({});
  const [plays, setPlays] = useState<Record<string, number>>({});
  const [essay, setEssay] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const [speakingNote, setSpeakingNote] = useState("");
  const [results, setResults] = useState<ModuleResult[]>([]);
  const [busy, setBusy] = useState("");
  const [access, setAccess] = useState<Access | null>(null);
  const [locked, setLocked] = useState("");

  useEffect(() => {
    void myAccess().then(setAccess);
  }, []);

  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // One clock for the whole exam: it starts at the intro and never pauses. It
  // stops once the report is on screen, so the number left is what the student
  // actually finished with.
  useEffect(() => {
    if (stage === "report" && running) setRunning(false);
  }, [stage, running]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          setRunning(false);
          setStage("report");
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  async function start() {
    setLocked("");
    const gate = await consume("fullExam");
    if (!gate.allowed) {
      setLocked(reasonAr(gate.reason));
      return;
    }
    setLesenAnswers({});
    setHoerenAnswers({});
    setPlays({});
    setEssay("");
    setResults([]);
    setRemaining(plan.totalMinutes * 60);
    setRunning(true);
    setStage("lesen");
  }

  function scoreLesen() {
    const items = lesen.questions;
    const correct = items.filter((item) => lesenAnswers[item.id] === item.correctIndex).length;
    const points = Math.round((correct / items.length) * 100);
    setResults((list) => [
      ...list,
      {
        key: "lesen",
        points,
        detail: `${correct} من ${items.length} صح`,
        note: items.length !== 30 ? `الورقة الرسمية ٣٠ سؤال؛ دي ${items.length} أسئلة تدريب` : undefined,
      },
    ]);
  }

  function scoreHoeren() {
    const items = hoerenTexts.flatMap((text) => text.items);
    const correct = items.filter((item) => hoerenAnswers[item.id] === item.correctIndex).length;
    const points = Math.round((correct / items.length) * 100);
    setResults((list) => [
      ...list,
      {
        key: "hoeren",
        points,
        detail: `${correct} من ${items.length} صح`,
        note: `سمعت ${hoerenTexts.length} نصوص من ${listeningTotal(level, model)}؛ الورقة الرسمية ٣٠ سؤال`,
      },
    ]);
  }

  async function scoreSchreiben() {
    if (!schreibenTask) {
      setResults((list) => [...list, { key: "schreiben", points: null, detail: "مفيش مهمة متاحة" }]);
      setStage("sprechen");
      return;
    }
    if (essay.trim().split(/\s+/).length < 30) {
      setResults((list) => [
        ...list,
        { key: "schreiben", points: null, detail: "مفيش نص كافي للتصحيح", note: "أقل من ٣٠ كلمة" },
      ]);
      setStage("sprechen");
      return;
    }
    setBusy("بصحح الكتابة…");
    try {
      const response = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(await authHeader()) },
        body: JSON.stringify({
          level,
          taskPrompt: schreibenTask.task_de,
          studentText: essay,
          minWords: schreibenTask.minWords,
        }),
      });
      const data = (await response.json()) as { total_score?: number; error?: string };
      if (!response.ok || typeof data.total_score !== "number") {
        throw new Error(data.error ?? "التصحيح مش شغال دلوقتي");
      }
      setResults((list) => [
        ...list,
        { key: "schreiben", points: data.total_score as number, detail: "تصحيح بالذكاء الاصطناعي على معايير جوته" },
      ]);
      saveResult({
        kind: "full-exam-schreiben",
        section: "schreiben",
        level,
        score: data.total_score as number,
        maxScore: 100,
        detail: { task: schreibenTask.id },
      });
    } catch (error) {
      setResults((list) => [
        ...list,
        {
          key: "schreiben",
          points: null,
          detail: "التصحيح فشل",
          note: error instanceof Error ? error.message : undefined,
        },
      ]);
    } finally {
      setBusy("");
      setStage("sprechen");
    }
  }

  async function startRecording() {
    setSpeakingNote("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "";
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      chunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(chunksRef.current, { type: chunksRef.current[0]?.type || "audio/webm" });
        await submitSpeaking(blob);
      };
      recorderRef.current = recorder;
      recorder.start();
      setSpeaking(true);
    } catch {
      setSpeakingNote("مش قادر أوصل للمايك في المتصفح ده. سجّل من تليفونك.");
    }
  }

  function stopRecording() {
    recorderRef.current?.stop();
    setSpeaking(false);
  }

  async function submitSpeaking(blob: Blob) {
    setBusy("بصحح المحادثة…");
    try {
      const wav = await toWav(blob);
      const form = new FormData();
      form.append("audio", wav, "sprechen.wav");
      form.append("level", level);
      form.append(
        "taskPrompt",
        `Halten Sie einen kurzen Vortrag (ca. 4 Minuten) und beantworten Sie Rückfragen. Thema: Alltag und Beruf.`,
      );
      const response = await fetch("/api/sprechen", { method: "POST", body: form });
      const data = (await response.json()) as { total_score?: number; error?: string };
      if (!response.ok || typeof data.total_score !== "number") {
        throw new Error(data.error ?? "تصحيح المحادثة مش شغال دلوقتي");
      }
      setResults((list) => [
        ...list,
        { key: "sprechen", points: data.total_score as number, detail: "تصحيح تسجيلك على معايير جوته" },
      ]);
    } catch (error) {
      setResults((list) => [
        ...list,
        {
          key: "sprechen",
          points: null,
          detail: "مفيش تسجيل اتصحح",
          note: error instanceof Error ? error.message : undefined,
        },
      ]);
    } finally {
      setBusy("");
      setStage("report");
    }
  }

  function skipSpeaking() {
    setResults((list) => [
      ...list,
      { key: "sprechen", points: null, detail: "عدّيت المحادثة", note: "من غير تسجيل" },
    ]);
    setStage("report");
  }

  const attempted = results.filter((result) => typeof result.points === "number");
  const average = attempted.length
    ? Math.round(attempted.reduce((sum, result) => sum + (result.points ?? 0), 0) / attempted.length)
    : null;

  return (
    <main dir="rtl" className="mx-auto max-w-4xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900">امتحان كامل بالوقت</h1>
        {running && (
          <span className="rounded-full bg-slate-900 px-4 py-1.5 font-mono text-sm text-white" dir="ltr">
            {fmt(remaining)}
          </span>
        )}
      </div>

      {stage === "intro" && (
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap gap-2">
            {(["1", "2"] as const).map((option) => (
              <button
                key={option}
                onClick={() => setModel(option)}
                className={`rounded-xl border px-4 py-2 text-sm font-semibold ${
                  model === option
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 text-slate-700"
                }`}
              >
                {MODEL_LABEL_AR[option]}
              </button>
            ))}
          </div>
          <div className="mt-2 flex gap-2">
            {(["B1", "B2"] as const).map((option) => (
              <button
                key={option}
                onClick={() => setLevel(option)}
                className={`rounded-xl border px-4 py-2 text-sm font-semibold ${
                  level === option ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 text-slate-700"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          <ol className="mt-4 space-y-2 text-sm text-slate-700">
            {plan.modules.map((module, index) => (
              <li key={module.key} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                <span>
                  {index + 1}. {module.titleAr} <span dir="ltr" className="text-slate-500">({module.titleDe})</span>
                </span>
                <span className="font-mono text-slate-600">{module.minutes} د</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-slate-600">
            الوقت كله متواصل ومش بيوقف: {plan.totalMinutes} دقيقة. القراءة والاستماع بيتصححوا أوتوماتيك، والكتابة
            والمحادثة بيتصححوا بالذكاء الاصطناعي على معايير جوته. النجاح في كل جزء لوحده من ٦٠ من ١٠٠.
          </p>
          <p className="mt-2 text-xs text-slate-500">{plan.source}</p>
          {access && access.plan === "free" && (
            <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
              الامتحان الكامل للمشتركين. من غير اشتراك تقدر تتدرب على كل جزء لوحده من صفحات القراءة والاستماع
              والكتابة.
            </p>
          )}
          {locked && (
            <p className="mt-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-900">
              {locked}{" "}
              <Link href="/preise" className="underline">
                شوف الباقات
              </Link>
            </p>
          )}
          <button
            onClick={() => void start()}
            className="mt-5 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
          >
            ابدأ الامتحان
          </button>
        </section>
      )}

      {stage === "lesen" && (
        <section className="mt-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">1. القراءة — Lesen</h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-600">{lesen.instruction_ar}</p>
            <TapWords text={lesen.passage} className="mt-3 rounded-xl bg-slate-50 p-4 text-sm leading-7 text-slate-800" />
          </div>
          {lesen.questions.map((question) => (
            <div key={question.id} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p dir="ltr" className="text-right font-medium text-slate-800">
                {question.text}
              </p>
              <div className="mt-2 space-y-2">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => setLesenAnswers((prev) => ({ ...prev, [question.id]: index }))}
                    className={`block w-full rounded-lg border px-3 py-2 text-right text-sm ${
                      lesenAnswers[question.id] === index
                        ? "border-blue-500 bg-blue-50"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <span dir="ltr">{option}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
          <button
            onClick={() => {
              scoreLesen();
              setStage("hoeren");
            }}
            className="w-full rounded-xl bg-slate-900 py-3 font-semibold text-white"
          >
            خلصت القراءة — التالي: الاستماع
          </button>
        </section>
      )}

      {stage === "hoeren" && (
        <section className="mt-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">2. الاستماع — Hören</h2>
          <p className="text-sm text-slate-600">
            كل نص بيتشغّل مرتين بالكتير، زي الامتحان. {hoerenTexts.length} نصوص في الامتحان ده.
          </p>
          {hoerenTexts.map((text) => {
            const used = plays[text.id] ?? 0;
            return (
              <div key={text.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p dir="ltr" className="text-right font-semibold text-slate-800">
                    {text.title}
                  </p>
                  <button
                    onClick={() => {
                      const audio = audioRefs.current[text.id];
                      if (!audio || used >= 2) return;
                      audio.currentTime = 0;
                      void audio.play();
                      setPlays((prev) => ({ ...prev, [text.id]: (prev[text.id] ?? 0) + 1 }));
                    }}
                    disabled={used >= 2}
                    className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white disabled:bg-slate-300"
                  >
                    شغّل ({used}/2)
                  </button>
                  <audio
                    ref={(element) => {
                      audioRefs.current[text.id] = element;
                    }}
                    src={text.audioSrc}
                    preload="none"
                    className="hidden"
                  />
                </div>
                {text.items.map((item) => (
                  <div key={item.id} className="mt-3">
                    <p dir="ltr" className="text-right text-sm font-medium text-slate-800">
                      {item.question}
                    </p>
                    <div className="mt-1 space-y-1">
                      {item.options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => setHoerenAnswers((prev) => ({ ...prev, [item.id]: index }))}
                          className={`block w-full rounded-lg border px-3 py-1.5 text-right text-sm ${
                            hoerenAnswers[item.id] === index
                              ? "border-blue-500 bg-blue-50"
                              : "border-slate-200 hover:bg-slate-50"
                          }`}
                        >
                          <span dir="ltr">{option}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
          <button
            onClick={() => {
              scoreHoeren();
              setStage("schreiben");
            }}
            className="w-full rounded-xl bg-slate-900 py-3 font-semibold text-white"
          >
            خلصت الاستماع — التالي: الكتابة
          </button>
        </section>
      )}

      {stage === "schreiben" && (
        <section className="mt-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">3. الكتابة — Schreiben</h2>
          {schreibenTask ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p dir="ltr" className="text-right leading-7 text-slate-800">
                {schreibenTask.task_de}
              </p>
              <ul className="mt-3 list-disc pr-5 text-sm text-slate-600">
                {schreibenTask.points_ar.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-slate-500">مطلوب {schreibenTask.minWords} كلمة على الأقل.</p>
              <textarea
                dir="ltr"
                rows={12}
                value={essay}
                onChange={(event) => setEssay(event.target.value)}
                className="mt-3 w-full rounded-xl border border-slate-300 p-3 text-sm"
                placeholder="Schreiben Sie hier …"
              />
              <p className="mt-1 text-xs text-slate-500">
                {essay.trim() ? essay.trim().split(/\s+/).length : 0} كلمة
              </p>
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-slate-300 p-4 text-slate-600">
              مفيش مهمة كتابة للمستوى ده.
            </p>
          )}
          <button
            onClick={() => void scoreSchreiben()}
            disabled={Boolean(busy)}
            className="w-full rounded-xl bg-slate-900 py-3 font-semibold text-white disabled:opacity-60"
          >
            {busy || "خلصت الكتابة — التالي: المحادثة"}
          </button>
        </section>
      )}

      {stage === "sprechen" && (
        <section className="mt-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">4. المحادثة — Sprechen</h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-700">
              اتكلم حوالي دقيقتين بالألماني عن نفسك ويومك ودراستك للغة، وبعدها اسجّل. التصحيح على معايير جوته
              (إتمام المهمة، النطق، المفردات، التراكيب).
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {!speaking ? (
                <button
                  onClick={() => void startRecording()}
                  disabled={Boolean(busy)}
                  className="rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white disabled:opacity-60"
                >
                  ابدأ التسجيل
                </button>
              ) : (
                <button
                  onClick={stopRecording}
                  className="rounded-xl bg-rose-600 px-4 py-2 font-semibold text-white"
                >
                  وقّف وابعت
                </button>
              )}
              <button onClick={skipSpeaking} className="rounded-xl border border-slate-300 px-4 py-2 text-slate-700">
                عدّي المحادثة
              </button>
            </div>
            {busy && <p className="mt-3 text-sm text-slate-600">{busy}</p>}
            {speakingNote && <p className="mt-3 text-sm text-rose-700">{speakingNote}</p>}
          </div>
        </section>
      )}

      {stage === "report" && (
        <section className="mt-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">تقرير الامتحان</h2>
          <p className="text-sm text-slate-600">
            {MODEL_LABEL_AR[model]} — مستوى {level}
            {` · ${readingPartsCount(level, model)} أجزاء قراءة في النموذج ده`}
          </p>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-3 text-right">الجزء</th>
                  <th className="p-3 text-right">النقاط</th>
                  <th className="p-3 text-right">النتيجة</th>
                </tr>
              </thead>
              <tbody>
                {plan.modules.map((module) => {
                  const result = results.find((item) => item.key === module.key);
                  const points = result?.points ?? null;
                  return (
                    <tr key={module.key} className="border-t border-slate-100">
                      <td className="p-3">
                        {module.titleAr}{" "}
                        <span dir="ltr" className="text-xs text-slate-500">
                          ({module.titleDe})
                        </span>
                      </td>
                      <td className="p-3 font-mono">{points === null ? "—" : `${points}/100`}</td>
                      <td className="p-3">
                        {points === null ? (
                          <span className="text-slate-500">مش متصحح</span>
                        ) : points >= PASS_MARK ? (
                          <span className="font-semibold text-emerald-700">ناجح</span>
                        ) : (
                          <span className="font-semibold text-rose-700">محتاج شغل</span>
                        )}
                        {result?.detail && <span className="block text-xs text-slate-500">{result.detail}</span>}
                        {result?.note && <span className="block text-xs text-amber-700">{result.note}</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
            <p>
              المتوسط: <span className="font-mono">{average === null ? "—" : `${average}/100`}</span> — حد النجاح
              الرسمي ٦٠ من ١٠٠ في كل جزء على حدة.
            </p>
            <p className="mt-2 text-xs text-slate-500">
              دي نسبة الإجابات الصح في الأوراق اللي عندنا، مش نقاط جوته الرسمية: الورقة الرسمية فيها ٣٠ سؤال في
              القراءة و٣٠ في الاستماع، وإحنا بنستخدم اللي متاح على المنصة. النتيجة تقدير تدريب، مش درجة رسمية.
            </p>
            <p className="mt-2 text-xs text-slate-500">{plan.source}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button onClick={start} className="rounded-xl bg-slate-900 px-4 py-2 font-semibold text-white">
              امتحان جديد
            </button>
            <Link href="/fortschritt" className="rounded-xl border border-slate-300 px-4 py-2 text-slate-700">
              شوف تقدمك
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
