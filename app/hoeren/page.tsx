import type { Metadata } from "next";
import HoerenClient from "./HoerenClient";

export const metadata: Metadata = {
  title: "محاكي الاستماع (Hören) — Goethe B1 Teil 1",
  description:
    "تدرّب على Hören Teil 1 من امتحان جوته B1: خمسة نصوص قصيرة، كل نص تسمعه مرتين، سؤالان لكل نص، والنص والشرح بالعربي بعد الاعتماد.",
};

export default function HoerenPage() {
  return <HoerenClient />;
}
