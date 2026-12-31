import type { Metadata } from "next";

import { READING_TESTS } from "@/lib/lesen-data";
import { READING_EXTRA } from "@/lib/lesen-extra";
import { READING_EXTRA_3 } from "@/lib/lesen-extra-3";
import { BANK_LESEN } from "@/lib/bank-lesen";
import { BANK2_LESEN } from "@/lib/bank2-lesen";
import { BANK3_LESEN } from "@/lib/bank3-lesen";
import { BANK4_LESEN } from "@/lib/bank4-lesen";
import { BANK6_LESEN } from "@/lib/bank6-lesen";
import { BANK13_LESEN } from "@/lib/bank13-lesen";
import { BANK14_LESEN } from "@/lib/bank14-lesen";
import { BANK15_LESEN } from "@/lib/bank15-lesen";
import { BANK16_LESEN } from "@/lib/bank16-lesen";
import { BANK17_LESEN } from "@/lib/bank17-lesen";
import { BANK18_LESEN } from "@/lib/bank18-lesen";
import { BANK19_LESEN } from "@/lib/bank19-lesen";
import { BANK20_LESEN } from "@/lib/bank20-lesen";
import { BANK21_LESEN } from "@/lib/bank21-lesen";

import LesenClient, { type PublicTest } from "./LesenClient";

export const metadata: Metadata = {
  alternates: { canonical: "/lesen" },
  title: "محاكي القراءة (Lesen) — نصوص B1 و B2 بالوقت",
  description:
    "نصوص قراءة بنمط امتحان جوته B1 و B2 مع وقت محدد وشرح عربي لكل إجابة، واضغط على أي كلمة ألمانية لترى معناها وتحفظها في بطاقاتك.",
};

// The answer key stays on the server: the browser gets the passage, the
// questions and the options, and asks for the key after it answers.
function publicTests(): PublicTest[] {
  return [...READING_TESTS, ...READING_EXTRA, ...READING_EXTRA_3, ...BANK_LESEN, ...BANK2_LESEN, ...BANK3_LESEN, ...BANK4_LESEN, ...BANK6_LESEN, ...BANK13_LESEN, ...BANK14_LESEN, ...BANK15_LESEN, ...BANK16_LESEN, ...BANK17_LESEN, ...BANK18_LESEN, ...BANK19_LESEN, ...BANK20_LESEN, ...BANK21_LESEN].map((test) => ({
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
      reference: question.reference,
    })),
  }));
}

export default function LesenPage() {
  return <LesenClient tests={publicTests()} />;
}
