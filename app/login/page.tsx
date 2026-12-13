import type { Metadata } from "next";
import AuthForm from "@/app/components/AuthForm";

export const metadata: Metadata = {
  title: "تسجيل الدخول",
  description: "ادخل على حسابك في PrüfFit عشان بطاقات المراجعة تتزامن مع كل أجهزتك.",
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
