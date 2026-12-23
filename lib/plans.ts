// Published plan prices and duration. Transfers are confirmed manually;
// these prices do not automatically charge a customer.

export type PlanId = "monthly" | "quarterly" | "yearly";

export interface Plan {
  id: PlanId;
  nameAr: string;
  nameDe: string;
  priceEGP: number;
  days: number;
  noteAr: string;
  best?: boolean;
  foundingOffer?: { priceEGP: number; accountLimit: number };
}

export const PLANS: Plan[] = [
  {
    id: "monthly",
    nameAr: "شهري",
    nameDe: "Monatlich",
    priceEGP: 199,
    days: 30,
    noteAr: "أقل التزام، ويمكنك الإيقاف في أي وقت.",
  },
  {
    id: "quarterly",
    nameAr: "3 شهور",
    nameDe: "Drei Monate",
    priceEGP: 449,
    foundingOffer: { priceEGP: 299, accountLimit: 100 },
    days: 90,
    noteAr: "",
    best: true,
  },
  {
    id: "yearly",
    nameAr: "سنوي",
    nameDe: "Jährlich",
    priceEGP: 1199,
    days: 365,
    noteAr: "توفير 1,189 جنيه عن الشهري.",
  },
];

// Only this plan is currently offered. Keep the other plans for existing
// subscriptions and activation codes.
export const SUBSCRIPTION_PLAN = PLANS.find((plan) => plan.id === "quarterly")!;

// The one place the payment number lives. Change WALLET_NUMBER and the wallet
// line, the copy button and the WhatsApp link all follow it.
const WALLET_NUMBER = "01027806877";
const WALLET_INTERNATIONAL = `2${WALLET_NUMBER.replace(/^0/, "")}`;

export const MANUAL_PAYMENT = {
  wallet: WALLET_NUMBER,
  whatsapp: `https://wa.me/${WALLET_INTERNATIONAL}`,
  explanation: "الدفع بتحويل فودافون كاش، والسعر يتأكد على واتساب قبل التحويل، وبعده تأخذ كود تفعيل.",
} as const;

export const SUBSCRIPTION_FEATURES = [
  "الامتحان الكامل بالوقت (B1 و B2) من غير حد، لا داخل في التدريب المجاني",
  "تقرير نهائي بالدرجات والتحليل",
  "تصحيح الكتابة من غير حد يومي",
] as const;

// What a visitor without a subscription may do each day. Only schreiben and
// fullExam are enforced by the server today; reading and listening are open,
// and the pricing copy says so.
export const FREE_LIMITS = {
  lesen: 999,
  hoeren: 999,
  schreiben: 1,
  fullExam: 0,
} as const;

export type LimitKind = keyof typeof FREE_LIMITS;

export const LIMIT_LABELS_AR: Record<LimitKind, string> = {
  lesen: "جزء قراءة",
  hoeren: "نص استماع",
  schreiben: "تصحيح كتابة",
  fullExam: "امتحان كامل",
};

export function planById(id: string): Plan | undefined {
  return PLANS.find((plan) => plan.id === id);
}
