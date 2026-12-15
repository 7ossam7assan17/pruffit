import type { MetadataRoute } from "next";

import { ALL_WORTBILDER } from "@/lib/wortbilder-data";
import { wordSlug } from "@/lib/word-slug";

const BASE = "https://pruffit.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/pruefung",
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
    ...wordPages,
  ];
}
