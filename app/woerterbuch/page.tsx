import type { Metadata } from "next";
import WoerterbuchClient from "./WoerterbuchClient";

export const metadata: Metadata = {
  title: "القاموس الألماني العربي",
  description:
    "قاموس ألماني عربي للمستوى B1 و B2: معنى الكلمة بالعربي، أداة التعريف والجمع، مثال من المصدر، ونطق، مع إضافة الكلمة لبطاقات المراجعة.",
};

export default function WoerterbuchPage() {
  return <WoerterbuchClient />;
}
