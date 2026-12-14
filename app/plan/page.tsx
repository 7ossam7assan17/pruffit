import type { Metadata } from "next";
import PlanClient from "./PlanClient";

export const metadata: Metadata = {
  title: "خطة الأسبوع — PrüfFit",
  description:
    "خطة مذاكرة أسبوعية متولدة من نتايجك المحفوظة: كل يوم تاسك واحد واضح على أضعف قسم عندك، ومراجعة بطاقاتك المستحقة، وتدريب بالوقت على ترتيب الامتحان في آخر الأسبوع.",
};

export default function PlanPage() {
  return <PlanClient />;
}
