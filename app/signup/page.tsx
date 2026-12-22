import type { Metadata } from "next";
import AuthForm from "@/app/components/AuthForm";

export const metadata: Metadata = {
  title: "حساب جديد",
  description: "أنشئ حسابًا في PrüfFit لتتزامن بطاقات المراجعة مع كل أجهزتك.",
};

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
