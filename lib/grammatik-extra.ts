// Two more drills for every node of the grammar map. The first three drills of a
// node teach the rule; these check that it holds in a second, less familiar
// sentence. Ids are new, so progress on the old drills stays intact.
import type { GrammatikUebung } from "./grammatik";

const d = (
  id: string,
  frage: string,
  options: string[],
  correctIndex: number,
  erklaerung_ar: string,
): GrammatikUebung => ({ id, frage, options, correctIndex, erklaerung_ar });

export const EXTRA_UEBUNGEN: Record<string, GrammatikUebung[]> = {
  praesens: [
    d("praesens-x1", "Er ___ jeden Morgen um sechs Uhr auf.", ["steht", "stehe", "stehen"], 0, "الفاعل er، فالفعل بياخد -t: steht … auf."),
    d("praesens-x2", "Ihr ___ seit drei Jahren in Berlin.", ["wohnt", "wohnen", "wohne"], 0, "مع ihr الفعل بياخد -t: ihr wohnt."),
  ],
  perfekt: [
    d("perfekt-x1", "Ich ___ gestern einen langen Film gesehen.", ["habe", "bin", "hat"], 0, "sehen بياخد haben، ومعه Ich: habe."),
    d("perfekt-x2", "Wir ___ letztes Jahr nach Wien gefahren.", ["sind", "haben", "seid"], 0, "fahren فعل حركة، فبياخد sein: wir sind … gefahren."),
  ],
  praeteritum: [
    d("praeteritum-x1", "Früher ___ ich in einem kleinen Dorf.", ["wohnte", "wohne", "gewohnt"], 0, "الماضي البسيط من wohnen: wohnte."),
    d("praeteritum-x2", "Er ___ keine Zeit und sagte den Termin ab.", ["hatte", "hat", "hat gehabt"], 0, "haben في الماضي: hatte، وده اللي بيستخدم معها هنا."),
  ],
  futur1: [
    d("futur1-x1", "Nächste Woche ___ wir nach Hamburg fahren.", ["werden", "sind", "haben"], 0, "المستقبل: werden + المصدر في الآخر."),
    d("futur1-x2", "Ich ___ dir morgen dabei helfen.", ["werde", "bin", "habe"], 0, "مع ich: werde + helfen."),
  ],
  plusquamperfekt: [
    d("plusquam-x1", "Als ich am Bahnhof ankam, ___ der Zug schon abgefahren.", ["war", "hatte", "ist"], 0, "abfahren فعل حركة، فالماضي التام بيبقى war … abgefahren."),
    d("plusquam-x2", "Sie ___ den Brief geschrieben, bevor sie anrief.", ["hatte", "war", "hat"], 0, "schreiben بياخد haben: sie hatte … geschrieben."),
  ],
  nominativ: [
    d("nominativ-x1", "___ Mann dort an der Tür ist mein Nachbar.", ["Der", "Den", "Dem"], 0, "فاعل الجملة → Nominativ: der Mann."),
    d("nominativ-x2", "Das ist ___ neue Kollegin aus Wien.", ["die", "der", "den"], 0, "خبر بعد sein → Nominativ، ومؤنث: die."),
  ],
  akkusativ: [
    d("akkusativ-x1", "Ich sehe ___ Hund meiner Nachbarin jeden Tag.", ["den", "dem", "der"], 0, "مفعول مباشر مذكر → den Hund."),
    d("akkusativ-x2", "Hast du ___ Schlüssel mitgebracht?", ["den", "dem", "der"], 0, "der Schlüssel في حالة المفعول بيبقى den."),
  ],
  dativ: [
    d("dativ-x1", "Ich helfe ___ Nachbarn oft beim Einkaufen.", ["dem", "den", "der"], 0, "helfen + Dativ، ومفرد مذكر: dem Nachbarn."),
    d("dativ-x2", "Wir danken ___ Lehrerin für den Kurs.", ["der", "die", "den"], 0, "danken + Dativ، ومؤنث: der Lehrerin."),
  ],
  genitiv: [
    d("genitiv-x1", "Das ist das Auto ___ neuen Chefs.", ["des", "dem", "den"], 0, "الملكية → Genitiv: des Chefs."),
    d("genitiv-x2", "Wegen ___ starken Regens bleiben wir zu Hause.", ["des", "dem", "den"], 0, "wegen + Genitiv: wegen des Regens."),
  ],
  wechselpraepositionen: [
    d("wechsel-x1", "Ich hänge das Bild ___ Wand.", ["an die", "an der", "auf der"], 0, "فيه حركة ناحية هدف (Wohin?) → Akkusativ: an die Wand."),
    d("wechsel-x2", "Das Buch liegt ___ Tisch.", ["auf dem", "auf den", "auf die"], 0, "مكان ثابت (Wo?) → Dativ: auf dem Tisch."),
  ],
  dativpraepositionen: [
    d("dativpraep-x1", "Seit ___ Jahr wohne ich in dieser Straße.", ["einem", "einen", "ein"], 0, "seit + Dativ: seit einem Jahr."),
    d("dativpraep-x2", "Sie kommt gerade ___ Arbeit.", ["von der", "von die", "aus der"], 0, "من الشغل بمعنى رجوع من مكان: von der Arbeit."),
  ],
  temporalepraepositionen: [
    d("temporal-x1", "___ Montag habe ich einen Termin beim Arzt.", ["Am", "Im", "Um"], 0, "الأيام بتاخد am: am Montag."),
    d("temporal-x2", "Der Kurs beginnt ___ 18 Uhr.", ["um", "am", "in"], 0, "الساعة بتاخد um: um 18 Uhr."),
  ],
  hauptsatz: [
    d("hauptsatz-x1", "___ gehe ich heute ins Kino.", ["Heute", "Heute ich", "Ich heute"], 0, "لو بدأت بالزمن، الفعل بييجي تاني: Heute gehe ich."),
    d("hauptsatz-x2", "Morgen ___ wir sehr früh aufstehen.", ["müssen", "müssen wir", "wir müssen"], 0, "بعد Morgen الفعل في المكان التاني: Morgen müssen wir."),
  ],
  nebensatz: [
    d("nebensatz-x1", "Ich weiß, dass er morgen später ___.", ["kommt", "kommen", "komme"], 0, "في الجملة التابعة الفعل بيروح الآخر ومبيتغيرش ترتيبه: dass er … kommt."),
    d("nebensatz-x2", "Weil es stark regnet, ___ wir heute zu Hause.", ["bleiben", "bleiben wir", "wir bleiben"], 0, "الجملة التابعة جت الأول، فالفعل بعد الفاصلة بييجي مباشرة: bleiben wir."),
  ],
  tekomolo: [
    d("tekomolo-x1", "Ich fahre morgen ___ nach Berlin.", ["mit dem Zug", "mit dem Zug morgen", "morgen mit dem Zug nach"], 0, "الترتيب المحايد: زمان، طريقة، مكان: morgen mit dem Zug nach Berlin."),
    d("tekomolo-x2", "Sie geht ___ in die Bibliothek.", ["jeden Abend", "geht jeden Abend", "in jeden Abend"], 0, "الزمن بييجي بعد الفعل: Sie geht jeden Abend …"),
  ],
  modalverben: [
    d("modal-x1", "Du ___ heute länger arbeiten.", ["musst", "musst du", "müsst"], 0, "مع du: musst، والفعل الأصلي في الآخر."),
    d("modal-x2", "___ ich hier rauchen?", ["Darf", "Darf ich", "Dürfen"], 0, "سؤال بـ du/ich: الفعل الأول: Darf ich …?"),
  ],
  trennbareverben: [
    d("trennbar-x1", "Er ___ den Fernseher ___.", ["macht … an", "anmacht … -", "macht an … -"], 0, "الفعل المنفصل: macht … an، والجزء التاني في آخر الجملة."),
    d("trennbar-x2", "Wann ___ der Zug aus Köln ___?", ["kommt … an", "ankommt … -", "kommt an … -"], 0, "ankommen منفصل: kommt … an."),
  ],
  passiv: [
    d("passiv-x1", "Das Haus ___ 1998 gebaut.", ["wurde", "wird", "war"], 0, "المبني للمجهول في الماضي: wurde … gebaut."),
    d("passiv-x2", "Die Briefe ___ morgen verschickt.", ["werden", "wurden", "sind"], 0, "المستقبل/الحاضر: werden … verschickt."),
  ],
  konjunktiv2: [
    d("konj2-x1", "Wenn ich mehr Zeit ___, würde ich jeden Tag lesen.", ["hätte", "habe", "hatte"], 0, "شرط غير حقيقي → Konjunktiv II: hätte."),
    d("konj2-x2", "___ Sie mir bitte kurz helfen?", ["Könnten", "Können", "Konnten"], 0, "طلب مؤدب → Könnten Sie …?"),
  ],
  reflexiveverben: [
    d("reflexiv-x1", "Ich ___ mich jeden Morgen kalt.", ["wasche", "mich wasche", "waschen"], 0, "الفعل بيتصرف مع ich: wasche، والضمير mich موجود في الجملة."),
    d("reflexiv-x2", "Wir treffen ___ um acht Uhr am Eingang.", ["uns", "sich", "mich"], 0, "مع wir الضمير الانعكاسي: uns."),
  ],
  verbenmitpraeposition: [
    d("verbpraep-x1", "Ich freue mich ___ das Wochenende.", ["auf", "für", "über"], 0, "sich freuen auf + Akkusativ لحاجة جاية في المستقبل."),
    d("verbpraep-x2", "Sie interessiert sich ___ Musik und Filme.", ["für", "an", "auf"], 0, "sich interessieren für + Akkusativ."),
  ],
  "weil-deshalb": [
    d("weildeshalb-x1", "Ich komme später, ___ ich noch arbeiten muss.", ["weil", "deshalb", "damit"], 0, "السبب بييجي بـ weil، والفعل في الآخر."),
    d("weildeshalb-x2", "Es regnet stark, ___ bleiben wir heute zu Hause.", ["deshalb", "weil", "obwohl"], 0, "النتيجة بعد الفاصلة: deshalb، وبعدها الفعل."),
  ],
  "obwohl-trotzdem": [
    d("obwohltrotz-x1", "___ es kalt war, sind wir schwimmen gegangen.", ["Obwohl", "Trotzdem", "Weil"], 0, "التناقض في جملة تابعة: Obwohl es kalt war."),
    d("obwohltrotz-x2", "Ich war sehr müde. ___ habe ich weitergearbeitet.", ["Trotzdem", "Obwohl", "Deshalb"], 0, "النتيجة عكس المتوقع في جملة رئيسية: Trotzdem."),
  ],
  "umzu-damit": [
    d("umzu-x1", "Ich lerne Deutsch, ___ in Deutschland zu arbeiten.", ["um", "damit", "weil"], 0, "نفس الفاعل → um … zu + المصدر."),
    d("umzu-x2", "Ich spreche langsam, ___ du mich besser verstehst.", ["damit", "um", "dass"], 0, "الفاعل مختلف → damit + جملة تابعة."),
  ],
  relativsatz: [
    d("relativ-x1", "Der Kollege, ___ ich gestern getroffen habe, kommt aus Wien.", ["den", "der", "dem"], 0, "مفعول مباشر في الجملة الوصفية → den."),
    d("relativ-x2", "Das ist die Firma, ___ ich seit zwei Jahren arbeite.", ["bei der", "bei die", "bei dem"], 0, "arbeiten bei + Dativ، ومؤنث: bei der."),
  ],
  "wenn-als": [
    d("wennals-x1", "___ ich zwanzig war, habe ich in Kairo gewohnt.", ["Als", "Wenn", "Wann"], 0, "حاجة واحدة حصلت مرة في الماضي: als."),
    d("wennals-x2", "Immer ___ es schneit, fahren wir in die Berge.", ["wenn", "als", "wann"], 0, "التكرار → wenn."),
  ],
};
