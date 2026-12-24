// Every reading and listening text of the practice bank, in the shape the
// published exercises table stores one row per text.
import { BANK_LESEN } from "../lib/bank-lesen";
import { BANK_HOEREN } from "../lib/bank-hoeren";
import { BANK2_LESEN } from "../lib/bank2-lesen";
import { BANK3_LESEN } from "../lib/bank3-lesen";
import { BANK4_LESEN } from "../lib/bank4-lesen";
import { BANK6_LESEN } from "../lib/bank6-lesen";
import { BANK13_LESEN } from "../lib/bank13-lesen";
import { BANK2_HOEREN } from "../lib/bank2-hoeren";
import { BANK3_HOEREN } from "../lib/bank3-hoeren";
import { BANK4_HOEREN } from "../lib/bank4-hoeren";
import { BANK5_HOEREN } from "../lib/bank5-hoeren";
import { BANK6_HOEREN } from "../lib/bank6-hoeren";

type AnyText = Record<string, unknown>;

const lesen: [string, AnyText[]][] = [
  ["bank", BANK_LESEN as unknown as AnyText[]],
  ["bank2", BANK2_LESEN as unknown as AnyText[]],
  ["bank3", BANK3_LESEN as unknown as AnyText[]],
  ["bank4", BANK4_LESEN as unknown as AnyText[]],
  ["bank6", BANK6_LESEN as unknown as AnyText[]],
  ["bank13", BANK13_LESEN as unknown as AnyText[]],
];
const hoeren: [string, AnyText[]][] = [
  ["bank", BANK_HOEREN as unknown as AnyText[]],
  ["bank2", BANK2_HOEREN as unknown as AnyText[]],
  ["bank3", BANK3_HOEREN as unknown as AnyText[]],
  ["bank4", BANK4_HOEREN as unknown as AnyText[]],
  ["bank5", BANK5_HOEREN as unknown as AnyText[]],
  ["bank6", BANK6_HOEREN as unknown as AnyText[]],
];

export const rows: Record<string, unknown>[] = [];
let position = 0;
for (const [quelle, liste] of lesen) {
  for (const text of liste) {
    const roh = (text.questions ?? text.items) as Record<string, unknown>[] | undefined;
    if (!roh || roh.length === 0) continue;
    // the reading bank names a question «text», the listening bank «question»
    const items = roh.map((item) => ({
      id: item.id,
      question: item.question ?? item.text,
      options: item.options,
      correctIndex: item.correctIndex,
      explanation_ar: item.explanation_ar ?? item.why,
    }));
    position += 1;
    rows.push({
      level: String(text.level ?? "B1"),
      section: "lesen",
      part: Number(text.part ?? 1),
      title: String(text.title ?? "Lesetext"),
      payload: { passage_de: text.passage ?? text.text_de ?? "", task_de: text.instruction_ar ?? "", items },
      published: true,
      position,
      created_by: `seed:${quelle}`,
    });
  }
}
for (const [quelle, liste] of hoeren) {
  for (const text of liste) {
    const roh = (text.items ?? text.questions) as Record<string, unknown>[] | undefined;
    if (!roh || roh.length === 0) continue;
    const items = roh.map((item) => ({
      id: item.id,
      question: item.question ?? item.text,
      options: item.options,
      correctIndex: item.correctIndex,
      explanation_ar: item.explanation_ar ?? item.why,
    }));
    position += 1;
    rows.push({
      level: String(text.level ?? "B1"),
      section: "hoeren",
      part: Number(text.part ?? 1),
      title: String(text.title ?? "Hörtext"),
      payload: { transcript_de: text.transcript_de ?? "", audioSrc: text.audioSrc ?? "", items },
      published: true,
      position,
      created_by: `seed:${quelle}`,
    });
  }
}
