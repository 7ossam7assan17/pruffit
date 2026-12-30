"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import PageHeader from "@/app/components/PageHeader";
import { ChevronLeft } from "@/app/components/home/MenuIcon";
import { arZahl } from "@/lib/zahl";
import { bestandeneLevel, fertigeLektionen } from "@/lib/kurs-progress";
import { ALLE_LEVELS, LEVELS as EXAM_LEVELS, vorherigesLevel, type AlleLevel } from "@/lib/kurs-exam";
import { SPERREN_AKTIV } from "@/lib/kurs-lock";

import KursList, { type KursZeile } from "../../KursList";

// كل حاجة على الصفحة دي بتتقرأ من نفس المصدر اللي بيقرأ منه المسار: الدروس من
// lib/kurs-chapters، وحالة المستوى والدروس من المتصفح.

export default function StufeClient({
  level,
  lektionen,
}: {
  level: AlleLevel;
  lektionen: KursZeile[];
}) {
  const [bestanden, setBestanden] = useState<string[]>([]);
  const [fertig, setFertig] = useState<string[]>([]);

  useEffect(() => {
    const read = () => {
      setBestanden(bestandeneLevel());
      setFertig(fertigeLektionen());
    };
    read();
    window.addEventListener("pruffit:kurs", read);
    return () => window.removeEventListener("pruffit:kurs", read);
  }, []);

  const vorher = vorherigesLevel(level);
  const offen = !SPERREN_AKTIV || !vorher || bestanden.includes(vorher) || bestanden.includes(level);
  const geschafft = bestanden.includes(level);
  const erledigt = lektionen.filter((lektion) => fertig.includes(lektion.id)).length;
  const naechste = ALLE_LEVELS[ALLE_LEVELS.indexOf(level) + 1] ?? null;

  const stand = geschafft ? "اجتزت الامتحان" : offen ? "مفتوح" : "مغلق";

  return (
    <>
      <PageHeader
        title={`المستوى ${level}`}
        crumbs={[
          { href: "/", label: "الرئيسية" },
          { href: "/kurs", label: "مسار المبتدئين" },
          { label: level },
        ]}
      />

      <main className="mx-auto w-full max-w-3xl px-4 pb-10">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-[var(--ink)]">
              {arZahl(lektionen.length)} درسًا في هذا المستوى
            </p>
            <span
              className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${
                geschafft
                  ? "border-[var(--line)] bg-[var(--icon-bg)] text-[var(--green)]"
                  : offen
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                    : "border-[var(--line)] text-[var(--muted)]"
              }`}
            >
              {stand}
            </span>
          </div>

          <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
            أنهيت {arZahl(erledigt)} من {arZahl(lektionen.length)}. الدرس بيكتمل لما تحل تمرينه،
            وامتحان المستوى هو اللي بيفتح اللي بعده.
          </p>

          {offen || geschafft ? (
            (EXAM_LEVELS as readonly string[]).includes(level) ? (
            <Link
              href={`/kurs/pruefung/${level.toLowerCase()}`}
              className="mt-3 flex min-h-12 items-center justify-between gap-3 rounded-xl bg-[var(--ink)] px-4 text-sm font-bold text-[var(--paper)]"
            >
              <span>امتحان المستوى — {arZahl(25)} سؤال، والنجاح ٦٠٪</span>
              <ChevronLeft />
            </Link>
            ) : (
              <p className="mt-3 rounded-xl border border-dashed border-[var(--line)] p-3 text-sm leading-7 text-[var(--muted)]">
                امتحان هذا المستوى يُفتح أول ما تكتمل أسئلته. الدروس متاحة الآن.
              </p>
            )
          ) : (
            <p className="mt-3 rounded-xl border border-dashed border-[var(--line)] p-3 text-sm leading-7 text-[var(--muted)]">
              المستوى ده بيفتح لما تجتاز امتحان {vorher}. وأي مستوى عدّيته بيفضل مفتوح في أي وقت.
            </p>
          )}
        </div>

        <div className="mt-4">
          {lektionen.length ? (
            <KursList lektionen={lektionen} />
          ) : (
            <p className="rounded-xl border border-dashed border-[var(--line)] p-4 text-sm leading-7 text-[var(--muted)]">
              دروس المستوى ده لسه بتتنشر. امتحانه بيفتح أول ما الدروس تكتمل.
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/kurs"
            className="inline-flex min-h-11 items-center rounded-xl border border-[var(--line)] px-4 text-sm font-bold text-[var(--ink)]"
          >
            كل المستويات
          </Link>
          {naechste ? (
            <Link
              href={`/kurs/stufe/${naechste.toLowerCase()}`}
              className="inline-flex min-h-11 items-center rounded-xl border border-[var(--line)] px-4 text-sm font-bold text-[var(--ink)]"
            >
              المستوى التالي: {naechste}
            </Link>
          ) : null}
        </div>
      </main>
    </>
  );
}
