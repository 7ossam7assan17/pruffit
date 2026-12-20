import type { Metadata } from "next";

import FehlerheftClient from "./FehlerheftClient";
import SubTabs from "@/app/components/SubTabs";

export const metadata: Metadata = {
  title: "دفتر الأخطاء",
  description:
    "كل سؤال غلطت فيه في أي تدريب أو امتحان بيتجمع هنا مع إجابتك والإجابة الصح وسببها، ومقسم بالمهارة. راجع أخطاءك لحد ما تخرج من الدفتر بعد إجابتين صح ورا بعض.",
  alternates: { canonical: "https://pruffit.vercel.app/fehlerheft" },
};

export default function FehlerheftPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-5xl px-4 pt-4">
        <SubTabs tabs={[{ href: "/fehlerheft", label: "دفتر الأخطاء" }, { href: "/fehler", label: "خريطة الأخطاء" }]} />
      </div>
      <FehlerheftClient />
    </>
  );
}
