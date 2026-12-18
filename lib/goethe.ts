// The official marks and the conversion Goethe publishes for the written
// modules, in one place so the certificate, the practice pages and the exam
// report all read from the same table.
//
// Durchführungsbestimmungen: 100-90 sehr gut, 89-80 gut, 79-70 befriedigend,
// 69-60 ausreichend, darunter nicht bestanden. Lesen und Hören: 30 items, each
// worth 3.33 points, so 18 correct = 60.

export const PASS_PERCENT = 60;

export interface Grade {
  key: string;
  de: string;
  ar: string;
  min: number;
}

export const GRADES: Grade[] = [
  { key: "sehr-gut", de: "sehr gut", ar: "امتياز", min: 90 },
  { key: "gut", de: "gut", ar: "جيد جدًا", min: 80 },
  { key: "befriedigend", de: "befriedigend", ar: "جيد", min: 70 },
  { key: "ausreichend", de: "ausreichend", ar: "مقبول", min: 60 },
  { key: "nicht-bestanden", de: "nicht bestanden", ar: "راسب", min: 0 },
];

export function gradeFor(percent: number): Grade {
  return GRADES.find((grade) => percent >= grade.min) ?? GRADES[GRADES.length - 1];
}

export function passed(percent: number | null): boolean {
  return typeof percent === "number" && percent >= PASS_PERCENT;
}

// Lesen and Hören are scored out of 30 items; the official conversion is
// 3.33 points per item. For any other item count the same proportion applies.
export function pointsFromItems(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100 * 10) / 10;
}
