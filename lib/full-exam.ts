// The full exam plan, with the official times and the pass mark taken from the
// Goethe Durchführungsbestimmungen for each level (see the source fields).
// Our papers are shorter than the official 30-item modules, so a module result
// here is the percentage of the items answered, not the official Ergebnispunkte.

export type ExamLevel = "B1" | "B2";

export interface ExamModule {
  key: "lesen" | "hoeren" | "schreiben" | "sprechen";
  titleAr: string;
  titleDe: string;
  minutes: number;
}

export const PASS_MARK = 60;

export const EXAM_PLANS: Record<ExamLevel, { modules: ExamModule[]; totalMinutes: number; source: string }> = {
  B1: {
    modules: [
      { key: "lesen", titleAr: "القراءة", titleDe: "Lesen", minutes: 65 },
      { key: "hoeren", titleAr: "الاستماع", titleDe: "Hören", minutes: 40 },
      { key: "schreiben", titleAr: "الكتابة", titleDe: "Schreiben", minutes: 60 },
      { key: "sprechen", titleAr: "المحادثة", titleDe: "Sprechen", minutes: 15 },
    ],
    totalMinutes: 180,
    source: "Durchführungsbestimmungen Goethe-Zertifikat B1: Lesen 65, Hören ca. 40, Schreiben 60, Sprechen 15 (Paarprüfung)",
  },
  B2: {
    modules: [
      { key: "lesen", titleAr: "القراءة", titleDe: "Lesen", minutes: 65 },
      { key: "hoeren", titleAr: "الاستماع", titleDe: "Hören", minutes: 40 },
      { key: "schreiben", titleAr: "الكتابة", titleDe: "Schreiben", minutes: 75 },
      { key: "sprechen", titleAr: "المحادثة", titleDe: "Sprechen", minutes: 15 },
    ],
    totalMinutes: 195,
    source: "Durchführungsbestimmungen Goethe-Zertifikat B2: Lesen 65, Hören ca. 40, Schreiben 75, Sprechen 15 (Paarprüfung)",
  },
};
