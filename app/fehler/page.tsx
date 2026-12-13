import type { Metadata } from "next";
import FehlerClient from "./FehlerClient";

export const metadata: Metadata = {
  title: "خريطة الأخطاء — PrüfFit",
  description:
    "كل خطأ اتسجل عليك متصنّف: أدوات التعريف، ترتيب الكلمات، الأزمنة، حروف الجر، الجمع، الإملاء — بعدد لكل نوع، وكل نوع بيفتحلك الأخطاء نفسها.",
};

export default function FehlerPage() {
  return <FehlerClient />;
}
