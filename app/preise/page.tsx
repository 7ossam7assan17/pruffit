import type { Metadata } from "next";
import PreiseClient from "@/app/components/PreiseClient";

export const metadata: Metadata = {
  title: "الباقات والأسعار — PrüfFit",
  description:
    "باقات PrüfFit: مجاني محدود، شهري، ثلاثة شهور، وسنوي. الأسعار بالجنيه المصري، والتفعيل بكود من غير كارت.",
};

export default function PreisePage() {
  return <PreiseClient />;
}
