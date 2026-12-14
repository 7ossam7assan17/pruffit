import type { Metadata } from "next";
import ResetPasswordClient from "@/app/components/ResetPasswordClient";

export const metadata: Metadata = {
  title: "كلمة سر جديدة — PrüfFit",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return <ResetPasswordClient />;
}
