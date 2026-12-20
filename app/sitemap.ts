import type { MetadataRoute } from "next";

import { ALL_WORTBILDER } from "@/lib/wortbilder-data";
import { wordSlug } from "@/lib/word-slug";
import { KURS_LEKTIONEN } from "@/lib/kurs";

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
  const kursPages = KURS_LEKTIONEN.map((lektion) => ({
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
