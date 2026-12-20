import type { Metadata } from "next";
import WoerterbuchClient from "./WoerterbuchClient";
import SubTabs from "@/app/components/SubTabs";

export const metadata: Metadata = {
  title: "القاموس الألماني العربي",
  description:
    "قاموس ألماني عربي للمستوى B1 و B2: معنى الكلمة بالعربي، أداة التعريف والجمع، مثال من المصدر، ونطق، مع إضافة الكلمة لبطاقات المراجعة.",
};

export default function WoerterbuchPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-5xl px-4 pt-4">
        <SubTabs tabs={[{ href: "/woerterbuch", label: "القاموس" }, { href: "/wortbilder", label: "بطاقات الكلمات" }]} />
      </div>
      <WoerterbuchClient />
    </>
  );
}
