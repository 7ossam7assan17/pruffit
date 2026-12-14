import type { Metadata } from "next";
import UebungenClient from "@/app/components/UebungenClient";

export const metadata: Metadata = {
  title: "تمارين إضافية — PrüfFit",
  description:
    "تمارين منشورة من قاعدة البيانات: قراءة واستماع وكتابة ومحادثة، بمستويات B1 وB2، مع الإجابة الصحيحة وشرحها بالعربي.",
};

export default function UebungenPage() {
  return <UebungenClient />;
}
