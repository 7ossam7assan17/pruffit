import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { KURS_CHAPTERS } from "@/lib/kurs-chapters";
import { ALLE_LEVELS, type AlleLevel } from "@/lib/kurs-exam";

import StufeClient from "./StufeClient";

// صفحة المستوى: مكان واحد يبيّن كل دروس المستوى وحالة كل درس، بدل ما المستوى
// يبقى مجرد عنوان فوق قائمة طويلة جوه صفحة المسار كلها.

export function generateStaticParams() {
  return ALLE_LEVELS.map((level) => ({ level: level.toLowerCase() }));
}

function alsLevel(wert: string): AlleLevel | null {
  const oben = wert.toUpperCase();
  return (ALLE_LEVELS as readonly string[]).includes(oben) ? (oben as AlleLevel) : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ level: string }>;
}): Promise<Metadata> {
  const { level } = await params;
  const stufe = alsLevel(level);
  if (!stufe) return { title: "مستوى غير موجود" };
  const anzahl = KURS_CHAPTERS.filter((k) => k.id.startsWith(`${stufe.toLowerCase()}-`)).length;
  return {
    title: `دروس ${stufe} — ${anzahl} درسًا بالترتيب`,
    description: `كل دروس المستوى ${stufe}: ${anzahl} درسًا بالترتيب، حالة كل درس، وامتحان المستوى الذي يفتح المستوى التالي.`,
  };
}

export default async function StufeSeite({ params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  const stufe = alsLevel(level);
  if (!stufe) notFound();

  const prefix = `${stufe.toLowerCase()}-`;
  const lektionen = KURS_CHAPTERS.filter((kapitel) => kapitel.id.startsWith(prefix)).map((kapitel) => ({
    id: kapitel.id,
    slug: kapitel.slug,
    nummer: kapitel.nummer,
    titelAr: kapitel.titelAr,
    titelDe: kapitel.titelDe,
    level: stufe,
  }));

  return <StufeClient level={stufe} lektionen={lektionen} />;
}
