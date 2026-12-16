import type { Metadata } from "next";
import PreiseClient from "@/app/components/PreiseClient";

export const metadata: Metadata = {
  title: "الباقات والأسعار",
  description:
    "باقات PrüfFit: تدريب مجاني، واشتراك لمدة 3 شهور. الأسعار بالجنيه المصري، والتفعيل بكود.",
};

export default function PreisePage() {
  return <PreiseClient />;
}
