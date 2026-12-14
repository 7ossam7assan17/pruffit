import type { Metadata } from "next";
import PrueferClient from "./PrueferClient";

export const metadata: Metadata = {
  title: "ممتحن Sprechen — زي اللجنة الحقيقية",
  description:
    "ممتحن بيتصرف زي لجنة جوته: بيقطعك لو طولت، بيسأل أسئلة متابعة، بيعترض على الكلام العام، ويلعب دور الشريك في التخطيط والمناقشة. B1 بتلات مراحل وB2 بمرحلتين، وبعدها تقييم كامل.",
};

export default function PrueferPage() {
  return <PrueferClient />;
}
