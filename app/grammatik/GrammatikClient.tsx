"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { GRUPPEN, KNOTEN, type GrammatikKnoten } from "@/lib/grammatik";
import { saveResult } from "@/lib/results";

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
    return { fill: "#f8fafc", stroke: "#cbd5e1", text: "#0f172a" };
  }
  const ratio = score.correct / score.total;
  if (ratio >= 0.7) return { fill: "#dcfce7", stroke: "#16a34a", text: "#14532d" };
  if (ratio >= 0.4) return { fill: "#fef3c7", stroke: "#d97706", text: "#78350f" };
  return { fill: "#fee2e2", stroke: "#dc2626", text: "#7f1d1d" };
}

const ISLAND_W = 300;
const ISLAND_H = 236;
const GAP_X = 34;
const GAP_Y = 34;
const MARGIN = 26;
const PILL_W = 128;
const PILL_H = 40;
const COLS_PER_ISLAND = 2;

export default function GrammatikClient() {
  const [scores, setScores] = useState<Scores>({});
  const [openId, setOpenId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setScores(readScores());
  }, []);

  const layout = useMemo(() => {
    const islands = GRUPPEN.map((group, index) => {
      const col = index % 3;
      const row = Math.floor(index / 3);
      const x = MARGIN + col * (ISLAND_W + GAP_X);
      const y = MARGIN + row * (ISLAND_H + GAP_Y);
      const nodes = KNOTEN.filter((node) => node.gruppe === group.id).map((node, nodeIndex) => {
        const nodeCol = nodeIndex % COLS_PER_ISLAND;
        const nodeRow = Math.floor(nodeIndex / COLS_PER_ISLAND);
        return {
          node,
          x: x + 20 + nodeCol * (PILL_W + 8),
          y: y + 62 + nodeRow * (PILL_H + 10),
        };
      });
      return { group, x, y, nodes };
    });
    const width = MARGIN * 2 + 3 * ISLAND_W + 2 * GAP_X;
    const height = MARGIN * 2 + 2 * ISLAND_H + GAP_Y;
    return { islands, width, height };
  }, []);

  const openNode = KNOTEN.find((node) => node.id === openId) ?? null;
  const openGroup = openNode ? GRUPPEN.find((group) => group.id === openNode.gruppe) : undefined;

  function answer(node: GrammatikKnoten, exerciseId: string, optionIndex: number, correctIndex: number) {
    if (answers[exerciseId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [exerciseId]: optionIndex }));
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
        section: "lesen",
        level: node.level === "B2" ? "B2" : "B1",
        score: Math.round((next[node.id].correct / next[node.id].total) * 100),
        maxScore: 100,
        detail: { node: node.id },
      });
    }
  }

  function openNodePanel(node: GrammatikKnoten) {
    setOpenId(node.id);
    setAnswers({});
  }

  return (
    <main dir="rtl" className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">خريطة الجرامر</h1>
          <p className="mt-1 text-sm text-slate-600">
            كل قواعد B1 وB2 اللي بتجيلك في الامتحان على خريطة واحدة. دوس على أي قاعدة تشوف شرحها وأمثلتها وتتدرب
            عليها.
          </p>
        </div>
        <Link href="/fortschritt" className="rounded-xl border border-slate-300 px-4 py-2 text-sm text-slate-700">
          رجوع لتقدمي
        </Link>
      </div>

      <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-600">
        <span className="flex items-center gap-1">
          <span className="inline-block h-3 w-3 rounded-full border border-slate-300 bg-slate-50" /> لسه ما جربتهاش
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-3 w-3 rounded-full border border-rose-600 bg-rose-100" /> تحت ٤٠٪
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-3 w-3 rounded-full border border-amber-600 bg-amber-100" /> ٤٠–٧٠٪
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-3 w-3 rounded-full border border-green-600 bg-green-100" /> ٧٠٪ وفوق
        </span>
      </div>

      <div className="mt-5 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-100 p-2">
        <svg
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          className="h-auto w-full"
          role="img"
          aria-label="خريطة قواعد الألماني"
        >
          <defs>
            <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#e2e8f0" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width={layout.width} height={layout.height} fill="url(#grid)" opacity="0.5" />
          {layout.islands.map(({ group, x, y, nodes }) => (
            <g key={group.id}>
              <rect
                x={x}
                y={y}
                width={ISLAND_W}
                height={ISLAND_H}
                rx={26}
                fill="#ffffff"
                stroke={group.farbe}
                strokeOpacity={0.35}
                strokeWidth={2}
              />
              <text x={x + ISLAND_W - 18} y={y + 34} textAnchor="end" fontSize={16} fontWeight={700} fill={group.farbe}>
                {group.titelAr}
              </text>
              <text x={x + 20} y={y + 34} textAnchor="start" fontSize={12} fill="#94a3b8">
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
                      width={PILL_W}
                      height={PILL_H}
                      rx={PILL_H / 2}
                      fill={style.fill}
                      stroke={style.stroke}
                      strokeWidth={2}
                    />
                    <text
                      x={nx + PILL_W / 2}
                      y={ny + 18}
                      textAnchor="middle"
                      fontSize={12}
                      fontWeight={700}
                      fill={style.text}
                      direction="ltr"
                    >
                      {node.labelDe.length > 18 ? `${node.labelDe.slice(0, 17)}…` : node.labelDe}
                    </text>
                    <text x={nx + PILL_W / 2} y={ny + 32} textAnchor="middle" fontSize={11} fill="#64748b">
                      {node.labelAr}
                    </text>
                  </g>
                );
              })}
            </g>
          ))}
        </svg>
      </div>

      {openNode && (
        <div
          className="fixed inset-0 z-40 flex items-end bg-slate-900/40 sm:items-center sm:justify-start"
          onClick={() => setOpenId(null)}
        >
          <div
            className="max-h-[88vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 sm:mr-6 sm:max-w-md sm:rounded-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold" style={{ color: openGroup?.farbe }}>
                  {openGroup?.titelAr} · {openNode.level}
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-900">{openNode.labelAr}</h2>
                <p dir="ltr" className="text-sm text-slate-500">
                  {openNode.labelDe}
                </p>
              </div>
              <button
                onClick={() => setOpenId(null)}
                className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600"
              >
                إغلاق
              </button>
            </div>

            <p className="mt-3 text-sm leading-7 text-slate-700">{openNode.kurz_ar}</p>

            <div className="mt-3 space-y-2">
              {openNode.beispiele.map((example) => (
                <div key={example.de} className="rounded-xl bg-slate-50 p-3">
                  <p dir="ltr" className="text-right text-sm font-medium text-slate-800">
                    {example.de}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">{example.ar}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-4 text-sm font-semibold text-slate-900">تدريبات</h3>
            <div className="mt-2 space-y-3">
              {openNode.uebungen.map((exercise) => {
                const picked = answers[exercise.id];
                const answered = picked !== undefined;
                return (
                  <div key={exercise.id} className="rounded-xl border border-slate-200 p-3">
                    <p dir="ltr" className="text-right text-sm font-medium text-slate-800">
                      {exercise.frage}
                    </p>
                    <div className="mt-2 space-y-1">
                      {exercise.options.map((option, index) => {
                        const isPicked = picked === index;
                        const isCorrect = index === exercise.correctIndex;
                        const base = "block w-full rounded-lg border px-3 py-1.5 text-right text-sm";
                        const cls = !answered
                          ? "border-slate-200 hover:bg-slate-50"
                          : isCorrect
                            ? "border-green-500 bg-green-50"
                            : isPicked
                              ? "border-rose-500 bg-rose-50"
                              : "border-slate-200 text-slate-500";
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
                      <p className="mt-2 text-xs text-slate-600">{exercise.erklaerung_ar}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
