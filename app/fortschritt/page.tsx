import type { Metadata } from "next";
import FortschrittClient from "./FortschrittClient";

export const metadata: Metadata = {
  title: "تقدمي — درجة الجاهزية للامتحان",
  description:
    "درجة PrüfFit محسوبة من نتايجك المحفوظة فقط: متوسط كل قسم، أضعف معيار في التصحيح، جاهزيتك لكل مستوى B1 و B2، وتطور درجاتك آخر ١٢ محاولة.",
};

export default function FortschrittPage() {
  return <FortschrittClient />;
}
