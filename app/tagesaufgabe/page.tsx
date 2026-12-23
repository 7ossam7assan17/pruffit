import type { Metadata } from "next";
import DailyClient from "./DailyClient";

export const metadata: Metadata = {
  title: "تحدي اليوم — أربع أسئلة في دقيقتين",
  description:
    "تحدي يومي قصير: نص قراءة و٤ أسئلة تتغير كل يوم، مع سلسلة أيام تزيد عندما تنجزه كل يوم. مبني على نفس نصوص القراءة الحقيقية.",
};

export default function TagesaufgabePage() {
  return <DailyClient />;
}
