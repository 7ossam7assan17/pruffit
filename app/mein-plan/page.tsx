import type { Metadata } from "next";

import PageHeader from "@/app/components/PageHeader";
import SubTabs from "@/app/components/SubTabs";

import TagesplanClient from "./TagesplanClient";

export const metadata: Metadata = {
  title: "خطتي",
  description:
    "خطة واحدة: تقول هدفك ومستواك، وبعدها مدة التعلم أو وقتك في اليوم (أو تاريخ الامتحان)، والمنصة توزّع دروس المستوى وكلماته على الأيام.",
  alternates: { canonical: "https://pruffit.vercel.app/mein-plan" },
};

export default function MeinPlanPage() {
  return (
    <main dir="rtl" className="mx-auto w-full max-w-3xl">
      <PageHeader
        title="خطتي"
        crumbs={[{ href: "/", label: "الرئيسية" }, { label: "خطتي" }]}
      />
      <div className="px-4 py-4">
        <p className="mb-4 max-w-[46ch] text-sm leading-7 text-slate-600">هدفك ومدة التعلم، والمنصة توزّع الدروس والكلمات على الأيام.</p>
      <SubTabs
        tabs={[
          { href: "/mein-plan", label: "خطتي" },
          { href: "/fortschritt", label: "تقدمي" },
          { href: "/fehlerheft", label: "أخطائي" },
        ]}
      />
        <TagesplanClient />
      </div>
    </main>
  );
}
