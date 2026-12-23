"use client";

import { type FormEvent, useEffect, useState } from "react";
import { SUBSCRIPTION_PLAN } from "@/lib/plans";
import { supabase } from "@/lib/supabase";

const number = new Intl.NumberFormat("ar-EG-u-nu-latn");

export default function FoundingOfferCounter() {
  const offer = SUBSCRIPTION_PLAN.foundingOffer!;
  const [count, setCount] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    const db = supabase();
    if (db) void db.rpc("founding_offer_count").then(({ data }) => {
      if (active && typeof data === "number") setCount(data);
    });
    return () => { active = false; };
  }, []);

  async function record(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const db = supabase();
    if (!db || !email.trim() || busy) return;
    setBusy(true);
    setMessage("");
    try {
      const { data, error } = await db.rpc("record_founding_offer", { p_email: email.trim() });
      if (error) throw error;
      if (typeof data?.count === "number") setCount(data.count);
      if (data?.status === "assigned" || data?.status === "already_assigned") {
        setMessage(`سعر الحساب مسجَّل: ${number.format(offer.priceEGP)} جنيه. أكّد المبلغ لصاحب الحساب قبل التحويل.`);
        setEmail("");
      } else if (data?.status === "no_account") {
        setMessage("لا يوجد حساب بهذا البريد. راجع البريد أو اطلب من الطالب أن يسجل أولًا.");
      } else if (data?.status === "full") {
        setMessage(`انتهى العرض. السعر ${number.format(SUBSCRIPTION_PLAN.priceEGP)} جنيه.`);
      } else {
        setMessage("مقدرناش نسجّل السعر للحساب. راجع إنك داخل بحساب مؤلف وجرّب مرة أخرى.");
      }
    } catch {
      setMessage("مقدرناش نسجّل السعر للحساب. حاول مرة أخرى قبل أن تبعت تأكيد السعر.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-slate-900">العرض التأسيسي</h2>
      {count === null ? (
        <p className="mt-2 text-sm text-slate-600">العدد غير ظاهر الآن. حدّث الصفحة قبل أن تأكد سعر.</p>
      ) : (
        <p className="mt-2 text-sm text-slate-700">
          {number.format(count)} من {number.format(offer.accountLimit)} حساب اتأكد له سعر {number.format(offer.priceEGP)} جنيه.
        </p>
      )}
      <form onSubmit={record} className="mt-4 space-y-2">
        <label className="block text-sm text-slate-700">
          بريد إلكتروني حساب الطالب
          <input required type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 block w-full rounded-lg border border-slate-300 px-4 py-2" />
        </label>
        <button disabled={busy || count === null} className="min-h-11 rounded-xl bg-[var(--green-deep)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
          {busy ? "نسجّل…" : "ثبّت أو راجع سعر الحساب"}
        </button>
      </form>
      {message && <p role="status" className="mt-2 text-sm text-slate-700">{message}</p>}
    </section>
  );
}
