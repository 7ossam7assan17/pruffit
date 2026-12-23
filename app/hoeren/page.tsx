import type { Metadata } from "next";

import { PRACTICE_TEXTS } from "@/lib/hoeren-data";
import { BANK_HOEREN } from "@/lib/bank-hoeren";
import { BANK2_HOEREN } from "@/lib/bank2-hoeren";
import { BANK3_HOEREN } from "@/lib/bank3-hoeren";
import { BANK4_HOEREN } from "@/lib/bank4-hoeren";
import { BANK5_HOEREN } from "@/lib/bank5-hoeren";
import { BANK6_HOEREN } from "@/lib/bank6-hoeren";

import HoerenClient, { type PublicHoerenText } from "./HoerenClient";

export const metadata: Metadata = {
  title: "محاكي الاستماع (Hören) — Goethe B1 Teil 1",
  description:
    "تدرّب على Hören Teil 1 من امتحان جوته B1: خمسة نصوص قصيرة، كل نص تسمعه مرتين، سؤالان لكل نص، والنص والشرح بالعربية بعد الاعتماد.",
};

// The answer key stays on the server: the browser gets the transcript, the
// questions and the options, and asks for the key after it answers.
function publicTexts(): PublicHoerenText[] {
  return [...PRACTICE_TEXTS, ...BANK_HOEREN, ...BANK2_HOEREN, ...BANK3_HOEREN, ...BANK4_HOEREN, ...BANK5_HOEREN, ...BANK6_HOEREN].map((text) => ({
    id: text.id,
    level: text.level,
    part: text.part,
    title: text.title,
    audioSrc: text.audioSrc,
    audioPending: text.audioPending,
    transcript_de: text.transcript_de,
    items: text.items.map((item) => ({ id: item.id, question: item.question, options: item.options })),
  }));
}

const STUFEN = ["A1", "A2", "B1", "B2"] as const;
type Stufe = (typeof STUFEN)[number];

export default async function HoerenPage({ searchParams }: { searchParams: Promise<{ level?: string }> }) {
  // A lesson links here with its own level, so the student does not have to pick.
  const { level } = await searchParams;
  const startLevel = STUFEN.includes((level ?? "").toUpperCase() as Stufe) ? ((level ?? "").toUpperCase() as Stufe) : undefined;
  // .pf-look carries the approved cream/ink/green accent on this page only.
  return (
    <div className="pf-look">
      <HoerenClient texts={publicTexts()} startLevel={startLevel} />
    </div>
  );
}
