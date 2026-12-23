import type { Metadata } from "next";
import SatzbauClient from "./SatzbauClient";

export const metadata: Metadata = {
  title: "خريطة الجملة الحية — اسحب أجزاء الجملة وشوف الحالة تتغير",
  description:
    "اسحب أجزاء الجملة الألمانية بإيدك: الجملة تُبنى في نفس اللحظة، وحالة الاسم (Akkusativ/Dativ) تتغير مع الحركة، وتحت الجملة سبب التغيير بالعربية.",
};

export default function SatzbauPage() {
  return <SatzbauClient />;
}
