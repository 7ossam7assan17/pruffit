// Reads the Goethe-Institut's own exam finder for Egypt and turns its rows into
// the date list the page shows. Nothing is invented: every field comes straight
// from the institute's response, and a failed read returns an error instead of
// an empty list so the caller can keep the last good data.
import type { GoetheDate } from "./goethe-dates";

const INSTITUTE = "O%2010000263"; // Goethe-Institut Kairo
const BASE =
  `https://www.goethe.de/rest/examfinder/exams/institute/${INSTITUTE}` +
  "?type=ER&countryIsoCode=eg&locationName=&count=10&langId=2&timezone=34&isODP=0" +
  "&sortField=startDate&sortOrder=ASC&dataMode=0&langIsoCodes=de";

// E001..E009 are the exam categories the institute publishes; each one is a level.
const CATEGORIES = ["E001", "E002", "E003", "E004", "E005", "E006", "E007", "E008", "E009"];
const PAGE = 10;
const MAX_PAGES = 10;

const AR_MONTH = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
const AR_DAY = ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"];

interface RawRow {
  languageLevel?: string;
  startDate?: string;
  bookTo?: string;
  priceRate?: number | string;
  currency?: string;
  locationName?: string;
}

function parseDate(value: string): { iso: string; label: string; weekday: string } | null {
  const parts = value.split(".");
  if (parts.length !== 3) return null;
  const day = Number(parts[0]);
  const month = Number(parts[1]);
  const year = Number(parts[2]);
  if (!day || !month || !year) return null;
  const date = new Date(Date.UTC(year, month - 1, day));
  if (Number.isNaN(date.getTime())) return null;
  return {
    iso: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
    label: `${day} ${AR_MONTH[month - 1]} ${year}`,
    weekday: AR_DAY[(date.getUTCDay() + 6) % 7],
  };
}

function cairoToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export async function fetchGoetheDates(): Promise<{ dates: GoetheDate[]; readAt: string }> {
  const rows: RawRow[] = [];
  for (const category of CATEGORIES) {
    for (let page = 0; page < MAX_PAGES; page += 1) {
      const start = page * PAGE + 1;
      const response = await fetch(`${BASE}&category=${category}&start=${start}`, {
        headers: { accept: "application/json" },
        signal: AbortSignal.timeout(15000),
        cache: "no-store",
      });
      if (!response.ok) throw new Error(`examfinder ${category} HTTP ${response.status}`);
      const body = (await response.json()) as { DATA?: RawRow[] };
      const data = Array.isArray(body.DATA) ? body.DATA : [];
      rows.push(...data);
      if (data.length < PAGE) break;
    }
  }

  const today = cairoToday();
  const dates: GoetheDate[] = [];
  const seen = new Set<string>();
  for (const row of rows) {
    if (!row.startDate || !row.bookTo) continue;
    const start = parseDate(row.startDate);
    const bookTo = parseDate(row.bookTo);
    if (!start || !bookTo) continue;
    if (start.iso < today) continue;
    const level = (row.languageLevel ?? "").trim();
    const location = (row.locationName ?? "").trim();
    if (!level || !location) continue;
    const key = `${level}|${start.iso}|${location}`;
    if (seen.has(key)) continue;
    seen.add(key);
    dates.push({
      level,
      date: start.iso,
      dateLabel: start.label,
      weekday: start.weekday,
      bookTo: bookTo.iso,
      bookToLabel: bookTo.label,
      location,
      price: Number(row.priceRate ?? 0),
      currency: (row.currency ?? "EGP").trim(),
    });
  }

  if (!dates.length) throw new Error("examfinder returned no upcoming dates");
  dates.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.level.localeCompare(b.level)));
  return { dates, readAt: today };
}
