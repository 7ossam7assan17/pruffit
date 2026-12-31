import type { Metadata } from "next";
import GrammatikClient from "./GrammatikClient";
import SubTabs from "@/app/components/SubTabs";
import PageHeader from "@/app/components/PageHeader";

export const metadata: Metadata = {
  alternates: { canonical: "/grammatik" },
  title: "خريطة القواعد — قواعد A1 و A2 و B1 و B2 على خريطة واحدة",
  description:
    "خريطة تفاعلية لقواعد الألماني من A1 لـ B2: كل قواعد المستويات الأربعة: الأزمنة والحالات وحروف الجر وترتيب الجملة والأفعال والروابط، بشرح عربي وأمثلة وتدريبات.",
};

export default function GrammatikPage() {
  return (
    <>
      <PageHeader
        title="خريطة القواعد"
        crumbs={[
          { href: "/", label: "الرئيسية" },
          { href: "/mein-plan", label: "خطتي" },
          { label: "خريطة القواعد" },
        ]}
      />
      <div className="mx-auto w-full max-w-5xl px-4 pt-4">
        <SubTabs tabs={[{ href: "/grammatik", label: "خريطة القواعد" }, { href: "/satzbau", label: "خريطة الجملة" }]} />
      </div>
      <GrammatikClient />
    </>
  );
}
