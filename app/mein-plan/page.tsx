import type { Metadata } from "next";

import PageIntro from "@/app/components/PageIntro";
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
    <main dir="rtl" className="mx-auto w-full max-w-3xl px-4 py-8">
      <PageIntro kicker="PLAN" title="خطتي" lead="هدفك ومدة التعلم، والمنصة توزّع الدروس والكلمات على الأيام." />
      <SubTabs
        tabs={[
          { href: "/mein-plan", label: "خطتي" },
          { href: "/fortschritt", label: "تقدمي" },
          { href: "/fehlerheft", label: "أخطائي" },
        ]}
      />
      <TagesplanClient />
    </main>
  );
}
