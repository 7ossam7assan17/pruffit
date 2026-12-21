// Every listening question has to be answerable from its recording. The
// transcript is the recording, so a question whose content words never appear
// in the transcript belongs to a different item.
import { readFileSync } from "node:fs";

const STOP = new Set(["richtig", "falsch", "welche", "welcher", "welches", "warum", "wann", "wohin", "woher", "womit", "wofür", "wieviel", "haben", "haben", "wurde", "werden", "sollen", "müssen", "können", "dieser", "diese", "dieses", "diesen", "diesem", "nicht", "auch", "aber", "oder", "nach", "über", "unter", "zwischen", "wegen", "während", "ihrer", "ihrem", "ihren", "seine", "seinen", "seiner", "sich", "sind", "wird", "hatte", "hätte", "würde", "möchte", "sollte", "könnte", "müsste", "einem", "einen", "einer", "eines", "beim", "vom", "zum", "zur", "statt", "findet", "steht", "geht", "kommt", "macht", "sagt"]);

const words = (text) =>
  (text.toLowerCase().match(/[a-zäöüß]{5,}/g) ?? []).filter((word) => !STOP.has(word));

const body = readFileSync("lib/bank-hoeren.ts", "utf8");
const items = [...body.matchAll(/\{"id": "(gb-h-[^"]+)", "level": "([^"]+)", "part": \d+, "title": "([^"]*)", "transcript_de": "([^"]*)", "items": (\[.*?\]), "audioSrc"/g)];

const problems = [];
const partial = [];
let questions = 0;
for (const [, id, level, title, transcript, questionsJson] of items) {
  // German builds compounds freely (Tasche / Stofftasche), so a word counts as
  // present when its first five letters show up in the transcript.
  const spoken = words(transcript);
  const said = (word) => spoken.some((spokenWord) => spokenWord.startsWith(word.slice(0, 5)) || word.startsWith(spokenWord.slice(0, 5)));
  const list = JSON.parse(questionsJson.replace(/\\"/g, '"'));
  const misses = [];
  for (const question of list) {
    questions += 1;
    const asked = words(question.question);
    if (!asked.length) continue;
    const hits = asked.filter(said).length;
    if (hits === 0) misses.push(question.question);
  }
  // One paraphrased question is normal; every question missing means the item
  // belongs to a different recording.
  if (misses.length === list.length) problems.push({ id, level, title, misses: misses.length, of: list.length, sample: misses[0] });
  else if (misses.length) partial.push(`${id}: ${misses[0]}`);
}

console.log(JSON.stringify({ items: items.length, questions, offTopic: problems.length, paraphrase: partial.length, problems }, null, 1));
