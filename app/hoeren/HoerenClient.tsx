"use client";

import MobileMenu from "@/app/components/MobileMenu";
import LimitNote from "@/app/components/LimitNote";
import { consumeLimit } from "@/lib/limits";
import { reportPlanActivity } from "@/lib/plan-activity";
import { gradeFor, pointsFromItems } from "@/lib/goethe";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { saveResult } from "@/lib/results";

export interface PublicHoerenItem {
  id: string;
  question: string;
  options: string[];
}

export interface PublicHoerenText {
  id: string;
  level: "A1" | "A2" | "B1" | "B2";
  part: number;
  title: string;
  audioSrc: string;
  audioPending?: boolean;
  transcript_de: string;
  items: PublicHoerenItem[];
}

type KeyEntry = { correctIndex: number; why: string };

function textsForLevel(all: PublicHoerenText[], level: "A1" | "A2" | "B1" | "B2"): PublicHoerenText[] {
  return all
    .filter((text) => text.level === level)
    .map((text, index) => ({ text, index }))
    .sort((a, b) => a.text.part - b.text.part || a.index - b.index)
    .map((entry) => entry.text);
}
import { SectionChip } from "@/app/components/Section";
import TapWords from "@/app/components/TapWords";
import { recordWrong } from "@/lib/fehlerheft";
import { AUDIO_RATE } from "@/lib/speed";

const MAX_PLAYS = 2;

export default function HoerenClient({ texts: allTexts }: { texts: PublicHoerenText[] }) {
  const [level, setLevel] = useState<"A1" | "A2" | "B1" | "B2">("B1");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  // One question per screen, per text: the part no longer turns into a wall of
  // questions the learner has to scroll through.
  const [qIndex, setQIndex] = useState<Record<string, number>>({});
  // One text open at a time: the part stays short instead of listing every
  // text and every question on one endless page.
  const [openTextId, setOpenTextId] = useState<string | null>(null);
  const [openPart, setOpenPart] = useState<number | null>(null);
  // Each Teil is corrected on its own: the student checks one text, sees the
  // answer and the transcript, and the other texts stay open.
  const [submittedParts, setSubmittedParts] = useState<Record<string, boolean>>({});
  const [confirmPart, setConfirmPart] = useState<string | null>(null);
  const [sendingPart, setSendingPart] = useState<string | null>(null);
  const [key, setKey] = useState<Record<string, KeyEntry>>({});
  const [error, setError] = useState<string | null>(null);
  const [plays, setPlays] = useState<Record<string, number>>({});
  const [missing, setMissing] = useState<Record<string, boolean>>({});
  const [voicePlays, setVoicePlays] = useState<Record<string, number>>({});
  const [germanVoice, setGermanVoice] = useState<"unknown" | "ok" | "none">("unknown");
  const [limitNote, setLimitNote] = useState("");
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setGermanVoice("none");
      return;
    }
    const synth = window.speechSynthesis;
    const check = () => {
      const voices = synth.getVoices();
      // An empty list means the browser has not loaded them yet, not that the
      // device has no German voice, so only an empty German subset of a
      // non-empty list counts as "none".
      if (voices.length === 0) return;
      setGermanVoice(voices.some((voice) => voice.lang.toLowerCase().startsWith("de")) ? "ok" : "none");
    };
    check();
    synth.addEventListener("voiceschanged", check);
    return () => {
      synth.removeEventListener("voiceschanged", check);
      synth.cancel();
    };
  }, []);

  const answered = Object.keys(answers).length;
  const texts = textsForLevel(allTexts, level);
  const b2Parts = Array.from(new Set(textsForLevel(allTexts, "B2").map((text) => text.part))).sort((a, b) => a - b);
  const items = texts.flatMap((text) => text.items);
  async function submitPart(text: PublicHoerenText) {
    if (submittedParts[text.id] || sendingPart) return;
    const unanswered = text.items.filter((item) => answers[item.id] === undefined).length;
    // A part is only corrected once, so an empty question is worth a second look.
    if (unanswered > 0 && confirmPart !== text.id) {
      setConfirmPart(text.id);
      return;
    }
    setConfirmPart(null);
    setSendingPart(text.id);
    setError(null);
    // Every question of the part goes out, an empty one included: a blank is
    // wrong in the exam, and the student asked to see the correction anyway.
    const payload = text.items.map((item) => ({ id: item.id, choice: answers[item.id] ?? -1 }));
    try {
      const response = await fetch("/api/pruefen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "hoeren", answers: payload }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.key) {
        setError(data?.error || "مش عارفين نصحح دلوقتي. جرّب تاني.");
        setSendingPart(null);
        return;
      }
      const received = data.key as Record<string, KeyEntry>;
      setKey((prev) => ({ ...prev, ...received }));
      setSubmittedParts((prev) => ({ ...prev, [text.id]: true }));
      setSendingPart(null);
      text.items.forEach((item) => {
        const chosen = answers[item.id];
        const found = received[item.id];
        if (chosen === undefined || !found || chosen === found.correctIndex) return;
        recordWrong({
          skill: "hoeren",
          level,
          question: item.question,
          options: item.options,
          chosen,
          correct: found.correctIndex,
          why: found.why,
          source: `تدريب الاستماع — ${level}`,
        });
      });

      // The section score is saved once the last part is corrected: a half-done
      // section is not a section result.
      const doneIds = { ...submittedParts, [text.id]: true };
      const doneTexts = texts.filter((entry) => doneIds[entry.id]);
      if (doneTexts.length === texts.length) {
        const doneItems = doneTexts.flatMap((entry) => entry.items);
        const merged = { ...key, ...received };
        const right = doneItems.filter(
          (item) => merged[item.id] && answers[item.id] === merged[item.id].correctIndex,
        ).length;
        saveResult({
          kind: "hoeren",
          section: "hoeren",
          level,
          score: right,
          maxScore: doneItems.length,
          detail: {
            wrong: doneItems
              .filter((item) => merged[item.id] && answers[item.id] !== merged[item.id].correctIndex)
              .map((item) => ({
                id: item.id,
                chosen: answers[item.id] ?? null,
                correct: merged[item.id].correctIndex,
              })),
          },
        });
      }
    } catch {
      setError("مفيش اتصال. اتأكد من النت وجرّب تاني.");
      setSendingPart(null);
    }
  }

  const total = items.length;
  const submittedTexts = texts.filter((text) => submittedParts[text.id]);
  const submittedItems = submittedTexts.flatMap((text) => text.items);
  const correctCount = submittedItems.filter(
    (item) => key[item.id] && answers[item.id] === key[item.id].correctIndex,
  ).length;
  const scorePct = submittedItems.length > 0 ? Math.round((correctCount / submittedItems.length) * 100) : 0;
  const unansweredInPart = (text: PublicHoerenText) =>
    text.items.filter((item) => answers[item.id] === undefined).length;
  const answeredInPart = (text: PublicHoerenText) =>
    text.items.filter((item) => answers[item.id] !== undefined).length;

  async function play(textId: string) {
    const audio = audioRefs.current[textId];
    if (!audio) return;

    const used = plays[textId] ?? 0;
    if (used >= MAX_PLAYS) return;

    // The first play of a text is what counts against the daily allowance.
    if (used === 0) {
      const gate = await consumeLimit("hoeren");
      if (!gate.allowed) {
        setLimitNote(gate.message ?? "");
        return;
      }
      setLimitNote("");
    }

    setPlays((prev) => ({ ...prev, [textId]: (prev[textId] ?? 0) + 1 }));
    audio.currentTime = 0;
    audio.playbackRate = AUDIO_RATE;
    void audio.play().catch(() => setMissing((prev) => ({ ...prev, [textId]: true })));
  }

  // Texts whose recording is not uploaded yet are read by the device's own
  // German voice, so the section still works as a listening exercise: the
  // transcript stays hidden until the answers are submitted.
  function speak(text: PublicHoerenText, rate: number) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const used = voicePlays[text.id] ?? 0;
    if (used >= MAX_PLAYS) return;
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text.transcript_de);
    utterance.lang = "de-DE";
    utterance.rate = rate;
    // A browser that hands back a voice object it then refuses to accept must
    // not cost the student one of the two plays, so the play is counted only
    // once the utterance is actually queued.
    try {
      const german = synth.getVoices().find((voice) => voice.lang.toLowerCase().startsWith("de"));
      // A browser that hands back a voice object it then refuses to accept still
      // gets to speak, just with its default voice.
      if (german) utterance.voice = german;
    } catch {
      /* keep the default voice */
    }
    try {
      synth.cancel();
      synth.speak(utterance);
    } catch {
      return;
    }
    setVoicePlays((prev) => ({ ...prev, [text.id]: (prev[text.id] ?? 0) + 1 }));
  }

  function reset() {
    setAnswers({});
    setSubmittedParts({});
    setConfirmPart(null);
    setSendingPart(null);
    setPlays({});
    setVoicePlays({});
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    Object.values(audioRefs.current).forEach((audio) => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    });
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="font-bold text-blue-600 text-lg shrink-0">PrüfFit</Link>
            <SectionChip section="hoeren" />
          </div>
          <div className="hidden min-[1025px]:flex flex-wrap items-center gap-x-4 gap-y-2 min-w-0 pb-2 text-xs [&_a]:text-xs sm:flex-nowrap sm:overflow-x-auto sm:whitespace-nowrap sm:pb-0 sm:text-xs sm:[&_a]:text-xs">
            <Link href="/grader" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              مصحح Schreiben
            </Link>
            <Link href="/lesen" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              محاكي القراءة
            </Link>
            <Link href="/sprechen" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              محاكي المحادثة
            </Link>
            <Link href="/fortschritt" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-blue-600">
              تقدمي
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 mt-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {(["A1", "A2", "B1", "B2"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setLevel(option);
                      reset();
                    }}
                    className={`text-xs font-bold min-h-11 min-h-11 px-4 py-2 rounded-md border transition ${
                      level === option
                        ? "bg-violet-600 border-violet-600 text-white"
                        : "bg-white border-slate-300 text-slate-600 hover:border-violet-300"
                    }`}
                  >
                    {option}
                  </button>
                ))}
                <span className="text-xs text-slate-400">
                  {level === "B1"
                    ? "نمط Goethe B1 – Hören Teil 1"
                    : level === "B2"
                      ? `تدريب استماع B2 — أجزاء ${b2Parts.join(" و")}`
                      : `نمط Goethe ${level} – Hören`}
                </span>
              </div>
              <h1 className="text-lg font-bold">
                {level === "B1" ? "نصوص B1 — كل نص تسمعه مرتين" : `${texts.length} نصوص ${level}، كل نص تسمعه مرتين`}
              </h1>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                كل نص معاه سؤالين. استخدم زر التشغيل مرتين بس زي الامتحان، وبعد ما تجاوب أسئلة النص دوس «صحّح إجاباتك» بتاعه عشان تشوف الصح والغلط والشرح ونص الاستماع — وباقي النصوص تفضل مفتوحة زي ما هي.
              </p>
              {level !== "B1" && (
                <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2 mt-2 leading-relaxed">
                  النصوص دي من تأليفنا على نمط امتحان {level}، مش تسجيلات جوته الرسمية. النصوص اللي تسجيلها لسه مش مرفوع بنقراها بصوت الجهاز الألماني، والنص بيفضل مخفي لحد ما تعتمد إجاباتك.
                </p>
              )}
            </div>
            <div className="text-sm text-slate-500">
              اتجاوبت {answered} من {total}
            </div>
          </div>
        </div>

        {submittedTexts.length > 0 && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 mb-6 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs text-slate-500 block">
                نتيجتك في {submittedTexts.length} من {texts.length} نص اتصححوا
              </span>
              <span dir="ltr" className="text-2xl font-extrabold">
                {correctCount} / {submittedItems.length}
                {submittedItems.length >= 5 ? ` (${scorePct}%)` : ""}
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                بالنظام الرسمي: <bdi dir="ltr">{pointsFromItems(correctCount, submittedItems.length)}</bdi> من{" "}
                <bdi dir="ltr">100</bdi> — التقدير <bdi dir="ltr">{gradeFor(scorePct).de}</bdi>
              </span>
              {submittedTexts.length < texts.length && (
                <span className="mt-1 block text-xs text-slate-500">
                  فاضل {texts.length - submittedTexts.length} نص لسه ما اتصححش.
                </span>
              )}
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

        {/* The bank holds over a hundred texts; they are split by part so the
            list stays readable, and each part is a compact row per text. */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="w-12 text-xs font-semibold text-slate-500">الجزء</span>
          {[...new Set(texts.map((item) => item.part))]
            .sort((a, b) => a - b)
            .map((part) => {
              const active = (openPart ?? texts[0]?.part) === part;
              const count = texts.filter((item) => item.part === part).length;
              return (
                <button
                  key={part}
                  type="button"
                  onClick={() => {
                    setOpenPart(part);
                    setOpenTextId(null);
                  }}
                  className={`min-h-11 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                    active
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {part > 0 ? `Teil ${part}` : "تدريب"} ({count})
                </button>
              );
            })}
        </div>

        <div className="space-y-6">
          {texts
            .filter((item) => item.part === (openPart ?? texts[0]?.part))
            .map((text) => {
            const done = Boolean(submittedParts[text.id]);
            const used = plays[text.id] ?? 0;
            const isMissing = missing[text.id] || Boolean(text.audioPending);
            const voiceUsed = voicePlays[text.id] ?? 0;
            const open = openTextId === text.id;
            if (!open) {
              return (
                <section key={text.id} className="rounded-2xl border border-slate-200 bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenTextId(text.id)}
                    className="flex w-full items-center justify-between gap-3 p-4 text-right"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-slate-800" dir="ltr">
                        {text.part > 0 ? `Teil ${text.part} · ` : ""}
                        {text.title}
                      </span>
                      <span className="mt-1 block text-xs text-slate-500">
                        {done
                          ? "خلص — شوف النتيجة"
                          : `جاوبت ${answeredInPart(text)} من ${text.items.length}`}
                      </span>
                    </span>
                    <span className="shrink-0 rounded-lg border border-blue-200 px-3 py-2 text-xs font-bold text-blue-700">
                      افتح
                    </span>
                  </button>
                </section>
              );
            }
            return (
              <section key={text.id} className="bg-white p-6 rounded-2xl border border-slate-200">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-slate-500">النص المفتوح</span>
                  <button
                    type="button"
                    onClick={() => setOpenTextId(null)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700"
                  >
                    اقفل النص
                  </button>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <h2 dir="ltr" className="font-bold text-sm text-slate-800">
                    {text.part > 0 && (
                      <span className="inline-block text-xs font-bold bg-slate-100 text-slate-500 px-2 py-2 rounded mr-2 align-middle">
                        Teil {text.part}
                      </span>
                    )}
                    {text.title}
                  </h2>
                  <div className="flex items-center gap-2">
                    <audio
                      ref={(element) => {
                        audioRefs.current[text.id] = element;
                      }}
                      src={text.audioSrc}
                      preload="none"
                      onError={() => setMissing((prev) => ({ ...prev, [text.id]: true }))}
                      onEnded={() => reportPlanActivity(`hoeren:${text.id}`)}
                      className="hidden"
                    />
                    {isMissing ? (
                      germanVoice === "none" ? (
                        <span className="text-xs text-slate-500">جهازك مفيهوش صوت ألماني</span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => speak(text, 1)}
                            disabled={voiceUsed >= MAX_PLAYS}
                            className="min-h-11 min-h-11 px-4 py-2 rounded-xl text-xs font-semibold border transition bg-violet-600 text-white border-violet-600 disabled:bg-slate-200 disabled:text-slate-500 disabled:border-slate-200"
                          >
                            اسمع النص
                          </button>
                          <span dir="ltr" className="text-xs text-slate-500">{voiceUsed}/{MAX_PLAYS}</span>
                        </div>
                      )
                    ) : (
                      <button
                        type="button"
                        onClick={() => void play(text.id)}
                        disabled={used >= MAX_PLAYS}
                        className="min-h-11 min-h-11 px-4 py-2 rounded-xl text-sm font-semibold border transition bg-blue-600 text-white border-blue-600 disabled:bg-slate-200 disabled:text-slate-500 disabled:border-slate-200"
                      >
                        {`شغّل التسجيل (${used}/${MAX_PLAYS})`}
                      </button>
                    )}
                  </div>
                </div>

                {isMissing && (
                  <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4 leading-relaxed">
                    {germanVoice === "none"
                      ? "جهازك مفيهوش صوت ألماني — اقرا النص دلوقتي، والصوت هيتظبط على جهاز تاني."
                      : "تسجيل النص ده لسه مش مرفوع على الموقع، فبنقراهولك بصوت الجهاز الألماني بسرعة ثابتة، بحد أقصى مرتين زي الامتحان. الصوت ده مش تسجيل جوته، والنص مش بيظهر غير بعد ما تعتمد إجاباتك."}
                  </p>
                )}

                {limitNote ? <LimitNote text={limitNote} /> : null}
                <div className="space-y-4">
                  {(() => {
                    const total = text.items.length;
                    const shown = Math.min(qIndex[text.id] ?? 0, total - 1);
                    const item = text.items[shown];
                    const selected = answers[item.id];
                    return (
                      <div key={item.id}>
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <span className="text-xs font-bold text-slate-500">
                            سؤال {shown + 1} من {total}
                          </span>
                          <span className="text-xs text-slate-400">
                            جاوبت {text.items.filter((q) => answers[q.id] !== undefined).length} من {total}
                          </span>
                        </div>
                        <div className="mb-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-blue-600 transition-all"
                            style={{
                              width: `${Math.round(
                                (text.items.filter((q) => answers[q.id] !== undefined).length / total) * 100,
                              )}%`,
                            }}
                          />
                        </div>
                        <p dir="ltr" className="mb-3 text-[18px] font-semibold leading-8 text-slate-900">
                          {item.question}
                        </p>
                        <div className="space-y-2">
                          {item.options.map((option, index) => {
                            const isSelected = selected === index;
                            const isCorrect = key[item.id]?.correctIndex === index;
                            let style = "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100";
                            if (!done && isSelected) style = "bg-blue-50 border-blue-600 text-blue-800 font-semibold";
                            else if (done) {
                              if (isCorrect) style = "bg-emerald-50 border-emerald-700 text-emerald-800 font-semibold";
                              else if (isSelected) style = "bg-red-50 border-red-500 text-red-700";
                            }

                            return (
                              <button
                                key={index}
                                type="button"
                                disabled={done}
                                onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: index }))}
                                className={`w-full text-right min-h-14 rounded-xl border-2 px-4 py-3 text-base transition ${style}`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                        {done && (
                          <div className="mt-2 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                            <strong>الشرح:</strong> {key[item.id]?.why ?? "الشرح بيتحمّل بعد الاعتماد."}
                          </div>
                        )}

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              setQIndex((prev) => ({ ...prev, [text.id]: Math.max(0, shown - 1) }))
                            }
                            disabled={shown === 0}
                            className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-bold text-slate-800 hover:bg-slate-50 disabled:border-slate-200 disabled:text-slate-400"
                          >
                            السابق
                          </button>
                          {shown < total - 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                setQIndex((prev) => ({ ...prev, [text.id]: Math.min(total - 1, shown + 1) }))
                              }
                              className="min-h-12 flex-1 rounded-xl bg-blue-600 px-4 text-sm font-bold text-white hover:bg-blue-700"
                            >
                              التالي
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {!done && (
                  <div className="mt-4">
                    {answeredInPart(text) === 0 ? (
                      <p className="text-xs text-slate-500">
                        جاوب سؤال واحد على الأقل في النص ده عشان تصححه.
                      </p>
                    ) : (
                      <button
                        type="button"
                        onClick={() => void submitPart(text)}
                        disabled={sendingPart === text.id}
                        className="w-full min-h-12 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
                      >
                        {sendingPart === text.id
                          ? "بنصحح النص ده…"
                          : `صحّح إجاباتك (${answeredInPart(text)}/${text.items.length})`}
                      </button>
                    )}
                    {confirmPart === text.id && (
                      <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-6 text-amber-900">
                        فاضل {unansweredInPart(text)} من غير إجابة، وهيتحسبوا غلط. تصحح برضه؟
                        <div className="mt-2 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => void submitPart(text)}
                            className="min-h-11 rounded-lg bg-amber-600 px-4 text-xs font-semibold text-white"
                          >
                            أيوه، صحّح
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmPart(null)}
                            className="min-h-11 rounded-lg border border-amber-300 bg-white px-4 text-xs font-semibold text-amber-900"
                          >
                            رجّعني أجاوب
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {done && (
                  <div className="mt-4">
                    <h3 className="text-xs font-bold text-slate-500 mb-2">النص اللي اتسمع:</h3>
                    <TapWords
                      text={text.transcript_de}
                      className="text-sm leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-4"
                    />
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {error && <p className="mt-4 text-xs text-red-600">{error}</p>}
      </div>
    </main>
  );
}
