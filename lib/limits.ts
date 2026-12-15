"use client";

import { supabase } from "./supabase";
import { deviceId } from "./device";

// The free daily allowances, set by the owner on 15 Dec 2026. Signed-in users
// are counted by the database, anonymous visitors by this device; both reset at
// midnight in Cairo.
export type LimitKind = "woerterbuch" | "wortbilder" | "hoeren" | "schreiben" | "fullExam";

export const FREE_DAILY: Record<LimitKind, number> = {
  woerterbuch: 20,
  wortbilder: 2,
  hoeren: 2,
  schreiben: 3,
  fullExam: 0,
};

const LABELS: Record<LimitKind, string> = {
  woerterbuch: "بحث في القاموس",
  wortbilder: "موضوع من بطاقات الصور",
  hoeren: "نص استماع",
  schreiben: "تصحيح كتابة",
  fullExam: "امتحان كامل",
};

const STORE = "pruffit-daily-limits";

function cairoDay(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

type Store = { day: string; counts: Record<string, number> };

function readStore(): Store {
  const day = cairoDay();
  try {
    const raw = window.localStorage.getItem(STORE);
    if (raw) {
      const parsed = JSON.parse(raw) as Store;
      if (parsed?.day === day && parsed.counts) return parsed;
    }
  } catch {
    // Storage can be unavailable; the day simply starts fresh.
  }
  return { day, counts: {} };
}

function bumpDevice(kind: LimitKind): number {
  const store = readStore();
  store.counts[kind] = (store.counts[kind] ?? 0) + 1;
  try {
    window.localStorage.setItem(STORE, JSON.stringify(store));
  } catch {
    // Without storage the count lives for this page view only.
  }
  return store.counts[kind];
}

// For features the server already counts for a signed-in account (the grader),
// only anonymous visitors are counted here, so one correction is never counted
// twice.
export async function consumeDeviceLimit(kind: LimitKind): Promise<LimitResult> {
  const limit = FREE_DAILY[kind];
  const sb = supabase();
  if (sb) {
    try {
      const { data } = await sb.auth.getSession();
      if (data.session) return { allowed: true, used: 0, limit };
    } catch {
      // Treat an unreadable session as anonymous.
    }
  }
  // Anonymous: the count lives on the server against this device's cookie, so
  // clearing the browser's storage no longer resets it.
  const device = deviceId();
  if (sb && device) {
    try {
      const { data, error } = await sb.rpc("consume_device_usage", { p_device: device, p_kind: kind, p_limit: limit });
      const row = Array.isArray(data) ? data[0] : data;
      if (!error && row) {
        const used = typeof row.used === "number" ? row.used : 0;
        const cap = typeof row.cap === "number" ? row.cap : limit;
        return { allowed: row.allowed !== false, used, limit: cap, message: row.allowed === false ? limitMessage(kind, cap) : undefined };
      }
    } catch {
      // fall through to the device counter
    }
  }
  const used = bumpDevice(kind);
  return { allowed: used <= limit, used, limit, message: used > limit ? limitMessage(kind, limit) : undefined };
}

export function limitMessage(kind: LimitKind, limit: number): string {
  return `خلص حدك المجاني النهاردة: ${LABELS[kind]} ${limit} في اليوم. بيتجدد بعد نص الليل بتوقيت القاهرة، والاشتراك بيفتحه من غير حد.`;
}

export interface LimitResult {
  allowed: boolean;
  used: number;
  limit: number;
  message?: string;
}

// Ask for one use. Signed in: the database decides and remembers it, so
// clearing this device changes nothing. Anonymous: this device counts.
export async function consumeLimit(kind: LimitKind): Promise<LimitResult> {
  const limit = FREE_DAILY[kind];
  const sb = supabase();
  if (sb) {
    try {
      const { data } = await sb.auth.getSession();
      if (data.session) {
        const { data: result, error } = await sb.rpc("consume_usage", { p_kind: kind });
        if (!error && result) {
          const row = result as { allowed?: boolean; limit?: number | null; used?: number | null };
          const used = typeof row.used === "number" ? row.used : 0;
          const cap = typeof row.limit === "number" ? row.limit : limit;
          return {
            allowed: row.allowed !== false,
            used,
            limit: cap,
            message: row.allowed === false ? limitMessage(kind, cap) : undefined,
          };
        }
      }
    } catch {
      // A backend hiccup must never look like a wall to the student.
    }
  }
  // Anonymous: the count lives on the server against this device's cookie, so
  // clearing the browser's storage no longer resets it.
  const device = deviceId();
  if (sb && device) {
    try {
      const { data, error } = await sb.rpc("consume_device_usage", { p_device: device, p_kind: kind, p_limit: limit });
      const row = Array.isArray(data) ? data[0] : data;
      if (!error && row) {
        const used = typeof row.used === "number" ? row.used : 0;
        const cap = typeof row.cap === "number" ? row.cap : limit;
        return { allowed: row.allowed !== false, used, limit: cap, message: row.allowed === false ? limitMessage(kind, cap) : undefined };
      }
    } catch {
      // fall through to the device counter
    }
  }
  const used = bumpDevice(kind);
  return { allowed: used <= limit, used, limit, message: used > limit ? limitMessage(kind, limit) : undefined };
}
