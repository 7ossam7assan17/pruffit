import type { Metadata } from "next";
import AuthForm from "@/app/components/AuthForm";

export const metadata: Metadata = {
  title: "حساب جديد",
  description: "اعمل حساب في PrüfFit عشان بطاقات المراجعة تتزامن مع كل أجهزتك.",
};

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
