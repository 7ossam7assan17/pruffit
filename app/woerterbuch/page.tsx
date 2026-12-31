import type { Metadata } from "next";
import WoerterbuchClient from "./WoerterbuchClient";
import SubTabs from "@/app/components/SubTabs";
import PageHeader from "@/app/components/PageHeader";

export const metadata: Metadata = {
  alternates: { canonical: "/woerterbuch" },
  title: "القاموس الألماني العربي",
  description:
    "قاموس ألماني عربي للمستوى B1 و B2: معنى الكلمة بالعربية، أداة التعريف والجمع، مثال من المصدر، ونطق، مع إضافة الكلمة لبطاقات المراجعة.",
};

export default function WoerterbuchPage() {
  return (
    <>
      <PageHeader
        title="القاموس الألماني العربي"
        crumbs={[{ href: "/", label: "الرئيسية" }, { label: "القاموس" }]}
      />
      <div className="mx-auto w-full max-w-5xl px-4 pt-4">
        <SubTabs tabs={[{ href: "/woerterbuch", label: "القاموس" }, { href: "/wortbilder", label: "بطاقات الكلمات" }]} />
      </div>
      <WoerterbuchClient />
    </>
  );
}
