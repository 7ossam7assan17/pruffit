import type { Metadata } from "next";
import PrueferClient from "./PrueferClient";

export const metadata: Metadata = {
  title: "ممتحن Sprechen — مثل اللجنة الحقيقية",
  description:
    "ممتحن يتصرف مثل لجنة جوته: يقطعك إن أطلت، ويسأل أسئلة متابعة، ويعترض على الكلام العام، ويلعب دور الشريك في التخطيط والمناقشة. B1 بثلاث مراحل وB2 بمرحلتين، وبعدها تقييم كامل.",
};

export default function PrueferPage() {
  return <PrueferClient />;
}
