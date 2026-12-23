// Every word picture, drawn from plain shapes. One switch keeps them in a single
// consistent style: light fill, one strong stroke, one accent.

interface Props {
  icon: string;
  className?: string;
}

const box = "0 0 120 120";

function Svg({ children, className, label }: { children: React.ReactNode; className?: string; label: string }) {
  return (
    <svg viewBox={box} className={className} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

export function WortIcon({ icon, className }: Props) {
  switch (icon) {
    case "haus":
      return (
        <Svg className={className} label="بيت">
          <rect x="24" y="40" width="72" height="64" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
          <path d="M18 40 L60 16 L102 40" fill="#fde68a" stroke="#b45309" strokeWidth="3" strokeLinejoin="round" />
          <rect x="34" y="52" width="20" height="18" rx="3" fill="#fff" stroke="#b45309" strokeWidth="2.5" />
          <rect x="66" y="52" width="20" height="18" rx="3" fill="#fff" stroke="#b45309" strokeWidth="2.5" />
          <rect x="48" y="78" width="24" height="26" rx="3" fill="#fff" stroke="#b45309" strokeWidth="2.5" />
        </Svg>
      );
    case "geld":
      return (
        <Svg className={className} label="نقود">
          <rect x="12" y="42" width="84" height="44" rx="6" fill="#dcfce7" stroke="#166534" strokeWidth="3" />
          <circle cx="54" cy="64" r="14" fill="#bbf7d0" stroke="#166534" strokeWidth="3" />
          <path d="M48 64 L52 68 L61 58" fill="none" stroke="#166534" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="86" cy="34" r="14" fill="#fde047" stroke="#a16207" strokeWidth="3" />
          <path d="M86 27 V41 M82 31 H90" stroke="#a16207" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case "person":
      return (
        <Svg className={className} label="شخص">
          <circle cx="60" cy="40" r="16" fill="#e0e7ff" stroke="#4338ca" strokeWidth="3" />
          <path d="M30 96 Q30 62 60 62 Q90 62 90 96" fill="#e0e7ff" stroke="#4338ca" strokeWidth="3" strokeLinejoin="round" />
        </Svg>
      );
    case "kueche":
      return (
        <Svg className={className} label="مطبخ">
          <rect x="16" y="52" width="88" height="46" rx="5" fill="#f1f5f9" stroke="#475569" strokeWidth="3" />
          <rect x="16" y="52" width="88" height="10" rx="3" fill="#cbd5e1" stroke="#475569" strokeWidth="2.5" />
          <circle cx="42" cy="80" r="9" fill="#e2e8f0" stroke="#475569" strokeWidth="2.5" />
          <circle cx="70" cy="80" r="9" fill="#e2e8f0" stroke="#475569" strokeWidth="2.5" />
          <path d="M86 66 V42 A10 10 0 0 1 96 32" fill="none" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <path d="M28 30 H64 L60 52 H32 Z" fill="#fee2e2" stroke="#b91c1c" strokeWidth="3" strokeLinejoin="round" />
          <path d="M40 22 V14 M52 22 V14" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case "kiste":
      return (
        <Svg className={className} label="كرتونة">
          <rect x="20" y="42" width="80" height="56" rx="4" fill="#fde68a" stroke="#a16207" strokeWidth="3" />
          <path d="M20 58 H100 M60 42 V98" stroke="#a16207" strokeWidth="2.5" />
          <path d="M48 30 H72 L76 42 H44 Z" fill="#fcd34d" stroke="#a16207" strokeWidth="2.5" strokeLinejoin="round" />
        </Svg>
      );
    case "heizung":
      return (
        <Svg className={className} label="تدفئة">
          <rect x="24" y="48" width="72" height="40" rx="8" fill="#fee2e2" stroke="#b91c1c" strokeWidth="3" />
          <path d="M40 48 V88 M60 48 V88 M80 48 V88" stroke="#b91c1c" strokeWidth="3" />
          <path d="M42 36 Q48 26 42 16 M60 36 Q66 26 60 16 M78 36 Q84 26 78 16" fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case "schluessel":
      return (
        <Svg className={className} label="مفتاح">
          <circle cx="42" cy="46" r="18" fill="#fef9c3" stroke="#a16207" strokeWidth="4" />
          <circle cx="42" cy="46" r="7" fill="#fff" stroke="#a16207" strokeWidth="3" />
          <path d="M56 58 L92 94 M78 80 L88 70 M86 88 L96 78" stroke="#a16207" strokeWidth="6" strokeLinecap="round" />
        </Svg>
      );
    case "dokument":
    case "formular":
      return (
        <Svg className={className} label="ورقة">
          <path d="M30 16 H74 L90 32 V104 H30 Z" fill="#ede9fe" stroke="#6d28d9" strokeWidth="3" strokeLinejoin="round" />
          <path d="M74 16 V32 H90" fill="none" stroke="#6d28d9" strokeWidth="3" strokeLinejoin="round" />
          <path d="M42 48 H78 M42 60 H78 M42 72 H64" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "gespraech":
      return (
        <Svg className={className} label="كلام">
          <path d="M16 30 H72 V62 H40 L26 74 V62 H16 Z" fill="#e0f2fe" stroke="#0369a1" strokeWidth="3" strokeLinejoin="round" />
          <path d="M52 54 H104 V86 H88 L96 98 V86 H52 Z" fill="#fce7f3" stroke="#9d174d" strokeWidth="3" strokeLinejoin="round" />
        </Svg>
      );
    case "uhr":
      return (
        <Svg className={className} label="ساعة">
          <circle cx="60" cy="62" r="38" fill="#fff7ed" stroke="#c2410c" strokeWidth="4" />
          <circle cx="60" cy="62" r="30" fill="#ffedd5" />
          <path d="M60 62 V44 M60 62 L74 70" stroke="#9a3412" strokeWidth="5" strokeLinecap="round" />
          <circle cx="60" cy="62" r="4" fill="#9a3412" />
        </Svg>
      );
    case "urlaub":
      return (
        <Svg className={className} label="إجازة">
          <circle cx="84" cy="30" r="14" fill="#fde047" stroke="#ca8a04" strokeWidth="3" />
          <path d="M84 10 V4 M84 56 V50 M64 30 H58 M110 30 H104" stroke="#ca8a04" strokeWidth="3" strokeLinecap="round" />
          <path d="M12 84 H108 V96 A8 8 0 0 1 100 104 H20 A8 8 0 0 1 12 96 Z" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
          <path d="M24 92 Q34 86 44 92 T64 92 T84 92 T100 92" fill="none" stroke="#0369a1" strokeWidth="3" />
          <path d="M32 84 V54" stroke="#7c2d12" strokeWidth="4" />
          <path d="M32 54 Q18 48 16 36 M32 54 Q46 48 48 36" fill="none" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "arzt":
      return (
        <Svg className={className} label="حقيبة دكتور">
          <rect x="20" y="44" width="80" height="56" rx="10" fill="#fee2e2" stroke="#b91c1c" strokeWidth="3" />
          <path d="M44 44 V34 A8 8 0 0 1 52 26 H68 A8 8 0 0 1 76 34 V44" fill="none" stroke="#b91c1c" strokeWidth="3" />
          <rect x="54" y="58" width="12" height="30" rx="3" fill="#dc2626" />
          <rect x="45" y="67" width="30" height="12" rx="3" fill="#dc2626" />
        </Svg>
      );
    case "kalender":
      return (
        <Svg className={className} label="كالندر">
          <rect x="18" y="26" width="84" height="74" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
          <path d="M18 46 H102" stroke="#0284c7" strokeWidth="3" />
          <path d="M40 18 V32 M80 18 V32" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
          <rect x="30" y="56" width="16" height="14" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          <rect x="52" y="56" width="16" height="14" rx="3" fill="#0ea5e9" stroke="#0284c7" strokeWidth="2" />
          <rect x="74" y="56" width="16" height="14" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          <rect x="30" y="76" width="16" height="14" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        </Svg>
      );
    case "krankenhaus":
      return (
        <Svg className={className} label="مستشفى">
          <rect x="22" y="26" width="76" height="78" rx="8" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
          <rect x="52" y="14" width="16" height="16" rx="3" fill="#fff" stroke="#334155" strokeWidth="2.5" />
          <rect x="56" y="17" width="8" height="10" rx="1" fill="#dc2626" />
          <rect x="54" y="40" width="12" height="24" rx="2" fill="#dc2626" />
          <rect x="48" y="46" width="24" height="12" rx="2" fill="#dc2626" />
          <rect x="32" y="76" width="18" height="28" rx="2" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
          <rect x="70" y="76" width="18" height="18" rx="2" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
        </Svg>
      );
    case "tablette":
      return (
        <Svg className={className} label="دواء">
          <rect x="26" y="40" width="68" height="40" rx="20" fill="#fff" stroke="#0f766e" strokeWidth="3" transform="rotate(-20 60 60)" />
          <path d="M40 74 L80 46" stroke="#0f766e" strokeWidth="3" />
          <circle cx="46" cy="60" r="4" fill="#99f6e4" />
          <circle cx="62" cy="52" r="4" fill="#99f6e4" />
        </Svg>
      );
    case "karte":
      return (
        <Svg className={className} label="بطاقة">
          <rect x="14" y="40" width="92" height="52" rx="8" fill="#e0f2fe" stroke="#0369a1" strokeWidth="3" />
          <rect x="24" y="50" width="22" height="16" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />
          <path d="M24 78 H80 M24 88 H60" stroke="#0369a1" strokeWidth="3" strokeLinecap="round" />
          <circle cx="92" cy="74" r="8" fill="#fff" stroke="#0369a1" strokeWidth="2.5" />
        </Svg>
      );
    case "schmerz":
      return (
        <Svg className={className} label="ألم">
          <circle cx="60" cy="44" r="18" fill="#fee2e2" stroke="#b91c1c" strokeWidth="3" />
          <path d="M30 100 Q30 66 60 66 Q90 66 90 100" fill="#fee2e2" stroke="#b91c1c" strokeWidth="3" strokeLinejoin="round" />
          <path d="M88 24 L100 12 M100 24 L88 12" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
          <path d="M20 30 L30 40" stroke="#f87171" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "rezept":
      return (
        <Svg className={className} label="روشتة">
          <rect x="26" y="16" width="68" height="88" rx="6" fill="#fff" stroke="#0f766e" strokeWidth="3" />
          <path d="M36 34 H84 M36 46 H76 M36 58 H64" stroke="#5eead4" strokeWidth="4" strokeLinecap="round" />
          <path d="M70 82 L78 90 L92 72" fill="none" stroke="#0f766e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case "apotheke":
      return (
        <Svg className={className} label="صيدلية">
          <rect x="22" y="34" width="76" height="70" rx="8" fill="#dcfce7" stroke="#15803d" strokeWidth="3" />
          <path d="M22 56 H98" stroke="#15803d" strokeWidth="2.5" />
          <rect x="54" y="62" width="12" height="30" rx="3" fill="#16a34a" />
          <rect x="45" y="71" width="30" height="12" rx="3" fill="#16a34a" />
          <path d="M40 34 V24 A6 6 0 0 1 46 18 H74 A6 6 0 0 1 80 24 V34" fill="none" stroke="#15803d" strokeWidth="3" />
        </Svg>
      );
    case "ticket":
      return (
        <Svg className={className} label="تذكرة">
          <path d="M16 44 H104 V62 A8 8 0 0 0 104 78 V96 H16 V78 A8 8 0 0 0 16 62 Z" fill="#dcfce7" stroke="#15803d" strokeWidth="3" />
          <path d="M62 44 V96" stroke="#15803d" strokeWidth="2" strokeDasharray="5 5" />
          <rect x="26" y="58" width="26" height="6" rx="3" fill="#15803d" />
          <rect x="26" y="70" width="18" height="6" rx="3" fill="#4ade80" />
          <circle cx="80" cy="64" r="7" fill="#fff" stroke="#15803d" strokeWidth="3" />
        </Svg>
      );
    case "bahnhof":
      return (
        <Svg className={className} label="محطة">
          <rect x="18" y="30" width="84" height="16" rx="4" fill="#e2e8f0" stroke="#334155" strokeWidth="3" />
          <path d="M28 46 V96 M92 46 V96" stroke="#334155" strokeWidth="3" />
          <rect x="34" y="60" width="52" height="28" rx="6" fill="#e0f2fe" stroke="#0369a1" strokeWidth="3" />
          <rect x="42" y="68" width="16" height="12" rx="2" fill="#bae6fd" />
          <rect x="62" y="68" width="16" height="12" rx="2" fill="#bae6fd" />
          <circle cx="44" cy="94" r="5" fill="#334155" />
          <circle cx="76" cy="94" r="5" fill="#334155" />
        </Svg>
      );
    case "flugzeug":
      return (
        <Svg className={className} label="طيارة">
          <path d="M16 70 L104 40 L74 92 L62 68 Z" fill="#e0f2fe" stroke="#0369a1" strokeWidth="3" strokeLinejoin="round" />
          <path d="M62 68 L104 40" stroke="#0369a1" strokeWidth="2" />
          <path d="M30 96 Q60 88 96 96" fill="none" stroke="#7dd3fc" strokeWidth="3" strokeDasharray="6 6" />
        </Svg>
      );
    case "hotel":
      return (
        <Svg className={className} label="فندق">
          <rect x="22" y="24" width="76" height="80" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
          <rect x="34" y="36" width="18" height="14" rx="2" fill="#fff" stroke="#b45309" strokeWidth="2" />
          <rect x="66" y="36" width="18" height="14" rx="2" fill="#fff" stroke="#b45309" strokeWidth="2" />
          <rect x="34" y="58" width="18" height="14" rx="2" fill="#fff" stroke="#b45309" strokeWidth="2" />
          <rect x="66" y="58" width="18" height="14" rx="2" fill="#fff" stroke="#b45309" strokeWidth="2" />
          <rect x="48" y="80" width="24" height="24" rx="2" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
        </Svg>
      );
    case "koffer":
      return (
        <Svg className={className} label="حقيبة">
          <rect x="24" y="40" width="72" height="60" rx="8" fill="#e0e7ff" stroke="#4338ca" strokeWidth="3" />
          <path d="M48 40 V30 A6 6 0 0 1 54 24 H66 A6 6 0 0 1 72 30 V40" fill="none" stroke="#4338ca" strokeWidth="3" />
          <path d="M24 62 H96" stroke="#4338ca" strokeWidth="2.5" />
          <circle cx="40" cy="106" r="5" fill="#4338ca" />
          <circle cx="80" cy="106" r="5" fill="#4338ca" />
        </Svg>
      );
    case "unterschrift":
      return (
        <Svg className={className} label="توقيع">
          <rect x="20" y="26" width="80" height="68" rx="6" fill="#fff" stroke="#334155" strokeWidth="3" />
          <path d="M32 44 H88 M32 56 H70" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
          <path d="M34 78 Q46 64 54 76 T74 72" fill="none" stroke="#1d4ed8" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M30 86 H92" stroke="#94a3b8" strokeWidth="2" />
        </Svg>
      );
    case "gebaeude":
      return (
        <Svg className={className} label="مبنى حكومي">
          <path d="M18 42 L60 20 L102 42 Z" fill="#e2e8f0" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
          <rect x="26" y="42" width="68" height="52" rx="4" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
          <path d="M40 52 V86 M56 52 V86 M72 52 V86 M88 52 V86" stroke="#94a3b8" strokeWidth="3" />
          <rect x="16" y="94" width="88" height="8" rx="3" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
        </Svg>
      );
    case "rechnung":
      return (
        <Svg className={className} label="فاتورة">
          <path d="M30 16 H90 V100 L80 94 L70 100 L60 94 L50 100 L40 94 L30 100 Z" fill="#f8fafc" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
          <path d="M42 36 H78 M42 50 H70 M42 64 H64" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
          <path d="M42 80 H60" stroke="#0f766e" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "kasse":
      return (
        <Svg className={className} label="كاشير">
          <rect x="20" y="46" width="60" height="44" rx="6" fill="#e2e8f0" stroke="#334155" strokeWidth="3" />
          <rect x="30" y="34" width="34" height="14" rx="3" fill="#cbd5e1" stroke="#334155" strokeWidth="2.5" />
          <path d="M40 56 H60 M40 68 H56" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
          <rect x="84" y="52" width="20" height="38" rx="3" fill="#dcfce7" stroke="#166534" strokeWidth="2.5" />
          <circle cx="94" cy="62" r="5" fill="#166534" />
        </Svg>
      );
    case "prozent":
      return (
        <Svg className={className} label="خصم">
          <circle cx="42" cy="42" r="14" fill="none" stroke="#b91c1c" strokeWidth="5" />
          <circle cx="78" cy="78" r="14" fill="none" stroke="#b91c1c" strokeWidth="5" />
          <path d="M84 26 L36 94" stroke="#b91c1c" strokeWidth="5" strokeLinecap="round" />
        </Svg>
      );
    case "umtausch":
      return (
        <Svg className={className} label="استبدال">
          <path d="M26 48 H82 L70 36" fill="none" stroke="#4338ca" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M94 72 H38 L50 84" fill="none" stroke="#4338ca" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="34" y="40" width="20" height="16" rx="2" fill="#e0e7ff" stroke="#4338ca" strokeWidth="2" />
          <rect x="66" y="64" width="20" height="16" rx="2" fill="#e0e7ff" stroke="#4338ca" strokeWidth="2" />
        </Svg>
      );
    case "paket":
      return (
        <Svg className={className} label="باكو">
          <rect x="22" y="40" width="76" height="58" rx="4" fill="#fde68a" stroke="#a16207" strokeWidth="3" />
          <path d="M22 56 H98 M60 40 V98" stroke="#a16207" strokeWidth="2.5" />
          <rect x="44" y="24" width="32" height="16" rx="3" fill="#fcd34d" stroke="#a16207" strokeWidth="2.5" />
        </Svg>
      );
    case "lineal":
      return (
        <Svg className={className} label="مقاس">
          <rect x="14" y="48" width="92" height="26" rx="4" fill="#fef9c3" stroke="#a16207" strokeWidth="3" transform="rotate(-12 60 60)" />
          <path d="M28 52 V64 M40 50 V64 M52 48 V62 M64 46 V60 M76 44 V58 M88 42 V56" stroke="#a16207" strokeWidth="2.5" transform="rotate(-12 60 60)" />
        </Svg>
      );
    case "tafel":
      return (
        <Svg className={className} label="سبورة">
          <rect x="16" y="22" width="88" height="60" rx="6" fill="#14532d" stroke="#166534" strokeWidth="3" />
          <path d="M30 40 H74 M30 54 H60 M30 68 H70" stroke="#d9f99d" strokeWidth="4" strokeLinecap="round" />
          <path d="M40 82 L32 104 M80 82 L88 104" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "pruefung":
      return (
        <Svg className={className} label="امتحان">
          <rect x="24" y="18" width="72" height="84" rx="6" fill="#fff" stroke="#334155" strokeWidth="3" />
          <path d="M36 36 H84 M36 50 H76" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
          <path d="M36 66 L44 74 L60 58" fill="none" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 88 H70" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
          <circle cx="86" cy="26" r="10" fill="#fde047" stroke="#a16207" strokeWidth="2.5" />
        </Svg>
      );
    case "note":
      return (
        <Svg className={className} label="درجة">
          <circle cx="60" cy="58" r="34" fill="#fef9c3" stroke="#a16207" strokeWidth="4" />
          <path d="M60 34 L68 52 L88 54 L73 68 L77 88 L60 78 L43 88 L47 68 L32 54 L52 52 Z" fill="#fde047" stroke="#a16207" strokeWidth="2.5" strokeLinejoin="round" />
        </Svg>
      );
    case "heft":
      return (
        <Svg className={className} label="دفتر">
          <rect x="26" y="18" width="68" height="84" rx="5" fill="#e0f2fe" stroke="#0369a1" strokeWidth="3" />
          <path d="M40 18 V102" stroke="#0369a1" strokeWidth="3" />
          <path d="M50 40 H84 M50 54 H78 M50 68 H70" stroke="#7dd3fc" strokeWidth="4" strokeLinecap="round" />
          <circle cx="34" cy="34" r="3" fill="#0369a1" />
          <circle cx="34" cy="60" r="3" fill="#0369a1" />
          <circle cx="34" cy="86" r="3" fill="#0369a1" />
        </Svg>
      );
    case "gruppe":
      return (
        <Svg className={className} label="مجموعة">
          <circle cx="42" cy="44" r="13" fill="#e0e7ff" stroke="#4338ca" strokeWidth="3" />
          <circle cx="78" cy="44" r="13" fill="#fce7f3" stroke="#9d174d" strokeWidth="3" />
          <path d="M22 92 Q22 62 42 62 Q62 62 62 92" fill="#e0e7ff" stroke="#4338ca" strokeWidth="3" strokeLinejoin="round" />
          <path d="M58 92 Q58 62 78 62 Q98 62 98 92" fill="#fce7f3" stroke="#9d174d" strokeWidth="3" strokeLinejoin="round" />
        </Svg>
      );
    case "pfeil":
      return (
        <Svg className={className} label="سهم">
          <path d="M28 60 H88" stroke="#0f766e" strokeWidth="5" strokeLinecap="round" />
          <path d="M72 42 L92 60 L72 78" fill="none" stroke="#0f766e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 60 A22 22 0 0 1 50 34" fill="none" stroke="#99f6e4" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "tasche":
      return (
        <Svg className={className} label="حقيبة تسوق">
          <path d="M28 46 H92 L86 100 H34 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="3" strokeLinejoin="round" />
          <path d="M44 46 Q44 26 60 26 Q76 26 76 46" fill="none" stroke="#b45309" strokeWidth="3" />
          <path d="M48 62 H72" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "handy":
      return (
        <Svg className={className} label="هاتف محمول">
          <rect x="38" y="14" width="44" height="92" rx="8" fill="#0f172a" stroke="#0f172a" strokeWidth="3" />
          <rect x="44" y="24" width="32" height="66" rx="3" fill="#e0f2fe" />
          <path d="M52 40 H68 M52 52 H64" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="98" r="4" fill="#94a3b8" />
        </Svg>
      );
    case "auto":
      return (
        <Svg className={className} label="عربية">
          <path d="M18 76 L26 52 Q28 46 36 46 H84 Q92 46 94 52 L102 76 Z" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="3" strokeLinejoin="round" />
          <rect x="16" y="74" width="88" height="18" rx="6" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="3" />
          <circle cx="38" cy="94" r="9" fill="#334155" />
          <circle cx="82" cy="94" r="9" fill="#334155" />
          <path d="M44 60 H76" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case "wetter":
      return (
        <Svg className={className} label="جو">
          <circle cx="44" cy="42" r="16" fill="#fde047" stroke="#ca8a04" strokeWidth="3" />
          <path d="M44 20 V12 M44 72 V64 M22 42 H14 M74 42 H66" stroke="#ca8a04" strokeWidth="3" strokeLinecap="round" />
          <path d="M52 78 Q52 62 70 62 Q86 62 88 76 Q102 76 102 88 Q102 98 90 98 H58 Q46 98 46 88 Q46 80 52 78 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="3" strokeLinejoin="round" />
        </Svg>
      );
    case "lautsprecher":
      return (
        <Svg className={className} label="إزعاج">
          <path d="M26 48 H44 L66 30 V90 L44 72 H26 Z" fill="#fee2e2" stroke="#b91c1c" strokeWidth="3" strokeLinejoin="round" />
          <path d="M76 44 Q88 60 76 76" fill="none" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
          <path d="M86 34 Q104 60 86 86" fill="none" stroke="#f87171" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "muell":
      return (
        <Svg className={className} label="زبالة">
          <path d="M30 40 H90 L84 100 H36 Z" fill="#e2e8f0" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
          <rect x="24" y="28" width="72" height="12" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="3" />
          <path d="M52 20 H68" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 58 V86 M60 58 V86 M70 58 V86" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case "brot":
      return (
        <Svg className={className} label="عيش">
          <path d="M22 62 Q22 34 60 34 Q98 34 98 62 Q98 84 60 84 Q22 84 22 62 Z" fill="#fde68a" stroke="#b45309" strokeWidth="3" />
          <path d="M40 46 L34 58 M56 44 L50 58 M72 44 L66 58" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case "essen":
      return (
        <Svg className={className} label="أكل">
          <circle cx="60" cy="62" r="34" fill="#f8fafc" stroke="#475569" strokeWidth="3" />
          <circle cx="60" cy="62" r="20" fill="#fcd34d" stroke="#b45309" strokeWidth="2.5" />
          <path d="M28 22 V44 M36 22 V44 M32 44 V96" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case "fleisch":
      return (
        <Svg className={className} label="لحمة">
          <path d="M34 74 Q22 56 38 42 Q56 26 78 38 Q96 50 88 70 Q78 88 56 84 Q40 82 34 74 Z" fill="#fca5a5" stroke="#b91c1c" strokeWidth="3" />
          <circle cx="62" cy="58" r="12" fill="#fecaca" stroke="#b91c1c" strokeWidth="2.5" />
        </Svg>
      );
    case "gemuese":
      return (
        <Svg className={className} label="خضار">
          <path d="M60 30 V52" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="66" r="24" fill="#bbf7d0" stroke="#15803d" strokeWidth="3" />
          <path d="M40 40 Q52 26 60 30 Q68 26 80 40" fill="#86efac" stroke="#15803d" strokeWidth="3" />
        </Svg>
      );
    case "obst":
      return (
        <Svg className={className} label="فاكهة">
          <circle cx="48" cy="66" r="22" fill="#fca5a5" stroke="#b91c1c" strokeWidth="3" />
          <circle cx="76" cy="70" r="18" fill="#fcd34d" stroke="#b45309" strokeWidth="3" />
          <path d="M60 30 Q68 20 78 22" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "getraenk":
      return (
        <Svg className={className} label="مشروب">
          <path d="M40 28 H80 L74 92 H46 Z" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" strokeLinejoin="round" />
          <path d="M46 52 H74" stroke="#0369a1" strokeWidth="3" />
          <path d="M76 40 L92 26" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "speisekarte":
      return (
        <Svg className={className} label="قائمة الأكل">
          <rect x="30" y="22" width="60" height="76" rx="6" fill="#fff" stroke="#475569" strokeWidth="3" />
          <path d="M42 40 H78 M42 54 H78 M42 68 H64" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
          <path d="M30 22 H90" stroke="#b45309" strokeWidth="6" />
        </Svg>
      );
    case "zug":
      return (
        <Svg className={className} label="قطر">
          <rect x="26" y="30" width="68" height="52" rx="10" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="3" />
          <rect x="36" y="40" width="20" height="16" rx="3" fill="#fff" stroke="#1d4ed8" strokeWidth="2.5" />
          <rect x="64" y="40" width="20" height="16" rx="3" fill="#fff" stroke="#1d4ed8" strokeWidth="2.5" />
          <path d="M34 92 L44 82 M86 92 L76 82" stroke="#1d4ed8" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "bus":
      return (
        <Svg className={className} label="حافلة">
          <rect x="20" y="30" width="80" height="46" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
          <rect x="30" y="38" width="24" height="16" rx="3" fill="#fff" stroke="#b45309" strokeWidth="2.5" />
          <rect x="62" y="38" width="26" height="16" rx="3" fill="#fff" stroke="#b45309" strokeWidth="2.5" />
          <circle cx="38" cy="82" r="8" fill="#334155" />
          <circle cx="82" cy="82" r="8" fill="#334155" />
        </Svg>
      );
    case "fahrrad":
      return (
        <Svg className={className} label="عجلة">
          <circle cx="36" cy="72" r="18" fill="none" stroke="#334155" strokeWidth="3.5" />
          <circle cx="84" cy="72" r="18" fill="none" stroke="#334155" strokeWidth="3.5" />
          <path d="M36 72 L56 40 H76 L84 72 M56 40 L64 72 H36" stroke="#0f766e" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M76 40 H86" stroke="#0f766e" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "haltestelle":
      return (
        <Svg className={className} label="موقف">
          <path d="M60 18 V44" stroke="#475569" strokeWidth="4" />
          <circle cx="60" cy="16" r="7" fill="#facc15" stroke="#b45309" strokeWidth="2.5" />
          <rect x="30" y="44" width="60" height="30" rx="6" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />
          <path d="M46 74 V94 M74 74 V94" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "tankstelle":
      return (
        <Svg className={className} label="محطة بنزين">
          <rect x="26" y="30" width="46" height="60" rx="6" fill="#fee2e2" stroke="#b91c1c" strokeWidth="3" />
          <rect x="36" y="40" width="26" height="18" rx="3" fill="#fff" stroke="#b91c1c" strokeWidth="2.5" />
          <path d="M78 40 Q92 40 92 56 V82 Q92 92 82 92" stroke="#334155" strokeWidth="4" fill="none" strokeLinecap="round" />
        </Svg>
      );
    case "bank":
      return (
        <Svg className={className} label="بنك">
          <path d="M20 44 L60 22 L100 44 Z" fill="#e2e8f0" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
          <path d="M30 44 V78 M48 44 V78 M72 44 V78 M90 44 V78" stroke="#334155" strokeWidth="4" />
          <rect x="22" y="78" width="76" height="10" rx="3" fill="#cbd5e1" stroke="#334155" strokeWidth="3" />
        </Svg>
      );
    case "geldautomat":
      return (
        <Svg className={className} label="ماكينة صراف">
          <rect x="28" y="20" width="64" height="76" rx="8" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="3" />
          <rect x="38" y="30" width="44" height="22" rx="3" fill="#fff" stroke="#1d4ed8" strokeWidth="2.5" />
          <rect x="38" y="60" width="44" height="8" rx="2" fill="#93c5fd" />
          <rect x="38" y="74" width="26" height="12" rx="2" fill="#fff" stroke="#1d4ed8" strokeWidth="2.5" />
        </Svg>
      );
    case "brief":
      return (
        <Svg className={className} label="خطاب">
          <rect x="20" y="32" width="80" height="56" rx="6" fill="#fff" stroke="#475569" strokeWidth="3" />
          <path d="M20 38 L60 64 L100 38" fill="none" stroke="#475569" strokeWidth="3" strokeLinejoin="round" />
        </Svg>
      );
    case "briefmarke":
      return (
        <Svg className={className} label="طابع بريد">
          <path d="M30 28 H90 V92 H30 Z" fill="#fef9c3" stroke="#b45309" strokeWidth="3" strokeDasharray="6 4" />
          <circle cx="60" cy="58" r="16" fill="#fde68a" stroke="#b45309" strokeWidth="2.5" />
        </Svg>
      );
    case "post":
      return (
        <Svg className={className} label="البريد">
          <rect x="22" y="36" width="60" height="44" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
          <path d="M22 42 L52 62 L82 42" fill="none" stroke="#b45309" strokeWidth="3" />
          <path d="M86 56 H104 M96 46 V66" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "telefon":
      return (
        <Svg className={className} label="هاتف">
          <path d="M34 26 Q46 26 50 40 Q52 48 44 54 Q52 70 66 76 Q72 68 80 70 Q94 74 94 86 Q94 96 82 96 Q50 94 32 68 Q22 52 24 34 Q26 26 34 26 Z" fill="#bbf7d0" stroke="#15803d" strokeWidth="3" />
        </Svg>
      );
    case "computer":
      return (
        <Svg className={className} label="كمبيوتر">
          <rect x="20" y="28" width="80" height="48" rx="5" fill="#e2e8f0" stroke="#334155" strokeWidth="3" />
          <rect x="28" y="36" width="64" height="32" rx="2" fill="#fff" stroke="#334155" strokeWidth="2" />
          <path d="M44 88 H76" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "wifi":
      return (
        <Svg className={className} label="إنترنت">
          <path d="M26 52 Q60 22 94 52" fill="none" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" />
          <path d="M38 66 Q60 46 82 66" fill="none" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="84" r="7" fill="#0369a1" />
        </Svg>
      );
    case "schloss":
      return (
        <Svg className={className} label="قفل">
          <rect x="30" y="52" width="60" height="42" rx="8" fill="#fde68a" stroke="#b45309" strokeWidth="3" />
          <path d="M42 52 V40 Q42 22 60 22 Q78 22 78 40 V52" fill="none" stroke="#b45309" strokeWidth="4" />
          <circle cx="60" cy="72" r="6" fill="#b45309" />
        </Svg>
      );
    case "app":
      return (
        <Svg className={className} label="تطبيق">
          <rect x="36" y="18" width="48" height="84" rx="10" fill="#e0e7ff" stroke="#4338ca" strokeWidth="3" />
          <rect x="46" y="34" width="28" height="10" rx="3" fill="#fff" stroke="#4338ca" strokeWidth="2.5" />
          <rect x="46" y="52" width="28" height="10" rx="3" fill="#fff" stroke="#4338ca" strokeWidth="2.5" />
          <circle cx="60" cy="88" r="4" fill="#4338ca" />
        </Svg>
      );
    case "ladegeraet":
      return (
        <Svg className={className} label="شاحن">
          <path d="M62 20 L40 60 H58 L52 96 L82 50 H62 Z" fill="#fde68a" stroke="#b45309" strokeWidth="3" strokeLinejoin="round" />
        </Svg>
      );
    case "antenne":
      return (
        <Svg className={className} label="شبكة">
          <path d="M60 40 V92" stroke="#334155" strokeWidth="4" />
          <circle cx="60" cy="34" r="8" fill="#fca5a5" stroke="#b91c1c" strokeWidth="3" />
          <path d="M36 26 Q30 38 36 50 M84 26 Q90 38 84 50" fill="none" stroke="#b91c1c" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case "sonne":
      return (
        <Svg className={className} label="شمس">
          <circle cx="60" cy="58" r="22" fill="#fde047" stroke="#b45309" strokeWidth="3" />
          <path d="M60 18 V30 M60 86 V98 M20 58 H32 M88 58 H100 M32 30 L40 38 M88 78 L80 70 M88 38 L80 46 M32 86 L40 78" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case "regen":
      return (
        <Svg className={className} label="مطر">
          <path d="M32 52 Q32 32 52 32 Q60 20 76 26 Q94 30 92 52 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
          <path d="M42 62 L36 82 M60 62 L54 82 M78 62 L72 82" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "schnee":
      return (
        <Svg className={className} label="تلج">
          <path d="M60 22 V94 M26 40 L94 78 M94 40 L26 78" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M60 34 L50 24 M60 34 L70 24 M60 82 L50 92 M60 82 L70 92" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case "wind":
      return (
        <Svg className={className} label="ريح">
          <path d="M20 46 H74 Q88 46 88 34 Q88 24 78 24" fill="none" stroke="#0e7490" strokeWidth="4" strokeLinecap="round" />
          <path d="M20 66 H84 Q96 66 96 78 Q96 88 86 88" fill="none" stroke="#0e7490" strokeWidth="4" strokeLinecap="round" />
          <path d="M20 56 H60" stroke="#0e7490" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "wolke":
      return (
        <Svg className={className} label="سحابة">
          <path d="M28 76 Q16 76 16 62 Q16 48 32 48 Q36 28 58 28 Q80 28 84 50 Q100 52 100 64 Q100 76 86 76 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="3" strokeLinejoin="round" />
        </Svg>
      );
    case "gewitter":
      return (
        <Svg className={className} label="عاصفة">
          <path d="M30 56 Q30 36 50 36 Q58 24 74 30 Q92 34 90 56 Z" fill="#94a3b8" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
          <path d="M64 60 L48 82 H62 L54 98 L80 70 H66 Z" fill="#facc15" stroke="#b45309" strokeWidth="2.5" strokeLinejoin="round" />
        </Svg>
      );
    case "thermometer":
      return (
        <Svg className={className} label="حرارة">
          <rect x="52" y="18" width="16" height="56" rx="8" fill="#fff" stroke="#b91c1c" strokeWidth="3" />
          <circle cx="60" cy="82" r="14" fill="#fca5a5" stroke="#b91c1c" strokeWidth="3" />
          <path d="M60 46 V80" stroke="#b91c1c" strokeWidth="6" strokeLinecap="round" />
          <path d="M76 30 H88 M76 44 H88 M76 58 H88" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case "nebel":
      return (
        <Svg className={className} label="شبورة">
          <path d="M18 40 H102 M26 56 H94 M18 72 H102 M32 88 H88" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
        </Svg>
      );
    case "sport":
      return (
        <Svg className={className} label="رياضة">
          <circle cx="60" cy="28" r="10" fill="#fca5a5" stroke="#b91c1c" strokeWidth="3" />
          <path d="M60 38 V64 M60 46 L40 56 M60 46 L80 56 M60 64 L44 92 M60 64 L76 92" stroke="#b91c1c" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "ball":
      return (
        <Svg className={className} label="كورة">
          <circle cx="60" cy="60" r="34" fill="#fff" stroke="#334155" strokeWidth="3" />
          <path d="M60 40 L72 50 L68 66 H52 L48 50 Z" fill="#334155" />
          <path d="M60 26 V40 M34 44 L48 50 M86 44 L72 50 M44 88 L52 66 M76 88 L68 66" stroke="#334155" strokeWidth="2.5" />
        </Svg>
      );
    case "schwimmen":
      return (
        <Svg className={className} label="سباحة">
          <path d="M12 70 Q28 58 44 70 T76 70 T108 70" fill="none" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" />
          <path d="M12 86 Q28 74 44 86 T76 86 T108 86" fill="none" stroke="#7dd3fc" strokeWidth="4" strokeLinecap="round" />
          <circle cx="44" cy="42" r="9" fill="#fca5a5" stroke="#b91c1c" strokeWidth="3" />
          <path d="M50 50 L74 40 M52 58 L78 54" stroke="#b91c1c" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case "hantel":
      return (
        <Svg className={className} label="حديد">
          <rect x="42" y="52" width="36" height="14" rx="4" fill="#94a3b8" stroke="#334155" strokeWidth="3" />
          <rect x="24" y="40" width="16" height="38" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="3" />
          <rect x="80" y="40" width="16" height="38" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="3" />
        </Svg>
      );
    case "kino":
      return (
        <Svg className={className} label="سينما">
          <rect x="18" y="30" width="84" height="52" rx="6" fill="#e0e7ff" stroke="#4338ca" strokeWidth="3" />
          <path d="M30 30 L42 82 M52 30 L64 82 M74 30 L86 82" stroke="#a5b4fc" strokeWidth="3" />
          <rect x="18" y="82" width="84" height="8" rx="3" fill="#c7d2fe" stroke="#4338ca" strokeWidth="2" />
        </Svg>
      );
    case "note":
      return (
        <Svg className={className} label="موسيقى">
          <circle cx="42" cy="80" r="12" fill="#fbcfe8" stroke="#9d174d" strokeWidth="3" />
          <circle cx="82" cy="72" r="12" fill="#fbcfe8" stroke="#9d174d" strokeWidth="3" />
          <path d="M52 80 V30 L92 22 V72" stroke="#9d174d" strokeWidth="4" strokeLinecap="round" />
          <path d="M52 38 L92 30" stroke="#9d174d" strokeWidth="4" />
        </Svg>
      );
    case "spielplatz":
      return (
        <Svg className={className} label="ملعب أطفال">
          <path d="M28 92 L60 28 L92 92" fill="none" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
          <path d="M44 62 H76" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
          <path d="M60 28 L60 62" stroke="#b45309" strokeWidth="3.5" />
          <circle cx="60" cy="20" r="8" fill="#fca5a5" stroke="#b91c1c" strokeWidth="2.5" />
        </Svg>
      );
    case "familie":
      return (
        <Svg className={className} label="عيلة">
          <circle cx="42" cy="32" r="10" fill="#fca5a5" stroke="#b91c1c" strokeWidth="3" />
          <path d="M42 42 V68 M42 50 L28 58 M42 50 L56 58 M42 68 L32 92 M42 68 L52 92" stroke="#b91c1c" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="78" cy="42" r="8" fill="#fcd34d" stroke="#b45309" strokeWidth="3" />
          <path d="M78 50 V72 M78 56 L68 62 M78 56 L88 62 M78 72 L70 92 M78 72 L86 92" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case "kind":
      return (
        <Svg className={className} label="طفل">
          <circle cx="60" cy="30" r="12" fill="#fca5a5" stroke="#b91c1c" strokeWidth="3" />
          <path d="M60 42 V70 M60 50 L44 58 M60 50 L76 58 M60 70 L50 94 M60 70 L70 94" stroke="#b91c1c" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case "kindergarten":
      return (
        <Svg className={className} label="حضانة">
          <rect x="24" y="50" width="72" height="44" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
          <path d="M18 50 L60 24 L102 50" fill="#fde68a" stroke="#b45309" strokeWidth="3" strokeLinejoin="round" />
          <rect x="50" y="66" width="20" height="28" rx="3" fill="#fff" stroke="#b45309" strokeWidth="2.5" />
          <circle cx="60" cy="18" r="6" fill="#fca5a5" stroke="#b91c1c" strokeWidth="2.5" />
        </Svg>
      );
    case "balkon":
      return (
        <Svg className={className} label="شرفة">
          <path d="M22 46 H98 V52 H22 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="3" />
          <path d="M26 52 V88 M40 52 V88 M54 52 V88 M68 52 V88 M82 52 V88 M96 52 V88" stroke="#334155" strokeWidth="3" />
          <path d="M22 88 H98" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          <circle cx="46" cy="34" r="9" fill="#86efac" stroke="#15803d" strokeWidth="2.5" />
        </Svg>
      );
    case "strom":
      return (
        <Svg className={className} label="كهربا">
          <path d="M66 16 L38 62 H58 L50 104 L84 50 H62 Z" fill="#fef08a" stroke="#b45309" strokeWidth="3" strokeLinejoin="round" />
        </Svg>
      );
    case "spritze":
      return (
        <Svg className={className} label="تطعيم">
          <path d="M34 86 L74 46" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
          <rect x="66" y="26" width="28" height="28" rx="4" transform="rotate(45 80 40)" fill="#e2e8f0" stroke="#334155" strokeWidth="3" />
          <path d="M28 92 L38 82" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 58 L58 66" stroke="#0369a1" strokeWidth="3" />
        </Svg>
      );
    case "einkaufswagen":
      return (
        <Svg className={className} label="ترولي">
          <path d="M22 26 H34 L44 70 H88 L96 38 H40" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="52" cy="86" r="7" fill="#334155" />
          <circle cx="82" cy="86" r="7" fill="#334155" />
        </Svg>
      );
    case "waschmaschine":
      return (
        <Svg className={className} label="غسالة">
          <rect x="26" y="20" width="68" height="76" rx="8" fill="#e2e8f0" stroke="#334155" strokeWidth="3" />
          <circle cx="60" cy="62" r="22" fill="#fff" stroke="#334155" strokeWidth="3" />
          <path d="M46 62 Q52 50 60 62 Q68 74 74 62" fill="none" stroke="#0369a1" strokeWidth="3" />
          <circle cx="40" cy="32" r="4" fill="#334155" />
        </Svg>
      );
    case "putzmittel":
      return (
        <Svg className={className} label="منظف">
          <rect x="42" y="38" width="36" height="56" rx="6" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
          <path d="M54 38 V26 H68 V38" fill="none" stroke="#0369a1" strokeWidth="3" />
          <path d="M84 44 L96 36" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 60 H70" stroke="#0369a1" strokeWidth="3" />
        </Svg>
      );
    case "werkzeug":
      return (
        <Svg className={className} label="عدة">
          <path d="M28 92 L60 58" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
          <path d="M60 58 Q50 44 62 32 Q76 22 88 34 L74 44 L82 56 Q94 50 98 40 Q100 62 82 68 Q68 72 60 58 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
        </Svg>
      );
    case "bahnsteig":
      return (
        <Svg className={className} label="رصيف">
          <path d="M14 78 H106" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <path d="M30 78 V48 H90 V78" fill="none" stroke="#334155" strokeWidth="4" />
          <path d="M14 92 H106" stroke="#94a3b8" strokeWidth="4" strokeDasharray="8 6" />
          <rect x="40" y="34" width="40" height="12" rx="3" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.5" />
        </Svg>
      );
    default:
      return (
        <Svg className={className} label="كلمة">
          <rect x="24" y="30" width="72" height="60" rx="10" fill="#f1f5f9" stroke="#64748b" strokeWidth="3" />
          <path d="M42 50 H78 M42 64 H66" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
  }
}
