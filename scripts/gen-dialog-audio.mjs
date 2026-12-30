#!/usr/bin/env node
// Records one audio file per dialogue, so every dialogue on a lesson page gets
// its own play button instead of one clip for the whole chapter.
//
// The voices are the ones the site already speaks with: Tanja for the first
// speaker, Christoph for the second, ten percent under the natural rate. The
// data files are TypeScript, so compile them first:
//
//   npx tsc lib/kurs.ts lib/kurs-chapters.ts lib/kurs-dialog-audio.ts --outDir /tmp/kursjs \
//     --module nodenext --target es2022 --moduleResolution nodenext --skipLibCheck
//   node scripts/gen-dialog-audio.mjs                # every level
//   node scripts/gen-dialog-audio.mjs --level a1     # one level
//   node scripts/gen-dialog-audio.mjs --force        # rewrite files that exist
//
// Files land in public/audio/kurs as <chapter>-d1.mp3, <chapter>-d2.mp3. An
// existing file is left alone unless --force is passed, so a rerun after a
// network failure only fills the gaps.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const args = process.argv.slice(2);
function option(name, fallback) {
  const index = args.indexOf(`--${name}`);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
}
const LEVEL = option("level", "");
const FORCE = args.includes("--force");
const WORKERS = Number(option("workers", "8"));
const OUT = "public/audio/kurs";
const PAUSE_MS = 320;

// The lesson pages render the chapter list, not the old lesson list: a chapter
// carries two, four, six or eight dialogues, and each one needs its own file.
const { KURS_CHAPTERS } = await import("/tmp/kursjs/kurs-chapters.js");
const { dialogAudio } = await import("/tmp/kursjs/kurs-dialog-audio.js");

// Tanja for speaker A, Christoph for speaker B. Every name pair in the data has
// a woman as A and a man as B, so the voice follows the part, not the lesson.
const VOICES = { A: "de-DE-TanjaNeural", B: "de-DE-ChristophNeural" };
const RATE = "-10%";

async function speak(text, voice) {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(text, { rate: RATE });
  const chunks = [];
  const done = new Promise((resolve, reject) => {
    let settled = false;
    const finish = (error) => {
      if (settled) return;
      settled = true;
      if (error) reject(error);
      else resolve();
    };
    audioStream.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    audioStream.on("end", () => finish());
    audioStream.on("close", () => finish());
    audioStream.on("error", (error) => finish(error));
    setTimeout(() => finish(new Error("edge timeout")), 25_000);
  });
  try {
    await done;
  } finally {
    try {
      tts.close();
    } catch {
      // the socket may already be gone
    }
  }
  const audio = Buffer.concat(chunks);
  if (audio.length < 1000) throw new Error(`no audio for: ${text.slice(0, 40)}`);
  return audio;
}

function stille() {
  return execFileSync("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", String(PAUSE_MS / 1000), "-f", "mp3", "-"], {
    maxBuffer: 1 << 24,
  });
}

async function baue(datei, index, zeilen, ziel) {
  // One scratch folder per dialogue: two dialogues of the same chapter would
  // otherwise wipe each other's line files while they record in parallel.
  const dir = join(tmpdir(), `dlg-${datei}-${index}`);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const stuecke = [];
  const pause = join(dir, "pause.mp3");
  writeFileSync(pause, stille());
  for (const [index, zeile] of zeilen.entries()) {
    // The Edge endpoint drops a connection now and then; one retry per line is
    // enough and keeps the run moving.
    let audio = null;
    for (let attempt = 0; attempt < 3 && !audio; attempt += 1) {
      try {
        audio = await speak(zeile.de, VOICES[zeile.speaker] ?? VOICES.A);
      } catch (error) {
        if (attempt === 2) throw error;
        await new Promise((done) => setTimeout(done, 800));
      }
    }
    const pfad = join(dir, `${String(index).padStart(3, "0")}.mp3`);
    writeFileSync(pfad, audio);
    stuecke.push(pfad);
    if (index < zeilen.length - 1) stuecke.push(pause);
  }
  const liste = join(dir, "liste.txt");
  writeFileSync(liste, stuecke.map((pfad) => `file '${pfad}'`).join("\n"));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", liste, "-c", "copy", ziel], { maxBuffer: 1 << 26 });
  rmSync(dir, { recursive: true, force: true });
}

const jobs = [];
for (const lektion of KURS_CHAPTERS) {
  if (LEVEL && !lektion.id.startsWith(LEVEL)) continue;
  const dialoge = lektion.dialoge ?? (lektion.dialog ? [{ zeilen: lektion.dialog }] : []);
  for (const [index, teil] of dialoge.entries()) {
    const src = dialogAudio(lektion.id, index);
    if (!src) continue;
    const ziel = join(OUT, src.replace("/audio/kurs/", ""));
    if (!FORCE && existsSync(ziel)) continue;
    jobs.push({ datei: lektion.id, index, teil, ziel, zeilen: teil.zeilen });
  }
}

console.log(`dialogues to record: ${jobs.length}`);
let fertig = 0;
let fehler = 0;
let next = 0;
await Promise.all(
  Array.from({ length: Math.min(WORKERS, jobs.length) }, async () => {
    while (next < jobs.length) {
      const job = jobs[next];
      next += 1;
      try {
        await baue(job.datei, job.index, job.zeilen, job.ziel);
        fertig += 1;
        console.log(`ok ${fertig}/${jobs.length} ${job.ziel} (${job.zeilen.length} lines)`);
      } catch (error) {
        fehler += 1;
        console.log(`FAIL ${job.ziel}: ${error.message}`);
      }
    }
  }),
);
console.log(`done: ${fertig} recorded, ${fehler} failed`);
process.exit(fehler === 0 ? 0 : 1);
