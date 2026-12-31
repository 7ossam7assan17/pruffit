import type { Metadata } from "next";

import SupportClient from "@/app/components/SupportClient";

export const metadata: Metadata = {
  title: "الدعم",
  description: "لو وقفت في حاجة داخل PrüFit، اكتب لنا هنا أو راسلنا على واتساب ونرد عليك.",
};

export default function SupportPage() {
  return <SupportClient />;
}
