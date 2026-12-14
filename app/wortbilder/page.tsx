import type { Metadata } from "next";
import WortbilderClient from "./WortbilderClient";
import { ALL_WORTBILDER } from "@/lib/wortbilder-data";

export const metadata: Metadata = {
  title: "بطاقات الكلمات بالصور | PrüfFit",
  description:
    "مفردات امتحان جوته اللي بتتكرر، ٢٠٠ كلمة مقسمة على ١٦ موضوع، كل كلمة برسمة توضحها ومعناها بالعربي وجملة ألمانية صحيحة وترجمتها.",
};

export default function WortbilderPage() {
  return <WortbilderClient words={ALL_WORTBILDER} />;
}
