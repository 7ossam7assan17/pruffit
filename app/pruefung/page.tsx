import type { Metadata } from "next";
import FullExamClient from "@/app/components/FullExamClient";

export const metadata: Metadata = {
  title: "امتحان كامل بالوقت — PrüfFit",
  description:
    "امتحان تجريبي كامل بترتيب جوته: قراءة ثم استماع ثم كتابة ثم محادثة، بمؤقت واحد متواصل وتقرير نهائي بنقاط كل جزء وحد النجاح.",
};

export default function PruefungPage() {
  return <FullExamClient />;
}
