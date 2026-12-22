import type { Metadata } from "next";
import AuthForm from "@/app/components/AuthForm";

export const metadata: Metadata = {
  title: "تسجيل الدخول",
  description: "ادخل إلى حسابك في PrüfFit لتتزامن بطاقات المراجعة مع كل أجهزتك.",
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
