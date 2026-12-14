import { NextResponse } from "next/server";

// Paymob checkout. It stays switched off until the keys are in the environment
// AND the explicit flag is set, so no accidental charge can happen from a
// deploy. Nothing secret is stored in the repository.

export async function POST(request: Request) {
  const apiKey = process.env.PAYMOB_API_KEY;
  const enabled = process.env.PAYMOB_ENABLED === "true";

  if (!enabled || !apiKey) {
    return NextResponse.json(
      {
        error: "card_payment_unavailable",
        message_ar: "الدفع بالكارت لسه مش متاح. استخدم كود التفعيل.",
      },
      { status: 503 },
    );
  }

  // The live path: create an intention and return its checkout URL. It is
  // intentionally not implemented until the merchant account is confirmed,
  // because a half-finished payment path is worse than none.
  return NextResponse.json(
    {
      error: "not_implemented",
      message_ar: "الدفع بالكارت لسه مش متاح.",
    },
    { status: 501 },
  );
}
