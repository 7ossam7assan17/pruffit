// Server-side counting for anonymous callers: the device cookie the browser
// already carries, or a hash of the IP when there is no cookie, checked against
// the same table the free limits use. This is what stops a script from spending
// the AI quota with no counter at all.
import { createHash } from "node:crypto";

import { SUPABASE_KEY, SUPABASE_URL } from "./supabase-config";

function deviceFrom(request: Request): string {
  const cookie = request.headers.get("cookie") ?? "";
  const match = cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith("pf_did="));
  const value = match?.split("=")[1];
  if (value && value.length >= 8 && value.length <= 64) return value;
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  return "ip-" + createHash("sha256").update(ip).digest("hex").slice(0, 24);
}

export interface UsageVerdict {
  allowed: boolean;
  used: number;
  cap: number;
}

export async function consumeServerUsage(request: Request, kind: string, limit: number): Promise<UsageVerdict> {
  const device = deviceFrom(request);
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/consume_device_usage`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ p_device: device, p_kind: kind, p_limit: limit }),
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) return { allowed: true, used: 0, cap: limit };
    const rows = (await response.json()) as { allowed?: boolean; used?: number; cap?: number }[];
    const row = rows[0];
    if (!row) return { allowed: true, used: 0, cap: limit };
    return { allowed: row.allowed !== false, used: row.used ?? 0, cap: row.cap ?? limit };
  } catch {
    // A backend hiccup must never look like a wall to the student.
    return { allowed: true, used: 0, cap: limit };
  }
}
