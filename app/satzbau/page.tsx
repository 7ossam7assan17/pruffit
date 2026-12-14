import type { Metadata } from "next";
import SatzbauClient from "./SatzbauClient";

export const metadata: Metadata = {
  title: "خريطة الجملة الحية — اسحب أجزاء الجملة وشوف الحالة بتتغير | PrüfFit",
  description:
    "اسحب أجزاء الجملة الألمانية بإيدك: الجملة بتتبني في نفس اللحظة، وحالة الاسم (Akkusativ/Dativ) بتتغير مع الحركة، وتحت الجملة سبب التغيير بالعربي.",
};

export default function SatzbauPage() {
  return <SatzbauClient />;
}
