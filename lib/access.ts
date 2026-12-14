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
  limits: { lesen: 1, hoeren: 1, schreiben: 1, fullExam: 0 },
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
  daily_limit: "وصلت لحد النهاردة في الجزء ده.",
  plan_required: "ده للمشتركين بس.",
  not_found: "الكود مش موجود.",
  code_expired: "الكود انتهت صلاحيته.",
  code_used: "الكود اتستخدم قبل كده.",
  not_author: "الحساب ده مش من حسابات التأليف.",
  error: "حصلت مشكلة، جرّب تاني.",
};

export function reasonAr(reason?: string | null): string {
  if (!reason) return "";
  return REASON_AR[reason] ?? "حصلت مشكلة، جرّب تاني.";
}
