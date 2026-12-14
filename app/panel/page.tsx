import type { Metadata } from "next";
import PanelClient from "@/app/components/PanelClient";

export const metadata: Metadata = {
  title: "لوحة التأليف — PrüfFit",
  robots: { index: false, follow: false },
};

export default function PanelPage() {
  return <PanelClient />;
}
