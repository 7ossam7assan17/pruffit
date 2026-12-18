import type { Metadata } from "next";

import { READING_TESTS } from "@/lib/lesen-data";
import { READING_EXTRA } from "@/lib/lesen-extra";
import { READING_EXTRA_3 } from "@/lib/lesen-extra-3";
import { textsForLevel } from "@/lib/hoeren-data";
import { SCHREIBEN_TASKS } from "@/lib/schreiben-data";
import { ALL_WORTBILDER } from "@/lib/wortbilder-data";
import { wordSlug } from "@/lib/word-slug";
import type { LevelPool, PlanLevel, PlanPools } from "@/lib/examplan";

import MeinPlanClient from "./MeinPlanClient";

export const metadata: Metadata = {
  title: "خطتي",
  description:
    "حدد تاريخ امتحان Goethe والمستوى، والموقع يعمل لك خطة يومية من محتوى موجود بالفعل: كلمات، نص استماع، سؤال قراءة، ومهمة كتابة. ومعاها دفتر الأخطاء اللي بيتجمع لوحده من كل تدريب.",
  alternates: { canonical: "https://pruffit.vercel.app/mein-plan" },
};

function poolFor(level: PlanLevel): LevelPool {
  const words = ALL_WORTBILDER.filter((wort) => wort.niveau === level)
    .slice(0, 160)
    .map((wort) => ({
      slug: wordSlug(wort.wort),
      de: `${wort.artikel ? `${wort.artikel} ` : ""}${wort.wort}`,
      ar: wort.arabisch,
    }));

  const hoeren = textsForLevel(level).map((text) => ({
    id: text.id,
    title: text.title,
    href: "/hoeren",
  }));

  const lesen = [...READING_TESTS, ...READING_EXTRA, ...READING_EXTRA_3]
    .filter((test) => test.level === level)
    .map((test) => ({ id: test.id, title: test.title, href: "/lesen" }));

  const schreiben = SCHREIBEN_TASKS.filter((task) => task.level === level).map((task) => ({
    id: task.id,
    title: task.title,
    href: "/grader",
  }));

  return { words, hoeren, lesen, schreiben };
}

export default function MeinPlanPage() {
  const pools: PlanPools = { B1: poolFor("B1"), B2: poolFor("B2") };
  return <MeinPlanClient pools={pools} />;
}
