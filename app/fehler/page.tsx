import type { Metadata } from "next";
import FehlerClient from "./FehlerClient";

export const metadata: Metadata = {
  title: "خريطة الأخطاء",
  description:
    "كل خطأ يُسجَّل عليك مصنَّفًا: أدوات التعريف، ترتيب الكلمات، الأزمنة، حروف الجر، الجمع، الإملاء — بعدد لكل نوع، وكل نوع يفتح الأخطاء نفسها.",
};

export default function FehlerPage() {
  return <FehlerClient />;
}
