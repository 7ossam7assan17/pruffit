"use client";

import PageIntro from "@/app/components/PageIntro";
import { useEffect, useState } from "react";
import Link from "next/link";
import TransferInstructions from "./TransferInstructions";
import { supabase } from "@/lib/supabase";
import { myAccess, reasonAr, redeem, type Access } from "@/lib/access";

export default function EinloesenClient() {
  const [email, setEmail] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [access, setAccess] = useState<Access | null>(null);

  useEffect(() => {
    const sb = supabase();
    if (!sb) return;
    sb.auth.getSession().then(({ data }) => setEmail(data.session?.user.email ?? null));
    void myAccess().then(setAccess);
  }, []);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!code.trim()) {
      setMessage("اكتب الكود الأول.");
      return;
    }
    setBusy(true);
    setMessage("");
    const result = await redeem(code);
    setBusy(false);
    if (!result.ok) {
      setMessage(reasonAr(result.reason));
      return;
    }
    setMessage(
      `اتفعّل. باقتك ${result.plan}` +
        (result.expiresAt ? ` لحد ${new Date(result.expiresAt).toLocaleDateString("ar-EG-u-nu-latn")}` : "") +
        ".",
    );
    setCode("");
    void myAccess().then(setAccess);
  }

  if (email === null) {
    return (
      <main dir="rtl" className="mx-auto max-w-md px-4 py-16">
        <PageIntro kicker="AKTIVIERUNG" title="فعّل اشتراكك" lead="اكتب كود التفعيل اللي وصلك على واتساب بعد التحويل." />
        <p className="mt-4 text-slate-600">الكود بيتفعل على حسابك، فسجّل الدخول الأول.</p>
        <Link href="/login" className="min-h-11 mt-6 inline-flex rounded-xl bg-[var(--green-deep)] px-4 py-2 text-white hover:bg-[var(--green-lift)]">
          تسجيل الدخول
        </Link>
        <TransferInstructions />
      </main>
    );
  }

  return (
    <main dir="rtl" className="mx-auto max-w-md px-4 py-16">
      <PageIntro kicker="AKTIVIERUNG" title="فعّل اشتراكك" lead="اكتب كود التفعيل اللي وصلك على واتساب بعد التحويل." />
      <p className="mt-2 text-sm text-slate-600">
        مسجّل دخول بـ <span dir="ltr">{email}</span>. اكتب الكود اللي معاك.
      </p>

      {access && access.plan !== "free" && (
        <p className="mt-4 rounded-xl bg-[var(--icon-bg)] p-4 text-sm text-[var(--green)]">
          عندك اشتراك شغّال دلوقتي ({access.plan}). الكود الجديد بيضيف المدة على نهاية الاشتراك الحالي.
        </p>
      )}

      <form onSubmit={submit} className="mt-6 space-y-4">
        <label className="block text-sm">
          <span className="text-slate-700">كود التفعيل</span>
          <input
            dir="ltr"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="PF-XXXX-XXXX"
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-2 font-mono"
          />
        </label>
        {message && <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-800">{message}</p>}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-[var(--green-deep)] py-4 font-semibold text-white disabled:opacity-60"
        >
          {busy ? "بنفعّل…" : "فعّل الكود"}
        </button>
      </form>

      <p className="mt-4 text-xs text-slate-500">
        الكود بيشتغل مرة واحدة (أو حسب عدد الاستخدامات المحدد له)، ومش بيتحول لحساب تاني.
      </p>
      <TransferInstructions />
    </main>
  );
}
