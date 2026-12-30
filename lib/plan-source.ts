// The plan follows the lessons a student actually opens, not the book's
// chapter grouping, so every lesson on the platform appears in the plan.
import { KURS_A1 } from "./kurs-a1-data";
import { KURS_A2 } from "./kurs-a2-data";
import { KURS_B1 } from "./kurs-b1-data";
import { KURS_B2 } from "./kurs-b2-data";
import { KURS_C1 } from "./kurs-c1-data";

export const KURS_CHAPTERS = [...KURS_A1, ...KURS_A2, ...KURS_B1, ...KURS_B2, ...KURS_C1];
