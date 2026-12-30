"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import FrageTitel from "@/app/components/FrageTitel";
import Link from "next/link";

import type { ReadingPart } from "@/lib/lesen-data";
import type { HoerenText } from "@/lib/hoeren-data";
import type { SchreibenTask } from "@/lib/schreiben-data";
import type { ModelId } from "@/lib/exam-papers";
import { EXIT_LIMIT, enterFullscreen, summarise, useProctor } from "@/app/components/ExamGuard";
import {
  MODEL_LABEL_AR,
  MODULE_MINUTES,
  SCHREIBEN_PART_MINUTES,
  speakingParts,
  SPRECHEN_PART_MINUTES,
} from "@/lib/exam-plan";
import { EXAM_PLANS, PASS_MARK, type ExamLevel, type ExamModule } from "@/lib/full-exam";
import { saveResult } from "@/lib/results";
import { recordWrong } from "@/lib/fehlerheft";
import { consume, myAccess, reasonAr, type Access } from "@/lib/access";
import { PcmRecorder } from "@/lib/recorder";
import { micErrorMessage } from "@/lib/mic";

// A grading call that never comes back must not trap a student mid-exam: every
// request gets a deadline, and the caller shows the failure and moves on.
async function fetchWithDeadline(input: string, init: RequestInit, ms: number): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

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

// What the official paper carries, per level: writing tasks and speaking parts
// (Goethe Modellsatz A1, A2, B1, B2 — Kandidatenblätter).
const OFFIZIELL: Record<ExamLevel, { schreiben: number; sprechen: number }> = {
  A1: { schreiben: 2, sprechen: 3 },
  A2: { schreiben: 2, sprechen: 3 },
  B1: { schreiben: 3, sprechen: 3 },
  B2: { schreiben: 2, sprechen: 2 },
};

// A student who closes the tab or loses signal must not lose the exam: the
// answers, the current part and the moment the clock runs out are kept in the
// browser, and coming back resumes the same sitting.
const SESSION_KEY = "pruffit-exam-session";

interface SavedSession {
  level: ExamLevel;
  model: ModelId;
  stage: Stage;
  lesenIdx: number;
  hoerenIdx: number;
  schreibenIdx: number;
  sprechenIdx: number;
  lesenAnswers: Record<string, number>;
  hoerenAnswers: Record<string, number>;
  essays: Record<string, string>;
  deadline: number;
}

// What the server hands over: the same papers, with every correctIndex and
// explanation_ar removed. The types keep their shape, the data does not.
export type ExamPapers = Partial<
  Record<
    string,
    {
      lesen: ReturnType<typeof import("@/lib/exam-paper").readingGroups>;
      hoeren: ReturnType<typeof import("@/lib/exam-paper").listeningGroups>;
    }
  >
>;

type KeyEntry = { correctIndex: number; why: string };

export default function FullExamClient({
  papers,
  schreiben,
}: {
  papers: ExamPapers;
  schreiben: Record<string, SchreibenTask[]>;
}) {
  const [level, setLevel] = useState<ExamLevel>("B1");
  const [model, setModel] = useState<ModelId>("1");
  const [stage, setStage] = useState<Stage>("intro");
  const [remaining, setRemaining] = useState(0);
  const [running, setRunning] = useState(false);
  const [timeUp, setTimeUp] = useState(false);

  const lesenGroups = useMemo(() => papers[`${level}-${model}`]?.lesen ?? [], [papers, level, model]);
  const [lesenIdx, setLesenIdx] = useState(0);
  const lesenGroup = lesenGroups[lesenIdx] ?? lesenGroups[0];
  const lesenItemTotal = lesenGroups.reduce((sum, group) => sum + group.itemCount, 0);

  const hoerenGroups = useMemo(() => papers[`${level}-${model}`]?.hoeren ?? [], [papers, level, model]);
  const [hoerenIdx, setHoerenIdx] = useState(0);
  const hoerenGroup = hoerenGroups[hoerenIdx] ?? hoerenGroups[0];
  const hoerenItemTotal = hoerenGroups.reduce((sum, group) => sum + group.itemCount, 0);
  const hoerenVoiceTotal = hoerenGroups.reduce(
    (sum, group) =>
      sum + group.texts.filter((text) => group.voiceOnly.includes(text.id)).reduce((n, text) => n + text.items.length, 0),
    0,
  );

  const schreibenTasks = useMemo<SchreibenTask[]>(
    () => schreiben[`${level}-${model}`] ?? [],
    [schreiben, level, model],
  );
  const [schreibenIdx, setSchreibenIdx] = useState(0);
  const schreibenTask = schreibenTasks[schreibenIdx];

  const sprechenParts = useMemo(() => speakingParts(level, model), [level, model]);
  const [sprechenIdx, setSprechenIdx] = useState(0);
  const sprechenPart = sprechenParts[sprechenIdx];
  const [sprechenScores, setSprechenScores] = useState<Record<string, number | null>>({});

  const plan = EXAM_PLANS[level];

  const [lesenAnswers, setLesenAnswers] = useState<Record<string, number>>({});
  const [hoerenAnswers, setHoerenAnswers] = useState<Record<string, number>>({});

  // Proctoring: active while a paper is open, quiet on the intro and the report.
  const proctorActive = stage !== "intro" && stage !== "report";
  const [closedByProctor, setClosedByProctor] = useState(false);
  const proctor = useProctor(proctorActive, {
    onExitLimit: (exits) => {
      // The fourth exit closes the exam on the spot: stop the clock, hand in what
      // is there, and say why on the report.
      setRunning(false);
      setClosedByProctor(true);
      setStage("report");
      if (typeof document !== "undefined" && document.fullscreenElement) void document.exitFullscreen();
      console.warn("proctor: exam closed after", exits, "fullscreen exits");
    },
  });
  const answerTimes = useRef<number[]>([]);
  const answerCountRef = useRef(0);

  // Every answer is stamped, so the report can say how fast the paper was done.
  useEffect(() => {
    const count = Object.keys(lesenAnswers).length + Object.keys(hoerenAnswers).length;
    if (count > answerCountRef.current) {
      const added = count - answerCountRef.current;
      for (let i = 0; i < added; i += 1) answerTimes.current.push(Date.now());
    }
    answerCountRef.current = count;
  }, [lesenAnswers, hoerenAnswers]);
  const [plays, setPlays] = useState<Record<string, number>>({});
  const [audioMissing, setAudioMissing] = useState<Record<string, boolean>>({});
  const [essays, setEssays] = useState<Record<string, string>>({});
  const [speaking, setSpeaking] = useState(false);
  const [speakingNote, setSpeakingNote] = useState("");
  const [results, setResults] = useState<ModuleResult[]>([]);
  const [busy, setBusy] = useState("");
  const [access, setAccess] = useState<Access | null>(null);
  const [locked, setLocked] = useState("");

  const restoredDeadline = useRef<number | null>(null);
  const lastSavedAt = useRef(0);
  const [resumed, setResumed] = useState(false);

  useEffect(() => {
    void myAccess().then(setAccess);
    try {
      const raw = window.localStorage.getItem(SESSION_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as SavedSession;
      if (!saved?.stage || saved.stage === "intro" || saved.stage === "report") return;
      if (!saved.deadline || saved.deadline < Date.now()) {
        window.localStorage.removeItem(SESSION_KEY);
        return;
      }
      setLevel(saved.level);
      setModel(saved.model);
      setLesenAnswers(saved.lesenAnswers ?? {});
      setHoerenAnswers(saved.hoerenAnswers ?? {});
      setEssays(saved.essays ?? {});
      setLesenIdx(saved.lesenIdx ?? 0);
      setHoerenIdx(saved.hoerenIdx ?? 0);
      setSchreibenIdx(saved.schreibenIdx ?? 0);
      setSprechenIdx(saved.sprechenIdx ?? 0);
      restoredDeadline.current = saved.deadline;
      setResumed(true);
      setStage(saved.stage);
    } catch {
      window.localStorage.removeItem(SESSION_KEY);
    }
  }, []);

  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});
  const recorderRef = useRef<PcmRecorder | null>(null);

  // The clock follows the paper, not the whole session: each part gets the time
  // the official exam gives it, and Hören runs as one 40-minute block because
  // the audio sets its pace.
  const clockKey =
    stage === "lesen"
      ? `lesen:${lesenIdx}`
      : stage === "hoeren"
        ? "hoeren"
        : stage === "schreiben"
          ? `schreiben:${schreibenIdx}`
          : stage === "sprechen"
            ? `sprechen:${sprechenIdx}`
            : stage;

  const partSeconds = useMemo(() => {
    if (stage === "lesen") return (lesenGroups[lesenIdx]?.minutes ?? 0) * 60;
    if (stage === "hoeren") return MODULE_MINUTES[level].hoeren * 60;
    if (stage === "schreiben") return (SCHREIBEN_PART_MINUTES[level][schreibenIdx] ?? 0) * 60;
    if (stage === "sprechen") return (SPRECHEN_PART_MINUTES[level][sprechenIdx] ?? 0) * 60;
    return 0;
  }, [stage, lesenIdx, hoerenIdx, schreibenIdx, sprechenIdx, lesenGroups, level]);

  useEffect(() => {
    if (stage === "intro" || stage === "report") {
      setRunning(false);
      return;
    }
    const deadline = restoredDeadline.current;
    if (deadline && deadline > Date.now()) {
      restoredDeadline.current = null;
      setRemaining(Math.ceil((deadline - Date.now()) / 1000));
    } else {
      restoredDeadline.current = null;
      setRemaining(partSeconds);
    }
    setTimeUp(false);
    setRunning(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clockKey]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          setRunning(false);
          setTimeUp(true);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, clockKey]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (stage === "intro" || stage === "report") {
      window.localStorage.removeItem(SESSION_KEY);
      return;
    }
    const now = Date.now();
    if (now - lastSavedAt.current < 900) return;
    lastSavedAt.current = now;
    const session: SavedSession = {
      level,
      model,
      stage,
      lesenIdx,
      hoerenIdx,
      schreibenIdx,
      sprechenIdx,
      lesenAnswers,
      hoerenAnswers,
      essays,
      deadline: now + Math.max(0, remaining) * 1000,
    };
    try {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch {
      // A full or blocked storage must never stop the exam.
    }
  }, [
    stage,
    level,
    model,
    lesenIdx,
    hoerenIdx,
    schreibenIdx,
    sprechenIdx,
    lesenAnswers,
    hoerenAnswers,
    essays,
    remaining,
  ]);

  async function start() {
    setLocked("");
    const gate = await consume("fullExam");
    if (!gate.allowed) {
      setLocked(reasonAr(gate.reason));
      return;
    }
    setLesenAnswers({});
    setLesenIdx(0);
    setHoerenAnswers({});
    setHoerenIdx(0);
    setPlays({});
    setEssays({});
    setSchreibenIdx(0);
    setSprechenIdx(0);
    setSprechenScores({});
    setResults([]);
    savedSectionsRef.current.clear();
    try {
      window.localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    setResumed(false);
    setClosedByProctor(false);
    answerTimes.current = [];
    answerCountRef.current = 0;
    proctor.reset();
    void enterFullscreen();
    setStage("lesen");
  }

  async function fetchKey(kind: "lesen" | "hoeren", answers: Record<string, number>, ids: string[]): Promise<Record<string, KeyEntry>> {
    const payload = ids
      .filter((id) => answers[id] !== undefined)
      .map((id) => ({ id, choice: answers[id] }));
    if (payload.length === 0) return {};
    try {
      const response = await fetch("/api/pruefen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, answers: payload }),
      });
      const data = await response.json().catch(() => null);
      return (data?.key as Record<string, KeyEntry>) ?? {};
    } catch {
      return {};
    }
  }

  async function scoreLesen() {
    const items = lesenGroups.flatMap((group) => group.texts.flatMap((text) => text.questions));
    const key = await fetchKey("lesen", lesenAnswers, items.map((item) => item.id));
    items.forEach((item) => {
      const chosen = lesenAnswers[item.id];
      const found = key[item.id];
      if (chosen === undefined || !found || chosen === found.correctIndex) return;
      recordWrong({
        skill: "lesen",
        level: level.toUpperCase(),
        question: item.text,
        options: item.options,
        chosen,
        correct: found.correctIndex,
        why: found.why,
        source: "امتحان كامل — القراءة",
      });
    });
    const correct = items.filter((item) => key[item.id] && lesenAnswers[item.id] === key[item.id].correctIndex).length;
    const points = Math.round((correct / items.length) * 100);
    const emptyParts = lesenGroups.filter((group) => group.itemCount === 0).map((group) => group.part);
    setResults((list) => [
      ...list,
      {
        key: "lesen",
        points,
        detail: `${correct} من ${items.length} صح`,
        note:
          items.length !== 30
            ? `الورقة الرسمية ٣٠ سؤال؛ هذه ${items.length} أسئلة تدريب${emptyParts.length ? ` (الأجزاء ${emptyParts.join("، ")} غير موجودة)` : ""}`
            : undefined,
      },
    ]);
  }

  async function scoreHoeren() {
    const items = hoerenGroups.flatMap((group) => group.texts.flatMap((text) => text.items));
    const key = await fetchKey("hoeren", hoerenAnswers, items.map((item) => item.id));
    items.forEach((item) => {
      const chosen = hoerenAnswers[item.id];
      const found = key[item.id];
      if (chosen === undefined || !found || chosen === found.correctIndex) return;
      recordWrong({
        skill: "hoeren",
        level: level.toUpperCase(),
        question: item.question,
        options: item.options,
        chosen,
        correct: found.correctIndex,
        why: found.why,
        source: "امتحان كامل — الاستماع",
      });
    });
    const correct = items.filter((item) => key[item.id] && hoerenAnswers[item.id] === key[item.id].correctIndex).length;
    const points = items.length ? Math.round((correct / items.length) * 100) : 0;
    const emptyParts = hoerenGroups.filter((group) => group.itemCount === 0).map((group) => group.part);
    setResults((list) => [
      ...list,
      {
        key: "hoeren",
        points: items.length ? points : null,
        detail: items.length ? `${correct} من ${items.length} صح` : "لا يوجد نص متاح",
        note:
          emptyParts.length || items.length !== 30
            ? `الورقة الرسمية ٣٠ سؤال على ٤ أجزاء؛ هذا الامتحان ${items.length} سؤال${
                emptyParts.length ? ` (الأجزاء ${emptyParts.join("، ")} ناقصة)` : ""
              }`
            : undefined,
      },
    ]);
  }

  async function gradeOneTask(task: SchreibenTask, text: string): Promise<number> {
    const response = await fetchWithDeadline(
      "/api/grade",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(await authHeader()) },
        body: JSON.stringify({
          level,
          taskPrompt: task.task_de,
          studentText: text,
          minWords: task.minWords,
        }),
      },
      70000,
    ).catch((error: unknown) => {
      if (error instanceof Error && error.name === "AbortError") {
        throw new Error("التصحيح ما ردش في الوقت — جرّب مرة أخرى");
      }
      throw error;
    });
    const data = (await response.json()) as { total_score?: number; error?: string };
    if (!response.ok || typeof data.total_score !== "number") {
      throw new Error(data.error ?? "التصحيح لا يعمل الآن");
    }
    return data.total_score;
  }

  async function scoreSchreiben() {
    if (!schreibenTasks.length) {
      setResults((list) => [...list, { key: "schreiben", points: null, detail: "لا توجد مهمة متاحة" }]);
      setStage("sprechen");
      return;
    }
    setBusy("بحفظ الكتابة…");
    const scores: number[] = [];
    const notes: string[] = [];
    try {
      for (const [index, task] of schreibenTasks.entries()) {
        const text = (essays[task.id] ?? "").trim();
        if (text.split(/\s+/).filter(Boolean).length < 20) {
          notes.push(`المهمة ${index + 1} فارغة أو أقل من 20 كلمة`);
          continue;
        }
        try {
          scores.push(await gradeOneTask(task, text));
        } catch (error) {
          notes.push(
            `المهمة ${index + 1} ما اتصححتش: ${error instanceof Error ? error.message : "خطأ"}`,
          );
        }
      }
      const average = scores.length
        ? Math.round(scores.reduce((sum, value) => sum + value, 0) / scores.length)
        : null;
      setResults((list) => [
        ...list,
        {
          key: "schreiben",
          points: average,
          detail: `اتصحح ${scores.length} من ${schreibenTasks.length} مهام`,
          note: notes.length ? notes.join(" · ") : undefined,
        },
      ]);
    } finally {
      setBusy("");
      setStage("sprechen");
    }
  }

  const [examinerSpeaking, setExaminerSpeaking] = useState(false);
  const [hasPending, setHasPending] = useState(false);
  const savedSectionsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (typeof window === "undefined") return;
    setHasPending(Boolean(window.localStorage.getItem("pruffit-exam-pending")));
  }, []);

  const [germanVoice, setGermanVoice] = useState<"unknown" | "ok" | "none">("unknown");

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setGermanVoice("none");
      return;
    }
    const synth = window.speechSynthesis;
    const check = () => {
      const voices = synth.getVoices();
      if (voices.length === 0) return;
      setGermanVoice(voices.some((voice) => voice.lang.toLowerCase().startsWith("de")) ? "ok" : "none");
    };
    check();
    synth.addEventListener("voiceschanged", check);
    return () => synth.removeEventListener("voiceschanged", check);
  }, []);

  // A text whose recording is not uploaded yet is read by the device's German
  // voice, so the listening part still runs as listening: two plays, no
  // transcript on screen.
  function speakListening(text: HoerenText, rate: number) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const used = plays[text.id] ?? 0;
    if (used >= 2) return;
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text.transcript_de);
    utterance.lang = "de-DE";
    utterance.rate = rate;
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
    setPlays((prev) => ({ ...prev, [text.id]: (prev[text.id] ?? 0) + 1 }));
  }

  function speakExaminer(part: { examiner_de: string[] }) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSpeakingNote("هذا المتصفح لا يدعم النطق. اقرأ أسئلة الممتحن ورد عليها بصوت عالٍ.");
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const voice = synth.getVoices().find((item) => item.lang.startsWith("de"));
    part.examiner_de.forEach((line, index) => {
      const utterance = new SpeechSynthesisUtterance(line);
      utterance.lang = "de-DE";
      utterance.rate = 0.95;
      if (voice) utterance.voice = voice;
      if (index === part.examiner_de.length - 1) {
        utterance.onend = () => setExaminerSpeaking(false);
      }
      synth.speak(utterance);
    });
    setExaminerSpeaking(true);
  }

  function stopExaminer() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    setExaminerSpeaking(false);
  }

  // A student whose microphone is blocked (or who runs out of time) must be able
  // to finish the rest of the simulation and come back to the speaking part
  // later, without losing the sections already done.
  const PENDING_KEY = "pruffit-exam-pending";

  function savePendingSpeaking() {
    if (typeof window === "undefined") return;
    const pending = {
      level,
      model,
      lesenAnswers,
      hoerenAnswers,
      essays,
      results,
      sprechenScores,
      sprechenIdx,
      savedAt: Date.now(),
    };
    window.localStorage.setItem(PENDING_KEY, JSON.stringify(pending));
  }

  function postponeSpeaking() {
    savePendingSpeaking();
    setHasPending(true);
    setResults((list) => [
      ...list.filter((item) => item.key !== "sprechen"),
      {
        key: "sprechen",
        points: null,
        detail: "المحادثة مؤجلة",
        note: "يمكنك الرجوع إليها في أي وقت من صفحة الامتحان دون أن تخسر باقي الأقسام",
      },
    ]);
    setStage("report");
  }

  function resumePendingSpeaking() {
    if (typeof window === "undefined") return;
    const raw = window.localStorage.getItem(PENDING_KEY);
    if (!raw) return;
    try {
      const pending = JSON.parse(raw) as {
        level: ExamLevel;
        model: ModelId;
        lesenAnswers: Record<string, number>;
        hoerenAnswers: Record<string, number>;
        essays: Record<string, string>;
        results: ModuleResult[];
        sprechenScores: Record<string, number | null>;
        sprechenIdx: number;
      };
      setLevel(pending.level);
      setModel(pending.model);
      setLesenAnswers(pending.lesenAnswers ?? {});
      setHoerenAnswers(pending.hoerenAnswers ?? {});
      setEssays(pending.essays ?? {});
      setResults(pending.results ?? []);
      setSprechenScores(pending.sprechenScores ?? {});
      setSprechenIdx(pending.sprechenIdx ?? 0);
      setStage("sprechen");
    } catch {
      window.localStorage.removeItem(PENDING_KEY);
    }
  }

  function clearPending() {
    if (typeof window !== "undefined") window.localStorage.removeItem(PENDING_KEY);
  }

  async function startRecording(part: { key: string; titleDe: string; noteAr: string }) {
    setSpeakingNote("");
    const recorder = PcmRecorder.create();
    recorderRef.current = recorder;
    try {
      await recorder.start();
    } catch (error) {
      recorderRef.current = null;
      setSpeakingNote(micErrorMessage(error));
      return;
    }
    recorder.onstop = async () => {
      await submitSpeaking(recorder, part);
    };
    setSpeaking(true);
  }

  function stopRecording() {
    recorderRef.current?.stop();
    setSpeaking(false);
  }

  async function submitSpeaking(recorder: PcmRecorder, part: { key: string; titleDe: string; noteAr: string }) {
    setBusy(`بحفظ تسجيل ${part.titleDe}…`);
    try {
      const wav = recorder.wav();
      const form = new FormData();
      form.append("audio", wav, "sprechen.wav");
      form.append("level", level);
      form.append("taskPrompt", `${part.titleDe}. ${part.noteAr}`);
      const response = await fetchWithDeadline("/api/sprechen", { method: "POST", body: form }, 70000).catch(
        (error: unknown) => {
          if (error instanceof Error && error.name === "AbortError") {
            throw new Error("التصحيح ما ردش في الوقت — جرّب مرة أخرى");
          }
          throw error;
        },
      );
      const data = (await response.json()) as { total_score?: number; error?: string };
      if (!response.ok || typeof data.total_score !== "number") {
        throw new Error(data.error ?? "تصحيح المحادثة لا يعمل الآن");
      }
      setSprechenScores((prev) => ({ ...prev, [part.key]: data.total_score as number }));
    } catch (error) {
      setSpeakingNote(error instanceof Error ? error.message : "لا يوجد تسجيل تم تصحيحه");
      setSprechenScores((prev) => ({ ...prev, [part.key]: null }));
    } finally {
      setBusy("");
    }
  }

  function finishSpeaking() {
    clearPending();
    setHasPending(false);
    const scores = sprechenParts
      .map((part) => sprechenScores[part.key])
      .filter((value): value is number => typeof value === "number");
    const average = scores.length
      ? Math.round(scores.reduce((sum, value) => sum + value, 0) / scores.length)
      : null;
    setResults((list) => [
      ...list,
      {
        key: "sprechen",
        points: average,
        detail: `سُجِّل ${scores.length} من ${sprechenParts.length} أجزاء`,
        note: average === null ? "من غير تسجيل" : undefined,
      },
    ]);
    setStage("report");
  }

  // One exam attempt should show up in the progress page as four section
  // results, not only the writing one, so a student can look back at it.
  useEffect(() => {
    if (stage !== "report") return;
    for (const item of results) {
      if (typeof item.points !== "number") continue;
      if (savedSectionsRef.current.has(item.key)) continue;
      savedSectionsRef.current.add(item.key);
      saveResult({
        kind: "full-exam",
        section: item.key,
        level,
        score: item.points,
        maxScore: 100,
        detail: {
          model,
          module: item.key,
          detail: item.detail,
          proctor: {
            exits: proctor.exits,
            blocked: proctor.blocked,
            needsReview: proctor.exits > 0 || proctor.blocked > 0,
          },
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  const attempted = results.filter((result) => typeof result.points === "number");
  const average = attempted.length
    ? Math.round(attempted.reduce((sum, result) => sum + (result.points ?? 0), 0) / attempted.length)
    : null;

  const proctorSummary = summarise(proctor.events, answerTimes.current);

  return (
    <main dir="rtl" className="mx-auto max-w-4xl px-4 py-8" {...(proctorActive ? { "data-exam-paper": "" } : {})}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <Link href="/" className="inline-flex min-h-11 items-center font-bold text-[var(--green)] text-lg">
          PrüFit
        </Link>
        {stage !== "intro" ? (
          <span className="text-xs text-slate-500">الامتحان بالوقت — اترك الصفحة مفتوحة حتى تنتهي.</span>
        ) : (
          <Link href="/" className="inline-flex min-h-11 items-center px-2 text-xs font-medium text-slate-600 hover:text-[var(--green)]">
            رجوع للصفحة الرئيسية
          </Link>
        )}
      </div>
      {proctorActive && proctor.fullscreenLost && (
        <div className="mb-4 rounded-2xl border-2 border-rose-300 bg-rose-50 p-4" role="alert">
          <p className="text-sm font-bold text-rose-900">خرجت من وضع الشاشة الكاملة</p>
          <p className="mt-1 text-xs leading-6 text-rose-800">
            يُجرى امتحان جوته في قاعة واحدة أمام مراقب. الخروج من الشاشة الكاملة يتسجل في تقرير
            هذه المحاولة.
            {EXIT_LIMIT > 0 && (
              <>
                {" "}هذا الخروج رقم <bdi dir="ltr">{proctor.exits}</bdi> من <bdi dir="ltr">{EXIT_LIMIT}</bdi> —
                الخروج التالي تُغلق المحاولة وتُسلَّم تلقائيًا.
              </>
            )}{" "}
            ارجع للشاشة الكاملة وكمّل.
          </p>
          <button
            type="button"
            onClick={proctor.enter}
            className="mt-3 min-h-11 rounded-xl bg-rose-700 px-4 py-2 text-sm font-bold text-white"
          >
            رجّعني للشاشة الكاملة
          </button>
        </div>
      )}

      {proctorActive && !proctor.fullscreenLost && (
        <p className="mb-4 rounded-xl bg-slate-50 px-4 py-2 text-xs text-slate-600">
          وضع الامتحان شغال: الشاشة الكاملة إجبارية، والنسخ واللصق والكليك اليمين مغلقة داخل الورقة.
          {EXIT_LIMIT > 0 ? ` بعد ${EXIT_LIMIT} خروجات المحاولة تتقفل.` : ""}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.16em] text-slate-500">PRÜFUNG</p>
          <h1 className="mt-2 text-xl font-bold leading-8 text-slate-900">امتحان كامل بالوقت</h1>
          <p className="mt-1 text-sm leading-7 text-slate-600">
            قراءة ثم استماع ثم كتابة ثم محادثة، بمؤقت واحد متواصل وتقرير بنقاط كل جزء.
          </p>
        </div>
        {stage !== "intro" && stage !== "report" && (
          <span
            className={`rounded-full px-4 py-2 font-mono text-sm text-white ${
              timeUp ? "bg-rose-600" : "bg-[var(--green-deep)]"
            }`}
            dir="ltr"
          >
            {stage === "lesen"
              ? `Lesen ${lesenIdx + 1}/5`
              : stage === "hoeren"
                ? `Hören ${hoerenIdx + 1}/4`
                : stage === "schreiben"
                  ? `Schreiben ${schreibenIdx + 1}/${schreibenTasks.length}`
                  : `Sprechen ${sprechenIdx + 1}/${sprechenParts.length}`}{" "}
            · {fmt(remaining)}
          </span>
        )}
      </div>

      {stage === "intro" && (
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap gap-2">
            {(["1", "2"] as const).map((option) => (
              <button
                key={option}
                onClick={() => setModel(option)}
                className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-semibold ${
                  model === option
                    ? "border-[var(--green)] bg-[var(--green-deep)] text-white"
                    : "border-slate-200 text-slate-700"
                }`}
              >
                {MODEL_LABEL_AR[option]}
              </button>
            ))}
          </div>
          <div className="mt-2 flex gap-2">
            {(["A1", "A2", "B1", "B2"] as const).map((option) => (
              <button
                key={option}
                onClick={() => setLevel(option)}
                className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-semibold ${
                  level === option ? "border-[var(--green-deep)] bg-[var(--green-deep)] text-white" : "border-slate-200 text-slate-700"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          <ol className="mt-4 space-y-2 text-sm text-slate-700">
            {plan.modules.map((module, index) => (
              <li key={module.key} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2">
                <span>
                  {index + 1}. {module.titleAr} <span dir="ltr" className="text-slate-500">({module.titleDe})</span>
                </span>
                <span className="font-mono text-slate-600">{module.minutes} د</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-slate-600">
            أوقات هذه الأجزاء هي أوقات جوته الرسمية: القراءة {plan.modules[0].minutes} دقيقة موزعة على الأجزاء، والاستماع{" "}
            {MODULE_MINUTES[level].hoeren} دقيقة على بعض، والكتابة {MODULE_MINUTES[level].schreiben} دقيقة، والمحادثة{" "}
            {MODULE_MINUTES[level].sprechen} دقيقة. تقسيم الدقائق داخل الكتابة والمحادثة على الأجزاء من عندنا، مجموعه نفس الوقت
            الرسمي، وغير منشور في مصدر جوته. القراءة والاستماع يُصححان وحدهما، والكتابة والمحادثة يصححهما Frau Leil على
            معايير جوته. النجاح في كل جزء وحده من 60 من 100 — وهذه علامة جوته الرسمية.
          </p>
          <p className="mt-2 text-xs text-slate-500">{plan.source}</p>
          {access && access.plan === "free" && (
            <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
              الامتحان الكامل للمشتركين. بدون اشتراك يمكنك التدرب على كل جزء بمفرده من صفحات القراءة والاستماع
              والكتابة.
            </p>
          )}
          {locked && (
            <p className="mt-4 rounded-xl bg-rose-50 p-4 text-sm text-rose-900">
              {locked}{" "}
              <Link href="/preise" className="underline">
                اطّلع على الباقات
              </Link>
            </p>
          )}
          {hasPending && (
            <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4">
              <p className="text-sm text-amber-900">
                عندك محاكاة مؤجلة: الأقسام التي أنجزتها محفوظة، وينقص جزء المحادثة فقط.
              </p>
              <button
                onClick={resumePendingSpeaking}
                className="min-h-11 mt-2 w-full rounded-lg bg-amber-600 py-2 font-semibold text-white"
              >
                رجّع المحادثة
              </button>
            </div>
          )}
          {access && access.plan === "free" ? (
            <Link
              href="/preise"
              className="mt-6 block w-full rounded-xl bg-[var(--green-deep)] py-4 text-center font-semibold text-white hover:bg-[var(--green-lift)]"
            >
              الامتحان الكامل مع الاشتراك — اطّلع على الباقات
            </Link>
          ) : (
            <button
              onClick={() => void start()}
              className="mt-6 w-full rounded-xl bg-[var(--green-deep)] py-4 font-semibold text-white hover:bg-[var(--green-lift)]"
            >
              ابدأ الامتحان
            </button>
          )}
        </section>
      )}

      {resumed && stage !== "intro" && stage !== "report" && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--icon-bg)] px-4 py-2">
          <p className="text-xs font-semibold text-[var(--green)]">
            واصلت من النقطة التي توقفت عندها، والعداد يمضي على الوقت المتبقي.
          </p>
          <button
            type="button"
            onClick={() => {
              try {
                window.localStorage.removeItem(SESSION_KEY);
              } catch {
                // ignore
              }
              setResumed(false);
              setStage("intro");
            }}
            className="text-xs font-semibold text-[var(--green)] underline"
          >
            ابدأ من الأول
          </button>
        </div>
      )}

      {stage === "lesen" && (
        <section className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-slate-900">1. القراءة — Lesen</h2>
            <span className="text-xs text-slate-500">
              الجزء {lesenGroup.part} من 5 · الوقت المقترح {lesenGroup.minutes} دقيقة · {lesenGroup.itemCount} سؤال
            </span>
          </div>
          <p className="text-xs text-slate-500">
            إجمالي القراءة في هذا الامتحان {lesenItemTotal} سؤال على 5 أجزاء. الورقة الرسمية ٣٠ سؤال.
          </p>
          {lesenGroup.missing && (
            <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">{lesenGroup.missing}</p>
          )}
          {lesenGroup.texts.map((text) => (
            <div key={text.id} className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-sm text-slate-600">{text.instruction_ar}</p>
                {/* No word lookup, no hints: the simulation must give the student
                    nothing the real exam would not give. */}
                <p
                  dir="ltr"
                  className="mt-4 whitespace-pre-line rounded-xl bg-slate-50 p-4 text-sm leading-7 text-slate-800"
                >
                  {text.passage}
                </p>
              </div>
              {text.questions.map((question) => (
                <div key={question.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p dir="ltr" className="text-right font-medium text-slate-800">
                    {question.text}
                  </p>
                  <div className="mt-2 space-y-2">
                    {question.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => setLesenAnswers((prev) => ({ ...prev, [question.id]: index }))}
                        className={`block w-full rounded-lg border px-4 py-2 text-right text-sm ${
                          lesenAnswers[question.id] === index
                            ? "border-[var(--green)] bg-[var(--icon-bg)]"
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
          ))}
          <button
            onClick={() => {
              if (lesenIdx < lesenGroups.length - 1) {
                setLesenIdx(lesenIdx + 1);
                if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
                return;
              }
              void scoreLesen();
              setStage("hoeren");
            }}
            className="w-full rounded-xl bg-[var(--green-deep)] py-4 font-semibold text-white"
          >
            {lesenIdx < lesenGroups.length - 1
              ? `أنهيت الجزء ${lesenGroup.part} — انتقل إلى الجزء ${lesenGroup.part + 1}`
              : "أنهيت القراءة — انتقل إلى الاستماع"}
          </button>
        </section>
      )}

      {stage === "hoeren" && (
        <section className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-slate-900">2. الاستماع — Hören</h2>
            <span className="text-xs text-slate-500">
              الجزء {hoerenGroup.part} من {hoerenGroups.length} · {hoerenGroup.texts.length} ملف صوت · {hoerenGroup.itemCount} سؤال
            </span>
          </div>
          <p className="text-sm text-slate-600">
            كل نص يشتغل مرتين كحد أقصى، مثل الامتحان. وقت الاستماع كله {MODULE_MINUTES[level].hoeren} دقيقة.
          </p>
          <p className="text-xs text-slate-500">
            إجمالي الاستماع في هذا الامتحان {hoerenItemTotal} سؤال على {hoerenGroups.length} أجزاء.
            {hoerenVoiceTotal > 0
              ? ` ومعه ${hoerenVoiceTotal} سؤال لم يُرفع تسجيلها بعد، فنقرأها بصوت الجهاز وتُحسب في الدرجة مثل الباقي.`
              : " الورقة الرسمية ٣٠ سؤال."}
          </p>
          {timeUp && (
            <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
              انتهى وقت هذا الجزء. واصل إلى الجزء التالي.
            </p>
          )}
          {hoerenGroup.missing && (
            <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">{hoerenGroup.missing}</p>
          )}
          {hoerenGroup.texts.some((text) => hoerenGroup.voiceOnly.includes(text.id)) && (
            <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
              تسجيل هذا النص لم يُرفع على الموقع بعد، فنقرأه لك بصوت الجهاز الألماني بسرعة ثابتة (مرتين على الأكثر مثل الامتحان). هذا الصوت ليس تسجيل جوته.
            </p>
          )}
          {hoerenGroup.texts.map((text) => {
            const used = plays[text.id] ?? 0;
            return (
              <div key={text.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p dir="ltr" className="text-right font-semibold text-slate-800">
                    {text.title}
                  </p>
                  {hoerenGroup.voiceOnly.includes(text.id) || audioMissing[text.id] ? (
                    germanVoice === "none" ? (
                      <span className="text-xs text-slate-500">جهازك مفيهوش صوت ألماني</span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <button
                          onClick={() => speakListening(text, 1)}
                          disabled={used >= 2}
                          className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white disabled:bg-slate-200 disabled:text-slate-600"
                        >
                          اسمع النص
                        </button>
                        <span dir="ltr" className="text-xs text-slate-500">
                          {used}/2
                        </span>
                      </span>
                    )
                  ) : (
                    <button
                      onClick={() => {
                        const audio = audioRefs.current[text.id];
                        if (!audio || used >= 2) return;
                        audio.currentTime = 0;
                        void audio.play();
                        setPlays((prev) => ({ ...prev, [text.id]: (prev[text.id] ?? 0) + 1 }));
                      }}
                      disabled={used >= 2}
                      className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white disabled:bg-slate-200 disabled:text-slate-600"
                    >
                      {`شغّل (${used}/2)`}
                    </button>
                  )}
                  <audio
                    ref={(element) => {
                      audioRefs.current[text.id] = element;
                    }}
                    src={text.audioSrc}
                    preload="none"
                    onError={() => setAudioMissing((prev) => ({ ...prev, [text.id]: true }))}
                    className="hidden"
                  />
                </div>
                {text.items.map((item) => (
                  <div key={item.id} className="mt-4">
                    <FrageTitel text={item.question} className="text-sm" />
                    <div className="mt-2 space-y-2">
                      {item.options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => setHoerenAnswers((prev) => ({ ...prev, [item.id]: index }))}
                          className={`block w-full rounded-lg border px-4 py-2 text-right text-sm ${
                            hoerenAnswers[item.id] === index
                              ? "border-[var(--green)] bg-[var(--icon-bg)]"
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
              if (hoerenIdx < hoerenGroups.length - 1) {
                setHoerenIdx(hoerenIdx + 1);
                if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
                return;
              }
              void scoreHoeren();
              setStage("schreiben");
            }}
            className="w-full rounded-xl bg-[var(--green-deep)] py-4 font-semibold text-white"
          >
            {hoerenIdx < hoerenGroups.length - 1
              ? `أنهيت الجزء ${hoerenGroup.part} — انتقل إلى الجزء ${hoerenGroup.part + 1}`
              : "أنهيت الاستماع — انتقل إلى الكتابة"}
          </button>
        </section>
      )}

      {stage === "schreiben" && (
        <section className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-slate-900">3. الكتابة — Schreiben</h2>
            <span className="text-xs text-slate-500">
              المهمة {schreibenIdx + 1} من {schreibenTasks.length} ·{" "}
              {SCHREIBEN_PART_MINUTES[level][schreibenIdx] ?? 0} دقيقة
            </span>
          </div>
          <p className="text-xs text-slate-500">
            الكتابة في هذا الامتحان {schreibenTasks.length} مهام. الرسمي: {OFFIZIELL[level].schreiben} مهام.
          </p>
          {timeUp && (
            <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
              انتهى وقت هذه المهمة. واصل إلى المهمة التالية.
            </p>
          )}
          {schreibenTask ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p dir="ltr" className="text-right leading-7 text-slate-800">
                {schreibenTask.task_de}
              </p>
              <ul className="mt-4 list-disc pr-6 text-sm text-slate-600">
                {schreibenTask.points_ar.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-slate-500">مطلوب {schreibenTask.minWords} كلمة على الأقل.</p>
              <textarea
                dir="ltr"
                rows={12}
                value={essays[schreibenTask.id] ?? ""}
                onChange={(event) =>
                  setEssays((prev) => ({ ...prev, [schreibenTask.id]: event.target.value }))
                }
                className="mt-4 w-full rounded-xl border border-slate-300 p-4 text-sm"
                placeholder="Schreiben Sie hier …"
              />
              <p className="mt-2 text-xs text-slate-500">
                {(essays[schreibenTask.id] ?? "").trim()
                  ? (essays[schreibenTask.id] ?? "").trim().split(/\s+/).length
                  : 0}{" "}
                كلمة
              </p>
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-slate-300 p-4 text-slate-600">
              لا توجد مهمة كتابة لهذا المستوى.
            </p>
          )}
          <button
            onClick={() => {
              if (schreibenIdx < schreibenTasks.length - 1) {
                setSchreibenIdx(schreibenIdx + 1);
                if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
                return;
              }
              void scoreSchreiben();
            }}
            disabled={Boolean(busy)}
            className="w-full rounded-xl bg-[var(--green-deep)] py-4 font-semibold text-white disabled:opacity-60"
          >
            {busy ||
              (schreibenIdx < schreibenTasks.length - 1
                ? `أنهيت المهمة ${schreibenIdx + 1} — انتقل إلى المهمة ${schreibenIdx + 2}`
                : "أنهيت الكتابة — انتقل إلى المحادثة")}
          </button>
        </section>
      )}

      {stage === "sprechen" && (
        <section className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-slate-900">4. المحادثة — Sprechen</h2>
            <span className="text-xs text-slate-500">
              الجزء {sprechenIdx + 1} من {sprechenParts.length} ·{" "}
              {SPRECHEN_PART_MINUTES[level][sprechenIdx] ?? 0} دقيقة
            </span>
          </div>
          <p className="text-xs text-slate-500">
            المحادثة في هذا الامتحان {sprechenParts.length} أجزاء. الرسمي: {OFFIZIELL[level].sprechen} أجزاء.
          </p>
          {timeUp && (
            <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
              انتهى وقت هذا الجزء. واصل إلى الجزء التالي.
            </p>
          )}
          {sprechenPart && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="font-semibold text-slate-900">{sprechenPart.titleAr}</p>
              <p dir="ltr" className="mt-2 text-xs text-slate-500">
                {sprechenPart.titleDe}
              </p>
              <p className="mt-2 text-sm text-slate-700">{sprechenPart.noteAr}</p>
              <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-900">
                لكي يُصحح هذا الجزء، يجب أن تسمح للمتصفح بالمايك حين يطلبه. إن رفضت الإذن أو لم يوجد مايك، يمكنك تجاوز
                الجزء، لكنه لن يُحتسب في التقرير.
              </p>
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-800">الممتحن الافتراضي</p>
                  {!examinerSpeaking ? (
                    <button
                      onClick={() => speakExaminer(sprechenPart)}
                      className="rounded-lg bg-[var(--green-deep)] px-4 py-2 text-xs font-semibold text-white"
                    >
                      اسمع أسئلة الممتحن
                    </button>
                  ) : (
                    <button
                      onClick={stopExaminer}
                      className="min-h-11 rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white"
                    >
                      وقّف الممتحن
                    </button>
                  )}
                </div>
                <ul className="mt-2 list-disc pr-6 text-sm text-slate-700">
                  {sprechenPart.examiner_de.map((line) => (
                    <li key={line} dir="ltr" className="text-right">
                      {line}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-slate-500">
                  الممتحن يسأل والأسئلة مكتوبة أمامك، وردّك يُسجل بعدها. إن كان المتصفح لا ينطق الألمانية، اقرأ
                  الأسئلة ورد عليها بصوت عالي.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {!speaking ? (
                  <button
                    onClick={() => void startRecording(sprechenPart)}
                    disabled={Boolean(busy)}
                    className="rounded-xl bg-[var(--green-deep)] px-4 py-2 font-semibold text-white disabled:opacity-60"
                  >
                    ابدأ التسجيل
                  </button>
                ) : (
                  <button
                    onClick={stopRecording}
                    className="min-h-11 rounded-xl bg-rose-600 px-4 py-2 font-semibold text-white"
                  >
                    وقّف وابعت
                  </button>
                )}
                <button
                  onClick={() =>
                    setSprechenScores((prev) => ({ ...prev, [sprechenPart.key]: null }))
                  }
                  className="rounded-xl border border-slate-300 px-4 py-2 text-slate-700"
                >
                  تجاوز هذا الجزء
                </button>
                <button
                  onClick={postponeSpeaking}
                  className="min-h-11 rounded-xl border border-amber-400 bg-amber-50 px-4 py-2 font-semibold text-amber-900"
                >
                  أجّل المحادثة
                </button>
              </div>
              {typeof sprechenScores[sprechenPart.key] === "number" && (
                <p className="mt-4 rounded-xl bg-slate-100 p-4 text-sm text-slate-700">
                  التسجيل اتحفظ. الدرجة ستظهر في تقرير آخر الامتحان مع باقي الأقسام.
                </p>
              )}
              {sprechenScores[sprechenPart.key] === null && (
                <p className="mt-4 rounded-xl bg-slate-100 p-4 text-sm text-slate-700">
                  هذا الجزء دون تسجيل.
                </p>
              )}
              {busy && <p className="mt-4 text-sm text-slate-600">{busy}</p>}
              {speakingNote && <p className="mt-4 text-sm text-rose-700">{speakingNote}</p>}
            </div>
          )}
          <button
            onClick={() => {
              if (sprechenIdx < sprechenParts.length - 1) {
                setSprechenIdx(sprechenIdx + 1);
                setSpeakingNote("");
                if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
                return;
              }
              finishSpeaking();
            }}
            disabled={Boolean(busy)}
            className="w-full rounded-xl bg-[var(--green-deep)] py-4 font-semibold text-white disabled:opacity-60"
          >
            {sprechenIdx < sprechenParts.length - 1
              ? `أنهيت الجزء ${sprechenIdx + 1} — انتقل إلى الجزء ${sprechenIdx + 2}`
              : "أنهيت المحادثة — اعرض التقرير"}
          </button>
        </section>
      )}

      {stage === "report" && (
        <section className="mt-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">تقرير الامتحان</h2>
          <p className="text-sm text-slate-600">
            {MODEL_LABEL_AR[model]} — مستوى {level}
            {` · ${lesenGroups.length} أجزاء قراءة · ${lesenItemTotal} سؤال`}
          </p>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-4 text-right">الجزء</th>
                  <th className="p-4 text-right">النقاط</th>
                  <th className="p-4 text-right">النتيجة</th>
                </tr>
              </thead>
              <tbody>
                {plan.modules.map((module) => {
                  const result = results.find((item) => item.key === module.key);
                  const points = result?.points ?? null;
                  return (
                    <tr key={module.key} className="border-t border-slate-100">
                      <td className="p-4">
                        {module.titleAr}{" "}
                        <span dir="ltr" className="text-xs text-slate-500">
                          ({module.titleDe})
                        </span>
                      </td>
                      <td className="p-4 font-mono">{points === null ? "—" : `${points}/100`}</td>
                      <td className="p-4">
                        {points === null ? (
                          <span className="text-slate-500">غير مصحح</span>
                        ) : points >= PASS_MARK ? (
                          <span className="font-semibold text-emerald-700">فوق حد النجاح في التدريب</span>
                        ) : (
                          <span className="font-semibold text-rose-700">تحت حد النجاح في التدريب</span>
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
              درجة PrüFit: <span className="font-mono">{average === null ? "—" : `${average} من 100`}</span> — هذه
              متوسط أجزائك، وحد النجاح الرسمي 60 من 100 في كل جزء على حدة.
            </p>
            <p className="mt-2 text-xs text-slate-500">
              وصل 60 في الأجزاء الأربعة وستفتح{" "}
              <a href="/zertifikat" className="font-bold text-[var(--green)] underline">شهادة PrüFit</a>.
            </p>
            {(lesenItemTotal !== 30 || hoerenItemTotal !== 30) && (
              <p className="mt-2 text-xs text-slate-500">
                الورقة الرسمية فيها ٣٠ سؤال في القراءة و٣٠ في الاستماع. الأرقام أعلاه هي المتاح على المنصة
                اليوم، والباقي مسجل على الجزء الذي ينقصه محتوى. النتيجة تقدير تدريب، ليست درجة رسمية.
              </p>
            )}
            <p className="mt-2 text-xs text-slate-500">
              هذه نسبة الإجابات الصحيحة في هذه الورقة، لا نقاط جوته الرسمية. النتيجة تقدير تدريب، ليست درجة رسمية.
            </p>
            {results.some((item) => item.key === "sprechen" && item.detail === "المحادثة مؤجلة") && (
              <button
                onClick={resumePendingSpeaking}
                className="mt-4 w-full rounded-xl bg-amber-600 py-4 font-semibold text-white"
              >
                واصل المحادثة الآن
              </button>
            )}
            <p className="mt-2 text-xs text-slate-500">{plan.source}</p>
          </div>

          {closedByProctor && (
            <div className="rounded-2xl border-2 border-rose-300 bg-rose-50 p-4">
              <p className="text-sm font-bold text-rose-900">
                المحاولة اتقفلت بسبب الخروج من الشاشة الكاملة
              </p>
              <p className="mt-1 text-xs leading-6 text-rose-800">
                خرجت <bdi dir="ltr">{proctorSummary.exits}</bdi> مرة، والحد المسموح{" "}
                <bdi dir="ltr">{EXIT_LIMIT}</bdi>. المحاولة سُلّمت تلقائيًا بالأجزاء التي أنجزتها، وتحتاج
                مراجعة بشرية قبل أن تتحسب.
              </p>
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">المراقبة في هذه المحاولة</h3>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  proctorSummary.needsReview ? "bg-amber-100 text-amber-800" : "bg-[var(--icon-bg)] text-[var(--green)]"
                }`}
              >
                {proctorSummary.needsReview ? "تحتاج مراجعة بشرية" : "لا يوجد شيء مسجل"}
              </span>
            </div>

            <ul className="mt-3 space-y-1 text-sm text-slate-700">
              <li>
                خرج من الشاشة الكاملة: <bdi dir="ltr">{proctorSummary.exits}</bdi> مرة
                {proctorSummary.exitTimes.length > 0 && (
                  <>
                    {" "}— في{" "}
                    <bdi dir="ltr">{proctorSummary.exitTimes.join(" · ")}</bdi>
                  </>
                )}
              </li>
              <li>تبديل تاب أو نافذة: <bdi dir="ltr">{proctorSummary.tabSwitches}</bdi> مرة</li>
              <li>محاولات نسخ أو لصق أو كليك يمين: <bdi dir="ltr">{proctorSummary.blocked}</bdi></li>
              <li>
                إجابات مسجَّلة: <bdi dir="ltr">{proctorSummary.answered}</bdi>
                {proctorSummary.averageSeconds !== null && (
                  <>
                    {" "}— متوسط الزمن للسؤال{" "}
                    <bdi dir="ltr">{proctorSummary.averageSeconds}</bdi> ثانية، وأسرع سؤال{" "}
                    <bdi dir="ltr">{proctorSummary.fastestSeconds}</bdi> ثانية
                  </>
                )}
              </li>
            </ul>

            {proctorSummary.tooFast && (
              <p className="mt-2 rounded-lg bg-amber-50 p-2 text-xs text-amber-900">
                هناك عدد كبير من الإجابات في أقل من ثانيتين ونصف للسؤال. هذا ليس مستحيلًا إن خمّن الطالب، لكن
                هذا الشكل يُعلَّم للمراجعة.
              </p>
            )}

            <p className="mt-3 border-t border-slate-200 pt-2 text-xs leading-6 text-slate-500">
              هذا يسجل ما يحدث على هذا الجهاز: الخروج من الشاشة، تبديل التابات، ومحاولات النسخ. لا يمنع
              هاتف بجانب الحاسوب أو جهاز آخر أو شخص جالس بجانبه — هذه الأمور تحتاج مراقبًا بشريًا.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button onClick={start} className="min-h-11 rounded-xl bg-[var(--green-deep)] px-4 py-2 font-semibold text-white">
              امتحان جديد
            </button>
            <Link href="/fortschritt" className="min-h-11 rounded-xl border border-slate-300 px-4 py-2 text-slate-700">
              اطّلع على تقدمك
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
