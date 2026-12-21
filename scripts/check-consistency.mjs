// The same fact is printed on several pages (the level test length, the number
// of words, the price). This check reads each fact from the code that owns it
// and fails when a page prints a different number.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else if (/\.(tsx?|mjs)$/.test(name)) out.push(path);
  }
  return out;
};
const files = [...walk("app"), ...walk("lib")];
const text = new Map(files.map((f) => [f, readFileSync(f, "utf8")]));

const problems = [];
const expect = (label, allowed, pattern) => {
  for (const [file, body] of text) {
    for (const match of body.matchAll(pattern)) {
      const value = match[1].replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
      if (!allowed.includes(value)) problems.push(`${label}: ${file} prints ${value}`);
    }
  }
};

// quick level test length, from the file that owns it
const placement = text.get("lib/placement.ts") ?? "";
const maxQuestions = placement.match(/MAX_QUESTIONS\s*=\s*(\d+)/)?.[1];
if (!maxQuestions) problems.push("level test: MAX_QUESTIONS not found");
else expect("level test length", [maxQuestions], /(?:في |sub: ")([٠-٩\d]+) سؤال/g);

// word count, from the index the pages read it from
const { buildSync } = await import("esbuild");
const { mkdtempSync } = await import("node:fs");
const { tmpdir } = await import("node:os");
const { pathToFileURL } = await import("node:url");
const bundle = join(mkdtempSync(join(tmpdir(), "consistency-")), "index.mjs");
buildSync({ entryPoints: ["lib/plan-index.ts"], bundle: true, platform: "node", format: "esm", outfile: bundle, logLevel: "silent" });
const { PLAN_WORDS } = await import(pathToFileURL(bundle).href);
const words = PLAN_WORDS.length;
expect("word count", [String(words)], /([٠-٩\d]{4,5}) كلمة/g);

// subscription price, from the plan constants
const plans = text.get("lib/plans.ts") ?? "";
const prices = [...plans.matchAll(/priceEGP:\s*(\d+)/g)].map((m) => m[1]);
if (prices.length) expect("subscription price", prices, /(?:الاشتراك: |جنيه لـ)([٠-٩\d]{3,4}) /g);

if (problems.length) {
  console.log(JSON.stringify({ problems }, null, 2));
  process.exit(1);
}
console.log(JSON.stringify({ problems: 0, checked: { maxQuestions, words, prices } }));
