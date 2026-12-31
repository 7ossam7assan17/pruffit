import type { Metadata } from "next";
import UebungenClient from "@/app/components/UebungenClient";
import SubTabs from "@/app/components/SubTabs";

export const metadata: Metadata = {
  alternates: { canonical: "/uebungen" },
  title: "تمارين إضافية",
  description:
    "تمارين منشورة من قاعدة البيانات: قراءة واستماع وكتابة ومحادثة، بمستويات A1 وA2 وB1 وB2، مع الإجابة الصحيحة وشرحها بالعربية.",
};

export default function UebungenPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-5xl px-4 pt-4">
        <SubTabs tabs={[{ href: "/uebungen", label: "كل التمارين" }, { href: "/lesen", label: "قراءة" }, { href: "/hoeren", label: "استماع" }]} />
      </div>
      <UebungenClient />
    </>
  );
}
