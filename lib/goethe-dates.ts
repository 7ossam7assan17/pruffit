// Exam dates and fees published by the Goethe-Institut for Egypt.
// Read live from the institute's own exam finder (examfinder API, institute O 10000263)
// on 2026-12-15. Nothing here is invented: every row is one published exam date with the
// registration deadline, the location and the fee exactly as the institute publishes them.
// Dates and fees change, so the page shows when it was last read and links to the source.

export const GOETHE_SOURCE_URL = "https://www.goethe.de/ins/eg/de/sta/kai/prf/prf.html";
export const GOETHE_B1_URL = "https://www.goethe.de/ins/eg/de/sta/kai/prf/gzb1.html";
export const GOETHE_B2_URL = "https://www.goethe.de/ins/eg/de/sta/kai/prf/gzb2.html";
export const GOETHE_READ_AT = "2026-12-15";
export const GOETHE_READ_AT_LABEL = "15 ديسمبر 2026";

export interface GoetheDate {
  level: string;
  date: string;
  dateLabel: string;
  weekday: string;
  bookTo: string;
  bookToLabel: string;
  location: string;
  price: number;
  currency: string;
}

export const GOETHE_DATES: GoetheDate[] = [
  {
    "level": "B2",
    "date": "2027-01-03",
    "dateLabel": "3 يناير 2027",
    "weekday": "الأحد",
    "bookTo": "2026-12-20",
    "bookToLabel": "20 ديسمبر 2026",
    "location": "Hurghada",
    "price": 12000,
    "currency": "EGP"
  },
  {
    "level": "A1",
    "date": "2027-01-10",
    "dateLabel": "10 يناير 2027",
    "weekday": "الأحد",
    "bookTo": "2026-12-27",
    "bookToLabel": "27 ديسمبر 2026",
    "location": "Hurghada",
    "price": 8500,
    "currency": "EGP"
  },
  {
    "level": "B2",
    "date": "2027-01-11",
    "dateLabel": "11 يناير 2027",
    "weekday": "الاثنين",
    "bookTo": "2026-12-11",
    "bookToLabel": "11 ديسمبر 2026",
    "location": "Dokki",
    "price": 12000,
    "currency": "EGP"
  },
  {
    "level": "B1",
    "date": "2027-01-13",
    "dateLabel": "13 يناير 2027",
    "weekday": "الأربعاء",
    "bookTo": "2026-12-13",
    "bookToLabel": "13 ديسمبر 2026",
    "location": "Dokki",
    "price": 10750,
    "currency": "EGP"
  },
  {
    "level": "B1",
    "date": "2027-01-17",
    "dateLabel": "17 يناير 2027",
    "weekday": "الأحد",
    "bookTo": "2027-01-03",
    "bookToLabel": "3 يناير 2027",
    "location": "Hurghada",
    "price": 10750,
    "currency": "EGP"
  },
  {
    "level": "A1",
    "date": "2027-01-20",
    "dateLabel": "20 يناير 2027",
    "weekday": "الأربعاء",
    "bookTo": "2026-12-25",
    "bookToLabel": "25 ديسمبر 2026",
    "location": "Dokki",
    "price": 8500,
    "currency": "EGP"
  },
  {
    "level": "B2",
    "date": "2027-01-20",
    "dateLabel": "20 يناير 2027",
    "weekday": "الأربعاء",
    "bookTo": "2027-01-06",
    "bookToLabel": "6 يناير 2027",
    "location": "Hurghada",
    "price": 12000,
    "currency": "EGP"
  },
  {
    "level": "B2",
    "date": "2027-01-24",
    "dateLabel": "24 يناير 2027",
    "weekday": "الأحد",
    "bookTo": "2027-01-01",
    "bookToLabel": "1 يناير 2027",
    "location": "Dokki",
    "price": 12000,
    "currency": "EGP"
  },
  {
    "level": "B2",
    "date": "2027-01-24",
    "dateLabel": "24 يناير 2027",
    "weekday": "الأحد",
    "bookTo": "2027-01-10",
    "bookToLabel": "10 يناير 2027",
    "location": "Hurghada",
    "price": 12000,
    "currency": "EGP"
  },
  {
    "level": "B2",
    "date": "2027-01-31",
    "dateLabel": "31 يناير 2027",
    "weekday": "الأحد",
    "bookTo": "2027-01-17",
    "bookToLabel": "17 يناير 2027",
    "location": "Hurghada",
    "price": 12000,
    "currency": "EGP"
  },
  {
    "level": "B2",
    "date": "2027-02-01",
    "dateLabel": "1 فبراير 2027",
    "weekday": "الاثنين",
    "bookTo": "2027-01-01",
    "bookToLabel": "1 يناير 2027",
    "location": "Dokki",
    "price": 12000,
    "currency": "EGP"
  },
  {
    "level": "B1",
    "date": "2027-02-03",
    "dateLabel": "3 فبراير 2027",
    "weekday": "الأربعاء",
    "bookTo": "2027-01-03",
    "bookToLabel": "3 يناير 2027",
    "location": "Dokki",
    "price": 10750,
    "currency": "EGP"
  },
  {
    "level": "A1",
    "date": "2027-02-14",
    "dateLabel": "14 فبراير 2027",
    "weekday": "الأحد",
    "bookTo": "2027-01-31",
    "bookToLabel": "31 يناير 2027",
    "location": "Hurghada",
    "price": 8500,
    "currency": "EGP"
  },
  {
    "level": "B2",
    "date": "2027-02-15",
    "dateLabel": "15 فبراير 2027",
    "weekday": "الاثنين",
    "bookTo": "2027-01-15",
    "bookToLabel": "15 يناير 2027",
    "location": "Dokki",
    "price": 12000,
    "currency": "EGP"
  },
  {
    "level": "B1",
    "date": "2027-02-17",
    "dateLabel": "17 فبراير 2027",
    "weekday": "الأربعاء",
    "bookTo": "2027-02-03",
    "bookToLabel": "3 فبراير 2027",
    "location": "Hurghada",
    "price": 10750,
    "currency": "EGP"
  },
  {
    "level": "C1",
    "date": "2027-02-17",
    "dateLabel": "17 فبراير 2027",
    "weekday": "الأربعاء",
    "bookTo": "2027-01-20",
    "bookToLabel": "20 يناير 2027",
    "location": "Dokki",
    "price": 12400,
    "currency": "EGP"
  },
  {
    "level": "B2",
    "date": "2027-02-21",
    "dateLabel": "21 فبراير 2027",
    "weekday": "الأحد",
    "bookTo": "2027-02-07",
    "bookToLabel": "7 فبراير 2027",
    "location": "Hurghada",
    "price": 12000,
    "currency": "EGP"
  },
  {
    "level": "A1",
    "date": "2027-02-22",
    "dateLabel": "22 فبراير 2027",
    "weekday": "الاثنين",
    "bookTo": "2027-01-22",
    "bookToLabel": "22 يناير 2027",
    "location": "Dokki",
    "price": 8500,
    "currency": "EGP"
  },
  {
    "level": "A2",
    "date": "2027-02-23",
    "dateLabel": "23 فبراير 2027",
    "weekday": "الثلاثاء",
    "bookTo": "2027-01-23",
    "bookToLabel": "23 يناير 2027",
    "location": "Dokki",
    "price": 8850,
    "currency": "EGP"
  },
  {
    "level": "A2",
    "date": "2027-03-14",
    "dateLabel": "14 مارس 2027",
    "weekday": "الأحد",
    "bookTo": "2027-02-28",
    "bookToLabel": "28 فبراير 2027",
    "location": "Hurghada",
    "price": 8850,
    "currency": "EGP"
  },
  {
    "level": "B1",
    "date": "2027-03-15",
    "dateLabel": "15 مارس 2027",
    "weekday": "الاثنين",
    "bookTo": "2027-02-15",
    "bookToLabel": "15 فبراير 2027",
    "location": "Dokki",
    "price": 10750,
    "currency": "EGP"
  },
  {
    "level": "B1",
    "date": "2027-03-21",
    "dateLabel": "21 مارس 2027",
    "weekday": "الأحد",
    "bookTo": "2027-03-07",
    "bookToLabel": "7 مارس 2027",
    "location": "Hurghada",
    "price": 10750,
    "currency": "EGP"
  },
  {
    "level": "C2",
    "date": "2027-03-21",
    "dateLabel": "21 مارس 2027",
    "weekday": "الأحد",
    "bookTo": "2027-02-21",
    "bookToLabel": "21 فبراير 2027",
    "location": "Dokki",
    "price": 12500,
    "currency": "EGP"
  },
  {
    "level": "A1",
    "date": "2027-03-23",
    "dateLabel": "23 مارس 2027",
    "weekday": "الثلاثاء",
    "bookTo": "2027-03-23",
    "bookToLabel": "23 مارس 2027",
    "location": "Dokki",
    "price": 8500,
    "currency": "EGP"
  },
  {
    "level": "B2",
    "date": "2027-03-28",
    "dateLabel": "28 مارس 2027",
    "weekday": "الأحد",
    "bookTo": "2027-03-14",
    "bookToLabel": "14 مارس 2027",
    "location": "Hurghada",
    "price": 12000,
    "currency": "EGP"
  },
  {
    "level": "B2",
    "date": "2027-03-29",
    "dateLabel": "29 مارس 2027",
    "weekday": "الاثنين",
    "bookTo": "2027-03-01",
    "bookToLabel": "1 مارس 2027",
    "location": "Dokki",
    "price": 12000,
    "currency": "EGP"
  }
];

export const GOETHE_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

export const LEVEL_NAMES: Record<string, string> = {
  A1: "A1",
  A2: "A2",
  B1: "B1",
  B2: "B2",
  C1: "C1",
  C2: "C2",
};
