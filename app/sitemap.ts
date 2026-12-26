import type { MetadataRoute } from "next";

import { ALL_WORTBILDER } from "@/lib/wortbilder-data";
import { wordSlug } from "@/lib/word-slug";
import { KURS_CHAPTERS } from "@/lib/kurs-chapters";

const BASE = "https://pruffit.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: string[] = [
    "",
    "/pruefung",
    "/kurs",
    "/einstufung",
    "/lesen",
    "/hoeren",
    "/grader",
    "/sprechen",
    "/gespraech",
    "/pruefer",
    "/plan",
    "/mein-plan",
    "/fehlerheft",
    "/tagesaufgabe",
    "/karten",
    "/woerterbuch",
    "/wortbilder",
    "/preise",
    "/goethe-termine",
    "/einloesen",
    "/terms",
    "/privacy",
  ];
  // الدروس من نفس المصدر اللي بيبني صفحاتها فعلاً، وإلا الخريطة بتدل على
  // روابط قديمة بتحوّل (308) بدل الصفحات الحقيقية.
  const kursPages = KURS_CHAPTERS.map((lektion) => ({
    url: `${BASE}/kurs/${lektion.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
  }));
  const wordPages = ALL_WORTBILDER.map((wort) => ({
    url: `${BASE}/wort/${wordSlug(wort.wort)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  return [
    ...pages.map((path) => ({
      url: `${BASE}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...kursPages,
    ...wordPages,
  ];
}
