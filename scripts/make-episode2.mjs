import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import fs from "node:fs";

const OUT = "/tmp/ep2";
fs.mkdirSync(OUT, { recursive: true });

async function say(text, voice, file) {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(text, { rate: "-10%" });
  const chunks = [];
  await new Promise((res, rej) => {
    audioStream.on("data", (c) => chunks.push(Buffer.from(c)));
    audioStream.on("end", res);
    audioStream.on("error", rej);
    setTimeout(res, 25000);
  });
  fs.writeFileSync(`${OUT}/${file}.mp3`, Buffer.concat(chunks));
  tts.close();
  console.log("ok", file, Buffer.concat(chunks).length);
}

const AR = "ar-EG-SalmaNeural";
const DE = "de-DE-TanjaNeural";
const DEM = "de-DE-ChristophNeural";

const plan = [
  ["ar-intro", "الحلقة الثانية: امتحان المحادثة. هسألك ثلاثة أسئلة بالألماني، وبعد كل سؤال هسيب لك وقت تجاوب بصوت عالٍ. وفي الآخر ثلاث ملاحظات من أخطائك.", AR],
  ["q1", "Frage eins. Wie heißen Sie, und wo wohnen Sie?", DE],
  ["m1", "Mein Name ist Hossam, und ich wohne in Benha, einer Stadt nördlich von Kairo.", DEM],
  ["q2", "Frage zwei. Was machen Sie von Beruf?", DE],
  ["m2", "Ich arbeite als Techniker. Ich repariere Maschinen und betreue die Anlagen in der Firma.", DEM],
  ["q3", "Frage drei. Was machen Sie gern in Ihrer Freizeit?", DE],
  ["m3", "In meiner Freizeit lese ich gern und spiele am Wochenende Fußball mit Freunden.", DEM],
  ["ar-notes", "ثلاث ملاحظات من أخطائك. أولًا: بعد ظرف الزمن يجي الفعل في المركز الثاني، فتقول: Letzte Woche habe ich einen Kurs besucht. ثانيًا: بعد mit الحالة الثالثة، فتقول: mit dem Bus. ثالثًا: مع ich الفعل بياخد نون في نهايته في معظم الأفعال: ich wohne، ich arbeite، ich lese.", AR],
];

for (const [file, text, voice] of plan) await say(text, voice, file);
console.log("done");
