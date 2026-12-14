import type { MetadataRoute } from "next";

const BASE = "https://pruffit.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/pruefung",
    "/lesen",
    "/hoeren",
    "/grader",
    "/sprechen",
    "/gespraech",
    "/pruefer",
    "/plan",
    "/tagesaufgabe",
    "/karten",
    "/woerterbuch",
    "/preise",
    "/einloesen",
    "/terms",
    "/privacy",
  ];
  return pages.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
