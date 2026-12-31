"use client";

import { useEffect, useMemo, useState } from "react";
import { arMitDeutsch } from "@/lib/bidi";
import Link from "next/link";

import { GRUPPEN, KNOTEN, type GrammatikKnoten } from "@/lib/grammatik";
import { saveResult } from "@/lib/results";
import { LEIL_DE } from "@/lib/persona";
import { logStudy } from "@/lib/study-log";
import { reportPlanActivity } from "@/lib/plan-activity";
import { errorTypeFor, recordAnswer } from "@/lib/mastery";
import AudioButton from "@/app/components/AudioButton";

const STORE_KEY = "pruffit.grammatik.v1";

interface Score {
  correct: number;
  total: number;
}

type Scores = Record<string, Score>;

function readScores(): Scores {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Scores;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeScores(scores: Scores): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORE_KEY, JSON.stringify(scores));
}

// The colour of a node is the student's own accuracy on its exercises: nothing
// is invented, and an untouched node stays neutral instead of looking passed.
function nodeStyle(score: Score | undefined, groupColor: string): { fill: string; stroke: string; text: string } {
  if (!score || score.total === 0) {
    return { fill: "var(--node-fill)", stroke: "var(--node-stroke)", text: "var(--node-text)" };
  }
  const ratio = score.correct / score.total;
  if (ratio >= 0.7) return { fill: "var(--node-good-fill)", stroke: "var(--node-good-stroke)", text: "var(--node-good-text)" };
  if (ratio >= 0.4) return { fill: "var(--node-mid-fill)", stroke: "var(--node-mid-stroke)", text: "var(--node-mid-text)" };
  return { fill: "var(--node-bad-fill)", stroke: "var(--node-bad-stroke)", text: "var(--node-bad-text)" };
}

// A grammar name must be readable in full: wrap it over two lines inside the
// pill instead of cutting it with an ellipsis.
function wrapLabel(label: string): string[] {
  if (label.length <= 20) return [label];
  const words = label.split(" ");
  if (words.length > 1) {
    let best: string[] | null = null;
    let bestDiff = Number.POSITIVE_INFINITY;
    for (let i = 1; i < words.length; i += 1) {
      const first = words.slice(0, i).join(" ");
      const second = words.slice(i).join(" ");
      const diff = Math.abs(first.length - second.length);
      if (Math.max(first.length, second.length) <= 21 && diff < bestDiff) {
        bestDiff = diff;
        best = [first, second];
      }
    }
    if (best) return best;
  }
  // German compounds read better split at a hyphen than in the middle of a stem.
  const hyphen = label.lastIndexOf("-", Math.ceil(label.length / 2) + 3);
  if (hyphen > 3 && hyphen < label.length - 4) {
    return [label.slice(0, hyphen + 1), label.slice(hyphen + 1)];
  }
  const cut = Math.ceil(label.length / 2);
  return [`${label.slice(0, cut)}-`, label.slice(cut)];
}

// The Arabic rule name is as long as the German one: wrap it over two lines
// instead of letting it run out of the pill.
function wrapArabic(label: string): string[] {
  if (label.length <= 18) return [label];
  const words = label.split(" ");
  if (words.length === 1) return [label];
  let best: string[] | null = null;
  let bestDiff = Number.POSITIVE_INFINITY;
  for (let i = 1; i < words.length; i += 1) {
    const first = words.slice(0, i).join(" ");
    const second = words.slice(i).join(" ");
    const diff = Math.abs(first.length - second.length);
    if (Math.max(first.length, second.length) <= 24 && diff < bestDiff) {
      bestDiff = diff;
      best = [first, second];
    }
  }
  return best ?? [label];
}

const ISLAND_W = 330;
const GAP_X = 40;
const GAP_Y = 32;
const MARGIN = 24;
const PILL_W = 152;
const PILL_H = 78;
const COLS_PER_ISLAND = 2;
const HEADER_H = 58;
const PILL_GAP = 12;
const PAD_BOTTOM = 18;

export default function GrammatikClient() {
  const [scores, setScores] = useState<Scores>({});
  const [openId, setOpenId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [exIndex, setExIndex] = useState(0);

  useEffect(() => {
    setScores(readScores());
    // A plan task links straight to the node it wants drilled: ?knoten=<id>
    const wanted = new URLSearchParams(window.location.search).get("knoten");
    if (wanted && KNOTEN.some((node) => node.id === wanted)) setOpenId(wanted);
  }, []);

  const [narrow, setNarrow] = useState(false);
  // Four levels live on one map now: a learner picks the level they are on and
  // the map lays out only those nodes.
  const [levelFilter, setLevelFilter] = useState<"all" | "A1" | "A2" | "B1" | "B2">("all");
  const visible = useMemo(
    () =>
      levelFilter === "all"
        ? KNOTEN
        : KNOTEN.filter(
            (node) =>
              node.level === levelFilter ||
              (node.level === "B1/B2" && (levelFilter === "B1" || levelFilter === "B2")),
          ),
    [levelFilter],
  );

  useEffect(() => {
    const check = () => setNarrow(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const layout = useMemo(() => {
    // Three columns on a laptop, one column of wide cards on a phone, so the map
    // stays readable instead of shrinking to unreadable pills.
    const columnCount = narrow ? 1 : 3;
    const islandWidth = narrow ? 340 : ISLAND_W;
    const pillWidth = narrow ? 150 : PILL_W;
    const columns: number[][] = Array.from({ length: columnCount }, () => []);
    GRUPPEN.forEach((_, index) => columns[index % columnCount].push(index));

    let maxColumnHeight = 0;
    const islands = columns.flatMap((groupIndexes, columnIndex) => {
      let y = MARGIN;
      const placed = groupIndexes.map((groupIndex) => {
        const group = GRUPPEN[groupIndex];
        const nodes = visible.filter((node) => node.gruppe === group.id);
        if (nodes.length === 0) return null;
        const rows = Math.ceil(nodes.length / COLS_PER_ISLAND);
        const height = HEADER_H + rows * (PILL_H + PILL_GAP) + PAD_BOTTOM;
        const x = MARGIN + columnIndex * (islandWidth + GAP_X);
        const positioned = nodes.map((node, nodeIndex) => ({
          node,
          x:
            x +
            (islandWidth - COLS_PER_ISLAND * pillWidth - (COLS_PER_ISLAND - 1) * PILL_GAP) / 2 +
            (nodeIndex % COLS_PER_ISLAND) * (pillWidth + PILL_GAP),
          y: y + HEADER_H + Math.floor(nodeIndex / COLS_PER_ISLAND) * (PILL_H + PILL_GAP),
        }));
        const island = { group, x, y, height, width: islandWidth, pillWidth, nodes: positioned };
        y += height + GAP_Y;
        return island;
      });
      maxColumnHeight = Math.max(maxColumnHeight, y - GAP_Y - MARGIN);
      return placed;
    });

    const width = MARGIN * 2 + columnCount * islandWidth + (columnCount - 1) * GAP_X;
    const height = MARGIN * 2 + maxColumnHeight;
    return { islands: islands.filter((island) => island !== null), width, height };
  }, [narrow, visible]);

  const openNode = KNOTEN.find((node) => node.id === openId) ?? null;
  const openGroup = openNode ? GRUPPEN.find((group) => group.id === openNode.gruppe) : undefined;

  function answer(node: GrammatikKnoten, exerciseId: string, optionIndex: number, correctIndex: number) {
    if (answers[exerciseId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [exerciseId]: optionIndex }));
    // Any drill answered on the map counts as the day's grammar work; the plan
    // links here generally, so the rule node is what it can honestly record.
    reportPlanActivity(`grammatik:${node.id}`);
    // The mastery model learns from the same answer: the skill is grammar, the
    // topic is this rule, and a wrong pick is filed under the rule's mistake
    // type, so the review can go after that type by name.
    recordAnswer({
      skill: "grammatik",
      topic: node.labelAr ?? node.labelDe,
      correct: optionIndex === correctIndex,
      errorType: optionIndex === correctIndex ? undefined : errorTypeFor(node.id),
    });
    const next = { ...scores };
    const current = next[node.id] ?? { correct: 0, total: 0 };
    next[node.id] = {
      correct: current.correct + (optionIndex === correctIndex ? 1 : 0),
      total: current.total + 1,
    };
    setScores(next);
    writeScores(next);
    if (next[node.id].total >= node.uebungen.length) {
      saveResult({
        kind: "grammatik",
        section: "grammatik",
        level: node.level === "B1/B2" ? "B1" : node.level,
        score: Math.round((next[node.id].correct / next[node.id].total) * 100),
        maxScore: 100,
        detail: { node: node.id },
      });
      // The first-week path reads this trail: a node drilled today counts as a
      // grammar task done today, and shows up in تقدمي.
      logStudy({
        kind: "grammatik",
        ref: node.id,
        score: next[node.id].correct,
        maxScore: next[node.id].total,
        detail: { label: node.labelDe },
      });
    }
  }

  // Two seconds after a drill is answered the next one opens by itself, the way
  // the lesson quiz moves; the التالي button stays for anyone who wants it now.
  useEffect(() => {
    if (!openId) return;
    const node = KNOTEN.find((item) => item.id === openId);
    if (!node || node.uebungen.length < 2) return;
    const shown = Math.min(exIndex, node.uebungen.length - 1);
    const exercise = node.uebungen[shown];
    if (answers[exercise.id] === undefined || shown >= node.uebungen.length - 1) return;
    const uhr = window.setTimeout(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setExIndex((value) => Math.min(node.uebungen.length - 1, value + 1));
    }, 2000);
    return () => window.clearTimeout(uhr);
  }, [openId, exIndex, answers]);

  function openNodePanel(node: GrammatikKnoten) {
    setOpenId(node.id);
    setAnswers({});
  }

  return (
    <main dir="rtl" className="mx-auto max-w-6xl px-4 py-8">
      <p className="max-w-[52ch] text-sm leading-7 text-slate-600">
        كل القواعد من A1 إلى B2 على خريطة واحدة. اضغط على أي قاعدة لترى شرحها وأمثلتها وتتدرب عليها.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-sm font-bold text-slate-700">المستوى:</span>
        {(["all", "A1", "A2", "B1", "B2"] as const).map((value) => {
          const count =
            value === "all"
              ? KNOTEN.length
              : KNOTEN.filter(
                  (node) =>
                    node.level === value ||
                    (node.level === "B1/B2" && (value === "B1" || value === "B2")),
                ).length;
          const active = levelFilter === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => setLevelFilter(value)}
              aria-pressed={active}
              className={`min-h-11 rounded-xl border px-4 text-sm font-semibold ${
                active
                  ? "border-emerald-700 bg-[var(--green-deep)] text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {value === "all" ? "الكل" : value} <span className="text-xs opacity-80">({count})</span>
            </button>
          );
        })}
      </div>

      <p className="mt-2 text-xs text-slate-500">
        {KNOTEN.length} قاعدة على الخريطة، منها{" "}
        {KNOTEN.filter((node) => node.level === "B1/B2").length} تخدم B1 و B2 معًا، فتُحسب في
        المستويين، ومجموع أزرار المستويات{" "}
        {KNOTEN.length + KNOTEN.filter((node) => node.level === "B1/B2").length}.
      </p>

      <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full border border-slate-300 bg-slate-50" /> لم تجرّبه بعد
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full border border-rose-600 bg-rose-100" /> تحت ٤٠٪
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full border border-amber-600 bg-amber-100" /> ٤٠–٧٠٪
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full border border-green-600 bg-green-100" /> ٧٠٪ وفوق
        </span>
      </div>

      <div className="map-shell mt-6 overflow-hidden rounded-3xl border border-slate-200 p-2">
        <svg
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          className="h-auto w-full"
          role="img"
          aria-label="خريطة قواعد الألمانية"
        >
          <defs>
            <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="var(--map-grid)" strokeWidth="1" />
            </pattern>
            <filter id="cardShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.10" />
            </filter>
          </defs>
          <rect width={layout.width} height={layout.height} fill="url(#grid)" opacity="0.5" />
          {layout.islands.map(({ group, x, y, height, width, pillWidth, nodes }) => (
            <g key={group.id}>
              <rect
                x={x}
                y={y}
                width={width}
                height={height}
                rx={22}
                fill="var(--map-card)"
                stroke={group.farbe}
                strokeOpacity={0.45}
                strokeWidth={2}
                filter="url(#cardShadow)"
              />
              <path
                d={`M ${x + 22} ${y} H ${x + width - 22} A 22 22 0 0 1 ${x + width} ${y + 22} V ${y + 30} H ${x} V ${y + 22} A 22 22 0 0 1 ${x + 22} ${y} Z`}
                fill={group.farbe}
                opacity={0.1}
              />
              <rect x={x} y={y} width={width} height={5} rx={2.5} fill={group.farbe} />
              {/* Inside an RTL document SVG text-anchor flips, so the Arabic title
                  anchors at the card's right edge with "start" and the German one
                  is pinned LTR at the left. */}
              <text
                x={x + width - 16}
                y={y + 36}
                textAnchor="start"
                fontSize={18}
                fontWeight={700}
                fill={group.farbe}
              >
                {group.titelAr}
              </text>
              <text
                x={x + 16}
                y={y + 36}
                textAnchor="start"
                direction="ltr"
                fontSize={13}
                fill="var(--map-note)"
              >
                {group.titelDe}
              </text>
              {nodes.map(({ node, x: nx, y: ny }) => {
                const style = nodeStyle(scores[node.id], group.farbe);
                return (
                  <g
                    key={node.id}
                    onClick={() => openNodePanel(node)}
                    className="cursor-pointer"
                    role="button"
                    aria-label={`${node.labelAr} — ${node.labelDe}`}
                  >
                    <rect
                      x={nx}
                      y={ny}
                      width={pillWidth}
                      height={PILL_H}
                      rx={PILL_H / 2}
                      fill={style.fill}
                      stroke={style.stroke}
                      strokeWidth={2}
                    />
                    {wrapLabel(node.labelDe).map((line, lineIndex, lines) => (
                      <text
                        key={line}
                        x={nx + pillWidth / 2}
                        y={ny + (lines.length === 1 ? 26 : 22 + lineIndex * 15)}
                        textAnchor="middle"
                        fontSize={12.5}
                        fontWeight={700}
                        fill={style.text}
                        direction="ltr"
                      >
                        {line}
                      </text>
                    ))}
                    {wrapArabic(node.labelAr).map((line, lineIndex, lines) => (
                      <text
                        key={line}
                        x={nx + pillWidth / 2}
                        y={
                          ny +
                          (wrapLabel(node.labelDe).length === 1 ? 46 : 54) +
                          (lines.length === 2 ? lineIndex * 14 : 0)
                        }
                        textAnchor="middle"
                        fontSize={11.5}
                        fill="var(--map-ar)"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })}
            </g>
          ))}
        </svg>
      </div>

      {openNode && (
        <div
          className="fixed inset-0 z-40 flex items-end bg-[var(--green-deep)]/40 sm:items-center sm:justify-start"
          onClick={() => setOpenId(null)}
        >
          <div
            className="max-h-[88vh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 sm:mr-6 sm:max-w-md sm:rounded-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold" style={{ color: openGroup?.farbe }}>
                  {openGroup?.titelAr} · <span dir="ltr">{openNode.level}</span>
                  {scores[openNode.id] && scores[openNode.id].total > 0 && (
                    <span className="mr-2 font-normal text-slate-500">
                      نتيجتك: <span dir="ltr">{scores[openNode.id].correct}/{scores[openNode.id].total}</span>
                    </span>
                  )}
                </p>
                <h2 className="mt-2 text-lg font-bold text-slate-900">{openNode.labelAr}</h2>
                <p dir="ltr" className="text-sm text-slate-500">
                  {openNode.labelDe}
                </p>
              </div>
              <button
                onClick={() => setOpenId(null)}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600"
              >
                إغلاق
              </button>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">{openNode.kurz_ar}</p>

            <div className="mt-4 space-y-2">
              {openNode.beispiele.map((example) => (
                <div key={example.de} className="rounded-xl bg-slate-50 p-4">
                  <div className="flex items-start gap-2">
                    <AudioButton text={example.de} label="اسمع المثال" compact />
                    <p dir="ltr" className="min-w-0 flex-1 text-right text-sm font-medium text-slate-800">
                      {example.de}
                    </p>
                  </div>
                  <p className="mt-2 text-xs text-slate-600">{example.ar}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-4 text-sm font-semibold text-slate-900">تدريبات</h3>
            <p className="text-xs text-slate-500">هذا الشرح والتدريبات من {LEIL_DE}.</p>
            <div className="mt-2">
              {openNode.uebungen.length > 0 && (() => {
                const total = openNode.uebungen.length;
                const shown = Math.min(exIndex, total - 1);
                const exercise = openNode.uebungen[shown];
                const picked = answers[exercise.id];
                const answered = picked !== undefined;
                const doneCount = openNode.uebungen.filter((item) => answers[item.id] !== undefined).length;
                return (
                  <div className="rounded-xl border border-slate-200 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-bold text-slate-500">
                        تمرين {shown + 1} من {total}
                      </span>
                      <span className="text-xs text-slate-400">
                        أنجزت {doneCount} من {total}
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-emerald-600 transition-all"
                        style={{ width: `${Math.round((doneCount / total) * 100)}%` }}
                      />
                    </div>

                    <p dir="ltr" className="mt-4 text-[18px] font-semibold leading-8 text-slate-900">
                      {exercise.frage}
                    </p>
                    <div className="mt-3 grid gap-2">
                      {exercise.options.map((option, index) => {
                        const isPicked = picked === index;
                        const isCorrect = index === exercise.correctIndex;
                        const base = "block w-full rounded-xl border-2 px-4 py-3 text-right text-base leading-7";
                        const cls = !answered
                          ? "border-slate-200 hover:bg-slate-50"
                          : isCorrect
                            ? "border-green-600 bg-green-50 font-semibold"
                            : isPicked
                              ? "border-rose-500 bg-rose-50 font-semibold"
                              : "border-slate-200 text-slate-400";
                        return (
                          <button
                            key={option}
                            onClick={() => answer(openNode, exercise.id, index, exercise.correctIndex)}
                            className={`${base} ${cls}`}
                          >
                            <span dir="ltr">{option}</span>
                          </button>
                        );
                      })}
                    </div>

                    {answered && (
                      <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm leading-7 text-slate-700">
                        {arMitDeutsch(
                          picked !== exercise.correctIndex && exercise.whyWrong?.[picked]
                            ? exercise.whyWrong[picked]
                            : exercise.erklaerung_ar,
                        )}
                      </p>
                    )}

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setExIndex((value) => Math.max(0, value - 1))}
                        disabled={shown === 0}
                        className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-bold text-slate-800 hover:bg-slate-50 disabled:border-slate-200 disabled:text-slate-400"
                      >
                        السابق
                      </button>
                      {answered && shown < total - 1 && (
                        <button
                          type="button"
                          onClick={() => setExIndex((value) => Math.min(total - 1, value + 1))}
                          className="min-h-12 flex-1 rounded-xl bg-[var(--green-deep)] px-4 text-sm font-bold text-white hover:bg-[var(--green-lift)]"
                        >
                          التمرين التالي
                        </button>
                      )}
                      {answered && shown === total - 1 && (
                        <span className="min-h-12 flex-1 rounded-xl bg-[var(--icon-bg)] px-4 py-3 text-center text-sm font-bold text-[var(--green)]">
                          أنهيت تدريبات القاعدة ✓
                        </span>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
