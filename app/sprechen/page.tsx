import type { Metadata } from "next";
import SprechenClient from "./SprechenClient";

export const metadata: Metadata = {
  title: "محاكي المحادثة (Sprechen) — Goethe B1 Teil 1",
  description:
    "سجّل إجابتك في Sprechen Teil 1 (Sich vorstellen) من المتصفح، واسمع تقييم فوري على معايير جوته الأربعة مع شرح كل خطأ بالعربي.",
};

export default function SprechenPage() {
  return <SprechenClient />;
}
