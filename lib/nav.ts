// One list of destinations, grouped the way the header presents them, so the
// wide bar and the menu button never drift apart.
export type NavGroupKey = "training" | "exams" | "tools" | "account";

export interface NavGroup {
  key: NavGroupKey;
  label: string;
  links: { href: string; label: string }[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    key: "training",
    label: "تدريب",
    links: [
      { href: "/lesen", label: "محاكي القراءة" },
      { href: "/hoeren", label: "محاكي الاستماع" },
      { href: "/grader", label: "مصحح Schreiben" },
      { href: "/schreiben", label: "تدريب الكتابة" },
      { href: "/sprechen", label: "محاكي المحادثة" },
      { href: "/gespraech", label: "دروس المحادثة" },
      { href: "/pruefer", label: "ممتحن Sprechen" },
      { href: "/tagesaufgabe", label: "تحدي اليوم" },
    ],
  },
  {
    key: "exams",
    label: "امتحانات",
    links: [
      { href: "/pruefung", label: "امتحان كامل بالوقت" },
      { href: "/modellsatz", label: "تدريب بالوقت" },
      { href: "/einstufung", label: "تحديد المستوى" },
      { href: "/start", label: "أول أسبوع" },
    ],
  },
  {
    key: "tools",
    label: "أدوات",
    links: [
      { href: "/grammatik", label: "خريطة الجرامر" },
      { href: "/satzbau", label: "خريطة الجملة الحية" },
      { href: "/wortbilder", label: "بطاقات الكلمات" },
      { href: "/woerterbuch", label: "القاموس" },
      { href: "/fehler", label: "خريطة الأخطاء" },
      { href: "/karten", label: "بطاقاتي" },
    ],
  },
  {
    key: "account",
    label: "حسابي",
    links: [
      { href: "/mein-plan", label: "خطتي ودفتر الأخطاء" },
      { href: "/fortschritt", label: "تقدمي" },
      { href: "/plan", label: "خطة الأسبوع" },
    ],
  },
];
