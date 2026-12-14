import type { Metadata } from "next";
import EinloesenClient from "@/app/components/EinloesenClient";

export const metadata: Metadata = {
  title: "تفعيل كود — PrüfFit",
  description: "فعّل اشتراكك في PrüfFit بكود التفعيل.",
  robots: { index: false, follow: false },
};

export default function EinloesenPage() {
  return <EinloesenClient />;
}
