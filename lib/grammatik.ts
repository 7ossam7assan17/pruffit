import { spreadOptions } from "./option-order";
import { BANK_GRAMMATIK } from "./bank-grammatik";
import { BANK2_GRAMMATIK } from "./bank2-grammatik";
import { BANK3_GRAMMATIK } from "./bank3-grammatik";
import { BANK4_GRAMMATIK } from "./bank4-grammatik";
import { BANK5_GRAMMATIK } from "./bank5-grammatik";
import { BANK6_GRAMMATIK } from "./bank6-grammatik";
import { EXTRA_UEBUNGEN } from "./grammatik-extra";

// The grammar map: every structure that shows up in the B1/B2 exam, grouped the
// way a student thinks about them. Each node carries a short Arabic
// explanation, German examples, and three exercises that drive its colour.
export type GrammatikGruppeId =
  | "zeiten"
  | "faelle"
  | "praepositionen"
  | "wortstellung"
  | "verben"
  | "konnektoren";

export interface GrammatikUebung {
  id: string;
  frage: string;
  options: string[];
  correctIndex: number;
  erklaerung_ar: string;
}

export interface GrammatikKnoten {
  id: string;
  labelDe: string;
  labelAr: string;
  gruppe: GrammatikGruppeId;
  level: "B1" | "B2" | "B1/B2";
  kurz_ar: string;
  beispiele: { de: string; ar: string }[];
  uebungen: GrammatikUebung[];
}

export interface GrammatikGruppe {
  id: GrammatikGruppeId;
  titelAr: string;
  titelDe: string;
  farbe: string;
}

export const GRUPPEN: GrammatikGruppe[] = [
  // The map is one accent: the six groups differ by shade of the same green,
  // not by six different colours.
  { id: "zeiten", titelAr: "الأزمنة", titelDe: "Zeiten", farbe: "#1f5c4a" },
  { id: "faelle", titelAr: "الحالات", titelDe: "Fälle", farbe: "#26654f" },
  { id: "praepositionen", titelAr: "حروف الجر", titelDe: "Präpositionen", farbe: "#2d6f57" },
  { id: "wortstellung", titelAr: "ترتيب الجملة", titelDe: "Wortstellung", farbe: "#34795f" },
  { id: "verben", titelAr: "الأفعال", titelDe: "Verben", farbe: "#3c8468" },
  { id: "konnektoren", titelAr: "الروابط", titelDe: "Konnektoren", farbe: "#4c8570" },
];

const u = (
  id: string,
  frage: string,
  options: string[],
  correctIndex: number,
  erklaerung_ar: string,
): GrammatikUebung => ({ id, frage, options, correctIndex, erklaerung_ar });

const RAW_KNOTEN: GrammatikKnoten[] = [
  {
    id: "praesens",
    labelDe: "Präsens",
    labelAr: "المضارع",
    gruppe: "zeiten",
    level: "B1",
    kurz_ar: "الحاضر للأحداث اليومية والحقائق. الفعل بيتصرف حسب الفاعل، وفي الجملة الرئيسية بييجي في المكان التاني.",
    beispiele: [
      { de: "Er fährt jeden Tag mit dem Rad zur Arbeit.", ar: "هو بيروح الشغل بالعجلة كل يوم." },
      { de: "Sie arbeitet seit zwei Jahren in Berlin.", ar: "هي بتشتغل في برلين من سنتين." },
    ],
    uebungen: [
      u("praesens-1", "Er ___ jeden Tag mit dem Rad zur Arbeit.", ["fährt", "fahrt", "fährst"], 0, "مع er الفعل بياخد -t: er fährt."),
      u("praesens-2", "Du ___ sehr gut Deutsch.", ["spricht", "sprichst", "sprechen"], 1, "مع du الفعل بياخد st: du sprichst."),
      u("praesens-3", "Wir ___ am Wochenende oft zu Hause.", ["bleibt", "bleiben", "bleibst"], 1, "مع wir الفعل بيبقى زي المصدر: wir bleiben."),
    ],
  },
  {
    id: "perfekt",
    labelDe: "Perfekt",
    labelAr: "الماضي التام",
    gruppe: "zeiten",
    level: "B1",
    kurz_ar: "الماضي اللي بنحكيه في الكلام. haben أو sein + التصريف التاني (Partizip II) في آخر الجملة. sein مع الحركة وتغير الحالة.",
    beispiele: [
      { de: "Ich habe gestern einen Film gesehen.", ar: "أنا شفت فيلم امبارح." },
      { de: "Sie ist nach München gefahren.", ar: "هي سافرت لميونخ." },
    ],
    uebungen: [
      u("perfekt-1", "Ich ___ gestern im Kino gewesen.", ["habe", "bin", "werde"], 1, "مع gewesen (فعل sein) بنستخدم sein: ich bin gewesen."),
      u("perfekt-2", "Er ___ die Rechnung schon bezahlt.", ["hat", "ist", "wird"], 0, "bezahlen مش فعل حركة، فبياخد haben."),
      u("perfekt-3", "Wir ___ letztes Jahr nach Wien gefahren.", ["haben", "sind", "werden"], 1, "fahren حركة من مكان لمكان، فبتاخد sein."),
    ],
  },
  {
    id: "praeteritum",
    labelDe: "Präteritum",
    labelAr: "الماضي البسيط",
    gruppe: "zeiten",
    level: "B1/B2",
    kurz_ar: "ماضي الحكي المكتوب والقصص، وبيستخدم كتير مع الأفعال المساعدة (war, hatte) وفي النصوص الرسمية.",
    beispiele: [
      { de: "Als Kind schwamm ich oft im See.", ar: "وأنا صغير كنت بعوم في البحيرة كتير." },
      { de: "Ich hatte keine Zeit, deshalb rief ich nicht an.", ar: "ما كانش عندي وقت، عشان كده ما اتصلتش." },
    ],
    uebungen: [
      u("praeteritum-1", "Als Kind ___ ich oft im See.", ["schwimme", "schwamm", "geschwommen"], 1, "ماضي schwimmen هو schwamm."),
      u("praeteritum-2", "Wir ___ damals in Kairo.", ["wohnten", "wohnen", "gewohnt"], 0, "الماضي البسيط: wohnten."),
      u("praeteritum-3", "Sie ___ gestern keine Zeit.", ["hat", "hatte", "gehabt"], 1, "haben في الماضي: hatte."),
    ],
  },
  {
    id: "futur1",
    labelDe: "Futur I",
    labelAr: "المستقبل",
    gruppe: "zeiten",
    level: "B1/B2",
    kurz_ar: "werden + المصدر في آخر الجملة للتعبير عن المستقبل أو التوقع أو الوعد.",
    beispiele: [
      { de: "Nächste Woche werden wir umziehen.", ar: "الأسبوع الجاي هننتقل." },
      { de: "Es wird wahrscheinlich morgen regnen.", ar: "غالباً هتمطر بكرة." },
    ],
    uebungen: [
      u("futur1-1", "Nächste Woche ___ wir umziehen.", ["werden", "sind", "haben"], 0, "المستقبل بيتكون من werden + المصدر."),
      u("futur1-2", "Er ___ das sicher schaffen.", ["wird", "werdet", "werden"], 0, "مع er: wird."),
      u("futur1-3", "___ ihr am Freitag kommen?", ["Werdet", "Wirst", "Werden"], 0, "مع ihr: werdet."),
    ],
  },
  {
    id: "plusquamperfekt",
    labelDe: "Plusquamperfekt",
    labelAr: "الماضي الأسبق",
    gruppe: "zeiten",
    level: "B2",
    kurz_ar: "حاجة حصلت قبل حاجة تانية في الماضي. hatte/war + Partizip II، وغالباً مع nachdem.",
    beispiele: [
      { de: "Nachdem er gegessen hatte, ging er schlafen.", ar: "بعد ما خلص أكل، راح ينام." },
      { de: "Sie war schon gegangen, als ich ankam.", ar: "هي كانت مشيت خلاص لما وصلت." },
    ],
    uebungen: [
      u("plusquam-1", "Nachdem er ___, ging er schlafen.", ["essen", "gegessen hatte", "isst"], 1, "الحدث الأقدم بياخد hatte + Partizip II: gegessen hatte."),
      u("plusquam-2", "Der Zug ___ schon abgefahren, als wir ankamen.", ["war", "wird", "hat"], 0, "abfahren حركة، فبتاخد war في الماضي الأسبق."),
      u("plusquam-3", "Ich ___ das Buch vorher gelesen.", ["hatte", "bin", "wird"], 0, "lesen بياخد hatte: ich hatte gelesen."),
    ],
  },
  {
    id: "nominativ",
    labelDe: "Nominativ",
    labelAr: "حالة الفاعل",
    gruppe: "faelle",
    level: "B1",
    kurz_ar: "حالة الفاعل: der/die/das/die. بتيجي كمان بعد sein وwerden (خبر).",
    beispiele: [
      { de: "Der Mann dort ist mein Lehrer.", ar: "الراجل ده مدرسي." },
      { de: "Das ist ein interessantes Buch.", ar: "ده كتاب مشوّق." },
    ],
    uebungen: [
      u("nominativ-1", "___ Mann dort ist mein Lehrer.", ["Der", "Den", "Dem"], 0, "فاعل الجملة، فبنستخدم Der."),
      u("nominativ-2", "___ Frau arbeitet im Krankenhaus.", ["Die", "Der", "Den"], 0, "مؤنث فاعل: Die."),
      u("nominativ-3", "___ Kinder spielen im Garten.", ["Die", "Den", "Dem"], 0, "جمع فاعل: Die."),
    ],
  },
  {
    id: "akkusativ",
    labelDe: "Akkusativ",
    labelAr: "حالة المفعول",
    gruppe: "faelle",
    level: "B1",
    kurz_ar: "المفعول المباشر: den/die/das/die. وبعد حروف الجر für, ohne, gegen, um, durch, entlang.",
    beispiele: [
      { de: "Ich sehe den Hund jeden Tag.", ar: "أنا بشوف الكلب كل يوم." },
      { de: "Das Geschenk ist für dich.", ar: "الهدية دي ليك." },
    ],
    uebungen: [
      u("akkusativ-1", "Ich sehe ___ Hund jeden Tag.", ["der", "den", "dem"], 1, "مفعول مباشر مذكر: den."),
      u("akkusativ-2", "Wir kaufen ___ Tisch.", ["einen", "einem", "einer"], 0, "مفعول مذكر: einen."),
      u("akkusativ-3", "Das ist für ___ Schwester.", ["meine", "meiner", "mein"], 0, "بعد für بنستخدم Akkusativ: meine Schwester."),
    ],
  },
  {
    id: "dativ",
    labelDe: "Dativ",
    labelAr: "حالة المفعول غير المباشر",
    gruppe: "faelle",
    level: "B1",
    kurz_ar: "المفعول غير المباشر: dem/der/dem/den. وبعد حروف جر زي mit, nach, bei, seit, von, zu, aus, gegenüber.",
    beispiele: [
      { de: "Ich helfe der Frau.", ar: "أنا بساعد الست." },
      { de: "Er fährt mit dem Bus.", ar: "هو بيروح بالباص." },
    ],
    uebungen: [
      u("dativ-1", "Ich helfe ___ Frau.", ["die", "der", "den"], 1, "helfen بياخد Dativ: der Frau."),
      u("dativ-2", "Sie spricht mit ___ Lehrer.", ["dem", "den", "der"], 0, "بعد mit: Dativ مذكر = dem."),
      u("dativ-3", "Wir wohnen seit ___ Jahr hier.", ["ein", "einem", "einen"], 1, "بعد seit: Dativ محايد = einem."),
    ],
  },
  {
    id: "genitiv",
    labelDe: "Genitiv",
    labelAr: "حالة الملكية",
    gruppe: "faelle",
    level: "B2",
    kurz_ar: "الملكية: des/der/des/der، وبييجي بعد حروف جر زي wegen, trotz, während, statt.",
    beispiele: [
      { de: "Das Auto des Nachbarn ist neu.", ar: "عربية الجار جديدة." },
      { de: "Wegen des Regens blieben wir zu Hause.", ar: "بسبب المطر قعدنا في البيت." },
    ],
    uebungen: [
      u("genitiv-1", "Das Auto ___ Nachbarn ist neu.", ["der", "des", "dem"], 1, "مذكر في Genitiv: des Nachbarn."),
      u("genitiv-2", "Die Farbe ___ Wand gefällt mir.", ["der", "die", "den"], 0, "مؤنث في Genitiv: der Wand."),
      u("genitiv-3", "Trotz ___ Wetters gingen wir spazieren.", ["des schlechten", "dem schlechten", "der schlechte"], 0, "trotz بياخد Genitiv: des schlechten Wetters."),
    ],
  },
  {
    id: "wechselpraepositionen",
    labelDe: "Wechselpräpositionen",
    labelAr: "حروف الجر المزدوجة",
    gruppe: "praepositionen",
    level: "B1",
    kurz_ar: "تسعة حروف جر بتاخد الحالتين: in, an, auf, über, unter, vor, hinter, neben, zwischen. مع الحركة (Wohin?) بناخد Akkusativ، ومع المكان الثابت (Wo?) بناخد Dativ.",
    beispiele: [
      { de: "Ich hänge das Bild an die Wand.", ar: "أنا بعلّق الصورة على الحيطة (حركة)." },
      { de: "Das Bild hängt an der Wand.", ar: "الصورة معلّقة على الحيطة (مكان)." },
    ],
    uebungen: [
      u("wechsel-1", "Ich hänge das Bild ___ Wand.", ["an die", "an der", "auf dem"], 0, "فيه حركة (Wohin؟) فبناخد Akkusativ: an die Wand."),
      u("wechsel-2", "Die Katze liegt ___ Sofa.", ["auf das", "auf dem", "auf den"], 1, "مكان ثابت (Wo؟) فبناخد Dativ: auf dem Sofa."),
      u("wechsel-3", "Wir gehen ___ Kino.", ["ins", "im", "in der"], 0, "حركة ناحية المكان: ins Kino (in + das)."),
    ],
  },
  {
    id: "dativpraepositionen",
    labelDe: "Präpositionen mit Dativ",
    labelAr: "حروف الجر الثابتة",
    gruppe: "praepositionen",
    level: "B1",
    kurz_ar: "mit, nach, bei, seit, von, zu, aus, gegenüber: دايماً بعدها Dativ، مهما كان المعنى.",
    beispiele: [
      { de: "Seit einem Jahr lerne ich Deutsch.", ar: "من سنة وأنا بتعلم ألماني." },
      { de: "Nach dem Unterricht gehe ich nach Hause.", ar: "بعد الحصة بروح البيت." },
    ],
    uebungen: [
      u("dativprep-1", "Seit ___ Jahr wohne ich hier.", ["ein", "einem", "einen"], 1, "seit + Dativ: einem Jahr."),
      u("dativprep-2", "Nach ___ Arbeit gehe ich ins Fitnessstudio.", ["der", "die", "dem"], 0, "nach + Dativ مؤنث: der Arbeit."),
      u("dativprep-3", "Sie kommt gerade ___ Arzt.", ["vom", "von der", "aus dem"], 0, "من عند الدكتور: vom Arzt (von + dem)."),
    ],
  },
  {
    id: "temporalepraepositionen",
    labelDe: "Temporale Präpositionen",
    labelAr: "حروف الجر الزمنية",
    gruppe: "praepositionen",
    level: "B1",
    kurz_ar: "am + يوم، im + شهر/سنة، um + ساعة، seit + مدة، vor/nach + وقت، bis + نهاية.",
    beispiele: [
      { de: "Am Montag habe ich einen Termin.", ar: "يوم الاثنين عندي ميعاد." },
      { de: "Im Sommer fahren wir ans Meer.", ar: "في الصيف بنروح البحر." },
    ],
    uebungen: [
      u("temporal-1", "___ Montag habe ich einen Termin.", ["Am", "Im", "Um"], 0, "مع أيام الأسبوع: am Montag."),
      u("temporal-2", "Der Kurs beginnt ___ neun Uhr.", ["am", "um", "in"], 1, "مع الساعات: um neun Uhr."),
      u("temporal-3", "___ Winter ist es hier sehr kalt.", ["Im", "Am", "Um"], 0, "مع الفصول: im Winter."),
    ],
  },
  {
    id: "hauptsatz",
    labelDe: "Hauptsatz: Verb Position 2",
    labelAr: "الجملة الرئيسية",
    gruppe: "wortstellung",
    level: "B1",
    kurz_ar: "الفعل دايماً في المكان التاني. لو بدأت بظرف زمن، الفاعل بييجي بعد الفعل.",
    beispiele: [
      { de: "Morgen fahre ich nach Berlin.", ar: "بكرة هروح برلين." },
      { de: "Ich fahre morgen nach Berlin.", ar: "هروح برلين بكرة." },
    ],
    uebungen: [
      u("hauptsatz-1", "Morgen ___ .", ["fahre ich nach Berlin", "ich fahre nach Berlin", "ich nach Berlin fahre"], 0, "لما الظرف يبدأ الجملة، الفعل التاني وبعده الفاعل."),
      u("hauptsatz-2", "Am Abend ___ .", ["sehe ich fern", "ich sehe fern", "ich fern sehe"], 0, "الفعل في المكان التاني: sehe ich fern."),
      u("hauptsatz-3", "Heute ___ .", ["hat er keine Zeit", "er hat keine Zeit", "er keine Zeit hat"], 0, "الفعل التاني: hat er."),
    ],
  },
  {
    id: "nebensatz",
    labelDe: "Nebensatz",
    labelAr: "الجملة الثانوية",
    gruppe: "wortstellung",
    level: "B1",
    kurz_ar: "بعد weil, dass, wenn, obwohl, als الفعل بيروح آخر الجملة.",
    beispiele: [
      { de: "Ich bleibe zu Hause, weil ich krank bin.", ar: "هقعد في البيت عشان أنا عيان." },
      { de: "Sie sagt, dass sie morgen kommt.", ar: "هي بتقول إنها جاية بكرة." },
    ],
    uebungen: [
      u("nebensatz-1", "Ich bleibe zu Hause, weil ich krank ___.", ["bin", "habe", "sein"], 0, "في الجملة الثانوية الفعل آخر حاجة: krank bin."),
      u("nebensatz-2", "Er sagt, dass er keine Zeit ___.", ["hat", "haben", "ist"], 0, "dass + الفعل في الآخر: hat."),
      u("nebensatz-3", "Obwohl es ___, gingen wir spazieren.", ["regnete", "regnen", "geregnet"], 0, "obwohl + الفعل في الآخر: regnete."),
    ],
  },
  {
    id: "tekomolo",
    labelDe: "Satzstellung (TeKaMoLo)",
    labelAr: "ترتيب التفاصيل",
    gruppe: "wortstellung",
    level: "B2",
    kurz_ar: "ترتيب التفاصيل: الزمن (Te)، بعدين السبب (Ka)، بعدين الطريقة (Mo)، بعدين المكان (Lo). ده الترتيب المحايد؛ ممكن تغيّره لو عايز تركّز على حاجة، بس ده الأكثر شيوعاً.",
    beispiele: [
      { de: "Sie fährt jeden Morgen mit dem Bus zur Arbeit.", ar: "هي بتروح الشغل كل صباح بالباص." },
      { de: "Ich gehe heute wegen des Termins schnell ins Büro.", ar: "النهاردة رايح المكتب بسرعة بسبب الميعاد." },
    ],
    uebungen: [
      u("tekomolo-1", "Sie fährt ___ zur Arbeit.", ["jeden Morgen mit dem Bus", "mit dem Bus jeden Morgen", "zur Arbeit jeden Morgen"], 0, "الزمن قبل الطريقة: jeden Morgen mit dem Bus."),
      u("tekomolo-2", "Er kommt ___ .", ["heute mit dem Zug aus Hamburg", "aus Hamburg heute mit dem Zug", "mit dem Zug heute aus Hamburg"], 0, "الترتيب: زمن، طريقة، مكان."),
      u("tekomolo-3", "Wir treffen uns ___ .", ["morgen um acht im Café", "im Café morgen um acht", "um acht morgen im Café"], 0, "زمن ثم مكان: morgen um acht im Café."),
    ],
  },
  {
    id: "modalverben",
    labelDe: "Modalverben",
    labelAr: "الأفعال المساعدة",
    gruppe: "verben",
    level: "B1",
    kurz_ar: "können, müssen, dürfen, sollen, wollen, mögen: الفعل المساعد بيتصرف في المكان التاني والفعل الأصلي مصدر في الآخر.",
    beispiele: [
      { de: "Du musst heute länger arbeiten.", ar: "لازم تشتغل وقت أطول النهاردة." },
      { de: "Ich kann heute nicht kommen.", ar: "مش هقدر أجي النهاردة." },
    ],
    uebungen: [
      u("modal-1", "Du ___ heute länger arbeiten.", ["musst", "müsst", "musstest"], 0, "مع du: musst."),
      u("modal-2", "Ich ___ heute nicht kommen.", ["kann", "kannst", "können"], 0, "مع ich: kann."),
      u("modal-3", "___ Sie mir bitte helfen?", ["Können", "Könnt", "Kann"], 0, "مع Sie الرسمية: Können."),
    ],
  },
  {
    id: "trennbareverben",
    labelDe: "Trennbare Verben",
    labelAr: "الأفعال المنفصلة",
    gruppe: "verben",
    level: "B1",
    kurz_ar: "أفعال زي aufstehen, anrufen, einkaufen: المقطع بينفصل ويروح آخر الجملة في الحاضر والماضي البسيط.",
    beispiele: [
      { de: "Er steht heute früh auf.", ar: "هو بيصحى بدري النهاردة." },
      { de: "Ich rufe dich später an.", ar: "هتصل بيك بعدين." },
    ],
    uebungen: [
      u("trennbar-1", "Er ___ heute früh auf.", ["steht", "aufsteht", "aufstehen"], 0, "aufstehen بينفصل: steht في المكان التاني وauf في الآخر."),
      u("trennbar-2", "Ich ___ dich später an.", ["rufe", "anrufe", "anrief"], 0, "anrufen: rufe في المكان التاني وan في الآخر."),
      u("trennbar-3", "Wir ___ am Samstag ein.", ["kaufen", "einkaufen", "kauften"], 0, "einkaufen: kaufen في المكان التاني وein في الآخر."),
    ],
  },
  {
    id: "passiv",
    labelDe: "Passiv",
    labelAr: "المبني للمجهول",
    gruppe: "verben",
    level: "B2",
    kurz_ar: "werden + Partizip II. بيهمنا الحدث مش اللي عمله. الماضي: wurde + Partizip II.",
    beispiele: [
      { de: "Das Haus wurde 1990 gebaut.", ar: "البيت اتبني سنة ١٩٩٠." },
      { de: "Die Prüfung wird morgen korrigiert.", ar: "الامتحان هيتصحح بكرة." },
    ],
    uebungen: [
      u("passiv-1", "Das Haus ___ 1990 gebaut.", ["wurde", "wird", "hat"], 0, "ماضي مبني للمجهول: wurde gebaut."),
      u("passiv-2", "Die Prüfung ___ morgen korrigiert.", ["wird", "werden", "hat"], 0, "المضارع المبني للمجهول: wird korrigiert."),
      u("passiv-3", "Hier ___ nicht geraucht.", ["wird", "werden", "hat"], 0, "الفاعل مش معروف والفعل مفرد: wird nicht geraucht."),
    ],
  },
  {
    id: "konjunktiv2",
    labelDe: "Konjunktiv II",
    labelAr: "صيغة الشرط",
    gruppe: "verben",
    level: "B2",
    kurz_ar: "للأمنيات والافتراضات والأدب: hätte, wäre, würde + مصدر.",
    beispiele: [
      { de: "Wenn ich Zeit hätte, würde ich mehr lesen.", ar: "لو كان عندي وقت كنت قريت أكتر." },
      { de: "Könnten Sie mir bitte helfen?", ar: "ممكن تساعدني لو سمحت؟" },
    ],
    uebungen: [
      u("konj2-1", "Wenn ich Zeit ___, würde ich mehr lesen.", ["habe", "hätte", "haben"], 1, "شرط غير حقيقي: hätte."),
      u("konj2-2", "Ich ___ gern nach Berlin fahren.", ["würde", "bin", "wurde"], 0, "würde + مصدر."),
      u("konj2-3", "Wenn ich du ___, würde ich das nicht machen.", ["wäre", "bin", "war"], 0, "wäre هي صيغة sein في الشرط."),
    ],
  },
  {
    id: "reflexiveverben",
    labelDe: "Reflexive Verben",
    labelAr: "الأفعال الانعكاسية",
    gruppe: "verben",
    level: "B1",
    kurz_ar: "الفعل محتاج ضمير انعكاسي: mich, dich, sich, uns, euch. أحياناً Akkusativ وأحياناً Dativ.",
    beispiele: [
      { de: "Ich freue mich auf den Urlaub.", ar: "أنا متحمس للإجازة." },
      { de: "Er interessiert sich für Musik.", ar: "هو مهتم بالموسيقى." },
    ],
    uebungen: [
      u("reflexiv-1", "Ich freue ___ auf den Urlaub.", ["mich", "mir", "sich"], 0, "sich freuen بياخد Akkusativ: mich."),
      u("reflexiv-2", "Er interessiert ___ für Musik.", ["sich", "ihm", "ihn"], 0, "الضمير الانعكاسي مع er: sich."),
      u("reflexiv-3", "Wir treffen ___ um acht Uhr.", ["uns", "euch", "sich"], 0, "مع wir: uns."),
    ],
  },
  {
    id: "verbenmitpraeposition",
    labelDe: "Verben mit Präpositionen",
    labelAr: "أفعال بحروف جر",
    gruppe: "verben",
    level: "B2",
    kurz_ar: "أفعال بتيجي بحرف جر ثابت وحالة محددة: warten auf + Akk، sich freuen über + Akk، teilnehmen an + Dat.",
    beispiele: [
      { de: "Ich warte auf den Bus.", ar: "أنا مستني الباص." },
      { de: "Sie nimmt an dem Kurs teil.", ar: "هي بتشارك في الكورس." },
    ],
    uebungen: [
      u("verbprep-1", "Ich freue mich ___ das Wochenende.", ["auf", "für", "von"], 0, "sich freuen auf + Akk (ترقّب حاجة جاية)."),
      u("verbprep-2", "Wir warten ___ den Bus.", ["auf", "für", "an"], 0, "warten auf + Akk."),
      u("verbprep-3", "Er nimmt ___ Wettbewerb teil.", ["am", "im", "an der"], 0, "teilnehmen an + Dativ: am Wettbewerb."),
    ],
  },
  {
    id: "weil-deshalb",
    labelDe: "weil / deshalb",
    labelAr: "السبب والنتيجة",
    gruppe: "konnektoren",
    level: "B1",
    kurz_ar: "weil + فعل في الآخر (سبب)، deshalb + فعل في المكان التاني (نتيجة).",
    beispiele: [
      { de: "Es regnet, deshalb bleibe ich zu Hause.", ar: "بتمطر، عشان كده هقعد في البيت." },
      { de: "Ich bleibe zu Hause, weil es regnet.", ar: "هقعد في البيت عشان بتمطر." },
    ],
    uebungen: [
      u("weil-1", "Es regnet, ___ bleibe ich zu Hause.", ["deshalb", "weil", "obwohl"], 0, "النتيجة بعد الجملة: deshalb + فعل."),
      u("weil-2", "Ich bleibe zu Hause, ___ es regnet.", ["weil", "deshalb", "trotzdem"], 0, "السبب: weil والفعل آخر الجملة."),
      u("weil-3", "Er ist müde, ___ geht er früh ins Bett.", ["deshalb", "weil", "dass"], 0, "النتيجة: deshalb."),
    ],
  },
  {
    id: "obwohl-trotzdem",
    labelDe: "obwohl / trotzdem",
    labelAr: "التناقض",
    gruppe: "konnektoren",
    level: "B1/B2",
    kurz_ar: "obwohl + فعل في الآخر (رغم إن)، trotzdem + فعل في المكان التاني (ومع ذلك).",
    beispiele: [
      { de: "Obwohl es regnet, gehe ich spazieren.", ar: "رغم إنها بتمطر، هتمشى." },
      { de: "Es regnet. Trotzdem gehe ich spazieren.", ar: "بتمطر. ومع ذلك هتمشى." },
    ],
    uebungen: [
      u("obwohl-1", "___ es regnet, gehe ich spazieren.", ["Obwohl", "Trotzdem", "Deshalb"], 0, "obwohl + فعل في الآخر."),
      u("obwohl-2", "Es regnet. ___ gehe ich spazieren.", ["Trotzdem", "Obwohl", "Weil"], 0, "trotzdem + فعل في المكان التاني."),
      u("obwohl-3", "___ ich müde war, habe ich weitergearbeitet.", ["Obwohl", "Trotzdem", "Deshalb"], 0, "obwohl للتناقض مع جملة ثانوية."),
    ],
  },
  {
    id: "umzu-damit",
    labelDe: "um … zu / damit",
    labelAr: "الهدف",
    gruppe: "konnektoren",
    level: "B1/B2",
    kurz_ar: "um … zu + مصدر لما الفاعل واحد، وdamit + جملة ثانوية لما الفاعلين مختلفين.",
    beispiele: [
      { de: "Ich lerne Deutsch, um in Deutschland zu studieren.", ar: "بتعلم ألماني عشان أدرس في ألمانيا." },
      { de: "Ich spreche langsam, damit du mich verstehst.", ar: "بتكلم ببطء عشان تفهمني." },
    ],
    uebungen: [
      u("umzu-1", "Ich lerne Deutsch, ___ in Deutschland zu studieren.", ["um", "damit", "weil"], 0, "الفاعل واحد: um … zu."),
      u("umzu-2", "Ich spreche langsam, ___ du mich verstehst.", ["damit", "um", "um zu"], 0, "فاعلين مختلفين: damit."),
      u("umzu-3", "Sie steht früh auf, ___ pünktlich zu sein.", ["um", "damit", "deshalb"], 0, "الفاعل واحد: um … zu."),
    ],
  },
  {
    id: "relativsatz",
    labelDe: "Relativsatz",
    labelAr: "الجملة الوصفية",
    gruppe: "konnektoren",
    level: "B1/B2",
    kurz_ar: "الجملة الوصفية بتوصف اسم: der/die/das في الحالة المناسبة، والفعل في الآخر.",
    beispiele: [
      { de: "Der Mann, der dort steht, ist mein Onkel.", ar: "الراجل اللي واقف هناك عمي." },
      { de: "Das Buch, das ich lese, ist spannend.", ar: "الكتاب اللي بقراه مشوّق." },
    ],
    uebungen: [
      u("relativ-1", "Der Mann, ___ dort steht, ist mein Onkel.", ["der", "den", "dem"], 0, "فاعل الجملة الوصفية: der."),
      u("relativ-2", "Das Buch, ___ ich lese, ist spannend.", ["das", "dem", "den"], 0, "مفعول محايد: das."),
      u("relativ-3", "Die Frau, ___ ich geholfen habe, ist meine Nachbarin.", ["der", "die", "den"], 0, "helfen + Dativ، مؤنث: der."),
    ],
  },
  {
    id: "wenn-als",
    labelDe: "wenn / als",
    labelAr: "لو / لما",
    gruppe: "konnektoren",
    level: "B1/B2",
    kurz_ar: "als لحاجة حصلت مرة واحدة في الماضي، wenn للتكرار أو المستقبل أو الشرط.",
    beispiele: [
      { de: "Als ich klein war, wohnten wir in Kairo.", ar: "لما كنت صغير كنا ساكنين في القاهرة." },
      { de: "Wenn es regnet, bleibe ich zu Hause.", ar: "لو بتمطر بقعد في البيت." },
    ],
    uebungen: [
      u("wennals-1", "___ ich gestern ankam, war niemand da.", ["Als", "Wenn", "Wann"], 0, "حاجة واحدة حصلت مرة في الماضي: als."),
      u("wennals-2", "___ es morgen regnet, bleiben wir zu Hause.", ["Wenn", "Als", "Wann"], 0, "شرط في المستقبل: wenn."),
      u("wennals-3", "Jedes Mal, ___ ich ihn sehe, lacht er.", ["wenn", "als", "wann"], 0, "تكرار: wenn."),
    ],
  },
  {
    id: "adjektivdeklination",
    labelDe: "Adjektivdeklination",
    labelAr: "تصريف الصفة",
    gruppe: "faelle",
    level: "B1",
    kurz_ar: "الصفة اللي بتيجي قبل الاسم بتاخد نهاية حسب الحالة والجنس والأداة اللي قبلها (der/die/das أو ein/eine أو من غير أداة).",
    beispiele: [
      { de: "Ich trinke jeden Morgen einen heißen Kaffee.", ar: "بشرب قهوة سخنة كل صباح." },
      { de: "Die neue Wohnung hat einen großen Balkon.", ar: "الشقة الجديدة عندها بلكونة كبيرة." },
    ],
    uebungen: [
      u("adjektivdeklination-1", "Ich suche ein ___ Zimmer.", ["großes", "große", "großen"], 0, "مع ein والاسم محايد (Zimmer) في Akkusativ الصفة بتاخد -es: ein großes Zimmer."),
      u("adjektivdeklination-2", "Wir wohnen in einer ___ Wohnung.", ["neue", "neuen", "neuer"], 1, "بعد einer في Dativ الصفة بتاخد -en: einer neuen Wohnung."),
      u("adjektivdeklination-3", "Der ___ Mann wartet vor der Tür.", ["freundliche", "freundlichen", "freundlicher"], 0, "بعد der في Nominativ مذكر الصفة بتاخد -e: der freundliche Mann."),
    ],
  },
  {
    id: "nomenverb",
    labelDe: "Nomen-Verb-Verbindungen",
    labelAr: "الأسماء مع الأفعال الثابتة",
    gruppe: "verben",
    level: "B2",
    kurz_ar: "تعبيرات ثابتة فيها اسم + فعل، زي eine Entscheidung treffen. الفعل بيتحدد بالاسم، وأي فعل تاني يبقى غلط.",
    beispiele: [
      { de: "Wir müssen heute eine wichtige Entscheidung treffen.", ar: "لازم ناخد قرار مهم النهارده." },
      { de: "Bitte nehmen Sie Rücksicht auf die Nachbarn.", ar: "لو سمحت راعي الجيران." },
    ],
    uebungen: [
      u("nomenverb-1", "Bitte ___ Sie Rücksicht auf die Nachbarn.", ["nehmen", "machen", "geben"], 0, "التعبير الثابت: Rücksicht nehmen auf + Akkusativ."),
      u("nomenverb-2", "Der Chef hat eine klare ___ getroffen.", ["Entscheidung", "Lösung", "Frage"], 0, "التعبير الثابت: eine Entscheidung treffen."),
      u("nomenverb-3", "Er ___ große Angst vor dem Flug.", ["hat", "macht", "nimmt"], 0, "التعبير الثابت: Angst haben vor + Dativ."),
    ],
  },
  {
    id: "infinitivkonstruktionen",
    labelDe: "Infinitivsätze",
    labelAr: "تركيبات المصدر",
    gruppe: "verben",
    level: "B2",
    kurz_ar: "zu + المصدر، وum ... zu للهدف، وohne ... zu، وstatt ... zu. بتبقى أقصر من جملة dass أو damit.",
    beispiele: [
      { de: "Ich habe keine Lust, heute auszugehen.", ar: "ماليش مزاج أخرج النهارده." },
      { de: "Sie geht früh ins Bett, um morgen fit zu sein.", ar: "هي بتنام بدري عشان تبقى كويسة بكرة." },
    ],
    uebungen: [
      u("infinitivkonstruktionen-1", "Ich habe vergessen, die Rechnung ___ bezahlen.", ["zu", "um", "dass"], 0, "بعد vergessen بنستخدم zu + المصدر: zu bezahlen."),
      u("infinitivkonstruktionen-2", "Er lernt jeden Tag, ___ die Prüfung zu bestehen.", ["um", "ohne", "statt"], 0, "الهدف: um ... zu + المصدر."),
      u("infinitivkonstruktionen-3", "Sie ging weg, ___ sich zu verabschieden.", ["ohne", "um", "damit"], 0, "من غير ما تسلم: ohne ... zu + المصدر."),
    ],
  },
  {
    id: "zweiteilige-konnektoren",
    labelDe: "Zweiteilige Konnektoren",
    labelAr: "الروابط الثنائية",
    gruppe: "konnektoren",
    level: "B2",
    kurz_ar: "روابط بتيجي على جزئين: entweder ... oder، weder ... noch، sowohl ... als auch، je ... desto.",
    beispiele: [
      { de: "Entweder wir fahren mit dem Zug oder wir bleiben zu Hause.", ar: "يا إما نسافر بالقطر يا إما نقعد في البيت." },
      { de: "Je mehr ich übe, desto sicherer werde ich.", ar: "كل ما أتمرن أكتر، أبقى واثق أكتر." },
    ],
    uebungen: [
      u("zweiteilige-konnektoren-1", "Die Wohnung ist ___ hell ___ ruhig.", ["sowohl ... als auch", "weder ... noch", "entweder ... oder"], 0, "إضافة صفتين إيجابيتين: sowohl ... als auch."),
      u("zweiteilige-konnektoren-2", "Ich habe ___ Zeit ___ Geld für einen Urlaub.", ["weder ... noch", "sowohl ... als auch", "je ... desto"], 0, "نفي الاتنين: weder ... noch."),
      u("zweiteilige-konnektoren-3", "___ länger wir warten, ___ teurer wird es.", ["Je ... desto", "Entweder ... oder", "Nicht nur ... sondern auch"], 0, "زيادة مقابل زيادة: je ... desto."),
    ],
  },
  {
    id: "imperativ",
    labelDe: "Imperativ",
    labelAr: "صيغة الأمر",
    gruppe: "verben",
    level: "B1",
    kurz_ar: "الأمر: مع du بتشيل -st، ومع ihr بتشيل -t، ومع Sie بتحط الفعل قبل Sie. فيه أفعال بتغير الحرف زي sprechen → Sprich.",
    beispiele: [
      { de: "Mach bitte das Fenster zu!", ar: "اقفل الشباك لو سمحت!" },
      { de: "Kommen Sie bitte pünktlich!", ar: "لو سمحت تعالى في الميعاد بالظبط!" },
    ],
    uebungen: [
      u("imperativ-1", "___ bitte langsamer!", ["Sprich", "Sprichst", "Sprechen"], 0, "أمر لـ du من sprechen: Sprich! الحرف e بيتحول i."),
      u("imperativ-2", "___ Sie bitte Platz!", ["Nehmen", "Nimm", "Nimmt"], 0, "أمر رسمي بـ Sie: Nehmen Sie Platz!"),
      u("imperativ-3", "___ mir bitte, wo der Bahnhof ist!", ["Sag", "Sagst", "Sagen"], 0, "أمر لـ du: Sag mir bitte ..."),
    ],
  },
  {
    id: "konjunktiv1",
    labelDe: "Konjunktiv I",
    labelAr: "الكلام غير المباشر",
    gruppe: "verben",
    level: "B2",
    kurz_ar: "بنستخدمه في نقل كلام حد تاني من غير ما نأكد إنه صح، خصوصًا في الأخبار: er sagt, er sei krank.",
    beispiele: [
      { de: "Der Minister erklärte, die Lage sei schwierig.", ar: "الوزير قال إن الوضع صعب." },
      { de: "Sie sagt, sie habe keine Zeit.", ar: "هي بتقول إن ماعهاش وقت." },
    ],
    uebungen: [
      u("konjunktiv1-1", "Er sagt, er ___ krank.", ["sei", "ist", "wäre"], 0, "نقل الكلام: sein مع er في Konjunktiv I = sei."),
      u("konjunktiv1-2", "Die Firma teilt mit, sie ___ die Preise erhöhen.", ["werde", "wird", "würde"], 0, "نقل كلام عن المستقبل: werden مع sie = werde."),
      u("konjunktiv1-3", "Sie erklärte, sie ___ keine Schuld.", ["habe", "hat", "hätte"], 0, "haben مع sie في Konjunktiv I = habe."),
    ],
  },
  {
    id: "komparativ-superlativ",
    labelDe: "Komparativ und Superlativ",
    labelAr: "المقارنة والتفضيل",
    gruppe: "faelle",
    level: "B1",
    kurz_ar: "المقارنة: -er + als. التفضيل: am -sten أو der/die/das -ste. وفيه صفات شاذة زي gut → besser → am besten.",
    beispiele: [
      { de: "Der Zug ist schneller als der Bus.", ar: "القطر أسرع من الأتوبيس." },
      { de: "Das ist das beste Restaurant in der Stadt.", ar: "ده أحسن مطعم في المدينة." },
    ],
    uebungen: [
      u("komparativ-superlativ-1", "Mein Bruder ist ___ als ich.", ["älter", "alt", "am ältesten"], 0, "مقارنة بين اتنين: älter + als."),
      u("komparativ-superlativ-2", "Das ist der ___ Film, den ich kenne.", ["beste", "besser", "gut"], 0, "تفضيل مع der: der beste Film."),
      u("komparativ-superlativ-3", "Sie spricht ___ als ihr Kollege.", ["deutlicher", "deutlich", "am deutlichsten"], 0, "مقارنة: deutlicher + als."),
    ],
  },
  {
    id: "ndeklination",
    labelDe: "N-Deklination",
    labelAr: "الأسماء اللي بتاخد -n",
    gruppe: "faelle",
    level: "B2",
    kurz_ar: "أسماء مذكر معينة زي der Kollege وder Patient وder Junge بتاخد -n أو -en في كل الحالات ما عدا Nominativ المفرد.",
    beispiele: [
      { de: "Ich habe den Kollegen gestern getroffen.", ar: "قابلت الزميل امبارح." },
      { de: "Der Arzt hilft dem Patienten sofort.", ar: "الدكتور بيساعد المريض على طول." },
    ],
    uebungen: [
      u("ndeklination-1", "Ich frage den ___ nach dem Weg.", ["Kollegen", "Kollege", "Kollegs"], 0, "Kollege بياخد -n في Akkusativ: den Kollegen."),
      u("ndeklination-2", "Die Ärztin untersucht den ___.", ["Patienten", "Patient", "Patients"], 0, "Patient بياخد -en في Akkusativ."),
      u("ndeklination-3", "Ich helfe dem ___ beim Umzug.", ["Jungen", "Junge", "Jungs"], 0, "Junge بياخد -n في Dativ: dem Jungen."),
    ],
  },
  {
    id: "modal-subjektiv",
    labelDe: "Subjektive Modalverben",
    labelAr: "أفعال الافتراض",
    gruppe: "verben",
    level: "B2",
    kurz_ar: "müssen وkönnen وdürfen وsollen + مصدر بتعبر عن افتراض مش قدرة: Er muss krank sein = غالبًا عيان.",
    beispiele: [
      { de: "Er muss den Zug verpasst haben.", ar: "غالبًا القطر فاته." },
      { de: "Sie könnte im Stau stehen.", ar: "ممكن تكون في الزحمة." },
    ],
    uebungen: [
      u("modal-subjektiv-1", "Das Licht ist an, er ___ zu Hause sein.", ["muss", "kann", "darf"], 0, "افتراض قوي: muss."),
      u("modal-subjektiv-2", "Sie ist noch nicht da, sie ___ den Bus verpasst haben.", ["könnte", "müsste", "dürfte"], 0, "افتراض ضعيف: könnte."),
      u("modal-subjektiv-3", "Das ___ ja sein, aber ich glaube es nicht.", ["kann", "muss", "soll"], 0, "احتمال: das kann sein."),
    ],
  },
  {
    id: "partizipialattribut",
    labelDe: "Partizipialattribute",
    labelAr: "الصفة الجاية من الفعل",
    gruppe: "faelle",
    level: "B2",
    kurz_ar: "بنحوّل الجملة النسبية لصفة قبل الاسم: die Frau, die dort arbeitet → die dort arbeitende Frau.",
    beispiele: [
      { de: "Die dort arbeitende Frau ist meine Nachbarin.", ar: "الست اللي بتشتغل هناك دي جارتي." },
      { de: "Das gestern gekaufte Auto ist rot.", ar: "العربية اللي اتشرت امبارح حمرا." },
    ],
    uebungen: [
      u("partizipialattribut-1", "Die ___ Bücher liegen auf dem Tisch.", ["gekauften", "kaufenden", "gekauft"], 0, "Partizip II كصفة قبل الاسم في الجمع: die gekauften Bücher."),
      u("partizipialattribut-2", "Der laut ___ Nachbar beschwert sich oft.", ["sprechende", "gesprochene", "sprechen"], 0, "Partizip I (حاضر): der laut sprechende Nachbar."),
      u("partizipialattribut-3", "Das ___ Problem ist noch nicht gelöst.", ["diskutierte", "diskutierende", "diskutieren"], 0, "Partizip II كصفة: das diskutierte Problem."),
    ],
  },
  {
    id: "lassen",
    labelDe: "lassen-Konstruktionen",
    labelAr: "تركيبات lassen",
    gruppe: "verben",
    level: "B2",
    kurz_ar: "lassen + مصدر = تخلي حد يعمل حاجة أو تسمح بيها. وlässt sich = ممكن يتعمل.",
    beispiele: [
      { de: "Ich lasse mein Auto reparieren.", ar: "هودي عربيتي تتصلح." },
      { de: "Das Problem lässt sich leicht lösen.", ar: "المشكلة دي سهل تتحل." },
    ],
    uebungen: [
      u("lassen-1", "Ich ___ meine Haare schneiden.", ["lasse", "lässt", "lassen"], 0, "مع ich: lasse + مصدر."),
      u("lassen-2", "Das Fenster ___ sich nicht öffnen.", ["lässt", "lasst", "lassen"], 0, "lässt sich = ممكن يتفتح، وهنا بالنفي مش بيتفتح."),
      u("lassen-3", "Wir ___ die Kinder heute länger spielen.", ["lassen", "lässt", "lasst"], 0, "مع wir: lassen."),
    ],
  },
  {
    id: "pronomen",
    labelDe: "Pronomen",
    labelAr: "الضمائر",
    gruppe: "faelle",
    level: "B1",
    kurz_ar: "ضمائر الفاعل والمفعول والملكية: ich/mich/mir/mein. ضمير الملكية بياخد نهاية حسب الاسم اللي بعده.",
    beispiele: [
      { de: "Mein Bruder hat mir sein Fahrrad geliehen.", ar: "أخويا سلفني عجلته." },
      { de: "Ich kenne ihn seit der Schule.", ar: "أنا أعرفه من أيام المدرسة." },
    ],
    uebungen: [
      u("pronomen-1", "Ich habe ___ gestern im Kino gesehen.", ["ihn", "er", "ihm"], 0, "مفعول مباشر مذكر: ihn."),
      u("pronomen-2", "Kannst du ___ bitte helfen?", ["mir", "mich", "ich"], 0, "helfen بياخد Dativ: mir."),
      u("pronomen-3", "Das ist ___ Schwester.", ["meine", "mein", "meinen"], 0, "Schwester مؤنث، فملكية المؤنث meine."),
    ],
  },
  {
    id: "futur2",
    labelDe: "Futur II",
    labelAr: "المستقبل التام",
    gruppe: "zeiten",
    level: "B2",
    kurz_ar: "werden + Partizip II + haben/sein: لحاجة هتكون خلصت قبل وقت في المستقبل، أو افتراض إنها خلصت خلاص.",
    beispiele: [
      { de: "Bis Freitag werde ich die Arbeit beendet haben.", ar: "لحد الجمعة هكون خلصت الشغل." },
      { de: "Er wird den Zug wohl verpasst haben.", ar: "غالبًا القطر فاته." },
    ],
    uebungen: [
      u("futur2-1", "Bis morgen ___ ich das Buch gelesen haben.", ["werde", "habe", "bin"], 0, "Futur II: werden + Partizip II + haben."),
      u("futur2-2", "Sie ___ die Prüfung bis Juni bestanden haben.", ["wird", "ist", "hat"], 0, "مع sie: wird."),
      u("futur2-3", "Wir ___ bis dahin alles vorbereitet haben.", ["werden", "haben", "sind"], 0, "مع wir: werden."),
    ],
  },
  {
    id: "passiv-ersatz",
    labelDe: "Passiv-Ersatzformen",
    labelAr: "بدائل المبني للمجهول",
    gruppe: "verben",
    level: "B2",
    kurz_ar: "بدل werden + Partizip II ممكن نستخدم sein + zu، أو sich lassen، أو صفة بـ-bar: das ist machbar.",
    beispiele: [
      { de: "Die Aufgabe ist bis morgen zu erledigen.", ar: "المهمة لازم تخلص بكرة." },
      { de: "Der Text ist gut lesbar.", ar: "النص مقروء كويس." },
    ],
    uebungen: [
      u("passiv-ersatz-1", "Das Formular ist bis Freitag ___.", ["auszufüllen", "ausfüllen", "ausgefüllt"], 0, "sein + zu + مصدر = لازم يتعمل."),
      u("passiv-ersatz-2", "Diese Aufgabe ___ sich leicht erklären.", ["lässt", "lasst", "lassen"], 0, "lässt sich = ممكن."),
      u("passiv-ersatz-3", "Der Text ist gut ___.", ["lesbar", "gelesen", "lesen"], 0, "-bar صفة معناها ممكن يتعمل."),
    ],
  },
  {
    id: "temporale-konjunktionen",
    labelDe: "Temporale Konjunktionen",
    labelAr: "روابط الزمن",
    gruppe: "konnektoren",
    level: "B1/B2",
    kurz_ar: "bevor وnachdem وseitdem وsobald وsolange وbis وwährend وehe. كل واحدة بتحدد ترتيب الحدثين.",
    beispiele: [
      { de: "Nachdem ich gegessen hatte, ging ich spazieren.", ar: "بعد ما أكلت، خرجت أتمشى." },
      { de: "Während sie kocht, deckt er den Tisch.", ar: "وهي بتطبخ، هو بيجهز السفرة." },
    ],
    uebungen: [
      u("temporale-konjunktionen-1", "___ ich gegessen habe, gehe ich spazieren.", ["Nachdem", "Bevor", "Bis"], 0, "حدث قبل التاني: nachdem."),
      u("temporale-konjunktionen-2", "___ sie kocht, deckt er den Tisch.", ["Während", "Nachdem", "Seitdem"], 0, "حدثين في نفس الوقت: während."),
      u("temporale-konjunktionen-3", "Warte hier, ___ ich zurückkomme.", ["bis", "bevor", "seitdem"], 0, "لحد ما أرجع: bis."),
    ],
  },
  {
    id: "konjunktionaladverbien",
    labelDe: "Konjunktionaladverbien",
    labelAr: "ظروف الربط",
    gruppe: "konnektoren",
    level: "B1",
    kurz_ar: "ظروف زي deshalb وtrotzdem وdanach وsonst وaußerdem. بتيجي في أول الجملة وبعدها الفعل على طول.",
    beispiele: [
      { de: "Es regnet, deshalb bleiben wir zu Hause.", ar: "الدنيا بتمطر، عشان كده هنقعد في البيت." },
      { de: "Danach gehen wir noch etwas trinken.", ar: "بعد كده هنخرج نشرب حاجة." },
    ],
    uebungen: [
      u("konjunktionaladverbien-1", "Es regnet, ___ bleiben wir zu Hause.", ["deshalb", "weil", "obwohl"], 0, "نتيجة: deshalb وبعدها الفعل في المركز التاني."),
      u("konjunktionaladverbien-2", "Er war müde, ___ ging er noch ins Training.", ["trotzdem", "deshalb", "weil"], 0, "تناقض: trotzdem."),
      u("konjunktionaladverbien-3", "Beeil dich, ___ verpassen wir den Zug.", ["sonst", "deshalb", "danach"], 0, "تحذير: sonst = وإلا."),
    ],
  },
  {
    id: "weitere-konnektoren",
    labelDe: "Weitere Konnektoren (B2)",
    labelAr: "روابط إضافية B2",
    gruppe: "konnektoren",
    level: "B2",
    kurz_ar: "روابط B2 زي sodass وindem وdadurch dass وzumal وwobei وsofern وals ob. كل واحدة ليها معنى دقيق.",
    beispiele: [
      { de: "Er spricht leise, sodass man ihn kaum versteht.", ar: "هو بيتكلم واطي لدرجة إنك بالعافية تسمعه." },
      { de: "Sie lernt Deutsch, indem sie jeden Tag Podcasts hört.", ar: "هي بتتعلم ألماني بأنها بتسمع بودكاست كل يوم." },
    ],
    uebungen: [
      u("weitere-konnektoren-1", "Er sprach leise, ___ man ihn kaum verstand.", ["sodass", "damit", "obwohl"], 0, "نتيجة: sodass."),
      u("weitere-konnektoren-2", "Sie lernt Deutsch, ___ sie Podcasts hört.", ["indem", "sodass", "damit"], 0, "الطريقة: indem."),
      u("weitere-konnektoren-3", "Das ist richtig, ___ ich es anders sehe.", ["wobei", "damit", "sodass"], 0, "تعليق مضاد بسيط: wobei."),
    ],
  },
];

// The drills were written with the right form first, so the answer positions are
// spread here: tapping the first option must not be a winning strategy.
// The generated bank (pruffit-bank-2000.json) adds drills to every node it knows,
// keyed by the rule id. They join the same spread so tapping the first option
// never wins.
const BANK_BY_REGEL: Record<string, GrammatikUebung[]> = {};
for (const frage of [...BANK_GRAMMATIK, ...BANK2_GRAMMATIK, ...BANK3_GRAMMATIK, ...BANK4_GRAMMATIK, ...BANK5_GRAMMATIK, ...BANK6_GRAMMATIK]) {
  const uebung: GrammatikUebung = {
    id: frage.id,
    frage: frage.frage,
    options: frage.options,
    correctIndex: frage.correctIndex,
    erklaerung_ar: frage.erklaerung_ar,
  };
  (BANK_BY_REGEL[frage.regel] ??= []).push(uebung);
}

export const KNOTEN: GrammatikKnoten[] = RAW_KNOTEN.map((knoten) => ({
  ...knoten,
  uebungen: knoten.uebungen
    ? spreadOptions([...knoten.uebungen, ...(EXTRA_UEBUNGEN[knoten.id] ?? []), ...(BANK_BY_REGEL[knoten.id] ?? [])])
    : knoten.uebungen,
}));

