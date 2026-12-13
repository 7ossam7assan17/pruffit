import type { Metadata } from "next";
import KartenClient from "./KartenClient";

export const metadata: Metadata = {
  title: "بطاقاتي — مراجعة الأخطاء",
  description:
    "كل خطأ بيتصحح في مصحح Schreiben أو الخط أو المحادثة بيتحول لبطاقة مراجعة، مع جدول تكرار متباعد: يوم، ٣ أيام، أسبوع، ٢١ يوم.",
};

export default function KartenPage() {
  return <KartenClient />;
}
