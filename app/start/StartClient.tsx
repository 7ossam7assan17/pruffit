"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { allResults, syncResults, type SavedResult } from "@/lib/results";
import { allCards, dueCards } from "@/lib/cards";
import { allStudy, logStudy, syncStudy, dayKey, type StudyEntry } from "@/lib/study-log";
import { BAND_THRESHOLD_PCT, LEVEL_QUESTIONS, WRITING_TASK, judgeLevel, requiredCorrect, type BandResult, type GroupStat, type LevelVerdict, type SubPoint } from "@/lib/level-test";
import { buildPlanFromWeakSpots, type FirstWeekDay } from "@/lib/first-week";
import { LEIL_DE } from "@/lib/persona";

const TIME_LIMIT_SECONDS = 10 * 60;

type Step = "intro" | "test" | "result" | "plan";

interface LevelDetail {
  level?: string;
  correct?: number;
  total?: number;
  weakSpots?: SubPoint[];
  groups?: GroupStat[];
  bands?: BandResult[];
  weakestGroupId?: string | null;
  reasonAr?: string;
}

interface WritingResult {
  score?: number;
  criteria?: Record<string, { score?: number; max?: number; comment_ar?: string }>;
  comment_ar?: string;
  error?: string;
}

const KIND_LABEL: Record<string, string> = {
  grammatik: "جرامر",
  lesen: "قراءة",
  hoeren: "استماع",
  schreiben: "كتابة",
  sprechen: "محادثة",
  review: "مراجعة",
  exam: "امتحان",
};

export default function StartClient() {
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState<Step>("intro");
  const [results, setResults] = useState<SavedResult[]>([]);
  const [study, setStudy] = useState<StudyEntry[]>([]);
  const [due, setDue] = useState(0);

  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [remaining, setRemaining] = useState(TIME_LIMIT_SECONDS);
  const [running, setRunning] = useState(false);
  const [verdict, setVerdict] = useState<LevelVerdict | null>(null);

  const [writing, setWriting] = useState("");
  const [writingBusy, setWritingBusy] = useState(false);
  const [writingResult, setWritingResult] = useState<WritingResult | null>(null);

  const load = useCallback(() => {
    setResults(allResults());
    setStudy(allStudy());
    setDue(dueCards().length);
  }, []);

  useEffect(() => {
    load();
    setReady(true);
    void Promise.all([syncResults(), syncStudy()]).then(() => load());
  }, [load]);

  // A finished level test is stored, so the path resumes where it stopped.
  const levelEntry = useMemo(() => {
    const entries = study.filter((entry) => entry.kind === "session" && entry.ref === "level-test");
    return entries.sort((a, b) => b.createdAt - a.createdAt)[0] ?? null;
  }, [study]);

  const stored = (levelEntry?.detail ?? {}) as LevelDetail;
  const weakSpots: SubPoint[] = verdict?.weakSpots ?? stored.weakSpots ?? [];
  const groups: GroupStat[] = verdict?.groups ?? stored.groups ?? [];
  const weakestGroup = groups.find((group) => group.id === (verdict?.weakestGroup?.id ?? stored.weakestGroupId)) ?? null;
  const level = verdict?.level ?? (stored.level as LevelVerdict["level"] | undefined) ?? null;

  useEffect(() => {
    if (!ready) return;
    if (levelEntry && step === "intro") setStep("result");
  }, [ready, levelEntry, step]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          setRunning(false);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const question = LEVEL_QUESTIONS[qIndex];
  const answeredCount = Object.keys(answers).length;

  function finish(current: Record<string, number>) {
    const result = judgeLevel(current);
    setVerdict(result);
    setRunning(false);
    logStudy({
      kind: "session",
      ref: "level-test",
      score: result.correct,
      maxScore: result.total,
      detail: {
        level: result.level,
        correct: result.correct,
        total: result.total,
        weakSpots: result.weakSpots,
        groups: result.groups,
        bands: result.bands,
        weakestGroupId: result.weakestGroup?.id ?? null,
        reasonAr: result.reasonAr,
        perLevel: result.perLevel,
      },
    });
    setStudy(allStudy());
    setStep("result");
  }

  function answer(index: number) {
    const next = { ...answers, [question.id]: index };
    setAnswers(next);
    if (qIndex + 1 >= LEVEL_QUESTIONS.length) {
      finish(next);
      return;
    }
    setQIndex(qIndex + 1);
  }

  async function gradeWriting() {
    if (writing.trim().split(/\s+/).length < 10) {
      setWritingResult({ error: "اكتب ١٠ كلمات على الأقل ليكون للتصحيح معنى." });
      return;
    }
    setWritingBusy(true);
    setWritingResult(null);
    try {
      const res = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          level: level ?? "B1",
          taskPrompt: `${WRITING_TASK.promptDe} ${WRITING_TASK.promptAr}`,
          studentText: writing,
          minWords: WRITING_TASK.minWords,
        }),
      });
      const data = (await res.json()) as WritingResult;
      if (!res.ok) throw new Error(data.error || "التصحيح لا يرجع الآن.");
      setWritingResult(data);
      logStudy({
        kind: "session",
        ref: "level-writing",
        score: typeof data.score === "number" ? data.score : null,
        maxScore: 100,
        detail: { level: level ?? "B1" },
      });
      setStudy(allStudy());
    } catch (error) {
      setWritingResult({ error: error instanceof Error ? error.message : "حدثت مشكلة في التصحيح." });
    } finally {
      setWritingBusy(false);
    }
  }

  const week: FirstWeekDay[] = useMemo(
    () =>
      ready && (step === "plan" || step === "result")
        ? buildPlanFromWeakSpots({
            weakSpots,
            group: verdict?.weakestGroup
              ? { ar: verdict.weakestGroup.ar, correct: verdict.weakestGroup.correct, total: verdict.weakestGroup.total, pct: verdict.weakestGroup.pct ?? 0 }
              : weakestGroup
                ? { ar: weakestGroup.ar, correct: weakestGroup.correct, total: weakestGroup.total, pct: weakestGroup.pct ?? 0 }
                : null,
            results,
            dueCount: due,
          })
        : [],
    [ready, step, weakSpots, results, due, verdict, weakestGroup],
  );

  const todayKey = dayKey();
  const doneToday = useMemo(
    () => new Set(study.filter((entry) => entry.kind === "plan-task" && entry.day === todayKey).map((entry) => entry.ref)),
    [study, todayKey],
  );
  const doneTasks = useMemo(
    () => new Set(study.filter((entry) => entry.kind === "plan-task").map((entry) => entry.ref)),
    [study],
  );
  const allTasks = week.flatMap((day) => day.tasks);
  const doneCount = allTasks.filter((task) => doneTasks.has(task.id)).length;

  function tick(taskId: string) {
    logStudy({ kind: "plan-task", ref: taskId });
    setStudy(allStudy());
  }

  const simulationDone = results.some((result) => result.kind === "full-exam");

  // The simulation is read with the same 80% threshold as the placement test, so
  // the two numbers can be compared instead of each using its own yardstick.
  const simulation = useMemo(() => {
    const exam = results.filter((result) => result.kind === "full-exam");
    if (exam.length === 0) return null;
    const latest = exam.reduce((newest, item) => (item.createdAt > newest.createdAt ? item : newest), exam[0]);
    const sameAttempt = exam.filter((item) => Math.abs(item.createdAt - latest.createdAt) < 30 * 60 * 1000);
    const scored = sameAttempt.filter((item) => item.maxScore > 0);
    if (scored.length === 0) return null;
    const avg = Math.round(
      scored.reduce((sum, item) => sum + (item.score / item.maxScore) * 100, 0) / scored.length,
    );
    return { band: latest.level, avg, sections: scored.length, qualifies: avg >= BAND_THRESHOLD_PCT };
  }, [results]);

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <header className="relative border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <Link href="/" className="shrink-0 text-lg font-bold text-[var(--green)]">PrüFit</Link>
          <div className="hidden min-[1025px]:flex items-center gap-4 text-xs font-medium text-slate-600">
            <Link href="/fortschritt" className="hover:text-[var(--green)]">تقدمي</Link>
            <Link href="/grammatik" className="hover:text-[var(--green)]">خريطة القواعد</Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 pt-6">
        <h1 className="text-2xl font-bold">أول أسبوع</h1>
        <p className="mt-2 text-sm text-slate-600">
          امتحان مستوى قصير، وبعده خطة أسبوع مبنية على أضعف ٣ نقاط عندك، وكل نقطة مربوطة بعقدة في خريطة القواعد.
        </p>

        {step === "intro" && (
          <>
            <section className="mt-4 rounded-2xl border border-[var(--line)] bg-gradient-to-l from-blue-50 to-white p-4">
              <p className="mt-2 text-sm leading-7 text-slate-700">
                أنا <bdi dir="ltr">{LEIL_DE}</bdi>. أهلًا بك. سأبدأ معك بامتحان مستوى قصير: ٢٠ سؤالًا من A2 إلى B2 في حدود ١٠ دقائق، وبعده كتابة قصيرة.
                من إجاباتك سأرفع مستواك وأحدد أضعف ٣ نقاط، وأجهز لك خطتي على أساسها.
              </p>
            </section>

            <ol className="mt-4 space-y-2 text-sm">
              {[
                "امتحان المستوى (٢٠ سؤال + كتابة قصيرة)",
                "نتيجتك: مستواك + أضعف ٣ نقاط",
                "خطتي: جرامر ١٠ دقائق كل يوم + تدريب واحد",
                "محاكاة كاملة بعد الأسبوع، والخطة تتحدث وحدها حسب نتيجتها",
              ].map((item, index) => (
                <li key={item} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white px-4 py-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--green-deep)] text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ol>

            <button
              onClick={() => {
                setStep("test");
                setQIndex(0);
                setAnswers({});
                setRemaining(TIME_LIMIT_SECONDS);
                setRunning(true);
              }}
              className="mt-6 w-full rounded-xl bg-[var(--green-deep)] py-4 font-semibold text-white hover:bg-[var(--green-lift)]"
            >
              ابدأ امتحان المستوى
            </button>
          </>
        )}

        {step === "test" && question && (
          <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>
                سؤال {qIndex + 1} من {LEVEL_QUESTIONS.length} · <span dir="ltr">{question.level}</span>
              </span>
              <span dir="ltr" className="font-mono">
                {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-[var(--green-deep)]" style={{ width: `${(answeredCount / LEVEL_QUESTIONS.length) * 100}%` }} />
            </div>

            <p dir="ltr" className="mt-4 text-right text-lg font-semibold leading-relaxed text-slate-900">
              {question.prompt}
            </p>
            <div className="mt-4 space-y-2">
              {question.options.map((option, index) => (
                <button
                  key={option}
                  onClick={() => answer(index)}
                  className="block w-full rounded-xl border border-slate-200 px-4 py-4 text-right text-sm font-medium text-slate-800 hover:border-blue-400 hover:bg-[var(--icon-bg)]"
                >
                  <span dir="ltr">{option}</span>
                </button>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500">
              لا رجوع لسؤال سابق: أجب بأسرع ما يخطر في ذهنك، فهذا امتحان مستوى لا درس.
            </p>
          </section>
        )}

        {(step === "result" || step === "plan") && (
          <>
            <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500">مستوى البداية</p>
                  <p dir="ltr" className="text-3xl font-extrabold text-[var(--green)]">{level ?? "—"}</p>
                </div>
                <div className="text-left text-xs text-slate-500">
                  <p>
                    أجبت صحيحًا <span dir="ltr" className="font-bold text-slate-800">{verdict?.correct ?? stored.correct ?? 0}</span> من{" "}
                    <span dir="ltr">{verdict?.total ?? stored.total ?? LEVEL_QUESTIONS.length}</span>
                  </p>
                  <p className="mt-2">الامتحان حُسب من إجاباتك المسجلة، ولا يوجد رقم متألّف.</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {(["A2", "B1", "B2"] as const).map((band) => {
                  const stat =
                    verdict?.perLevel?.[band] ??
                    (stored as { perLevel?: Record<string, { correct: number; total: number }> }).perLevel?.[band];
                  const required = stat ? requiredCorrect(stat.total) : null;
                  const passes = stat && required !== null ? stat.correct >= required : false;
                  return (
                    <span
                      key={band}
                      className={`rounded-lg border px-2 py-2 text-xs font-semibold ${
                        passes ? "border-emerald-300 bg-[var(--icon-bg)] text-[var(--green)]" : "border-slate-200 bg-slate-50 text-slate-600"
                      }`}
                    >
                      <span dir="ltr">
                        {band} {stat ? `${stat.correct}/${stat.total}` : "—"}
                      </span>
                      <span className="mr-2 text-xs font-normal text-slate-500">
                        {stat ? (passes ? "عدّت العتبة" : `يحتاج ${required} من ${stat.total}`) : ""}
                      </span>
                    </span>
                  );
                })}
                <span className="rounded-lg bg-[var(--green-deep)] px-2 py-2 text-xs font-semibold text-white">
                  المجموع <span dir="ltr">{verdict?.correct ?? stored.correct ?? 0}/{verdict?.total ?? stored.total ?? 20}</span>
                </span>
              </div>
              <p className="mt-2 rounded-xl bg-slate-50 p-4 text-sm leading-7 text-slate-700">
                {verdict?.reasonAr ?? stored.reasonAr ?? "النتيجة محفوظة من امتحان المستوى الذي أجريته."}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                العتبة {BAND_THRESHOLD_PCT}٪ على كل شريحة، ونفس العتبة تُطبق على المحاكاة الكاملة بعد الأسبوع ليكون التقدم قابلًا للمقارنة.
              </p>
            </section>

            <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
              <h2 className="font-bold">نتيجتك في كل مجموعة</h2>
              <p className="mt-2 text-xs text-slate-500">
                كل مجموعة فيها ٤ أسئلة. تُحسب النسبة حين توجد ٣ إجابات على الأقل، وأقل من ذلك يُكتب «ما زالت تحتاج قياسًا».
              </p>
              <div className="mt-4 space-y-2">
                {groups.map((group) => {
                  const isWeakest = weakestGroup?.id === group.id;
                  return (
                    <div
                      key={group.id}
                      className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-2 ${
                        isWeakest ? "border-rose-300 bg-rose-50" : "border-slate-200 bg-slate-50"
                      }`}
                    >
                      <span className="text-sm font-semibold text-slate-800">
                        {group.ar} <span dir="ltr" className="text-xs font-normal text-slate-500">{group.de}</span>
                      </span>
                      <span className="text-xs text-slate-600">
                        {group.measured && group.pct !== null ? (
                          <>
                            <span dir="ltr" className="font-bold">{group.correct}/{group.total}</span> ·{" "}
                            <span dir="ltr" className="font-bold">{group.pct}%</span>
                          </>
                        ) : (
                          <span className="text-amber-700">ما زالت تحتاج قياسًا</span>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>

              {weakestGroup ? (
                <div className="mt-4 rounded-xl bg-[var(--green-deep)] p-4 text-white">
                  <p className="text-sm font-bold">
                    أضعف مجموعة: {weakestGroup.ar} (<span dir="ltr">{weakestGroup.pct}%</span>)
                  </p>
                  <p className="mt-2 text-xs text-slate-300">الخطة تبدأ من هنا، والنقاط الفرعية جواها:</p>
                  <div className="mt-2 space-y-2">
                    {weakSpots.map((spot) => (
                      <Link
                        key={spot.tag}
                        href={`/grammatik?knoten=${spot.knoten}`}
                        className="min-h-11 flex items-center justify-between gap-2 rounded-lg bg-white/10 px-2 py-2 text-xs hover:bg-white/20"
                      >
                        <span>{spot.tag}</span>
                        <span>{spot.total >= 3 ? <span dir="ltr">{spot.correct}/{spot.total}</span> : "سؤال واحد — ما زال يحتاج قياسًا"}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="mt-4 rounded-xl bg-[var(--icon-bg)] p-4 text-sm text-[var(--green)]">
                  لا مجموعة تحت ١٠٠٪ — كل المجموعات التي فيها إجابات كافية أجبتها صحيحة، فالخطة ستعمل على الأقسام الأربعة بالتساوي.
                </p>
              )}
            </section>

            <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
              <h2 className="font-bold">كتابة قصيرة</h2>
              <p className="mt-2 text-sm text-slate-700">{WRITING_TASK.promptAr}</p>
              <p dir="ltr" className="mt-2 text-xs text-slate-500">{WRITING_TASK.promptDe}</p>
              <textarea
                value={writing}
                onChange={(event) => setWriting(event.target.value)}
                rows={5}
                dir="ltr"
                placeholder="Schreib hier auf Deutsch…"
                className="mt-4 w-full rounded-xl border border-slate-300 p-4 text-sm text-slate-800"
              />
              <button
                onClick={() => void gradeWriting()}
                disabled={writingBusy}
                className="mt-2 w-full rounded-xl bg-[var(--green-deep)] py-2 text-sm font-semibold text-white disabled:opacity-60"
              >
                {writingBusy ? "تتصحح…" : `صحح كتابتي مع ${LEIL_DE}`}
              </button>
              {writingResult?.error && (
                <p className="mt-2 rounded-xl bg-rose-50 p-4 text-sm text-rose-900">{writingResult.error}</p>
              )}
              {writingResult && !writingResult.error && (
                <div className="mt-4 rounded-xl bg-[var(--icon-bg)] p-4">
                  <p className="text-sm font-bold text-[var(--green)]">
                    الدرجة: <span dir="ltr">{writingResult.score ?? "—"}</span> من ١٠٠
                  </p>
                  {writingResult.comment_ar && <p className="mt-2 text-sm text-[var(--green)]">{writingResult.comment_ar}</p>}
                </div>
              )}
            </section>

            <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <h2 className="font-bold">خطتي</h2>
                <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-600">
                  <span dir="ltr">{doneCount}/{allTasks.length}</span>
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                كل يوم: جرامر ١٠ دقائق على نقطة ضعف + تدريب واحد. كل مهمة تنجزها تُسجل في حسابك ويظهر في «تقدمي».
              </p>
              <div className="mt-4 space-y-4">
                {week.map((day) => (
                  <div key={day.date} className={`rounded-xl border p-4 ${day.isToday ? "border-[var(--line)] bg-[var(--icon-bg)]/40" : "border-slate-200"}`}>
                    <p className="text-xs font-bold text-slate-500">
                      {day.weekday} · <span dir="ltr">{day.date}</span>
                      {day.isToday && <span className="mr-2 rounded-full bg-[var(--green-deep)] px-2 py-2 text-xs text-white">اليوم</span>}
                    </p>
                    <div className="mt-2 space-y-2">
                      {day.tasks.map((task) => {
                        const done = doneTasks.has(task.id);
                        return (
                          <div key={task.id} className="rounded-lg bg-white p-2">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-sm font-semibold text-slate-900">{task.title}</p>
                                <p className="mt-2 text-xs text-slate-600">{task.detail}</p>
                              </div>
                              <span className="shrink-0 rounded-full border border-slate-200 px-2 py-2 text-xs text-slate-500">
                                {KIND_LABEL[task.kind] ?? task.kind} · <span dir="ltr">{task.minutes}د</span>
                              </span>
                            </div>
                            <div className="mt-2 flex items-center gap-2">
                              <Link href={task.href} className="min-h-11 rounded-lg bg-[var(--green-deep)] px-4 py-2 text-xs font-semibold text-white">
                                افتح
                              </Link>
                              <button
                                onClick={() => tick(task.id)}
                                disabled={done}
                                className={`rounded-lg border px-4 py-2 text-xs font-semibold ${
                                  done ? "border-emerald-300 bg-[var(--icon-bg)] text-emerald-700" : "border-slate-300 text-slate-700"
                                }`}
                              >
                                {done ? "أنجزته ✓" : "أنجزته"}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
              <h2 className="font-bold">بعد الأسبوع: محاكاة كاملة</h2>
              <p className="mt-2 text-sm text-slate-700">
                امتحان كامل بالوقت من غير أي مساعدة. نتيجته تدخل «تقدمي» وتعيد بناء الخطة على أضعف الأقسام الجديدة.
              </p>
              {simulationDone && simulation ? (
                <div className="mt-2 space-y-2">
                  <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-800">
                    آخر محاكاة (<span dir="ltr">{simulation.band}</span>): متوسط{" "}
                    <span dir="ltr" className="font-bold">{simulation.avg}%</span> على{" "}
                    <span dir="ltr">{simulation.sections}</span> أقسام —{" "}
                    {simulation.qualifies ? (
                      <span className="font-semibold text-emerald-700">
                        عدّت عتبة {BAND_THRESHOLD_PCT}٪، فالمحاكاة تدعم مستوى {simulation.band}.
                      </span>
                    ) : (
                      <span className="font-semibold text-amber-700">
                        أقل من عتبة {BAND_THRESHOLD_PCT}٪، فمستواك فضل من امتحان المستوى.
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-slate-500">
                    علامة النجاح في كل جزء (٦٠ من ١٠٠) هي علامة جوته الرسمية؛ العتبة {BAND_THRESHOLD_PCT}٪ خاصة بتصنيف المستوى فقط.
                  </p>
                  <p className="rounded-xl bg-[var(--icon-bg)] p-4 text-sm text-[var(--green)]">
                    الخطة فوق مبنية على أضعف أقسامك في المحاكاة.
                  </p>
                </div>
              ) : (
                <Link href="/pruefung" className="min-h-11 mt-4 block rounded-xl bg-[var(--green-deep)] py-2 text-center text-sm font-semibold text-white">
                  ابدأ المحاكاة الكاملة
                </Link>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
