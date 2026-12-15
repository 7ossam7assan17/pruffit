"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
        (result.expiresAt ? ` لحد ${new Date(result.expiresAt).toLocaleDateString("ar-EG")}` : "") +
        ".",
    );
    setCode("");
    void myAccess().then(setAccess);
  }

  if (email === null) {
    return (
      <main dir="rtl" className="mx-auto max-w-md px-4 py-16">
        <h1 className="text-2xl font-bold text-slate-900">تفعيل كود</h1>
        <p className="mt-3 text-slate-600">الكود بيتفعل على حسابك، فسجّل الدخول الأول.</p>
        <Link href="/login" className="mt-5 inline-flex rounded-xl bg-slate-900 px-4 py-2 text-white">
          تسجيل الدخول
        </Link>
      </main>
    );
  }

  return (
    <main dir="rtl" className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-bold text-slate-900">تفعيل كود</h1>
      <p className="mt-2 text-sm text-slate-600">
        مسجّل دخول بـ <span dir="ltr">{email}</span>. اكتب الكود اللي معاك.
      </p>

      {access && access.plan !== "free" && (
        <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-900">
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
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-mono"
          />
        </label>
        {message && <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-800">{message}</p>}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white disabled:opacity-60"
        >
          {busy ? "بنفعّل…" : "فعّل الكود"}
        </button>
      </form>

      <p className="mt-4 text-xs text-slate-500">
        الكود بيشتغل مرة واحدة (أو حسب عدد الاستخدامات المحدد له)، ومش بيتحول لحساب تاني.
      </p>
      <div className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
        <p className="font-semibold">لسه معندكش كود؟</p>
        <p className="mt-2">
          عنوان إنستاباي: <span dir="ltr" className="font-mono font-bold">hos1718@instapay</span>
        </p>
        <p>
          رقم المحفظة: <span dir="ltr" className="font-mono font-bold">01027806877</span>
        </p>
        <p className="mt-2">حوّل، وابعت صورة التحويل على واتساب مع إيميل حسابك، وهنبعتلك الكود — بنرد عادةً في نفس اليوم.</p>
        <p className="mt-2">
          التفاصيل كاملة في{" "}
          <Link href="/preise" className="font-semibold underline">
            صفحة الباقات
          </Link>
          .
        </p>
        <a
          href="https://wa.me/201027806877?text=%D8%B9%D8%A7%D9%8A%D8%B2%20%D8%A3%D8%B4%D8%AA%D8%B1%D9%83%20%D9%81%D9%8A%20Pr%C3%BCfFit%20%E2%80%94%20%D9%85%D9%85%D9%83%D9%86%20%D8%A3%D8%B9%D8%B1%D9%81%20%D8%B7%D8%B1%D9%8A%D9%82%D8%A9%20%D8%A7%D9%84%D8%AF%D9%81%D8%B9%D8%9F"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700"
        >
          واتساب 01027806877
        </a>
      </div>
    </main>
  );
}
