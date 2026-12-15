"use client";

import { useEffect, useState } from "react";
import type { Plan } from "@/lib/plans";
import { supabase } from "@/lib/supabase";

const number = new Intl.NumberFormat("ar-EG");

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
  if (!offer) return null;
  const ended = used !== null && used >= offer.accountLimit;

  return (
    <div className="mb-3 mt-2 rounded-xl bg-blue-50 p-3 text-sm text-blue-900">
      <p className="font-bold">
        {ended ? "العرض التأسيسي خلص" : `عرض تأسيسي: ${number.format(offer.priceEGP)} جنيه / ${plan.nameAr}`}
      </p>
      <p>
        {ended
          ? `السعر دلوقتي ${number.format(plan.priceEGP)} جنيه / ${plan.nameAr}.`
          : `لأول ${number.format(offer.accountLimit)} حساب يشتركوا بس. بعدها ${number.format(plan.priceEGP)} جنيه / ${plan.nameAr}.`}
      </p>
    </div>
  );
}
