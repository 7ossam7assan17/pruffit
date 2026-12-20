// The living sentence map: the student drags the parts of a sentence into place,
// the sentence rebuilds as the finger moves, and the case of a phrase changes the
// moment it lands in a different slot — with the reason in Arabic underneath.
//
// Every rule is a family with a bank of sentences. The page draws one sentence
// per visit and never shows the same one twice until the whole family is seen
// (see lib/rotation.ts), so the same exercise never comes back identical.

export type Rolle = "subjekt" | "verb" | "objekt" | "pp" | "zeit" | "art";

export interface Chip {
  id: string;
  text: string;
  rolle: Rolle;
  /** Why this chip reads the way it does, shown once it is placed. */
  grundAr?: string;
  /** The case it carries, for the badge under the sentence. */
  fall?: "Nominativ" | "Akkusativ" | "Dativ";
  /** false when this form cannot stand in this sentence; the reason is shown. */
  korrekt?: boolean;
  ablehnungAr?: string;
  /** Label under the chip; follows the tab, not the slot ("اتجاه" vs "مكان"). */
  etikettAr?: string;
}

export interface Slot {
  id: string;
  labelAr: string;
  labelDe?: string;
  rolle?: Rolle;
}

export interface Variante {
  id: string;
  familieId: string;
  /** The correct sentence this variant builds, shown once it is complete. */
  satz: string;
  slots: Slot[];
  chips: Chip[];
  /** Arabic note per placed chip id, added under the sentence. */
  hinweise: Record<string, string>;
}

export interface Familie {
  id: string;
  titelAr: string;
  titelDe: string;
  kurzAr: string;
  varianten: Variante[];
}

const S: Record<string, Slot> = {
  subjekt: { id: "subjekt", labelAr: "الفاعل", labelDe: "Subjekt", rolle: "subjekt" },
  verb: { id: "verb", labelAr: "الفعل", labelDe: "Verb", rolle: "verb" },
  objekt: { id: "objekt", labelAr: "المفعول", labelDe: "Objekt", rolle: "objekt" },
  pp: { id: "pp", labelAr: "المكان", labelDe: "Ort", rolle: "pp" },
  zeit: { id: "zeit", labelAr: "الزمن", labelDe: "Zeit", rolle: "zeit" },
  art: { id: "art", labelAr: "الطريقة", labelDe: "Art", rolle: "art" },
};

interface Vorlage {
  id: string;
  subjekt: string;
  verb: string;
  objekt?: string;
  zeit?: string;
  art?: string;
  ort: string;
  /** The same phrase in the case that does not belong here. */
  ortFalsch?: string;
  ortFall?: "Akkusativ" | "Dativ";
  grundAr?: string;
  falschGrundAr?: string;
  hinweise?: Record<string, string>;
}

// A stable shuffle: the tray looks different for every sentence, but the order
// is the same on the server and in the browser, so nothing flickers on hydrate.
function mischen<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    const j = Math.abs(h) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function baue(familieId: string, muster: Slot[], vorlage: Vorlage): Variante {
  const chips: Chip[] = [];
  const hinweise: Record<string, string> = { ...(vorlage.hinweise ?? {}) };

  chips.push({ id: `${vorlage.id}-subjekt`, text: vorlage.subjekt, rolle: "subjekt", fall: "Nominativ" });
  chips.push({ id: `${vorlage.id}-verb`, text: vorlage.verb, rolle: "verb" });
  if (vorlage.objekt) {
    chips.push({ id: `${vorlage.id}-objekt`, text: vorlage.objekt, rolle: "objekt", fall: "Akkusativ" });
  }
  if (vorlage.zeit) chips.push({ id: `${vorlage.id}-zeit`, text: vorlage.zeit, rolle: "zeit" });
  if (vorlage.art) chips.push({ id: `${vorlage.id}-art`, text: vorlage.art, rolle: "art" });

  const ortId = `${vorlage.id}-pp`;
  const fall = vorlage.ortFall;
  chips.push({
    id: ortId,
    text: vorlage.ort,
    rolle: "pp",
    etikettAr: fall === "Akkusativ" ? "اتجاه" : fall === "Dativ" ? "مكان" : undefined,
    fall,
    korrekt: true,
    grundAr: vorlage.grundAr,
  });
  if (vorlage.grundAr) hinweise[ortId] = vorlage.grundAr;

  if (vorlage.ortFalsch) {
    chips.push({
      id: `${vorlage.id}-pp-falsch`,
      text: vorlage.ortFalsch,
      rolle: "pp",
      etikettAr: fall === "Akkusativ" ? "مكان (Dativ)" : "اتجاه (Akkusativ)",
      fall: fall === "Akkusativ" ? "Dativ" : "Akkusativ",
      korrekt: false,
      ablehnungAr: vorlage.falschGrundAr,
    });
  }

  const satz = muster
    .map((slot) => {
      if (slot.rolle === "subjekt") return vorlage.subjekt;
      if (slot.rolle === "verb") return vorlage.verb;
      if (slot.rolle === "objekt") return vorlage.objekt ?? "";
      if (slot.rolle === "zeit") return vorlage.zeit ?? "";
      if (slot.rolle === "art") return vorlage.art ?? "";
      return vorlage.ort;
    })
    .filter(Boolean)
    .join(" ");

  return {
    id: vorlage.id,
    familieId,
    satz,
    slots: muster.map((slot) => ({ ...slot })),
    chips: mischen(chips, vorlage.id),
    hinweise,
  };
}

const M4 = [S.subjekt, S.verb, S.objekt, S.pp];
const M3 = [S.subjekt, S.verb, S.pp];
const M5 = [S.subjekt, S.verb, S.zeit, S.art, S.pp];
const M5Z = [S.zeit, S.verb, S.subjekt, S.art, S.pp];
const M5O = [S.subjekt, S.verb, S.zeit, S.objekt, S.pp];

function wechsel(id: string, v: Vorlage): Variante {
  const falsch =
    v.falschGrundAr ??
    `«${v.ortFalsch}» مينفعش هنا: الفعل متعدي وفيه حركة ناحية هدف (Wohin?)، فالصح Akkusativ — ${v.ort}. الـDativ بييجي مع المكان الثابت.`;
  return baue(
    "wechsel",
    M4,
    {
      ...v,
      ortFall: "Akkusativ",
      grundAr: v.grundAr ?? `حركة ناحية المكان (Wohin?) → Akkusativ: ${v.ort}.`,
      falschGrundAr: falsch,
    },
  );
}

function wechselDat(id: string, v: Vorlage): Variante {
  const falsch =
    v.falschGrundAr ??
    `«${v.ortFalsch}» مينفعش هنا: الفعل غير متعدي وبيوصف مكان ثابت (Wo?)، فالصح Dativ — ${v.ort}. الـAkkusativ بييجي مع الحركة.`;
  return baue(
    "wechsel-dat",
    M3,
    {
      ...v,
      ortFall: "Dativ",
      grundAr: v.grundAr ?? `مكان ثابت (Wo?) → Dativ: ${v.ort}.`,
      falschGrundAr: falsch,
    },
  );
}

const WECHSEL: Familie = {
  id: "wechsel",
  titelAr: "حروف الجر المزدوجة — حركة",
  titelDe: "Wechselpräpositionen + Akkusativ",
  kurzAr:
    "الفعل هنا متعدي: بتحط حاجة على حاجة، وفيه حركة ناحية هدف (Wohin?). عشان كده الحالة Akkusativ. جرّب تسحب الجزء التاني (الـDativ) وشوف المحرك بيرفضه وليه.",
  varianten: [
    wechsel("wechsel-1", { id: "wechsel-1", subjekt: "Ich", verb: "hänge", objekt: "das Bild", ort: "an die Wand", ortFalsch: "an der Wand" }),
    wechsel("wechsel-2", { id: "wechsel-2", subjekt: "Er", verb: "stellt", objekt: "die Flasche", ort: "auf den Tisch", ortFalsch: "auf dem Tisch" }),
    wechsel("wechsel-3", { id: "wechsel-3", subjekt: "Wir", verb: "legen", objekt: "die Bücher", ort: "in die Tasche", ortFalsch: "in der Tasche" }),
    wechsel("wechsel-4", { id: "wechsel-4", subjekt: "Sie", verb: "stellt", objekt: "den Stuhl", ort: "an das Fenster", ortFalsch: "an dem Fenster" }),
    wechsel("wechsel-5", { id: "wechsel-5", subjekt: "Ich", verb: "stecke", objekt: "den Schlüssel", ort: "in die Jackentasche", ortFalsch: "in der Jackentasche" }),
    wechsel("wechsel-6", { id: "wechsel-6", subjekt: "Er", verb: "hängt", objekt: "die Jacke", ort: "an den Haken", ortFalsch: "an dem Haken" }),
    wechsel("wechsel-7", { id: "wechsel-7", subjekt: "Sie", verb: "legt", objekt: "das Heft", ort: "auf den Schreibtisch", ortFalsch: "auf dem Schreibtisch" }),
    wechsel("wechsel-8", { id: "wechsel-8", subjekt: "Ich", verb: "stelle", objekt: "die Tasche", ort: "neben das Bett", ortFalsch: "neben dem Bett" }),
  ],
};

const WECHSEL_DAT: Familie = {
  id: "wechsel-dat",
  titelAr: "حروف الجر المزدوجة — مكان",
  titelDe: "Wechselpräpositionen + Dativ",
  kurzAr:
    "هنا الفعل غير متعدي: الحاجة نفسها موجودة في مكان ثابت، مفيش حركة ناحية هدف (Wo?). عشان كده الحالة Dativ. جرّب تسحب الجزء التاني (الـAkkusativ) وشوف الرفض.",
  varianten: [
    wechselDat("wechsel-dat-1", { id: "wechsel-dat-1", subjekt: "Das Bild", verb: "hängt", ort: "an der Wand", ortFalsch: "an die Wand" }),
    wechselDat("wechsel-dat-2", { id: "wechsel-dat-2", subjekt: "Die Flasche", verb: "steht", ort: "auf dem Tisch", ortFalsch: "auf den Tisch" }),
    wechselDat("wechsel-dat-3", { id: "wechsel-dat-3", subjekt: "Die Bücher", verb: "liegen", ort: "in der Tasche", ortFalsch: "in die Tasche" }),
    wechselDat("wechsel-dat-4", { id: "wechsel-dat-4", subjekt: "Der Stuhl", verb: "steht", ort: "am Fenster", ortFalsch: "ans Fenster" }),
    wechselDat("wechsel-dat-5", { id: "wechsel-dat-5", subjekt: "Der Schlüssel", verb: "steckt", ort: "in der Tasche", ortFalsch: "in die Tasche" }),
    wechselDat("wechsel-dat-6", { id: "wechsel-dat-6", subjekt: "Die Jacke", verb: "hängt", ort: "am Haken", ortFalsch: "an den Haken" }),
    wechselDat("wechsel-dat-7", { id: "wechsel-dat-7", subjekt: "Das Heft", verb: "liegt", ort: "auf dem Schreibtisch", ortFalsch: "auf den Schreibtisch" }),
    wechselDat("wechsel-dat-8", { id: "wechsel-dat-8", subjekt: "Die Tasche", verb: "steht", ort: "neben dem Bett", ortFalsch: "neben das Bett" }),
  ],
};

const TEKAMOLO: Familie = {
  id: "tekomolo",
  titelAr: "ترتيب الجملة",
  titelDe: "Satzstellung (TeKaMoLo)",
  kurzAr:
    "كل خانة معناها واضح: فاعل، فعل، زمان، طريقة، مكان. اسحب كل جزء لخانته الصح، والجملة بتتبني بالترتيب المحايد: الفعل تاني، وبعده الزمن ثم الطريقة ثم المكان.",
  varianten: [
    baue("tekomolo", M5, { id: "tekomolo-1", subjekt: "Ich", verb: "fahre", zeit: "morgen", art: "mit dem Bus", ort: "nach Berlin" }),
    baue("tekomolo", M5, { id: "tekomolo-2", subjekt: "Wir", verb: "fahren", zeit: "nächste Woche", art: "mit dem Auto", ort: "nach München" }),
    baue("tekomolo", M5, { id: "tekomolo-3", subjekt: "Du", verb: "fährst", zeit: "am Wochenende", art: "mit dem Rad", ort: "an den See", ortFall: "Akkusativ", grundAr: "حركة ناحية المكان (Wohin?) → Akkusativ: an den See." }),
    baue("tekomolo", M5, { id: "tekomolo-4", subjekt: "Sie", verb: "fliegt", zeit: "nächsten Monat", art: "mit ihrer Schwester", ort: "nach Rom" }),
    baue("tekomolo", M5, { id: "tekomolo-5", subjekt: "Er", verb: "kommt", zeit: "heute Abend", art: "mit dem Taxi", ort: "zum Bahnhof", ortFall: "Dativ", grundAr: "zu + dem = zum، وzu بياخد Dativ دايمًا: zum Bahnhof." }),
    baue("tekomolo", M5, { id: "tekomolo-6", subjekt: "Ich", verb: "gehe", zeit: "morgen früh", art: "mit dem Hund", ort: "in den Park", ortFall: "Akkusativ", grundAr: "حركة ناحية المكان (Wohin?) → Akkusativ: in den Park." }),
  ],
};

const AUSFLUG: Familie = {
  id: "ausflug",
  titelAr: "ترتيب الجملة — الزمن الأول",
  titelDe: "Satzstellung (Zeit zuerst)",
  kurzAr:
    "لو الجملة بدأت بالزمن، الفعل بييجي تاني على طول، وبعده الفاعل، وبعد كده الطريقة ثم المكان. اسحب الأجزاء وشوف الترتيب.",
  varianten: [
    baue("ausflug", M5Z, { id: "ausflug-1", subjekt: "wir", verb: "fahren", zeit: "Im Sommer", art: "mit dem Fahrrad", ort: "an den See", ortFall: "Akkusativ", grundAr: "حركة ناحية المكان (Wohin?) → Akkusativ: an den See (مش an dem See).", hinweise: { "ausflug-1-zeit": "لو بدأت بالزمن، الفعل بييجي بعده مباشرة: Im Sommer fahren wir …" } }),
    baue("ausflug", M5Z, { id: "ausflug-2", subjekt: "sie", verb: "fährt", zeit: "Am Wochenende", art: "mit dem Bus", ort: "zu ihrer Mutter", ortFall: "Dativ", grundAr: "zu بياخد Dativ دايمًا: zu ihrer Mutter.", hinweise: { "ausflug-2-zeit": "لو بدأت بالزمن، الفعل بييجي بعده مباشرة: Am Wochenende fährt sie …" } }),
    baue("ausflug", M5Z, { id: "ausflug-3", subjekt: "die Kinder", verb: "fahren", zeit: "Morgen", art: "mit dem Auto", ort: "in die Stadt", ortFall: "Akkusativ", grundAr: "حركة ناحية المكان (Wohin?) → Akkusativ: in die Stadt.", hinweise: { "ausflug-3-zeit": "لو بدأت بالزمن، الفعل بييجي بعده مباشرة: Morgen fahren die Kinder …" } }),
    baue("ausflug", M5Z, { id: "ausflug-4", subjekt: "er", verb: "fliegt", zeit: "Nächsten Monat", art: "mit seiner Familie", ort: "nach Ägypten", hinweise: { "ausflug-4-zeit": "لو بدأت بالزمن، الفعل بييجي بعده مباشرة: Nächsten Monat fliegt er …" } }),
    baue("ausflug", M5Z, { id: "ausflug-5", subjekt: "wir", verb: "gehen", zeit: "Heute Abend", art: "mit unseren Freunden", ort: "ins Restaurant", ortFall: "Akkusativ", grundAr: "in + das = ins، والحركة بتاخد Akkusativ: ins Restaurant.", hinweise: { "ausflug-5-zeit": "لو بدأت بالزمن، الفعل بييجي بعده مباشرة: Heute Abend gehen wir …" } }),
    baue("ausflug", M5Z, { id: "ausflug-6", subjekt: "sie", verb: "kommt", zeit: "Am Freitag", art: "mit dem Taxi", ort: "zum Flughafen", ortFall: "Dativ", grundAr: "zu + dem = zum، وzu بياخد Dativ دايمًا: zum Flughafen.", hinweise: { "ausflug-6-zeit": "لو بدأت بالزمن، الفعل بييجي بعده مباشرة: Am Freitag kommt sie …" } }),
  ],
};

const REPARATUR: Familie = {
  id: "reparatur",
  titelAr: "ترتيب الجملة — مفعول ومكان",
  titelDe: "Satzstellung (Objekt und Ort)",
  kurzAr:
    "جملة فيها مفعول ومكان: الفاعل، الفعل، الزمن، المفعول، وبعدهم المكان. جرّب تحط المكان قبل المفعول وشوف الملاحظة اللي بتظهر.",
  varianten: [
    baue("reparatur", M5O, { id: "reparatur-1", subjekt: "Der Techniker", verb: "repariert", zeit: "morgen", objekt: "die Heizung", ort: "im Keller", ortFall: "Dativ", grundAr: "مكان ثابت (Wo?) → Dativ: in dem Keller = im Keller.", hinweise: { "reparatur-1-objekt": "reparieren + Akkusativ، والاسم المؤنث مبيتغيرش: die Heizung." } }),
    baue("reparatur", M5O, { id: "reparatur-2", subjekt: "Ich", verb: "kaufe", zeit: "heute", objekt: "einen Tisch", ort: "im Möbelhaus", ortFall: "Dativ", grundAr: "مكان ثابت (Wo?) → Dativ: in dem Möbelhaus = im Möbelhaus.", hinweise: { "reparatur-2-objekt": "kaufen + Akkusativ، والمذكر بياخد einen: einen Tisch." } }),
    baue("reparatur", M5O, { id: "reparatur-3", subjekt: "Sie", verb: "sucht", zeit: "heute", objekt: "die Schlüssel", ort: "in der Küche", ortFall: "Dativ", grundAr: "مكان ثابت (Wo?) → Dativ: in der Küche.", hinweise: { "reparatur-3-objekt": "suchen + Akkusativ، والجمع مبيتغيرش: die Schlüssel." } }),
    baue("reparatur", M5O, { id: "reparatur-4", subjekt: "Der Hausmeister", verb: "prüft", zeit: "heute", objekt: "die Leitungen", ort: "im Gebäude", ortFall: "Dativ", grundAr: "مكان ثابت (Wo?) → Dativ: in dem Gebäude = im Gebäude.", hinweise: { "reparatur-4-objekt": "prüfen + Akkusativ، والجمع مبيتغيرش: die Leitungen." } }),
    baue("reparatur", M5O, { id: "reparatur-5", subjekt: "Ich", verb: "finde", zeit: "heute", objekt: "den Schlüssel", ort: "im Auto", ortFall: "Dativ", grundAr: "مكان ثابت (Wo?) → Dativ: in dem Auto = im Auto.", hinweise: { "reparatur-5-objekt": "finden + Akkusativ، والمذكر بيبقى den: den Schlüssel." } }),
    baue("reparatur", M5O, { id: "reparatur-6", subjekt: "Sie", verb: "kauft", zeit: "morgen", objekt: "das Brot", ort: "im Supermarkt", ortFall: "Dativ", grundAr: "مكان ثابت (Wo?) → Dativ: in dem Supermarkt = im Supermarkt.", hinweise: { "reparatur-6-objekt": "kaufen + Akkusativ، والمحايد مبيتغيرش: das Brot." } }),
  ],
};

export const FAMILIEN: Familie[] = [WECHSEL, WECHSEL_DAT, TEKAMOLO, AUSFLUG, REPARATUR];

const ROLLE_AR: Record<Rolle, string> = {
  subjekt: "فاعل",
  verb: "فعل",
  objekt: "مفعول",
  pp: "مكان",
  zeit: "زمن",
  art: "طريقة",
};

export function rolleAr(rolle: Rolle): string {
  return ROLLE_AR[rolle];
}

export function chipById(variante: Variante, id: string | null): Chip | null {
  if (!id) return null;
  return variante.chips.find((chip) => chip.id === id) ?? null;
}

export interface OrderVerdict {
  ok: boolean;
  notes: string[];
}

// What the current order actually says, read off the placed chips only.
export function judgeOrder(variante: Variante, placed: (string | null)[]): OrderVerdict {
  const chips = placed.map((id) => chipById(variante, id)).filter((chip): chip is Chip => Boolean(chip));
  const notes: string[] = [];

  if (chips.length === 0) return { ok: false, notes: [] };

  if (variante.familieId === "wechsel" || variante.familieId === "wechsel-dat") {
    const pp = chips.find((chip) => chip.rolle === "pp");
    const verbIndex = placed.findIndex((id) => chipById(variante, id)?.rolle === "verb");
    if (verbIndex !== 1) {
      notes.push("في الجملة الرئيسية الفعل لازم يبقى في المكان التاني.");
    }
    if (!pp) {
      notes.push("ناقص جزء المكان: من غيره الجملة مش كاملة.");
    }
    return { ok: notes.length === 0, notes };
  }

  const verbIndex = placed.findIndex((id) => chipById(variante, id)?.rolle === "verb");
  if (verbIndex !== 1) notes.push("الفعل مش في المكان التاني، وده مش مسموح في الجملة الرئيسية.");

  const order = chips.map((chip) => chip.rolle);
  const positions: Record<string, number> = {};
  order.forEach((rolle, index) => {
    if (positions[rolle] === undefined) positions[rolle] = index;
  });
  const te = positions["zeit"];
  const ka = positions["objekt"];
  const mo = positions["art"];
  const lo = positions["pp"];

  if (te !== undefined && mo !== undefined && te > mo) {
    notes.push("الزمن جه بعد الطريقة: الترتيب المحايد بيحط الزمن قبل الطريقة.");
  }
  if (mo !== undefined && lo !== undefined && mo > lo) {
    notes.push("الطريقة جه بعد المكان: الترتيب المحايد بيحط الطريقة قبل المكان.");
  }
  if (te !== undefined && lo !== undefined && te > lo) {
    notes.push("الزمن جه بعد المكان: الترتيب المحايد بيبدأ بالزمن.");
  }
  if (ka !== undefined && lo !== undefined && ka > lo) {
    notes.push("المفعول جه بعد المكان: الترتيب المحايد بيحط المفعول قبل المكان.");
  }

  return { ok: notes.length === 0, notes };
}
