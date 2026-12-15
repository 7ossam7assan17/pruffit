import type { Metadata } from "next";

import FehlerheftClient from "./FehlerheftClient";

export const metadata: Metadata = {
  title: "دفتر الأخطاء",
  description:
    "كل سؤال غلطت فيه في أي تدريب أو امتحان بيتجمع هنا مع إجابتك والإجابة الصح وسببها، ومقسم بالمهارة. راجع أخطاءك لحد ما تخرج من الدفتر بعد إجابتين صح ورا بعض.",
  alternates: { canonical: "https://pruffit.vercel.app/fehlerheft" },
};

export default function FehlerheftPage() {
  return <FehlerheftClient />;
}
