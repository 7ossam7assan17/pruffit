import type { Metadata } from "next";

import FehlerheftClient from "./FehlerheftClient";
import SubTabs from "@/app/components/SubTabs";
import PageHeader from "@/app/components/PageHeader";

export const metadata: Metadata = {
  title: "دفتر الأخطاء",
  description:
    "كل سؤال أخطأت فيه في أي تدريب أو امتحان يُجمع هنا مع إجابتك والإجابة الصحيحة وسببها، ومقسم بالمهارة. راجع أخطاءك حتى يخرج من الدفتر بعد إجابتين صحيحتين متتاليتين.",
  alternates: { canonical: "https://pruffit.vercel.app/fehlerheft" },
};

export default function FehlerheftPage() {
  return (
    <>
      <PageHeader
        title="دفتر الأخطاء"
        crumbs={[
          { href: "/", label: "الرئيسية" },
          { href: "/mein-plan", label: "خطتي" },
          { label: "دفتر الأخطاء" },
        ]}
      />
      <div className="mx-auto w-full max-w-5xl px-4 pt-4">
        <SubTabs tabs={[{ href: "/fehlerheft", label: "دفتر الأخطاء" }, { href: "/fehler", label: "خريطة الأخطاء" }]} />
      </div>
      <FehlerheftClient />
    </>
  );
}
