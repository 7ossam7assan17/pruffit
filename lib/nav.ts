// One list of destinations, grouped the way the menu presents them. The wide
// header, the phone menu and the home screen all read this list, so a section
// never shows up in one place and goes missing in another.

export type NavGroupKey = "training" | "plan" | "tools" | "exams" | "account";

export type MenuIconName =
  | "book-open"
  | "file-pen"
  | "messages-square"
  | "flame"
  | "timer"
  | "gauge"
  | "map"
  | "notebook-tabs"
  | "triangle-alert"
  | "chart-column"
  | "user"
  | "id-card"
  | "life-buoy";

export interface NavLink {
  href: string;
  label: string;
  /** The quiet line under the label. A count replaces it where the platform can count. */
  sub: string;
  icon: MenuIconName;
}

export interface NavGroup {
  key: NavGroupKey;
  label: string;
  links: NavLink[];
}

// Twelve entries instead of the old twenty-two. Everything that meant the same
// thing now lives in one row and the row opens a page that carries both halves.
export const NAV_GROUPS: NavGroup[] = [
  {
    key: "training",
    label: "تدريب",
    links: [
      { href: "/uebungen", label: "تدريب الأقسام", sub: "قراءة · استماع", icon: "book-open" },
      { href: "/schreiben", label: "الكتابة", sub: "مصحح + تدريب", icon: "file-pen" },
      { href: "/sprechen", label: "المحادثة", sub: "محاكي + دروس", icon: "messages-square" },
      { href: "/tagesaufgabe", label: "تحدي اليوم", sub: "سؤال واحد", icon: "flame" },
      { href: "/hundert", label: "تأسيس في ١٠٠ يوم", sub: "خطة يومية", icon: "map" },
      { href: "/callcenter", label: "ألماني للكول سنتر", sub: "جمل ومكالمات", icon: "messages-square" },
      { href: "/saetze", label: "مكتبة الجمل", sub: "بالصوت والترجمة", icon: "notebook-tabs" },
    ],
  },
  {
    key: "plan",
    label: "خطتي",
    links: [
      { href: "/mein-plan", label: "خطتي", sub: "خطة واحدة تمشي عليها", icon: "chart-column" },
    ],
  },
  {
    key: "tools",
    label: "أدوات",
    links: [
      { href: "/grammatik", label: "القواعد", sub: "خريطة القواعد", icon: "map" },
      { href: "/woerterbuch", label: "الكلمات والقواميس", sub: "قاموس + بطاقات", icon: "notebook-tabs" },
      { href: "/fehlerheft", label: "الأخطاء", sub: "دفتر وخريطة", icon: "triangle-alert" },
    ],
  },
  {
    key: "exams",
    label: "امتحانات",
    links: [
      { href: "/pruefung", label: "امتحان كامل بالوقت", sub: "٦٥ دقيقة", icon: "timer" },
      { href: "/einstufung", label: "تحديد المستوى", sub: "١٥ سؤال", icon: "gauge" },
    ],
  },
  {
    key: "account",
    label: "حسابي",
    links: [
      { href: "/konto", label: "حسابي", sub: "بياناتك", icon: "user" },
      { href: "/fortschritt", label: "تقدمي", sub: "درجاتك في كل جزء", icon: "chart-column" },
      { href: "/karten", label: "بطاقاتي", sub: "مراجعة أخطائك", icon: "id-card" },
      { href: "/support", label: "الدعم", sub: "مشكلة أو سؤال", icon: "life-buoy" },
    ],
  },
];

export const NAV_LINKS: NavLink[] = NAV_GROUPS.flatMap((group) => group.links);
