import type { Metadata } from "next";
import ModellsatzClient from "./ModellsatzClient";

export const metadata: Metadata = {
  title: "امتحان تجريبي كامل (Modellsatz)",
  description:
    "امتحان جوته تجريبي بالوقت: Lesen ثم Hören ثم Schreiben ثم Sprechen، بدرجة لكل قسم ومجموع من 100 ومراجعة الأخطاء.",
};

export default function ModellsatzPage() {
  return <ModellsatzClient />;
}
