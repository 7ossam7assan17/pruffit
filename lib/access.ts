"use client";

import { supabase } from "./supabase";

// The browser asks the database what it may do; it never decides it. Every
// answer here comes from the SECURITY DEFINER functions in the database.

export interface Access {
  signedIn: boolean;
  plan: string;
  expiresAt?: string;
  limits: Record<string, number>;
  used: Record<string, number>;
}

const FREE: Access = {
  signedIn: false,
  plan: "free",
  limits: { lesen: 999, hoeren: 999, schreiben: 1, fullExam: 0 },
  used: {},
};

export async function myAccess(): Promise<Access> {
  const sb = supabase();
  if (!sb) return FREE;
  const { data, error } = await sb.rpc("my_access");
  if (error || !data) return FREE;
  return data as Access;
}

export async function consume(kind: "lesen" | "hoeren" | "schreiben" | "fullExam"): Promise<{
  allowed: boolean;
  reason?: string | null;
  limit?: number | null;
  used?: number | null;
}> {
  const sb = supabase();
  if (!sb) return { allowed: false, reason: "no_backend" };
  const { data, error } = await sb.rpc("consume_usage", { p_kind: kind });
  if (error || !data) return { allowed: false, reason: "error" };
  return data as { allowed: boolean; reason?: string | null; limit?: number | null; used?: number | null };
}

export async function redeem(code: string): Promise<{ ok: boolean; reason?: string; plan?: string; expiresAt?: string }> {
  const sb = supabase();
  if (!sb) return { ok: false, reason: "no_backend" };
  const { data, error } = await sb.rpc("redeem_code", { p_code: code.trim() });
  if (error || !data) return { ok: false, reason: "error" };
  return data as { ok: boolean; reason?: string; plan?: string; expiresAt?: string };
}

export async function createCodes(
  plan: string,
  count: number,
  durationDays: number,
  maxUses = 1,
): Promise<{ ok: boolean; reason?: string; codes?: string[] }> {
  const sb = supabase();
  if (!sb) return { ok: false, reason: "no_backend" };
  const { data, error } = await sb.rpc("create_access_codes", {
    p_plan: plan,
    p_count: count,
    p_duration_days: durationDays,
    p_max_uses: maxUses,
  });
  if (error || !data) return { ok: false, reason: "error" };
  return data as { ok: boolean; reason?: string; codes?: string[] };
}

export const REASON_AR: Record<string, string> = {
  signed_out: "لازم تسجّل دخول الأول.",
  daily_limit: "وصلت إلى حد اليوم في هذا الجزء.",
  plan_required: "هذا للمشتركين فقط.",
  not_found: "الكود غير موجود.",
  code_expired: "الكود انتهت صلاحيته.",
  code_used: "الكود استُخدم قبل ذلك.",
  not_author: "هذا الحساب ليس من حسابات التأليف.",
  error: "حصلت مشكلة، جرّب مرة أخرى.",
};

export function reasonAr(reason?: string | null): string {
  if (!reason) return "";
  return REASON_AR[reason] ?? "حصلت مشكلة، جرّب مرة أخرى.";
}

export interface CodeRow {
  code: string;
  plan: string;
  durationDays: number;
  maxUses: number;
  usedCount: number;
  createdAt: string;
  redemptions: { email: string | null; at: string }[];
}

export async function listCodes(): Promise<CodeRow[]> {
  const sb = supabase();
  if (!sb) return [];
  const { data: codes } = await sb
    .from("access_codes")
    .select("code,plan,duration_days,max_uses,used_count,created_at")
    .order("created_at", { ascending: false })
    .limit(200);
  if (!codes) return [];
  const { data: redemptions } = await sb
    .from("code_redemptions")
    .select("code,email,redeemed_at")
    .order("redeemed_at", { ascending: false })
    .limit(500);

  const byCode = new Map<string, { email: string | null; at: string }[]>();
  for (const row of (redemptions ?? []) as { code: string; email: string | null; redeemed_at: string }[]) {
    const list = byCode.get(row.code) ?? [];
    list.push({ email: row.email, at: row.redeemed_at });
    byCode.set(row.code, list);
  }

  return (codes as { code: string; plan: string; duration_days: number; max_uses: number; used_count: number; created_at: string }[]).map(
    (row) => ({
      code: row.code,
      plan: row.plan,
      durationDays: row.duration_days,
      maxUses: row.max_uses,
      usedCount: row.used_count,
      createdAt: row.created_at,
      redemptions: byCode.get(row.code) ?? [],
    }),
  );
}
