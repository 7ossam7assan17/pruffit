// Every price, duration and free limit lives here. Change a number in this file
// and the pricing page, the panel and the server checks all follow.

export type PlanId = "monthly" | "quarterly" | "yearly";

export interface Plan {
  id: PlanId;
  nameAr: string;
  nameDe: string;
  priceEGP: number;
  days: number;
  noteAr: string;
  best?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "monthly",
    nameAr: "شهري",
    nameDe: "Monatlich",
    priceEGP: 99,
    days: 30,
    noteAr: "أقل التزام، وتقدر توقف في أي وقت.",
  },
  {
    id: "quarterly",
    nameAr: "٣ شهور",
    nameDe: "Drei Monate",
    priceEGP: 249,
    days: 90,
    noteAr: "أوفر من الشهري بحوالي ٥٠ جنيه.",
    best: true,
  },
  {
    id: "yearly",
    nameAr: "سنوي",
    nameDe: "Jährlich",
    priceEGP: 799,
    days: 365,
    noteAr: "أرخص شهر في السنة كلها.",
  },
];

// What a visitor without a subscription may do each day.
export const FREE_LIMITS = {
  lesen: 1,
  hoeren: 1,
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
