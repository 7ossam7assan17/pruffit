import type { Metadata } from "next";
import GrammatikClient from "./GrammatikClient";

export const metadata: Metadata = {
  title: "خريطة الجرامر — قواعد B1 و B2 على خريطة واحدة",
  description:
    "خريطة تفاعلية لقواعد الألماني اللي بتجيلك في امتحان جوته B1 و B2: الأزمنة والحالات وحروف الجر وترتيب الجملة والأفعال والروابط، بشرح عربي وأمثلة وتدريبات.",
};

export default function GrammatikPage() {
  return <GrammatikClient />;
}
