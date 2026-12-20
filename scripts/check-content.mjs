// Content gate: runs before a publish and fails on the mistakes we keep making.
//   node scripts/check-content.mjs
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const ARABIC = /[\u0600-\u06FF]/;
const results = { checks: 0, failed: [], warnings: [] };

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (["node_modules", ".next", ".git", "public"].includes(entry.name)) continue;
      walk(full, out);
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const files = walk(path.join(ROOT, "lib")).concat(walk(path.join(ROOT, "app")));

// 1 — answer options must be German only.
for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  const lines = text.split("\n");
  lines.forEach((line, index) => {
    const match = line.match(/options\s*:\s*\[([^\]]*)\]/);
    if (!match) return;
    results.checks += 1;
    if (ARABIC.test(match[1])) {
      results.failed.push(`${path.relative(ROOT, file)}:${index + 1} اختيارات فيها عربي`);
    }
  });
}

// 2 — word levels must match the official list we keep in the repo.
const official = path.join(ROOT, "data", "goethe-wortliste.json");
if (fs.existsSync(official)) {
  const list = JSON.parse(fs.readFileSync(official, "utf8"));
  const levelOf = new Map(list.map((entry) => [entry.wort.toLowerCase(), entry.level]));
  for (const file of walk(path.join(ROOT, "lib"))) {
    const text = fs.readFileSync(file, "utf8");
    for (const match of text.matchAll(/wort:\s*"([^"]+)"[^}]*?niveau:\s*"(A1|A2|B1|B2)"/g)) {
      const [, wort, niveau] = match;
      const expected = levelOf.get(wort.toLowerCase());
      if (!expected) continue;
      results.checks += 1;
      if (expected !== niveau) {
        results.failed.push(`${path.relative(ROOT, file)}: ${wort} مكتوب ${niveau} والقايمة ${expected}`);
      }
    }
  }
}

// 3 — the same question text must not repeat across banks.
const seen = new Map();
for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  for (const match of text.matchAll(/frage:\s*"([^"]{15,})"/g)) {
    results.checks += 1;
    const key = match[1].trim();
    const where = path.relative(ROOT, file);
    if (seen.has(key) && seen.get(key) !== where) {
      results.failed.push(`سؤال مكرر بين ${seen.get(key)} و${where}: ${key.slice(0, 40)}`);
    }
    seen.set(key, where);
  }
}

// 4 — every page needs an h1.
for (const file of walk(path.join(ROOT, "app"))) {
  if (!file.endsWith("page.tsx")) continue;
  const text = fs.readFileSync(file, "utf8");
  results.checks += 1;
  const hasHeading = /<h1|PageIntro|title=/.test(text);
  if (!hasHeading) results.warnings.push(`${path.relative(ROOT, file)}: مفيش عنوان واضح`);
}

// 5 — prices and durations must come from lib/plans.ts.
const plans = fs.readFileSync(path.join(ROOT, "lib", "plans.ts"), "utf8");
const prices = new Set([...plans.matchAll(/priceEGP:\s*(\d+)/g)].map((m) => m[1]));
for (const file of walk(path.join(ROOT, "app"))) {
  const text = fs.readFileSync(file, "utf8");
  for (const match of text.matchAll(/(\d{3,4})\s*ج\.م/g)) {
    results.checks += 1;
    if (!prices.has(match[1])) {
      results.failed.push(`${path.relative(ROOT, file)}: سعر ${match[1]} مش في lib/plans.ts`);
    }
  }
}

// 6 — English words inside Arabic UI text.
for (const file of walk(path.join(ROOT, "app"))) {
  const text = fs.readFileSync(file, "utf8");
  for (const match of text.matchAll(/"[^"]*[\u0600-\u06FF][^"]*\b(monthly|yearly|weekly|loading|error)\b[^"]*"/gi)) {
    results.checks += 1;
    results.warnings.push(`${path.relative(ROOT, file)}: كلمة إنجليزي في نص عربي (${match[1]})`);
  }
}

// 7 — Every lesson question carries an Arabic translation for every option,
// and no option is Arabic itself. The translation button reads optionsAr, so a
// question without it shows an empty line and looks broken.
for (const file of ["lib/kurs-a1-data.ts", "lib/kurs-a2-data.ts", "lib/kurs-b1-data.ts", "lib/kurs-b2-data.ts"]) {
  const text = fs.readFileSync(path.join(ROOT, file), "utf8");
  const fragen = text.match(/\{[^{}]*"options":\s*\[[^\]]*\][^{}]*\}/gs) ?? [];
  for (const frage of fragen) {
    const opts = (frage.match(/"options":\s*\[([^\]]*)\]/) ?? [])[1] ?? "";
    const ar = (frage.match(/"optionsAr":\s*\[([^\]]*)\]/) ?? [])[1];
    const optionen = [...opts.matchAll(/"([^"]*)"/g)].map((m) => m[1]);
    results.checks += 1;
    if (ar === undefined) {
      results.failed.push(`${file}: سؤال من غير optionsAr — ${optionen[0] ?? ""}`);
      continue;
    }
    const uebersetzt = [...ar.matchAll(/"([^"]*)"/g)].map((m) => m[1]);
    if (uebersetzt.length !== optionen.length) {
      results.failed.push(`${file}: عدد الترجمة مش مطابق للاختيارات — ${optionen[0] ?? ""}`);
    }
    if (optionen.some((o) => /[\u0600-\u06FF]/.test(o))) {
      results.failed.push(`${file}: اختيار فيه عربي — ${optionen[0] ?? ""}`);
    }
  }
}

const summary = {
  checks: results.checks,
  failed: results.failed.length,
  warnings: results.warnings.length,
};
console.log(JSON.stringify(summary));
for (const item of results.failed.slice(0, 40)) console.log("FAIL", item);
for (const item of results.warnings.slice(0, 20)) console.log("WARN", item);
process.exitCode = results.failed.length > 0 ? 1 : 0;
