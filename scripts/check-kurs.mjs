// Lesson quizzes: each question carries its options, their Arabic, and a reason
// for every wrong option. The correct option is the one with an empty reason, so
// the three lists have to line up — when they do not, the quiz marks the wrong
// answer as right.
import { readdirSync, readFileSync } from "node:fs";

const problems = [];
let questions = 0;

for (const file of readdirSync("lib").filter((name) => /^kurs-.*data\.ts$/.test(name))) {
  const body = readFileSync(`lib/${file}`, "utf8");
  for (const line of body.split("\n")) {
    if (!line.includes("optionsAr")) continue;
    questions += 1;
    // Count quoted strings, not commas: an option can contain a comma itself.
    const quoted = (field) => (line.match(new RegExp(`${field}:\\s*\\[([^\\]]*)\\]`))?.[1].match(/"[^"]*"/g) ?? []);
    const options = quoted("options").length;
    const arabic = quoted("optionsAr").length;
    const wrongReasons = quoted("whyWrong");
    const wrong = wrongReasons.length;
    const correct = Number(line.match(/correct:\s*(\d+)/)?.[1]);
    const emptyAt = wrongReasons.findIndex((reason) => reason === '""');
    if (options !== arabic) problems.push(`${file}: options ${options} vs Arabic ${arabic} — ${line.trim().slice(0, 60)}`);
    if (wrong && wrong !== options) problems.push(`${file}: whyWrong ${wrong} vs options ${options}`);
    if (wrong && emptyAt !== -1 && emptyAt !== correct) problems.push(`${file}: correct is ${correct} but the empty reason is at ${emptyAt}`);
  }
}

console.log(JSON.stringify({ questions, problems: problems.length, sample: problems.slice(0, 8) }, null, 1));
