import type { Metadata } from "next";

import { QUESTIONS } from "@/lib/placement-bank";

import EinstufungClient, { type PublicPlacementQuestion } from "./EinstufungClient";

export const metadata: Metadata = {
  alternates: { canonical: "/einstufung" },
  title: "تحديد المستوى",
  description:
    "امتحان تحديد مستوى في عشر دقائق: عشرة أسئلة تتغير حسب إجاباتك من A1 لـ B2، وفي الآخر حكم واضح بمستواك مع تفصيل كل مستوى وأجوبة الأسئلة.",
};

// The answer key stays on the server: the browser gets the questions and the
// options, and asks for each verdict as it answers.
function publicBank(): PublicPlacementQuestion[] {
  return QUESTIONS.map((question) => ({
    id: question.id,
    level: question.level,
    prompt: question.prompt,
    options: question.options,
    topic: question.topic,
    skill: question.skill,
  }));
}

export default function EinstufungPage() {
  return <EinstufungClient bank={publicBank()} />;
}
