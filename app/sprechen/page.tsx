import type { Metadata } from "next";
import SprechenClient from "./SprechenClient";

export const metadata: Metadata = {
  title: "تمرين تقديم نفسك (Sich vorstellen) — تسخين قبل Sprechen",
  description:
    "تمرين تسخين لتقديم نفسك بالألماني بصوتك مع تقييم فوري بالعربي. ملاحظة: الجزء الرسمي الأول في Goethe B1 هو التخطيط المشترك (gemeinsam planen)، وده موجود في صفحة التخطيط وفي ممتحن Sprechen.",
};

export default function SprechenPage() {
  return <SprechenClient />;
}
