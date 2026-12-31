import { KURS_CHAPTERS } from "./kurs-chapters";

// A hundred days, laid out before the visitor starts: four lesson days, then a
// day that only repeats them, and the last thirty days turned over to the exam
// itself. Every day points at a page that already exists, so the plan can never
// promise a lesson the course does not have.

export type TagesArt = "lektion" | "wiederholung" | "pruefung" | "schreiben" | "sprechen" | "lesen" | "hoeren";

export interface Tag100 {
  tag: number;
  titel: string;
  art: TagesArt;
  href: string;
  notiz: string;
}

const ART_LABEL: Record<TagesArt, string> = {
  lektion: "درس",
  wiederholung: "مراجعة",
  pruefung: "امتحان",
  schreiben: "كتابة",
  sprechen: "محادثة",
  lesen: "قراءة",
  hoeren: "استماع",
};

export function artLabel(art: TagesArt): string {
  return ART_LABEL[art];
}

function baueTage(): Tag100[] {
  const tage: Tag100[] = [];
  let puffer: { titel: string; href: string }[] = [];

  const wiederholung = () => {
    const titel = puffer.map((item) => item.titel).join(" · ");
    tage.push({
      tag: tage.length + 1,
      titel: `مراجعة: ${puffer.length} دروس`,
      art: "wiederholung",
      href: puffer[puffer.length - 1]?.href ?? "/kurs",
      notiz: titel,
    });
    puffer = [];
  };

  for (const chapter of KURS_CHAPTERS) {
    if (puffer.length === 4) wiederholung();
    tage.push({
      tag: tage.length + 1,
      titel: chapter.titelAr,
      art: "lektion",
      href: `/kurs/${chapter.slug}`,
      notiz: chapter.titelDe,
    });
    puffer.push({ titel: chapter.titelAr, href: `/kurs/${chapter.slug}` });
  }
  if (puffer.length > 0) wiederholung();

  // The exam half of the plan: the same four sections the exam tests, in the
  // order the exam asks for them, then a full paper.
  const uebung: { art: TagesArt; titel: string; href: string; notiz: string }[] = [
    { art: "lesen", titel: "قسم القراءة بالوقت", href: "/lesen", notiz: "نصوص بنمط الامتحان مع وقت محدد" },
    { art: "hoeren", titel: "قسم الاستماع بالوقت", href: "/hoeren", notiz: "تسمع النص مرتين وتجيب" },
    { art: "schreiben", titel: "مهمة كتابة وتصحيح", href: "/schreiben", notiz: "تكتب وتقارن بالنموذج" },
    { art: "sprechen", titel: "تمرين محادثة", href: "/sprechen", notiz: "تخطط مع شريك وتتكلم" },
  ];
  let i = 0;
  while (tage.length < 100) {
    if ((tage.length + 1) % 10 === 0) {
      tage.push({
        tag: tage.length + 1,
        titel: "امتحان كامل بالوقت",
        art: "pruefung",
        href: "/pruefung",
        notiz: "الأربعة أقسام بمؤقت واحد",
      });
    } else {
      const eintrag = uebung[i % uebung.length];
      i += 1;
      tage.push({ tag: tage.length + 1, ...eintrag });
    }
  }
  return tage;
}

export const HUNDERT_TAGE: Tag100[] = baueTage();

// Ten days to a card, so the page reads as a plan and not as a list of a hundred.
export const HUNDERT_BLOECKE: Tag100[][] = (() => {
  const bloecke: Tag100[][] = [];
  for (let start = 0; start < HUNDERT_TAGE.length; start += 10) {
    bloecke.push(HUNDERT_TAGE.slice(start, start + 10));
  }
  return bloecke;
})();
