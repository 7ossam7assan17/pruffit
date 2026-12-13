import type { Metadata } from "next";
import ModellsatzClient from "./ModellsatzClient";

export const metadata: Metadata = {
  title: "تدريب بالوقت على ترتيب الامتحان (Modellsatz مصغّر)",
  description:
    "تدريب بالوقت على ترتيب امتحان جوته: Lesen ثم Hören ثم Schreiben ثم Sprechen، بأوقات تدريب مضغوطة ومكتوب جنبها الوقت الرسمي لكل قسم. الدرجة تدريب مش درجة جوته.",
};

export default function ModellsatzPage() {
  return <ModellsatzClient />;
}
