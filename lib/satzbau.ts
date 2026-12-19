// The living sentence map: the student drags the parts of a sentence into place,
// the sentence rebuilds as the finger moves, and the case of a phrase changes the
// moment it lands in a different slot — with the reason in Arabic underneath.
// Only two scenarios so far, both taken straight from the grammar map.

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

export interface Scenario {
  id: string;
  titelAr: string;
  titelDe: string;
  kurzAr: string;
  slots: { id: string; labelAr: string; labelDe?: string; rolle?: Rolle }[];
  chips: Chip[];
  /** Arabic note per placed chip id, added under the sentence. */
  hinweise: Record<string, string>;
}

const WECHSEL: Scenario = {
  id: "wechsel",
  titelAr: "حروف الجر المزدوجة — حركة",
  titelDe: "Wechselpräpositionen + Akkusativ",
  kurzAr:
    "الفعل hängen هنا متعدي: بتحط حاجة على حاجة، وفيه حركة ناحية هدف (Wohin?). عشان كده الحالة Akkusativ: an die Wand. جرّب تسحب «an der Wand» وشوف المحرك بيرفضها وليه.",
  slots: [
    { id: "s1", labelAr: "الفاعل", labelDe: "Subjekt", rolle: "subjekt" },
    { id: "s2", labelAr: "الفعل", labelDe: "Verb", rolle: "verb" },
    { id: "s3", labelAr: "المفعول", labelDe: "Objekt", rolle: "objekt" },
    { id: "s4", labelAr: "المكان / الاتجاه", labelDe: "Ort", rolle: "pp" },
  ],
  chips: [
    { id: "w-ich", text: "Ich", rolle: "subjekt", fall: "Nominativ" },
    { id: "w-haenge", text: "hänge", rolle: "verb" },
    { id: "w-bild", text: "das Bild", rolle: "objekt", fall: "Akkusativ" },
    {
      id: "w-akk",
      text: "an die Wand",
      rolle: "pp",
      etikettAr: "اتجاه",
      fall: "Akkusativ",
      korrekt: true,
      grundAr: "حركة ناحية الحيطة (Wohin?) → Akkusativ، فالمؤنث بيبقى die Wand.",
    },
    {
      id: "w-dat",
      text: "an der Wand",
      rolle: "pp",
      etikettAr: "مكان (Dativ)",
      fall: "Dativ",
      korrekt: false,
      ablehnungAr:
        "«an der Wand» مينفعش هنا: hängen في الجملة دي متعدي (بعلّق حاجة) وفيه حركة ناحية هدف، فالصح Akkusativ — an die Wand. الـDativ بييجي مع الفعل غير المتعدي: Das Bild hängt an der Wand.",
    },
  ],
  hinweise: {
    "w-akk": "الفعل hängen هنا متعدي وفيه حركة ناحية الحيطة (Wohin?) → Akkusativ: an die Wand.",
  },
};

const WECHSEL_DAT: Scenario = {
  id: "wechsel-dat",
  titelAr: "حروف الجر المزدوجة — مكان",
  titelDe: "Wechselpräpositionen + Dativ",
  kurzAr:
    "هنا الفعل hängt غير متعدي: الصورة نفسها معلّقة على الحيطة، مفيش حركة ناحية هدف، فيه مكان ثابت (Wo?). عشان كده الحالة Dativ: an der Wand. جرّب تسحب «an die Wand» وشوف الرفض.",
  slots: [
    { id: "d1", labelAr: "الفاعل", labelDe: "Subjekt", rolle: "subjekt" },
    { id: "d2", labelAr: "الفعل", labelDe: "Verb", rolle: "verb" },
    { id: "d3", labelAr: "المكان", labelDe: "Ort", rolle: "pp" },
  ],
  chips: [
    { id: "d-bild", text: "Das Bild", rolle: "subjekt", fall: "Nominativ" },
    { id: "d-haengt", text: "hängt", rolle: "verb" },
    {
      id: "d-dat",
      text: "an der Wand",
      rolle: "pp",
      fall: "Dativ",
      korrekt: true,
      grundAr: "مكان ثابت (Wo?) → Dativ، فالمؤنث بيبقى der Wand.",
    },
    {
      id: "d-akk",
      text: "an die Wand",
      rolle: "pp",
      etikettAr: "اتجاه (Akkusativ)",
      fall: "Akkusativ",
      korrekt: false,
      ablehnungAr:
        "«an die Wand» مينفعش هنا: hängt غير متعدي وبيوصف مكان ثابت، فالصح Dativ — an der Wand. الـAkkusativ بييجي مع الحركة: Ich hänge das Bild an die Wand.",
    },
  ],
  hinweise: {
    "d-dat": "الفعل hängt غير متعدي وبيوصف مكان ثابت (Wo?) → Dativ: an der Wand.",
  },
};

const TEKAMOLO: Scenario = {
  id: "tekomolo",
  titelAr: "ترتيب الجملة",
  titelDe: "Satzstellung (TeKaMoLo)",
  kurzAr:
    "كل خانة معناها واضح: فاعل، فعل، زمان، طريقة، مكان. اسحب كل جزء لخانته الصح، والجملة بتتبني بالترتيب المحايد: الفعل تاني، وبعده الزمن ثم الطريقة ثم المكان. لو حطيت جزء في خانة مش خانته، التطبيق بيرجّعه ويقولك ليه.",
  slots: [
    { id: "t1", labelAr: "فاعل", labelDe: "Subjekt", rolle: "subjekt" },
    { id: "t2", labelAr: "فعل", labelDe: "Verb", rolle: "verb" },
    { id: "t3", labelAr: "زمان", labelDe: "Zeit", rolle: "zeit" },
    { id: "t4", labelAr: "طريقة", labelDe: "Art", rolle: "art" },
    { id: "t5", labelAr: "مكان", labelDe: "Ort", rolle: "pp" },
  ],
  chips: [
    { id: "k-ich", text: "Ich", rolle: "subjekt" },
    { id: "k-fahre", text: "fahre", rolle: "verb" },
    { id: "k-morgen", text: "morgen", rolle: "zeit" },
    { id: "k-bus", text: "mit dem Bus", rolle: "art" },
    { id: "k-berlin", text: "nach Berlin", rolle: "pp" },
  ],
  hinweise: {},
};


const AUSFLUG: Scenario = {
  id: "ausflug",
  titelAr: "ترتيب الجملة — رحلة",
  titelDe: "Satzstellung (Zeit vor Ort)",
  kurzAr:
    "نفس القانون بس بجملة تانية: لو الجملة بدأت بالزمن، الفعل بييجي تاني على طول، وبعده الفاعل، وبعد كده الطريقة ثم المكان. اسحب الأجزاء وشوف الترتيب.",
  slots: [
    { id: "a1", labelAr: "زمان", labelDe: "Zeit", rolle: "zeit" },
    { id: "a2", labelAr: "فعل", labelDe: "Verb", rolle: "verb" },
    { id: "a3", labelAr: "فاعل", labelDe: "Subjekt", rolle: "subjekt" },
    { id: "a4", labelAr: "طريقة", labelDe: "Art", rolle: "art" },
    { id: "a5", labelAr: "مكان", labelDe: "Ort", rolle: "pp" },
  ],
  chips: [
    { id: "au-sommer", text: "Im Sommer", rolle: "zeit" },
    { id: "au-fahren", text: "fahren", rolle: "verb" },
    { id: "au-wir", text: "wir", rolle: "subjekt" },
    { id: "au-rad", text: "mit dem Fahrrad", rolle: "art" },
    { id: "au-see", text: "an den See", rolle: "pp", etikettAr: "مكان", fall: "Akkusativ", grundAr: "حركة ناحية مكان (Wohin?) → Akkusativ: an den See." },
  ],
  hinweise: {
    "au-sommer": "لو بدأت بالزمن، الفعل بييجي بعده مباشرة: Im Sommer fahren wir …",
    "au-see": "الحركة ناحية المكان بتاخد Akkusativ: an den See (مش an dem See).",
  },
};

const REPARATUR: Scenario = {
  id: "reparatur",
  titelAr: "ترتيب الجملة — ميعاد إصلاح",
  titelDe: "Satzstellung (Objekt und Ort)",
  kurzAr:
    "جملة فيها مفعول ومكان: الفاعل، الفعل، الزمن، المفعول، وبعدهم المكان. جرّب تحط المكان قبل المفعول وشوف الملاحظة اللي بتظهر.",
  slots: [
    { id: "r1", labelAr: "فاعل", labelDe: "Subjekt", rolle: "subjekt" },
    { id: "r2", labelAr: "فعل", labelDe: "Verb", rolle: "verb" },
    { id: "r3", labelAr: "زمان", labelDe: "Zeit", rolle: "zeit" },
    { id: "r4", labelAr: "مفعول", labelDe: "Objekt", rolle: "objekt" },
    { id: "r5", labelAr: "مكان", labelDe: "Ort", rolle: "pp" },
  ],
  chips: [
    { id: "re-techniker", text: "Der Techniker", rolle: "subjekt", fall: "Nominativ" },
    { id: "re-repariert", text: "repariert", rolle: "verb" },
    { id: "re-morgen", text: "morgen", rolle: "zeit" },
    { id: "re-heizung", text: "die Heizung", rolle: "objekt", fall: "Akkusativ" },
    { id: "re-keller", text: "im Keller", rolle: "pp", etikettAr: "مكان", fall: "Dativ", grundAr: "مكان ثابت (Wo?) → Dativ: in dem Keller = im Keller." },
  ],
  hinweise: {
    "re-heizung": "reparieren + Akkusativ، والاسم المؤنث مبيتغيرش: die Heizung.",
    "re-keller": "المكان الثابت بياخد Dativ، وin + dem = im: im Keller.",
  },
};

export const SCENARIOS: Scenario[] = [WECHSEL, WECHSEL_DAT, TEKAMOLO, AUSFLUG, REPARATUR];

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

export function chipById(scenario: Scenario, id: string | null): Chip | null {
  if (!id) return null;
  return scenario.chips.find((chip) => chip.id === id) ?? null;
}

export interface OrderVerdict {
  ok: boolean;
  notes: string[];
}

// What the current order actually says, read off the placed chips only.
export function judgeOrder(scenario: Scenario, placed: (string | null)[]): OrderVerdict {
  const chips = placed.map((id) => chipById(scenario, id)).filter((chip): chip is Chip => Boolean(chip));
  const notes: string[] = [];

  if (chips.length === 0) return { ok: false, notes: [] };

  if (scenario.id === "wechsel" || scenario.id === "wechsel-dat") {
    const pp = chips.find((chip) => chip.rolle === "pp");
    const verbIndex = placed.findIndex((id) => chipById(scenario, id)?.rolle === "verb");
    if (verbIndex !== 1) {
      notes.push("في الجملة الرئيسية الفعل لازم يبقى في المكان التاني.");
    }
    if (!pp) {
      notes.push("ناقص جزء المكان: من غيره الجملة مش كاملة.");
    }
    return { ok: notes.length === 0, notes };
  }

  const verbIndex = placed.findIndex((id) => chipById(scenario, id)?.rolle === "verb");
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
  if (ka !== undefined && te !== undefined && ka < te) {
    notes.push("السبب قبل الزمن مش الترتيب المحايد، بس ممكن لو عايز تركّز على السبب.");
  }

  return { ok: notes.length === 0, notes };
}
