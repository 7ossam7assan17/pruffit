import type { MetadataRoute } from "next";

import { ALL_WORTBILDER } from "@/lib/wortbilder-data";
import { wordSlug } from "@/lib/word-slug";
import { KURS_CHAPTERS } from "@/lib/kurs-chapters";
import { ALLE_LEVELS, LEVELS } from "@/lib/kurs-exam";

const BASE = "https://pruffit.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: string[] = [
    "",
    "/about",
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
    "/uebungen",
    "/werkzeuge",
    "/fortschritt",
    "/hundert",
    "/callcenter",
    "/saetze",
  ];
  // الدروس من نفس المصدر اللي بيبني صفحاتها فعلاً، وإلا الخريطة بتدل على
  // روابط قديمة بتحوّل (308) بدل الصفحات الحقيقية.
  const kursPages = KURS_CHAPTERS.map((lektion) => ({
    url: `${BASE}/kurs/${lektion.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
  }));
  // صفحات المستوى وامتحانات المستوى: جزء من مسار الكورس ولازم يبقوا في الخريطة.
  const levelPages = ALLE_LEVELS.flatMap((level) => [
    {
      url: `${BASE}/kurs/stufe/${level.toLowerCase()}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    // An exam page exists only for a level whose chapters are written.
    ...((LEVELS as readonly string[]).includes(level)
      ? [
          {
            url: `${BASE}/kurs/pruefung/${level.toLowerCase()}`,
            lastModified: new Date(),
            changeFrequency: "monthly" as const,
            priority: 0.8,
          },
        ]
      : []),
  ]);
  // شرح الامتحان لكل مستوى: صفحات محتوى ثابتة تظهر في البحث.
  const formatPages = LEVELS.map((level) => ({
    url: `${BASE}/pruefung/format/${level.toLowerCase()}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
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
    ...levelPages,
    ...formatPages,
    ...kursPages,
    ...wordPages,
  ];
}
