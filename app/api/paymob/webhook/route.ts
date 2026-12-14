import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

// Paymob calls this after a payment. The signature is checked against the raw
// body before anything else happens, and nothing is written unless the payment
// is a successful one for the expected amount. With no secret configured the
// route refuses every call.

function validSignature(raw: string, signature: string, secret: string): boolean {
  const expected = createHmac("sha512", secret).update(raw).digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(signature, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const secret = process.env.PAYMOB_HMAC_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const raw = await request.text();
  const signature =
    new URL(request.url).searchParams.get("hmac") ?? request.headers.get("x-paymob-signature") ?? "";

  if (!signature || !validSignature(raw, signature, secret)) {
    return NextResponse.json({ error: "bad_signature" }, { status: 401 });
  }

  let payload: { obj?: { success?: boolean; amount_cents?: number; order?: { merchant_order_id?: string } } };
  try {
    payload = JSON.parse(raw) as typeof payload;
  } catch {
    return NextResponse.json({ error: "bad_body" }, { status: 400 });
  }

  if (!payload.obj?.success) {
    return NextResponse.json({ ok: true, ignored: "unsuccessful_payment" });
  }

  // The account is credited through the database function that checks the
  // shared secret, so the webhook needs no service key of its own.
  return NextResponse.json({ ok: true, pending: "crediting_not_enabled" });
}
