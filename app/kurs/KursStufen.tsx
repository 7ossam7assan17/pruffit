"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { ChevronLeft } from "@/app/components/home/MenuIcon";

import { bestandeneLevel } from "@/lib/kurs-progress";
import { ALLE_LEVELS, LEVELS as EXAM_LEVELS, vorherigesLevel, type AlleLevel } from "@/lib/kurs-exam";
import { SPERREN_AKTIV } from "@/lib/kurs-lock";

import KursList, { type KursZeile } from "./KursList";

function Stufe({
  level,
  lektionen,
  zustand,
  bestanden,
}: {
  level: AlleLevel;
  lektionen: KursZeile[];
  zustand: "offen" | "gesperrt";
  bestanden: boolean;
}) {
  return (
    <section id={level} className="scroll-mt-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-bold text-slate-900">
          <Link
            href={`/kurs/stufe/${level.toLowerCase()}`}
            className="underline-offset-4 hover:underline"
          >
            {level}
          </Link>
        </h2>
        <span
          className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${
            bestanden
              ? "border-[var(--line)] bg-[var(--icon-bg)] text-[var(--green)]"
              : zustand === "offen"
                ? "border-[var(--green-deep)] bg-[var(--green-deep)] text-white"
                : "border-slate-200 text-slate-400"
          }`}
        >
          {bestanden ? "اجتزت الامتحان" : zustand === "offen" ? "مفتوح" : "مغلق"}
        </span>
      </div>

      {lektionen.length ? (
        <p className="mt-1 text-xs text-slate-500">
          {lektionen.length} درس
          {/* «كل الدروس مفتوحة» describes an open level; on a locked one it would
              contradict the line that says the level is locked. */}
          {zustand === "offen" || bestanden ? " · كل الدروس مفتوحة، والامتحان هو الذي يفتح المستوى التالي" : ""}
        </p>
      ) : null}

      {zustand === "gesperrt" && !bestanden ? (
        <p className="mt-2 rounded-xl border border-dashed border-slate-300 p-4 text-sm leading-7 text-slate-500">
          هذا المستوى يُفتح حين تجتاز امتحان {vorherigesLevel(level)}. يمكنك العودة إلى أي مستوى اجتزته في أي وقت.
        </p>
      ) : lektionen.length === 0 ? (
        <p className="mt-2 rounded-xl border border-dashed border-slate-300 p-4 text-sm leading-7 text-slate-500">
          دروس هذا المستوى لا تزال تُنشر. يُفتح امتحانه أول ما تكتمل الدروس.
        </p>
      ) : (
        <>
          {/* A level gets an exam button only when its exam exists: a button that
              opens a missing page is worse than no button. */}
          {(EXAM_LEVELS as readonly string[]).includes(level) ? (
            <Link
              href={`/kurs/pruefung/${level.toLowerCase()}`}
              className="mt-2 flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[var(--green-deep)] bg-[var(--green-deep)] px-4 text-sm font-bold text-white"
            >
              <span>
                امتحان المستوى — ٢٥ سؤال، والنجاح <bdi dir="ltr">٦٠٪</bdi>
              </span>
              <ChevronLeft />
            </Link>
          ) : (
            <p className="mt-2 rounded-xl border border-dashed border-slate-300 p-4 text-sm leading-7 text-slate-500">
              امتحان هذا المستوى يُفتح أول ما تكتمل أسئلته. الدروس متاحة الآن.
            </p>
          )}
          <div className="mt-3">
            <KursList lektionen={lektionen} />
          </div>
        </>
      )}
    </section>
  );
}

export default function KursStufen({ proLevel }: { proLevel: Record<string, KursZeile[]> }) {
  const [bestanden, setBestanden] = useState<string[]>([]);

  useEffect(() => {
    const read = () => setBestanden(bestandeneLevel());
    read();
    window.addEventListener("pruffit:kurs", read);
    return () => window.removeEventListener("pruffit:kurs", read);
  }, []);

  return (
    <div className="space-y-8">
      {ALLE_LEVELS.map((level) => {
        const vorher = vorherigesLevel(level);
        const offen = !SPERREN_AKTIV || !vorher || bestanden.includes(vorher) || bestanden.includes(level);
        return (
          <Stufe
            key={level}
            level={level}
            lektionen={proLevel[level] ?? []}
            zustand={offen ? "offen" : "gesperrt"}
            bestanden={bestanden.includes(level)}
          />
        );
      })}
    </div>
  );
}
