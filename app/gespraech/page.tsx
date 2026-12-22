import type { Metadata } from "next";
import GespraechClient from "./GespraechClient";

export const metadata: Metadata = {
  title: "دروس المحادثة — حوارات حقيقية B1 و B2",
  description:
    "ستة مواقف من الحياة في ألمانيا: الطبيب، الشقة، مقابلة العمل، المطعم، المصلحة، والكلام العابر. الـAI يلعب الطرف الآخر بالألمانية، وأنت ترد بصوتك، وفي الآخر تصحيح كامل.",
};

export default function GespraechPage() {
  return <GespraechClient />;
}
