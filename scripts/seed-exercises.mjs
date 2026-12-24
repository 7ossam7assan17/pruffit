// Fill the published exercises table from the question bank that already ships
// with the site, so /uebungen never waits for a hand-typed row in the panel.
//
//   node scripts/seed-exercises.mjs --dry-run            # what would be published
//   SUPABASE_SERVICE_KEY=... node scripts/seed-exercises.mjs --limit 25
//
// The table is protected by row level security: only the service role can write
// to it, so the key never lives in the repository or in the browser bundle.
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const args = process.argv.slice(2);
const dry = args.includes("--dry-run");
const sqlMode = args.includes("--sql");
const limitArg = args.indexOf("--limit");
const limit = limitArg >= 0 ? Number(args[limitArg + 1]) : 0;
const skipArg = args.indexOf("--skip");
const skip = skipArg >= 0 ? Number(args[skipArg + 1]) : 0;

const URL_BASE = "https://wbaiiuzizeoqputlfpqz.supabase.co";
const KEY = process.env.SUPABASE_SERVICE_KEY ?? "";

// The bank files are TypeScript; esbuild turns them into one module we can read.
if (!fs.existsSync("/tmp/bank.cjs")) {
  execFileSync("node_modules/.bin/esbuild", [
    "scripts/seed-exercises-source.ts", "--bundle", "--platform=node",
    "--format=cjs", "--outfile=/tmp/bank.cjs", "--log-level=error",
  ], { stdio: "inherit" });
}
const { rows } = await import("/tmp/bank.cjs?" + Date.now());
console.log(JSON.stringify({ available: rows.length }));

const rest = rows.slice(skip);
const take = limit > 0 ? rest.slice(0, limit) : rest;

// The SQL path exists for the case where the only way into the database is the
// dashboard's SQL editor: no key leaves the browser.
if (sqlMode) {
  const quote = (value) => `'${String(value).replace(/'/g, "''")}'`;
  const werte = take.map((row) =>
    `(${quote(row.level)},${quote(row.section)},${row.part},${quote(row.title)},${quote(JSON.stringify(row.payload))}::jsonb,true,${row.position},${quote(row.created_by)})`,
  );
  const sql = [
    "insert into public.exercises (level, section, part, title, payload, published, position, created_by) values",
    werte.join(",\n"),
    "on conflict do nothing;",
  ].join("\n");
  fs.writeFileSync("/tmp/seed-exercises.sql", sql);
  console.log(JSON.stringify({ sqlRows: take.length, file: "/tmp/seed-exercises.sql", bytes: sql.length }));
  process.exit(0);
}

if (dry) {
  console.log(JSON.stringify({ wouldPublish: take.length, first: take.slice(0, 3).map((r) => ({ level: r.level, section: r.section, title: r.title })) }, null, 1));
  process.exit(0);
}
if (!KEY) {
  console.error("SUPABASE_SERVICE_KEY مطلوب للنشر في جدول exercises.");
  process.exit(2);
}
const response = await fetch(`${URL_BASE}/rest/v1/exercises`, {
  method: "POST",
  headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
  body: JSON.stringify(take),
});
console.log(JSON.stringify({ status: response.status, inserted: response.ok ? take.length : 0, body: response.ok ? "" : (await response.text()).slice(0, 200) }));
