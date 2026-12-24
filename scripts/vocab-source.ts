// Every vocabulary card the platform has, in one list, with duplicates removed.
// The generator reads this file through esbuild so it sees the same words the
// app sees.
import { BANK_WORTSCHATZ } from "../lib/bank-wortschatz";
import { BANK2_WORTSCHATZ } from "../lib/bank2-wortschatz";
import { BANK3_WORTSCHATZ } from "../lib/bank3-wortschatz";
import { BANK4_WORTSCHATZ } from "../lib/bank4-wortschatz";
import { BANK5_WORTSCHATZ } from "../lib/bank5-wortschatz";
import { BANK6_WORTSCHATZ } from "../lib/bank6-wortschatz";
import { BANK7_WORTSCHATZ } from "../lib/bank7-wortschatz";
import { BANK8_WORTSCHATZ } from "../lib/bank8-wortschatz";
import { BANK9_WORTSCHATZ } from "../lib/bank9-wortschatz";

const ALL = [
  ...BANK_WORTSCHATZ,
  ...BANK2_WORTSCHATZ,
  ...BANK3_WORTSCHATZ,
  ...BANK4_WORTSCHATZ,
  ...BANK5_WORTSCHATZ,
  ...BANK6_WORTSCHATZ,
  ...BANK7_WORTSCHATZ,
  ...BANK8_WORTSCHATZ,
  ...BANK9_WORTSCHATZ,
];

const seen = new Set<string>();
export const KARTEN = ALL.filter((karte) => {
  const wort = (karte.wort || "").toLowerCase();
  if (!wort || seen.has(wort)) return false;
  seen.add(wort);
  return true;
});
