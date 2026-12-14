import type { Metadata } from "next";
import StartClient from "./StartClient";

export const metadata: Metadata = {
  title: "أول أسبوع — امتحان المستوى وخطتك | PrüfFit",
  description:
    "مسار الطالب الجديد: امتحان مستوى قصير (٢٠ سؤال + كتابة قصيرة)، وبعده خطة أسبوع مبنية على أضعف ٣ نقاط عندك، وكل نقطة مربوطة بعقدة في خريطة الجرامر.",
};

export default function StartPage() {
  return <StartClient />;
}
