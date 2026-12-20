import type { Metadata } from "next";
import GrammatikClient from "./GrammatikClient";
import SubTabs from "@/app/components/SubTabs";

export const metadata: Metadata = {
  title: "خريطة الجرامر — قواعد A1 و A2 و B1 و B2 على خريطة واحدة",
  description:
    "خريطة تفاعلية لقواعد الألماني من A1 لـ B2: كل قواعد المستويات الأربعة: الأزمنة والحالات وحروف الجر وترتيب الجملة والأفعال والروابط، بشرح عربي وأمثلة وتدريبات.",
};

export default function GrammatikPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-5xl px-4 pt-4">
        <SubTabs tabs={[{ href: "/grammatik", label: "خريطة الجرامر" }, { href: "/satzbau", label: "خريطة الجملة" }]} />
      </div>
      <GrammatikClient />
    </>
  );
}
