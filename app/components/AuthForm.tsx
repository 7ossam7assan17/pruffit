"use client";

import MobileMenu from "@/app/components/MobileMenu";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { syncCardsQuietly } from "@/lib/cards-sync";

const AR_ERRORS: Record<string, string> = {
  "Invalid login credentials": "البريد الإلكتروني أو كلمة السر غير صحيحة.",
  "Email not confirmed": "يجب أن تؤكد البريد أولًا من الرسالة التي أرسلناها.",
  "User already registered": "هذا البريد عليه حساب بالفعل. جرّب تسجيل الدخول.",
  "Password should be at least 6 characters": "كلمة السر لازم تكون ٦ حروف على الأقل.",
};

function arabicError(message: string): string {
  for (const [key, value] of Object.entries(AR_ERRORS)) {
    if (message.toLowerCase().includes(key.toLowerCase())) return value;
  }
  return message;
}

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  // Where to go after signing in: a page that asked for the account first, or
  // the flash cards as before.
  const ziel = () => {
    if (typeof window === "undefined") return "/karten";
    const next = new URLSearchParams(window.location.search).get("next");
    return next && next.startsWith("/") && !next.startsWith("//") ? next : "/karten";
  };

  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const isSignup = mode === "signup";

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const sb = supabase();
    if (!sb) {
      setError("الحسابات غير مهيأة على الموقع الآن.");
      return;
    }
    if (!email.trim() || password.length < 6) {
      setError("اكتب بريد إلكتروني صحيح وكلمة سر ٦ حروف على الأقل.");
      return;
    }

    setLoading(true);
    setError("");
    setNotice("");

    try {
      if (isSignup) {
        const { data, error: signUpError } = await sb.auth.signUp({
          email: email.trim(),
          password,
        });
        if (signUpError) throw signUpError;

        if (data.session) {
          await syncCardsQuietly();
          router.push(ziel());
          return;
        }
        setNotice("بعتنالك رسالة تأكيد على البريد إلكتروني. افتحها واضغط على اللينك، وبعدها سجّل الدخول.");
      } else {
        const { error: signInError } = await sb.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInError) throw signInError;
        await syncCardsQuietly();
        router.push(ziel());
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "حدث خطأ";
      setError(arabicError(message));
    } finally {
      setLoading(false);
    }
  }

  async function sendReset() {
    const sb = supabase();
    if (!sb) {
      setError("الحسابات غير مهيأة على الموقع الآن.");
      return;
    }
    if (!email.trim()) {
      setError("اكتب بريدك أولًا لنرسل لك رابطًا.");
      return;
    }
    setLoading(true);
    setError("");
    setNotice("");
    const { error: resetError } = await sb.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/passwort-neu`,
    });
    setLoading(false);
    if (resetError) {
      setError(resetError.message);
      return;
    }
    setNotice("بعتنالك لينك على البريد إلكتروني. افتحه وحدد كلمة سر جديدة.");
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <header className="relative bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="mr-auto min-[1025px]:hidden"><MobileMenu /></div>
          <Link href="/" className="font-bold text-[var(--green)] text-lg shrink-0">PrüFit</Link>
          <Link href="/karten" className="text-xs sm:text-xs font-medium text-slate-600 hover:text-[var(--green)]">
            بطاقاتي
          </Link>
        </div>
      </header>

      <div className="flex-1 flex items-start justify-center px-4 py-10">
        <div className="w-full max-w-md bg-white p-6 rounded-2xl border border-slate-200">
          <h1 className="text-lg font-bold mb-2">{isSignup ? "حساب جديد" : "تسجيل الدخول"}</h1>
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">
            {isSignup
              ? "حسابك يحفظ بطاقاتك، فتفتحها من أي هاتف أو كمبيوتر."
              : "ادخل لتجد بطاقاتك على أي جهاز."}
          </p>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">البريد إلكتروني</label>
              <input
                type="email"
                dir="ltr"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full border border-slate-300 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-[var(--green)] outline-none"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">كلمة السر</label>
              <input
                type="password"
                dir="ltr"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full border border-slate-300 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-[var(--green)] outline-none"
                placeholder="٦ حروف على الأقل"
                autoComplete={isSignup ? "new-password" : "current-password"}
              />
            </div>

            {error && <p className="text-sm text-red-600 bg-red-50 p-4 rounded-lg">{error}</p>}
            {notice && <p className="text-sm text-emerald-700 bg-[var(--icon-bg)] p-4 rounded-lg">{notice}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[var(--green-deep)] hover:bg-[var(--green-lift)] disabled:bg-slate-200 disabled:text-slate-600 font-semibold py-4 rounded-xl transition"
            >
              {loading ? "لحظة…" : isSignup ? "اعمل الحساب" : "ادخل"}
            </button>
            {!isSignup && (
              <button
                type="button"
                onClick={() => void sendReset()}
                disabled={loading}
                className="w-full text-sm text-[var(--green)] underline disabled:opacity-60"
              >
                نسيت كلمة السر؟
              </button>
            )}
          </form>

          <p className="text-sm text-slate-600 mt-4 text-center">
            {isSignup ? (
              <>عندك حساب؟ <Link href="/login" className="text-[var(--green)] underline">ادخل</Link></>
            ) : (
              <>ليس لديك حساب بعد؟ <Link href="/signup" className="text-[var(--green)] underline">اعمل حساب</Link></>
            )}
          </p>

          <p className="text-xs text-slate-500 mt-4 leading-relaxed">
            لا تريد حسابًا؟ كل شيء يعمل دون تسجيل، وبطاقاتك تُحفظ على جهازك فقط.
          </p>
        </div>
      </div>
    </main>
  );
}
