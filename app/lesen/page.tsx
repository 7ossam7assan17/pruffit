import type { Metadata } from "next";
import LesenClient from "./LesenClient";

export const metadata: Metadata = {
  title: "محاكي القراءة (Lesen) — نصوص B1 و B2 بالوقت",
  description:
    "نصوص قراءة بنمط امتحان جوته B1 و B2 مع وقت محدد وشرح عربي لكل إجابة، ودوس على أي كلمة ألماني تشوف معناها وتحفظها في بطاقاتك.",
};

export default function LesenPage() {
  return <LesenClient />;
}
