import type { Metadata } from "next";
import EinstufungClient from "./EinstufungClient";

export const metadata: Metadata = {
  title: "تحديد المستوى — PrüfFit",
  description:
    "امتحان تحديد مستوى في عشر دقايق: عشرة أسئلة بتتغير حسب إجاباتك من A1 لـ B2، وفي الآخر حكم واضح بمستواك مع تفصيل كل مستوى وأجوبة الأسئلة.",
};

export default function EinstufungPage() {
  return <EinstufungClient />;
}
