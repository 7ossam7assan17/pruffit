import type { Metadata } from "next";

import { READING_TESTS } from "@/lib/lesen-data";
import { textsForLevel } from "@/lib/hoeren-data";

import ModellsatzClient, { type PublicTest, type PublicText } from "./ModellsatzClient";

export const metadata: Metadata = {
  title: "تدريب بالوقت على ترتيب الامتحان (Modellsatz مصغّر)",
  description:
    "تدريب موقوت على ترتيب امتحان جوته: Lesen ثم Hören ثم Schreiben ثم Sprechen، بأوقات تدريب مضغوطة ومكتوب بجانبها الوقت الرسمي لكل قسم. الدرجة تدريب لا درجة جوته.",
};

// The answer key stays on the server: the browser gets the texts, the questions
// and the options, and asks for the key when the attempt is handed in.
function publicTests(): PublicTest[] {
  return READING_TESTS.map((test) => ({
    id: test.id,
    level: test.level,
    part: test.part,
    title: test.title,
    instruction_ar: test.instruction_ar,
    passage: test.passage,
    questions: test.questions.map((question) => ({
      id: question.id,
      text: question.text,
      options: question.options,
    })),
  }));
}

function publicTexts(): Record<"B1" | "B2", PublicText[]> {
  return {
    B1: textsForLevel("B1").map((text) => ({
      id: text.id,
      level: text.level,
      part: text.part,
      title: text.title,
      audioSrc: text.audioSrc,
      audioPending: text.audioPending,
      transcript_de: text.transcript_de,
      items: text.items.map((item) => ({ id: item.id, question: item.question, options: item.options })),
    })),
    B2: textsForLevel("B2").map((text) => ({
      id: text.id,
      level: text.level,
      part: text.part,
      title: text.title,
      audioSrc: text.audioSrc,
      audioPending: text.audioPending,
      transcript_de: text.transcript_de,
      items: text.items.map((item) => ({ id: item.id, question: item.question, options: item.options })),
    })),
  };
}

export default function ModellsatzPage() {
  return <ModellsatzClient lesenTests={publicTests()} hoerenTexts={publicTexts()} />;
}
