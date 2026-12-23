import type { Metadata } from "next";
import StartClient from "./StartClient";

export const metadata: Metadata = {
  title: "أول أسبوع — امتحان المستوى وخطتك",
  description:
    "مسار الطالب الجديد: امتحان مستوى قصير (٢٠ سؤال + كتابة قصيرة)، وبعده خطة أسبوع مبنية على أضعف ٣ نقاط عندك، وكل نقطة مربوطة بعقدة في خريطة القواعد.",
};

export default function StartPage() {
  return <StartClient />;
}
