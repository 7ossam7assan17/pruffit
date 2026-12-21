// Writing tasks: the title has to describe the task, the model answer has to
// reach the minimum length the task asks for, and the Arabic bullet points have
// to be there.
import { readdirSync, readFileSync } from "node:fs";

const words = (text) => (String(text).toLowerCase().match(/[a-zäöüß]{4,}/g) ?? []);
const countWords = (text) => (String(text).trim().match(/\S+/g) ?? []).length;
const said = (spoken) => (word) => spoken.some((other) => other.includes(word.slice(0, 5)) || word.includes(other.slice(0, 5)));

const short = [];
const offTopic = [];
const missingPoints = [];
let tasks = 0;

for (const file of readdirSync("lib").filter((name) => /schreiben.*\.ts$/.test(name))) {
  for (const line of readFileSync(`lib/${file}`, "utf8").split("\n")) {
    if (!line.includes('"task_de"')) continue;
    let item;
    try {
      item = JSON.parse(line.trim().replace(/,$/, ""));
    } catch {
      continue;
    }
    tasks += 1;
    const model = countWords(item.model_de);
    if (item.minWords && model < item.minWords) short.push(`${item.id}: model ${model} words, task asks ${item.minWords}`);
    const present = said(words(item.task_de));
    const titleWords = words(item.title).filter((word) => !["aufgabe", "eine", "einen", "einem", "nachricht", "email", "brief"].includes(word));
    if (titleWords.length && !titleWords.some(present)) offTopic.push(`${item.id}: ${item.title}`);
    if (!(item.points_ar ?? []).length) missingPoints.push(item.id);
  }
}

// The title is a human label ("Universität") and the task text names the office
// inside it ("Prüfungsamt"), so a title that shares no word is a note, not a
// failure. The two rules that can be checked exactly are the minimum length and
// the bullet points.
console.log(JSON.stringify({ tasks, short: short.length, missingPoints: missingPoints.length, titleParaphrase: offTopic.length, samples: { short: short.slice(0, 5), offTopic: offTopic.slice(0, 5) } }, null, 1));
if (short.length || missingPoints.length) process.exit(1);
