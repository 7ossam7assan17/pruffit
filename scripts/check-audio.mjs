#!/usr/bin/env node
// Checks that every sound the site points at really exists on the live site.
//
// A wrong file name once made a whole lesson's dialogue silent while the page
// looked fine, so after every deploy this walks the real pages, collects every
// /audio/...mp3 they reference, and asks the server for each one. It also reads
// the clip manifest and makes sure every entry has a file.
//
//   node scripts/check-audio.mjs                    # live site, sample of 200 clips
//   node scripts/check-audio.mjs --sample 0         # check every clip in the manifest
//   node scripts/check-audio.mjs --base http://127.0.0.1:3100
//
// Exit code 0 means everything answered 200 with an audio content type.

const args = process.argv.slice(2);
function option(name, fallback) {
  const index = args.indexOf(`--${name}`);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
}

const BASE = option("base", "https://pruffit.vercel.app").replace(/\/$/, "");
const SAMPLE = Number(option("sample", "200"));
const WORKERS = Number(option("workers", "8"));
const LEVELS = ["a1", "a2", "b1", "b2"];

async function text(url) {
  // A dropped connection on a page fetch is retried once; an error status is not.
  for (let attempt = 0; ; attempt += 1) {
    try {
      const answer = await fetch(url, { headers: { "user-agent": "pruffit-audio-check/1.0" } });
      if (!answer.ok) throw new Error(`${url} → ${answer.status}`);
      return await answer.text();
    } catch (error) {
      if (attempt >= 1 || String(error.message || error).includes("→")) throw error;
      await new Promise((done) => setTimeout(done, 400));
    }
  }
}

// A small pool, so a hundred checks do not open a hundred sockets at once.
async function pool(items, worker, workers = WORKERS) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(workers, items.length) }, async () => {
      while (next < items.length) {
        const mine = next;
        next += 1;
        results[mine] = await worker(items[mine], mine);
      }
    }),
  );
  return results;
}

async function head(url) {
  // One retry: a busy server can drop a connection, and that is not a missing
  // file. A real 404 is not retried.
  for (let attempt = 0; ; attempt += 1) {
    try {
      const answer = await fetch(url, { method: "HEAD", redirect: "follow" });
      return { status: answer.status, type: answer.headers.get("content-type") || "" };
    } catch (error) {
      if (attempt >= 1) throw error;
      await new Promise((done) => setTimeout(done, 400));
    }
  }
}

async function main() {
  const failures = [];

  // 1. every lesson page linked from the course overview and the level pages.
  const indexPages = [`${BASE}/kurs`, ...LEVELS.map((level) => `${BASE}/kurs/stufe/${level}`)];
  const lessons = new Set();
  for (const page of indexPages) {
    let html;
    try {
      html = await text(page);
    } catch (error) {
      failures.push({ what: "page", url: page, reason: String(error.message || error) });
      continue;
    }
    for (const match of html.matchAll(/href="(\/kurs\/[^"#?]+)"/g)) {
      const path = match[1];
      if (path.startsWith("/kurs/stufe/") || path.startsWith("/kurs/pruefung/")) continue;
      if (path === "/kurs") continue;
      lessons.add(path);
    }
  }

  // 2. every /audio/...mp3 a lesson page points at.
  const references = new Map();
  await pool([...lessons], async (path) => {
    let html;
    try {
      html = await text(BASE + path);
    } catch (error) {
      failures.push({ what: "page", url: BASE + path, reason: String(error.message || error) });
      return;
    }
    for (const match of html.matchAll(/["'(](\/audio\/[^"'()\s]+?\.mp3)(?:\?[^"'()\s]*)?["')]/g)) {
      const url = match[1];
      if (!references.has(url)) references.set(url, new Set());
      references.get(url).add(path);
    }
  });

  // 3. each referenced file: 200 and an audio content type.
  const referenced = [...references.keys()];
  const checked = await pool(referenced, async (url) => {
    try {
      const answer = await head(BASE + url);
      const ok = answer.status === 200 && answer.type.startsWith("audio/");
      if (!ok) {
        failures.push({
          what: "file",
          url: BASE + url,
          reason: `status ${answer.status}, type ${answer.type || "—"}`,
          pages: [...references.get(url)],
        });
      }
      return ok;
    } catch (error) {
      failures.push({ what: "file", url: BASE + url, reason: String(error.message || error), pages: [...references.get(url)] });
      return false;
    }
  });

  // 4. the clip manifest: every entry has a well-formed file URL, and a sample
  // of the files really answers.
  let manifestCount = 0;
  let sampleCount = 0;
  try {
    const manifest = JSON.parse(await text(`${BASE}/audio/tts/manifest.json`));
    const entries = Object.entries(manifest);
    manifestCount = entries.length;
    const malformed = entries.filter(([key, url]) => typeof url !== "string" || !url.includes(`/audio/tts/${key}.mp3`));
    for (const [key, url] of malformed.slice(0, 20)) {
      failures.push({ what: "manifest", url: `${BASE}/audio/tts/manifest.json`, reason: `entry ${key} → ${url}` });
    }
    let chosen = entries;
    if (SAMPLE > 0 && SAMPLE < entries.length) {
      const shuffled = [...entries];
      for (let i = shuffled.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      chosen = shuffled.slice(0, SAMPLE);
    }
    sampleCount = chosen.length;
    await pool(chosen, async ([key, url]) => {
      try {
        const answer = await head(BASE + url);
        const ok = answer.status === 200 && answer.type.startsWith("audio/");
        if (!ok) failures.push({ what: "clip", url: BASE + url, reason: `status ${answer.status}, type ${answer.type || "—"}`, key });
        return ok;
      } catch (error) {
        failures.push({ what: "clip", url: BASE + url, reason: String(error.message || error), key });
        return false;
      }
    }, WORKERS * 2);
  } catch (error) {
    failures.push({ what: "manifest", url: `${BASE}/audio/tts/manifest.json`, reason: String(error.message || error) });
  }

  const okFiles = checked.filter(Boolean).length;
  console.log(JSON.stringify({
    base: BASE,
    lesson_pages: lessons.size,
    referenced_audio_files: referenced.length,
    referenced_ok: okFiles,
    manifest_entries: manifestCount,
    clips_checked: sampleCount,
    failures: failures.length,
  }, null, 2));
  for (const failure of failures) {
    console.log(`FAIL ${failure.what} ${failure.url} — ${failure.reason}${failure.pages ? ` (on ${failure.pages.join(", ")})` : ""}`);
  }
  process.exit(failures.length === 0 ? 0 : 1);
}

main().catch((error) => {
  console.error("check-audio failed:", error);
  process.exit(1);
});
