// The placement bank lives on the server: the browser asks for the questions
// one at a time and never receives the answer key.
import { spreadOptions } from "./option-order";
import { BANK_A1 } from "./placement/a1";
import { BANK_A2 } from "./placement/a2";
import { BANK_B1 } from "./placement/b1";
import { BANK_B2 } from "./placement/b2";
import type { PlacementQuestion } from "./placement";

const RAW_QUESTIONS: PlacementQuestion[] = [...BANK_A1, ...BANK_A2, ...BANK_B1, ...BANK_B2];

// The answer positions are spread so "always the first option" is not a strategy.
export const QUESTIONS: PlacementQuestion[] = spreadOptions(RAW_QUESTIONS);
