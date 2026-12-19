import json
import pathlib
import re

NODES = [
    {
        "id": "adjektivdeklination",
        "labelDe": "Adjektivdeklination",
        "labelAr": "تصريف الصفة",
        "gruppe": "faelle",
        "level": "B1",
        "kurz_ar": "الصفة اللي بتيجي قبل الاسم بتاخد نهاية حسب الحالة والجنس والأداة اللي قبلها (der/die/das أو ein/eine أو من غير أداة).",
        "beispiele": [
            ("Ich trinke jeden Morgen einen heißen Kaffee.", "بشرب قهوة سخنة كل صباح."),
            ("Die neue Wohnung hat einen großen Balkon.", "الشقة الجديدة عندها بلكونة كبيرة."),
        ],
        "uebungen": [
            ("adjektivdeklination-1", "Ich suche ein ___ Zimmer.", ["großes", "große", "großen"], 0, "مع ein والاسم محايد (Zimmer) في Akkusativ الصفة بتاخد -es: ein großes Zimmer."),
            ("adjektivdeklination-2", "Wir wohnen in einer ___ Wohnung.", ["neue", "neuen", "neuer"], 1, "بعد einer في Dativ الصفة بتاخد -en: einer neuen Wohnung."),
            ("adjektivdeklination-3", "Der ___ Mann wartet vor der Tür.", ["freundliche", "freundlichen", "freundlicher"], 0, "بعد der في Nominativ مذكر الصفة بتاخد -e: der freundliche Mann."),
        ],
    },
    {
        "id": "nomenverb",
        "labelDe": "Nomen-Verb-Verbindungen",
        "labelAr": "الأسماء مع الأفعال الثابتة",
        "gruppe": "verben",
        "level": "B2",
        "kurz_ar": "تعبيرات ثابتة فيها اسم + فعل، زي eine Entscheidung treffen. الفعل بيتحدد بالاسم، وأي فعل تاني يبقى غلط.",
        "beispiele": [
            ("Wir müssen heute eine wichtige Entscheidung treffen.", "لازم ناخد قرار مهم النهارده."),
            ("Bitte nehmen Sie Rücksicht auf die Nachbarn.", "لو سمحت راعي الجيران."),
        ],
        "uebungen": [
            ("nomenverb-1", "Bitte ___ Sie Rücksicht auf die Nachbarn.", ["nehmen", "machen", "geben"], 0, "التعبير الثابت: Rücksicht nehmen auf + Akkusativ."),
            ("nomenverb-2", "Der Chef hat eine klare ___ getroffen.", ["Entscheidung", "Lösung", "Frage"], 0, "التعبير الثابت: eine Entscheidung treffen."),
            ("nomenverb-3", "Er ___ große Angst vor dem Flug.", ["hat", "macht", "nimmt"], 0, "التعبير الثابت: Angst haben vor + Dativ."),
        ],
    },
    {
        "id": "infinitivkonstruktionen",
        "labelDe": "Infinitivkonstruktionen",
        "labelAr": "تركيبات المصدر",
        "gruppe": "verben",
        "level": "B2",
        "kurz_ar": "zu + المصدر، وum ... zu للهدف، وohne ... zu، وstatt ... zu. بتبقى أقصر من جملة dass أو damit.",
        "beispiele": [
            ("Ich habe keine Lust, heute auszugehen.", "ماليش مزاج أخرج النهارده."),
            ("Sie geht früh ins Bett, um morgen fit zu sein.", "هي بتنام بدري عشان تبقى كويسة بكرة."),
        ],
        "uebungen": [
            ("infinitivkonstruktionen-1", "Ich habe vergessen, die Rechnung ___ bezahlen.", ["zu", "um", "dass"], 0, "بعد vergessen بنستخدم zu + المصدر: zu bezahlen."),
            ("infinitivkonstruktionen-2", "Er lernt jeden Tag, ___ die Prüfung zu bestehen.", ["um", "ohne", "statt"], 0, "الهدف: um ... zu + المصدر."),
            ("infinitivkonstruktionen-3", "Sie ging weg, ___ sich zu verabschieden.", ["ohne", "um", "damit"], 0, "من غير ما تسلم: ohne ... zu + المصدر."),
        ],
    },
    {
        "id": "zweiteilige-konnektoren",
        "labelDe": "Zweiteilige Konnektoren",
        "labelAr": "الروابط الثنائية",
        "gruppe": "konnektoren",
        "level": "B2",
        "kurz_ar": "روابط بتيجي على جزئين: entweder ... oder، weder ... noch، sowohl ... als auch، je ... desto.",
        "beispiele": [
            ("Entweder wir fahren mit dem Zug oder wir bleiben zu Hause.", "يا إما نسافر بالقطر يا إما نقعد في البيت."),
            ("Je mehr ich übe, desto sicherer werde ich.", "كل ما أتمرن أكتر، أبقى واثق أكتر."),
        ],
        "uebungen": [
            ("zweiteilige-konnektoren-1", "Die Wohnung ist ___ hell ___ ruhig.", ["sowohl ... als auch", "weder ... noch", "entweder ... oder"], 0, "إضافة صفتين إيجابيتين: sowohl ... als auch."),
            ("zweiteilige-konnektoren-2", "Ich habe ___ Zeit ___ Geld für einen Urlaub.", ["weder ... noch", "sowohl ... als auch", "je ... desto"], 0, "نفي الاتنين: weder ... noch."),
            ("zweiteilige-konnektoren-3", "___ länger wir warten, ___ teurer wird es.", ["Je ... desto", "Entweder ... oder", "Nicht nur ... sondern auch"], 0, "زيادة مقابل زيادة: je ... desto."),
        ],
    },
    {
        "id": "imperativ",
        "labelDe": "Imperativ",
        "labelAr": "صيغة الأمر",
        "gruppe": "verben",
        "level": "B1",
        "kurz_ar": "الأمر: مع du بتشيل -st، ومع ihr بتشيل -t، ومع Sie بتحط الفعل قبل Sie. فيه أفعال بتغير الحرف زي sprechen → Sprich.",
        "beispiele": [
            ("Mach bitte das Fenster zu!", "اقفل الشباك لو سمحت!"),
            ("Kommen Sie bitte pünktlich!", "لو سمحت تعالى في الميعاد بالظبط!"),
        ],
        "uebungen": [
            ("imperativ-1", "___ bitte langsamer!", ["Sprich", "Sprichst", "Sprechen"], 0, "أمر لـ du من sprechen: Sprich! الحرف e بيتحول i."),
            ("imperativ-2", "___ Sie bitte Platz!", ["Nehmen", "Nimm", "Nimmt"], 0, "أمر رسمي بـ Sie: Nehmen Sie Platz!"),
            ("imperativ-3", "___ mir bitte, wo der Bahnhof ist!", ["Sag", "Sagst", "Sagen"], 0, "أمر لـ du: Sag mir bitte ..."),
        ],
    },
    {
        "id": "konjunktiv1",
        "labelDe": "Konjunktiv I",
        "labelAr": "الكلام غير المباشر",
        "gruppe": "verben",
        "level": "B2",
        "kurz_ar": "بنستخدمه في نقل كلام حد تاني من غير ما نأكد إنه صح، خصوصًا في الأخبار: er sagt, er sei krank.",
        "beispiele": [
            ("Der Minister erklärte, die Lage sei schwierig.", "الوزير قال إن الوضع صعب."),
            ("Sie sagt, sie habe keine Zeit.", "هي بتقول إن ماعهاش وقت."),
        ],
        "uebungen": [
            ("konjunktiv1-1", "Er sagt, er ___ krank.", ["sei", "ist", "wäre"], 0, "نقل الكلام: sein مع er في Konjunktiv I = sei."),
            ("konjunktiv1-2", "Die Firma teilt mit, sie ___ die Preise erhöhen.", ["werde", "wird", "würde"], 0, "نقل كلام عن المستقبل: werden مع sie = werde."),
            ("konjunktiv1-3", "Sie erklärte, sie ___ keine Schuld.", ["habe", "hat", "hätte"], 0, "haben مع sie في Konjunktiv I = habe."),
        ],
    },
    {
        "id": "komparativ-superlativ",
        "labelDe": "Komparativ und Superlativ",
        "labelAr": "المقارنة والتفضيل",
        "gruppe": "faelle",
        "level": "B1",
        "kurz_ar": "المقارنة: -er + als. التفضيل: am -sten أو der/die/das -ste. وفيه صفات شاذة زي gut → besser → am besten.",
        "beispiele": [
            ("Der Zug ist schneller als der Bus.", "القطر أسرع من الأتوبيس."),
            ("Das ist das beste Restaurant in der Stadt.", "ده أحسن مطعم في المدينة."),
        ],
        "uebungen": [
            ("komparativ-superlativ-1", "Mein Bruder ist ___ als ich.", ["älter", "alt", "am ältesten"], 0, "مقارنة بين اتنين: älter + als."),
            ("komparativ-superlativ-2", "Das ist der ___ Film, den ich kenne.", ["beste", "besser", "gut"], 0, "تفضيل مع der: der beste Film."),
            ("komparativ-superlativ-3", "Sie spricht ___ als ihr Kollege.", ["deutlicher", "deutlich", "am deutlichsten"], 0, "مقارنة: deutlicher + als."),
        ],
    },
    {
        "id": "ndeklination",
        "labelDe": "N-Deklination",
        "labelAr": "الأسماء اللي بتاخد -n",
        "gruppe": "faelle",
        "level": "B2",
        "kurz_ar": "أسماء مذكر معينة زي der Kollege وder Patient وder Junge بتاخد -n أو -en في كل الحالات ما عدا Nominativ المفرد.",
        "beispiele": [
            ("Ich habe den Kollegen gestern getroffen.", "قابلت الزميل امبارح."),
            ("Der Arzt hilft dem Patienten sofort.", "الدكتور بيساعد المريض على طول."),
        ],
        "uebungen": [
            ("ndeklination-1", "Ich frage den ___ nach dem Weg.", ["Kollegen", "Kollege", "Kollegs"], 0, "Kollege بياخد -n في Akkusativ: den Kollegen."),
            ("ndeklination-2", "Die Ärztin untersucht den ___.", ["Patienten", "Patient", "Patients"], 0, "Patient بياخد -en في Akkusativ."),
            ("ndeklination-3", "Ich helfe dem ___ beim Umzug.", ["Jungen", "Junge", "Jungs"], 0, "Junge بياخد -n في Dativ: dem Jungen."),
        ],
    },
    {
        "id": "modal-subjektiv",
        "labelDe": "Subjektive Modalverben",
        "labelAr": "أفعال الافتراض",
        "gruppe": "verben",
        "level": "B2",
        "kurz_ar": "müssen وkönnen وdürfen وsollen + مصدر بتعبر عن افتراض مش قدرة: Er muss krank sein = غالبًا عيان.",
        "beispiele": [
            ("Er muss den Zug verpasst haben.", "غالبًا القطر فاته."),
            ("Sie könnte im Stau stehen.", "ممكن تكون في الزحمة."),
        ],
        "uebungen": [
            ("modal-subjektiv-1", "Das Licht ist an, er ___ zu Hause sein.", ["muss", "kann", "darf"], 0, "افتراض قوي: muss."),
            ("modal-subjektiv-2", "Sie ist noch nicht da, sie ___ den Bus verpasst haben.", ["könnte", "müsste", "dürfte"], 0, "افتراض ضعيف: könnte."),
            ("modal-subjektiv-3", "Das ___ ja sein, aber ich glaube es nicht.", ["kann", "muss", "soll"], 0, "احتمال: das kann sein."),
        ],
    },
    {
        "id": "partizipialattribut",
        "labelDe": "Partizipialattribute",
        "labelAr": "الصفة الجاية من الفعل",
        "gruppe": "faelle",
        "level": "B2",
        "kurz_ar": "بنحوّل الجملة النسبية لصفة قبل الاسم: die Frau, die dort arbeitet → die dort arbeitende Frau.",
        "beispiele": [
            ("Die dort arbeitende Frau ist meine Nachbarin.", "الست اللي بتشتغل هناك دي جارتي."),
            ("Das gestern gekaufte Auto ist rot.", "العربية اللي اتشرت امبارح حمرا."),
        ],
        "uebungen": [
            ("partizipialattribut-1", "Die ___ Bücher liegen auf dem Tisch.", ["gekauften", "kaufenden", "gekauft"], 0, "Partizip II كصفة قبل الاسم في الجمع: die gekauften Bücher."),
            ("partizipialattribut-2", "Der laut ___ Nachbar beschwert sich oft.", ["sprechende", "gesprochene", "sprechen"], 0, "Partizip I (حاضر): der laut sprechende Nachbar."),
            ("partizipialattribut-3", "Das ___ Problem ist noch nicht gelöst.", ["diskutierte", "diskutierende", "diskutieren"], 0, "Partizip II كصفة: das diskutierte Problem."),
        ],
    },
    {
        "id": "lassen",
        "labelDe": "lassen-Konstruktionen",
        "labelAr": "تركيبات lassen",
        "gruppe": "verben",
        "level": "B2",
        "kurz_ar": "lassen + مصدر = تخلي حد يعمل حاجة أو تسمح بيها. وlässt sich = ممكن يتعمل.",
        "beispiele": [
            ("Ich lasse mein Auto reparieren.", "هودي عربيتي تتصلح."),
            ("Das Problem lässt sich leicht lösen.", "المشكلة دي سهل تتحل."),
        ],
        "uebungen": [
            ("lassen-1", "Ich ___ meine Haare schneiden.", ["lasse", "lässt", "lassen"], 0, "مع ich: lasse + مصدر."),
            ("lassen-2", "Das Fenster ___ sich nicht öffnen.", ["lässt", "lasst", "lassen"], 0, "lässt sich = ممكن يتفتح، وهنا بالنفي مش بيتفتح."),
            ("lassen-3", "Wir ___ die Kinder heute länger spielen.", ["lassen", "lässt", "lasst"], 0, "مع wir: lassen."),
        ],
    },
    {
        "id": "pronomen",
        "labelDe": "Pronomen",
        "labelAr": "الضمائر",
        "gruppe": "faelle",
        "level": "B1",
        "kurz_ar": "ضمائر الفاعل والمفعول والملكية: ich/mich/mir/mein. ضمير الملكية بياخد نهاية حسب الاسم اللي بعده.",
        "beispiele": [
            ("Mein Bruder hat mir sein Fahrrad geliehen.", "أخويا سلفني عجلته."),
            ("Ich kenne ihn seit der Schule.", "أنا أعرفه من أيام المدرسة."),
        ],
        "uebungen": [
            ("pronomen-1", "Ich habe ___ gestern im Kino gesehen.", ["ihn", "er", "ihm"], 0, "مفعول مباشر مذكر: ihn."),
            ("pronomen-2", "Kannst du ___ bitte helfen?", ["mir", "mich", "ich"], 0, "helfen بياخد Dativ: mir."),
            ("pronomen-3", "Das ist ___ Schwester.", ["meine", "mein", "meinen"], 0, "Schwester مؤنث، فملكية المؤنث meine."),
        ],
    },
    {
        "id": "futur2",
        "labelDe": "Futur II",
        "labelAr": "المستقبل التام",
        "gruppe": "zeiten",
        "level": "B2",
        "kurz_ar": "werden + Partizip II + haben/sein: لحاجة هتكون خلصت قبل وقت في المستقبل، أو افتراض إنها خلصت خلاص.",
        "beispiele": [
            ("Bis Freitag werde ich die Arbeit beendet haben.", "لحد الجمعة هكون خلصت الشغل."),
            ("Er wird den Zug wohl verpasst haben.", "غالبًا القطر فاته."),
        ],
        "uebungen": [
            ("futur2-1", "Bis morgen ___ ich das Buch gelesen haben.", ["werde", "habe", "bin"], 0, "Futur II: werden + Partizip II + haben."),
            ("futur2-2", "Sie ___ die Prüfung bis Juni bestanden haben.", ["wird", "ist", "hat"], 0, "مع sie: wird."),
            ("futur2-3", "Wir ___ bis dahin alles vorbereitet haben.", ["werden", "haben", "sind"], 0, "مع wir: werden."),
        ],
    },
    {
        "id": "passiv-ersatz",
        "labelDe": "Passiv-Ersatzformen",
        "labelAr": "بدائل المبني للمجهول",
        "gruppe": "verben",
        "level": "B2",
        "kurz_ar": "بدل werden + Partizip II ممكن نستخدم sein + zu، أو sich lassen، أو صفة بـ-bar: das ist machbar.",
        "beispiele": [
            ("Die Aufgabe ist bis morgen zu erledigen.", "المهمة لازم تخلص بكرة."),
            ("Der Text ist gut lesbar.", "النص مقروء كويس."),
        ],
        "uebungen": [
            ("passiv-ersatz-1", "Das Formular ist bis Freitag ___.", ["auszufüllen", "ausfüllen", "ausgefüllt"], 0, "sein + zu + مصدر = لازم يتعمل."),
            ("passiv-ersatz-2", "Diese Aufgabe ___ sich leicht erklären.", ["lässt", "lasst", "lassen"], 0, "lässt sich = ممكن."),
            ("passiv-ersatz-3", "Der Text ist gut ___.", ["lesbar", "gelesen", "lesen"], 0, "-bar صفة معناها ممكن يتعمل."),
        ],
    },
    {
        "id": "temporale-konjunktionen",
        "labelDe": "Temporale Konjunktionen",
        "labelAr": "روابط الزمن",
        "gruppe": "konnektoren",
        "level": "B1/B2",
        "kurz_ar": "bevor وnachdem وseitdem وsobald وsolange وbis وwährend وehe. كل واحدة بتحدد ترتيب الحدثين.",
        "beispiele": [
            ("Nachdem ich gegessen hatte, ging ich spazieren.", "بعد ما أكلت، خرجت أتمشى."),
            ("Während sie kocht, deckt er den Tisch.", "وهي بتطبخ، هو بيجهز السفرة."),
        ],
        "uebungen": [
            ("temporale-konjunktionen-1", "___ ich gegessen habe, gehe ich spazieren.", ["Nachdem", "Bevor", "Bis"], 0, "حدث قبل التاني: nachdem."),
            ("temporale-konjunktionen-2", "___ sie kocht, deckt er den Tisch.", ["Während", "Nachdem", "Seitdem"], 0, "حدثين في نفس الوقت: während."),
            ("temporale-konjunktionen-3", "Warte hier, ___ ich zurückkomme.", ["bis", "bevor", "seitdem"], 0, "لحد ما أرجع: bis."),
        ],
    },
    {
        "id": "konjunktionaladverbien",
        "labelDe": "Konjunktionaladverbien",
        "labelAr": "ظروف الربط",
        "gruppe": "konnektoren",
        "level": "B1",
        "kurz_ar": "ظروف زي deshalb وtrotzdem وdanach وsonst وaußerdem. بتيجي في أول الجملة وبعدها الفعل على طول.",
        "beispiele": [
            ("Es regnet, deshalb bleiben wir zu Hause.", "الدنيا بتمطر، عشان كده هنقعد في البيت."),
            ("Danach gehen wir noch etwas trinken.", "بعد كده هنخرج نشرب حاجة."),
        ],
        "uebungen": [
            ("konjunktionaladverbien-1", "Es regnet, ___ bleiben wir zu Hause.", ["deshalb", "weil", "obwohl"], 0, "نتيجة: deshalb وبعدها الفعل في المركز التاني."),
            ("konjunktionaladverbien-2", "Er war müde, ___ ging er noch ins Training.", ["trotzdem", "deshalb", "weil"], 0, "تناقض: trotzdem."),
            ("konjunktionaladverbien-3", "Beeil dich, ___ verpassen wir den Zug.", ["sonst", "deshalb", "danach"], 0, "تحذير: sonst = وإلا."),
        ],
    },
    {
        "id": "weitere-konnektoren",
        "labelDe": "Weitere Konnektoren (B2)",
        "labelAr": "روابط إضافية B2",
        "gruppe": "konnektoren",
        "level": "B2",
        "kurz_ar": "روابط B2 زي sodass وindem وdadurch dass وzumal وwobei وsofern وals ob. كل واحدة ليها معنى دقيق.",
        "beispiele": [
            ("Er spricht leise, sodass man ihn kaum versteht.", "هو بيتكلم واطي لدرجة إنك بالعافية تسمعه."),
            ("Sie lernt Deutsch, indem sie jeden Tag Podcasts hört.", "هي بتتعلم ألماني بأنها بتسمع بودكاست كل يوم."),
        ],
        "uebungen": [
            ("weitere-konnektoren-1", "Er sprach leise, ___ man ihn kaum verstand.", ["sodass", "damit", "obwohl"], 0, "نتيجة: sodass."),
            ("weitere-konnektoren-2", "Sie lernt Deutsch, ___ sie Podcasts hört.", ["indem", "sodass", "damit"], 0, "الطريقة: indem."),
            ("weitere-konnektoren-3", "Das ist richtig, ___ ich es anders sehe.", ["wobei", "damit", "sodass"], 0, "تعليق مضاد بسيط: wobei."),
        ],
    },
]


def q(text):
    return json.dumps(text, ensure_ascii=False)


def render(node):
    lines = ["  {",
             f"    id: {q(node['id'])},",
             f"    labelDe: {q(node['labelDe'])},",
             f"    labelAr: {q(node['labelAr'])},",
             f"    gruppe: {q(node['gruppe'])},",
             f"    level: {q(node['level'])},",
             f"    kurz_ar: {q(node['kurz_ar'])},",
             "    beispiele: ["]
    for de, ar in node["beispiele"]:
        lines.append(f"      {{ de: {q(de)}, ar: {q(ar)} }},")
    lines.append("    ],")
    lines.append("    uebungen: [")
    for uid, frage, options, idx, expl in node["uebungen"]:
        opts = ", ".join(q(o) for o in options)
        lines.append(f"      u({q(uid)}, {q(frage)}, [{opts}], {idx}, {q(expl)}),")
    lines.append("    ],")
    lines.append("  },")
    return "\n".join(lines)


path = pathlib.Path("lib/grammatik.ts")
text = path.read_text(encoding="utf-8")
anchor = "\n];\n\n// The drills were written with the right form first"
assert anchor in text, "anchor not found"
assert "id: \"adjektivdeklination\"" not in text, "nodes already added"

block = "\n" + "\n".join(render(n) for n in NODES)
text = text.replace(anchor, block + anchor, 1)
path.write_text(text, encoding="utf-8")
print("inserted", len(NODES), "nodes")
