// Vocabulary cards with drawn pictures: every word carries a small illustration
// built from plain shapes, so a learner sees the thing and not only the
// translation. The drawings are ours — nothing traced or copied.

export interface Wortbild {
  id: string;
  wort: string;
  artikel?: "der" | "die" | "das";
  plural?: string;
  arabisch: string;
  niveau: "A2" | "B1" | "B2";
  beispiel: string;
  beispielAr: string;
}

export const WORTBILDER: Wortbild[] = [
  {
    id: "termin",
    wort: "Termin",
    artikel: "der",
    plural: "Termine",
    arabisch: "موعد",
    niveau: "A2",
    beispiel: "Ich habe morgen um zehn Uhr einen Termin beim Arzt.",
    beispielAr: "غدًا في الساعة العاشرة عندي موعد عند الطبيب.",
  },
  {
    id: "fahrkarte",
    wort: "Fahrkarte",
    artikel: "die",
    plural: "Fahrkarten",
    arabisch: "تذكرة سفر",
    niveau: "A2",
    beispiel: "Eine Fahrkarte nach München kostet 25 Euro.",
    beispielAr: "تذكرة إلى ميونخ تكلف ٢٥ يورو.",
  },
  {
    id: "wohnung",
    wort: "Wohnung",
    artikel: "die",
    plural: "Wohnungen",
    arabisch: "شقة",
    niveau: "A2",
    beispiel: "Die Wohnung hat zwei Zimmer und einen Balkon.",
    beispielAr: "الشقة فيها أوضتين وبلكونة.",
  },
  {
    id: "bewerbung",
    wort: "Bewerbung",
    artikel: "die",
    plural: "Bewerbungen",
    arabisch: "طلب توظيف",
    niveau: "B1",
    beispiel: "Ich schicke meine Bewerbung per E-Mail.",
    beispielAr: "سأرسل طلب التوظيف بالبريد الإلكتروني.",
  },
  {
    id: "arzt",
    wort: "Arzt",
    artikel: "der",
    plural: "Ärzte",
    arabisch: "طبيب",
    niveau: "A2",
    beispiel: "Der Arzt sagt, ich soll zwei Tage zu Hause bleiben.",
    beispielAr: "يقول الطبيب إن عليّ أن أبقى في البيت يومين.",
  },
  {
    id: "verspaetung",
    wort: "Verspätung",
    artikel: "die",
    plural: "Verspätungen",
    arabisch: "تأخير",
    niveau: "A2",
    beispiel: "Der Zug hat zwanzig Minuten Verspätung.",
    beispielAr: "القطار متأخر عشرين دقيقة.",
  },
  {
    id: "miete",
    wort: "Miete",
    artikel: "die",
    plural: "Mieten",
    arabisch: "إيجار",
    niveau: "A2",
    beispiel: "Die Miete für die Wohnung ist zu teuer.",
    beispielAr: "إيجار الشقة مرتفع جدًا.",
  },
  {
    id: "vorstellungsgespraech",
    wort: "Vorstellungsgespräch",
    artikel: "das",
    plural: "Vorstellungsgespräche",
    arabisch: "مقابلة عمل",
    niveau: "B1",
    beispiel: "Morgen habe ich ein Vorstellungsgespräch bei einer Firma.",
    beispielAr: "غدًا عندي مقابلة عمل في شركة.",
  },
  {
    id: "urlaub",
    wort: "Urlaub",
    artikel: "der",
    plural: "Urlaube",
    arabisch: "إجازة",
    niveau: "A2",
    beispiel: "Im Urlaub fahren wir ans Meer.",
    beispielAr: "في الإجازة نذهب إلى البحر.",
  },
];

// One small drawing per word, built from basic shapes only.
export function WortBild({ id, className }: { id: string; className?: string }) {
  const common = { strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  if (id === "termin") {
    return (
      <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Kalender">
        <rect x="18" y="26" width="84" height="74" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
        <path d="M18 46 H102" stroke="#0284c7" strokeWidth="3" />
        <path d="M40 18 V32 M80 18 V32" stroke="#0369a1" strokeWidth="5" {...common} />
        <rect x="30" y="56" width="16" height="14" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <rect x="52" y="56" width="16" height="14" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <rect x="74" y="56" width="16" height="14" rx="3" fill="#0ea5e9" stroke="#0284c7" strokeWidth="2" />
        <circle cx="82" cy="63" r="4" fill="#fff" />
        <rect x="30" y="76" width="16" height="14" rx="3" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
        <rect x="52" y="76" width="16" height="14" rx="3" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
      </svg>
    );
  }

  if (id === "fahrkarte") {
    return (
      <svg viewBox="0 0 120 120" className={className} role="img" aria-label="تذكرة">
        <path
          d="M16 44 H104 V62 A8 8 0 0 0 104 78 V96 H16 V78 A8 8 0 0 0 16 62 Z"
          fill="#dcfce7"
          stroke="#15803d"
          strokeWidth="3"
        />
        <path d="M62 44 V96" stroke="#15803d" strokeWidth="2" strokeDasharray="5 5" />
        <rect x="26" y="58" width="26" height="6" rx="3" fill="#15803d" />
        <rect x="26" y="70" width="18" height="6" rx="3" fill="#4ade80" />
        <circle cx="80" cy="64" r="7" fill="#fff" stroke="#15803d" strokeWidth="3" />
        <path d="M80 71 V86 M72 78 H88" stroke="#15803d" strokeWidth="3" {...common} />
      </svg>
    );
  }

  if (id === "wohnung") {
    return (
      <svg viewBox="0 0 120 120" className={className} role="img" aria-label="شقة">
        <rect x="22" y="34" width="76" height="70" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
        <path d="M18 34 L60 14 L102 34" fill="#fde68a" stroke="#b45309" strokeWidth="3" {...common} />
        <rect x="34" y="48" width="20" height="18" rx="3" fill="#fff" stroke="#b45309" strokeWidth="2.5" />
        <path d="M44 48 V66 M34 57 H54" stroke="#b45309" strokeWidth="2" />
        <rect x="66" y="48" width="20" height="18" rx="3" fill="#fff" stroke="#b45309" strokeWidth="2.5" />
        <path d="M76 48 V66 M66 57 H86" stroke="#b45309" strokeWidth="2" />
        <rect x="48" y="76" width="24" height="28" rx="3" fill="#fff" stroke="#b45309" strokeWidth="2.5" />
        <circle cx="67" cy="90" r="2.5" fill="#b45309" />
      </svg>
    );
  }

  if (id === "bewerbung") {
    return (
      <svg viewBox="0 0 120 120" className={className} role="img" aria-label="طلب توظيف">
        <rect x="26" y="18" width="68" height="84" rx="6" fill="#ede9fe" stroke="#6d28d9" strokeWidth="3" />
        <rect x="38" y="32" width="44" height="5" rx="2.5" fill="#6d28d9" />
        <rect x="38" y="44" width="34" height="5" rx="2.5" fill="#a78bfa" />
        <rect x="38" y="56" width="40" height="5" rx="2.5" fill="#a78bfa" />
        <rect x="38" y="68" width="26" height="5" rx="2.5" fill="#a78bfa" />
        <circle cx="76" cy="84" r="12" fill="#fff" stroke="#6d28d9" strokeWidth="3" />
        <path d="M70 84 L74 88 L82 79" stroke="#6d28d9" strokeWidth="3" {...common} />
      </svg>
    );
  }

  if (id === "arzt") {
    return (
      <svg viewBox="0 0 120 120" className={className} role="img" aria-label="حقيبة دكتور">
        <rect x="20" y="44" width="80" height="56" rx="10" fill="#fee2e2" stroke="#b91c1c" strokeWidth="3" />
        <path d="M44 44 V34 A8 8 0 0 1 52 26 H68 A8 8 0 0 1 76 34 V44" fill="none" stroke="#b91c1c" strokeWidth="3" />
        <path d="M20 66 H100" stroke="#b91c1c" strokeWidth="2.5" />
        <rect x="54" y="60" width="12" height="34" rx="3" fill="#dc2626" />
        <rect x="44" y="70" width="32" height="12" rx="3" fill="#dc2626" />
      </svg>
    );
  }

  if (id === "verspaetung") {
    return (
      <svg viewBox="0 0 120 120" className={className} role="img" aria-label="ساعة تأخير">
        <circle cx="60" cy="62" r="40" fill="#fff7ed" stroke="#c2410c" strokeWidth="4" />
        <circle cx="60" cy="62" r="32" fill="#ffedd5" />
        <path d="M60 62 V42" stroke="#9a3412" strokeWidth="5" strokeLinecap="round" />
        <path d="M60 62 L76 72" stroke="#c2410c" strokeWidth="5" strokeLinecap="round" />
        <circle cx="60" cy="62" r="4" fill="#9a3412" />
        <path d="M60 10 V20 M60 104 V114 M8 62 H18 M102 62 H112" stroke="#c2410c" strokeWidth="4" strokeLinecap="round" />
        <path d="M92 30 L100 22 M92 94 L100 102" stroke="#fdba74" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === "miete") {
    return (
      <svg viewBox="0 0 120 120" className={className} role="img" aria-label="إيجار">
        <rect x="14" y="46" width="76" height="40" rx="6" fill="#dcfce7" stroke="#166534" strokeWidth="3" />
        <circle cx="52" cy="66" r="13" fill="#bbf7d0" stroke="#166534" strokeWidth="3" />
        <path d="M46 66 L50 70 L59 60" fill="none" stroke="#166534" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="22" y="56" width="12" height="6" rx="3" fill="#166534" opacity="0.5" />
        <rect x="70" y="56" width="12" height="6" rx="3" fill="#166534" opacity="0.5" />
        <path d="M74 46 V34 H96 V46" fill="#fef3c7" stroke="#b45309" strokeWidth="3" strokeLinejoin="round" />
        <rect x="80" y="26" width="10" height="8" rx="2" fill="#b45309" opacity="0.35" />
      </svg>
    );
  }

  if (id === "vorstellungsgespraech") {
    return (
      <svg viewBox="0 0 120 120" className={className} role="img" aria-label="مقابلة عمل">
        <circle cx="38" cy="34" r="12" fill="#e0e7ff" stroke="#4338ca" strokeWidth="3" />
        <path d="M20 74 Q20 50 38 50 Q56 50 56 74" fill="#e0e7ff" stroke="#4338ca" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="82" cy="34" r="12" fill="#fce7f3" stroke="#9d174d" strokeWidth="3" />
        <path d="M64 74 Q64 50 82 50 Q100 50 100 74" fill="#fce7f3" stroke="#9d174d" strokeWidth="3" strokeLinejoin="round" />
        <rect x="18" y="78" width="84" height="10" rx="5" fill="#c7d2fe" stroke="#4338ca" strokeWidth="2.5" />
        <rect x="30" y="88" width="8" height="18" rx="3" fill="#4338ca" opacity="0.6" />
        <rect x="82" y="88" width="8" height="18" rx="3" fill="#9d174d" opacity="0.6" />
        <rect x="50" y="60" width="20" height="14" rx="2" fill="#fff" stroke="#4338ca" strokeWidth="2" transform="rotate(-8 60 67)" />
      </svg>
    );
  }

  // urlaub
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="إجازة">
      <circle cx="86" cy="30" r="14" fill="#fde047" stroke="#ca8a04" strokeWidth="3" />
      <path d="M86 8 V2 M86 58 V52 M64 30 H58 M114 30 H108 M70 14 L66 10 M102 46 L106 50 M70 46 L66 50 M102 14 L106 10" stroke="#ca8a04" strokeWidth="3" {...common} />
      <path d="M12 82 H108 V96 A8 8 0 0 1 100 104 H20 A8 8 0 0 1 12 96 Z" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
      <path d="M24 90 Q34 84 44 90 T64 90 T84 90 T100 90" fill="none" stroke="#0369a1" strokeWidth="3" />
      <path d="M32 82 V52" stroke="#7c2d12" strokeWidth="4" />
      <path d="M32 52 Q18 46 16 34 M32 52 Q46 46 48 34 M32 52 Q32 40 30 30" fill="none" stroke="#15803d" strokeWidth="4" {...common} />
      <path d="M8 104 H112" stroke="#fbbf24" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
