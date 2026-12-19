"use client";

// What the account may do, as the database answers it. The browser never decides
// this: my_access is a SECURITY DEFINER function, so a paid account is known to
// be paid by the same source that enforces the limits.
//
// Everything here is additive: a visitor and a free account keep exactly the
// words and buttons they had before.

import Link from "next/link";
import { useEffect, useState } from "react";

import { myAccess, type Access } from "@/lib/access";

export interface PlanState {
  ready: boolean;
  signedIn: boolean;
  paid: boolean;
  plan: string;
  expiresAt?: string;
}

const EMPTY: PlanState = { ready: false, signedIn: false, paid: false, plan: "free" };

export function usePlanState(): PlanState {
  const [state, setState] = useState<PlanState>(EMPTY);

  useEffect(() => {
    let active = true;
    void myAccess().then((access: Access) => {
      if (!active) return;
      const expires = access.expiresAt ? Date.parse(access.expiresAt) : Number.NaN;
      const paid =
        access.signedIn &&
        access.plan !== "free" &&
        (Number.isNaN(expires) || expires > Date.now());
      setState({
        ready: true,
        signedIn: access.signedIn,
        paid,
        plan: access.plan,
        expiresAt: access.expiresAt,
      });
    });
    return () => {
      active = false;
    };
  }, []);

  return state;
}

export function PremiumBadge({ className = "" }: { className?: string }) {
  const plan = usePlanState();
  if (!plan.paid) return null;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900 ${className}`}
    >
      <span aria-hidden="true">★</span> بريميوم
    </span>
  );
}

// The header button. A visitor and a free account see the same words as before.
export function HeaderCta() {
  const plan = usePlanState();
  return (
    <Link
      href="/grader"
      className="flex min-h-11 items-center whitespace-nowrap rounded-lg bg-[#1f5c4a] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#184a3b]"
    >
      {plan.paid ? "صحّح كتابتك" : "جرب التصحيح مجاناً"}
    </Link>
  );
}

export function HeroCta() {
  const plan = usePlanState();
  return (
    <Link href="/lesen" className="hd-btn">
      {plan.paid ? "ابدأ التدريب" : "ابدأ مجانًا"}
    </Link>
  );
}

export function FreePlanCard() {
  const plan = usePlanState();

  if (plan.paid) {
    return (
      <div className="hd-card flex h-full flex-col p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold">اشتراكك ساري</h3>
          <PremiumBadge />
        </div>
        <p className="mt-2 text-sm font-normal text-[var(--muted)]">
          حسابك على الباقة الكاملة، من غير حدود يومية في أي قسم.
          {plan.expiresAt ? ` بيتجدد أو بينتهي في ${new Date(plan.expiresAt).toLocaleDateString("ar-EG-u-nu-latn")}.` : ""}
        </p>
        <Link href="/mein-plan" className="hd-btn mt-6 w-full">
          افتح خطتي
        </Link>
      </div>
    );
  }

  return (
    <div className="hd-card flex h-full flex-col p-6 sm:p-8">
      <h3 className="text-base font-bold">التدريب المجاني</h3>
      <p className="mt-2 text-sm font-normal text-[var(--muted)]">من غير اشتراك ومن غير كارت.</p>
      <ul className="mt-4 flex-1 space-y-2 text-sm font-normal leading-relaxed text-[var(--muted)]">
        <li>
          <bdi dir="ltr">3</bdi> تصحيحات كتابة كل يوم
        </li>
        <li>
          القاموس <bdi dir="ltr">20</bdi> بحث و<bdi dir="ltr">2</bdi> موضوع بطاقات ونصين استماع كل يوم
        </li>
        <li>القراءة والجرامر وبناء الجملة من غير حد</li>
      </ul>
      <Link
        href="/lesen"
        className="mt-6 flex min-h-[3.625rem] items-center justify-center rounded-[0.625rem] border border-[var(--line)] text-center text-sm font-bold text-[var(--ink)] transition hover:border-[var(--ink)]"
      >
        ابدأ مجانًا
      </Link>
    </div>
  );
}
