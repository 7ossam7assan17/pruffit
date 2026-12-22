import type { Metadata } from "next";

import ZertifikatClient from "./ZertifikatClient";

export const metadata: Metadata = {
  title: "شهادة PrüfFit",
  description:
    "شهادة PrüfFit لجاهزية امتحان جوته B1: تصدر حين تصل إلى 60 من 100 في الأجزاء الأربعة. تقدير جاهزية من منصة تدريب مستقلة، لا شهادة رسمية من معهد جوته.",
};

export default function ZertifikatPage() {
  return <ZertifikatClient />;
}
