// Every listening question has to be answerable from its recording. The
// transcript is the recording, so an item whose questions all miss it belongs
// to a different item — which happened in nine A1/A2 items.
import { readdirSync, readFileSync } from "node:fs";

const STOP = new Set("richtig falsch welche welcher welches warum wann wohin woher womit wofür haben wurde werden sollen müssen können dieser diese dieses diesen diesem nicht auch aber oder nach über unter zwischen wegen während ihrer ihrem ihren seine seinen seiner sich sind wird hatte hätte würde möchte sollte könnte müsste einem einen einer eines beim vom zum zur statt findet steht geht kommt macht sagt laut text aussage".split(" "));

const words = (text) => (String(text).toLowerCase().match(/[a-zäöüß]{5,}/g) ?? []).filter((word) => !STOP.has(word));
// German builds compounds freely (Tasche / Stofftasche), so a word counts as
// present when its first five letters show up in the transcript.
const said = (spoken) => (word) => spoken.some((other) => other.startsWith(word.slice(0, 5)) || word.startsWith(other.slice(0, 5)));

const offTopic = [];
const paraphrase = [];
let items = 0;
let questions = 0;

for (const file of readdirSync("lib").filter((name) => /^bank\d*-hoeren\.ts$/.test(name))) {
  for (const line of readFileSync(`lib/${file}`, "utf8").split("\n")) {
    if (!line.includes('"transcript_de"')) continue;
    let item;
    try {
      item = JSON.parse(line.trim().replace(/,$/, ""));
    } catch {
      continue;
    }
    items += 1;
    const present = said(words(item.transcript_de));
    const misses = [];
    for (const question of item.items ?? []) {
      questions += 1;
      const asked = words(question.question);
      if (asked.length && !asked.some(present)) misses.push(question.question);
    }
    const total = (item.items ?? []).length;
    if (misses.length && misses.length === total) offTopic.push(`${file} ${item.id} (${item.level}): ${misses[0].slice(0, 60)}`);
    else if (misses.length) paraphrase.push(`${item.id}: ${misses[0].slice(0, 50)}`);
  }
}

console.log(JSON.stringify({ items, questions, offTopic: offTopic.length, paraphrase: paraphrase.length, sample: offTopic.slice(0, 10) }, null, 1));
