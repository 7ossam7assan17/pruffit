"use client";

import { useEffect, useState } from "react";
import type { Plan } from "@/lib/plans";
import { supabase } from "@/lib/supabase";

// سعر واحد كبير، والرقم القديم مشطوب جنبه، والمدة ليست هنا (فوق الكروت مرة واحدة).
export default function FoundingOffer({ plan }: { plan: Plan }) {
  const [used, setUsed] = useState<number | null>(null);
  useEffect(() => {
    let live = true;
    const db = supabase();
    if (db) void db.rpc("founding_offer_count").then(({ data }) => {
      if (live && typeof data === "number") setUsed(data);
    });
    return () => { live = false; };
  }, []);

  const offer = plan.foundingOffer;
  if (!offer) {
    return (
      <p className="mt-4 flex items-baseline gap-2">
        <span className="text-[2.5rem] font-bold leading-none tabular-nums">
          <bdi dir="ltr">{plan.priceEGP}</bdi>
        </span>
        <span className="text-sm opacity-70">جنيه</span>
      </p>
    );
  }
  const ended = used !== null && used >= offer.accountLimit;

  if (ended) {
    return (
      <div className="mt-4">
        <p className="flex items-baseline gap-2">
          <span className="text-[2.5rem] font-bold leading-none tabular-nums">
            <bdi dir="ltr">{plan.priceEGP}</bdi>
          </span>
          <span className="text-sm opacity-70">جنيه</span>
        </p>
        <p className="mt-2 text-xs opacity-60">انتهى العرض التأسيسي.</p>
      </div>
    );
  }

  return (
    <div className="mt-4">
      <p className="flex flex-nowrap items-baseline gap-x-2">
        <span className="text-[2.5rem] font-bold leading-none tabular-nums">
          <bdi dir="ltr">{offer.priceEGP}</bdi>
        </span>
        <span className="text-sm opacity-70">جنيه</span>
        <span className="text-xs line-through opacity-45 tabular-nums">
          <bdi dir="ltr">{plan.priceEGP}</bdi>
        </span>
      </p>
      <p className="mt-1 text-xs text-slate-500">لمدة {plan.nameAr}</p>
      <p className="mt-2 text-xs opacity-60">
        عرض تأسيسي لأول <bdi dir="ltr">{offer.accountLimit}</bdi> حساب، وبعدها{" "}
        <bdi dir="ltr">{plan.priceEGP}</bdi> جنيه.
      </p>
    </div>
  );
}
