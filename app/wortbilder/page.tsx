import type { Metadata } from "next";
import WortbilderClient from "./WortbilderClient";
import { ALL_WORTBILDER, THEMEN } from "@/lib/wortbilder-data";

export const metadata: Metadata = {
  title: "بطاقات الكلمات بالصور | PrüfFit",
  description:
    `مفردات ألماني بالصور: ${ALL_WORTBILDER.length} كلمة في ${THEMEN.length} موضوع، مع شرح عربي وجمل ألماني مترجمة.`,
};

export default function WortbilderPage() {
  return <WortbilderClient words={ALL_WORTBILDER} />;
}
