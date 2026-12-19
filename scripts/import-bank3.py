"""Import the third generated bank (batch 3, gb3-*) into lib/bank3-*.ts.

Batch 3 came back with Gemini's own rule and theme vocabularies. The grammar map
and the vocabulary tabs are keyed by fixed ids, so every row is translated here.
A row whose rule or theme has no home on the map is rejected and listed in
rejects-b3.json instead of being imported.
"""
import importlib.util
import json
import pathlib
import sys
from collections import Counter

spec = importlib.util.spec_from_file_location("import_bank", "scripts/import-bank.py")
ib = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ib)

src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/downloads/file-24cdfdfd.json")
data = json.loads(src.read_text(encoding="utf-8"))

# Gemini's rule id -> the id of a node that exists on the grammar map.
REGEL_MAP = {
    "praesens": "praesens", "praesens_zukunft": "praesens", "konjugation": "praesens",
    "perfekt": "perfekt", "perfekt_nebensatz": "perfekt",
    "praeteritum": "praeteritum", "praeteritum_sein": "praeteritum", "praeteritum_haben": "praeteritum",
    "plusquamperfekt": "plusquamperfekt", "futur_1": "futur1",
    "modalverb": "modalverben",
    "trennbar": "trennbareverben", "trennbar_modal": "trennbareverben",
    "reflexiv": "reflexiveverben",
    "passiv": "passiv", "passiv_praesens": "passiv", "passiv_praeteritum": "passiv",
    "passiv_perfekt": "passiv", "passiv_plusquam": "passiv", "passiv_futur": "passiv",
    "passiv_modal": "passiv", "zustandspassiv": "passiv",
    "konjunktiv_2": "konjunktiv2", "konjunktiv_2_past": "konjunktiv2", "konjunktiv": "konjunktiv2",
    "nominativ": "nominativ",
    "akkusativ": "akkusativ", "akkusativ_praep": "akkusativ",
    "dativ": "dativ", "dativ_akkusativ": "dativ", "dative_verben": "dativ",
    "dativ_praep": "dativpraepositionen",
    "genitiv": "genitiv", "genitiv_praep": "genitiv", "genitiv_verb": "genitiv", "genitiv_adj": "genitiv",
    "wechselpraep": "wechselpraepositionen", "verben_wechsel": "wechselpraepositionen",
    "lokal": "wechselpraepositionen",
    "temporal": "temporalepraepositionen",
    "verben_praep": "verbenmitpraeposition", "mit_praeposition": "verbenmitpraeposition",
    "hauptsatz": "hauptsatz", "satzbau": "hauptsatz",
    "nebensatz": "nebensatz", "nebensatz_dass": "nebensatz", "nebensatz_ob": "nebensatz",
    "ob_satz": "nebensatz", "indirekte_frage": "nebensatz",
    "nebensatz_weil": "weil-deshalb", "adverb_deshalb": "weil-deshalb", "deswegen": "weil-deshalb",
    "daher": "weil-deshalb", "folglich": "weil-deshalb", "infolgedessen": "weil-deshalb",
    "demzufolge": "weil-deshalb", "adverb_folge": "weil-deshalb", "da": "weil-deshalb",
    "obwohl": "obwohl-trotzdem", "trotzdem": "obwohl-trotzdem", "dennoch": "obwohl-trotzdem",
    "obgleich": "obwohl-trotzdem", "wenngleich": "obwohl-trotzdem",
    "waehrend_kontrast": "obwohl-trotzdem", "hingegen": "obwohl-trotzdem",
    "allerdings": "obwohl-trotzdem", "nichtsdestotrotz": "obwohl-trotzdem",
    "zwar_aber": "obwohl-trotzdem", "adverb_trotzdem": "obwohl-trotzdem",
    "um_zu": "umzu-damit", "damit": "umzu-damit", "nebensatz_damit": "umzu-damit",
    "relativpronomen": "relativsatz", "relativsatz": "relativsatz",
    "relativ_genitiv": "relativsatz", "was_rel": "relativsatz", "relativ_wo": "relativsatz",
    "nebensatz_wenn": "wenn-als", "nebensatz_als": "wenn-als", "falls": "wenn-als", "als_kurz": "wenn-als",
}

GRUPPE_OF = {
    "praesens": "zeiten", "perfekt": "zeiten", "praeteritum": "zeiten",
    "futur1": "zeiten", "plusquamperfekt": "zeiten",
    "nominativ": "faelle", "akkusativ": "faelle", "dativ": "faelle", "genitiv": "faelle",
    "dativpraepositionen": "praepositionen", "temporalepraepositionen": "praepositionen",
    "wechselpraepositionen": "praepositionen",
    "hauptsatz": "wortstellung", "nebensatz": "wortstellung", "tekomolo": "wortstellung",
    "modalverben": "verben", "trennbareverben": "verben", "reflexiveverben": "verben",
    "passiv": "verben", "konjunktiv2": "verben", "verbenmitpraeposition": "verben",
    "weil-deshalb": "konnektoren", "obwohl-trotzdem": "konnektoren", "umzu-damit": "konnektoren",
    "relativsatz": "konnektoren", "wenn-als": "konnektoren",
}

# Gemini's theme id -> one of the 24 tabs the vocabulary page shows.
THEMA_MAP = {
    "apotheke": "gesundheit", "arzt": "gesundheit",
    "backen": "essen", "fleisch": "essen", "gemuese": "essen", "getraenke": "essen",
    "obst": "essen", "restaurant": "essen",
    "berge": "reisen", "camping": "reisen", "flughafen": "reisen", "hotel": "reisen",
    "reiseplanung": "reisen", "strand": "reisen",
    "bewerbung": "arbeit", "buero": "arbeit",
    "bibliothek": "schule", "buch": "schule",
    "computer": "medien", "fernsehen": "medien", "film": "medien", "handy": "medien",
    "internet": "medien", "kommunikation": "medien", "musik": "medien", "technologie": "medien",
    "feiertage": "familie", "freundschaft": "familie", "geburtstag": "familie",
    "hochzeit": "familie", "kinder": "familie",
    "freizeit": "alltag", "gefuehle": "alltag", "sicherheit": "alltag", "termin": "alltag",
    "garten": "natur",
    "kultur": "stadt", "museum": "stadt", "park": "stadt",
    "lieferung": "einkaufen",
    "nachbarn": "wohnen", "wohnungssuche": "wohnen",
    "post": "amt", "versicherung": "amt",
    "reinigung": "haushalt", "werkzeuge": "haushalt",
    "sportverein": "sport",
    "tankstelle": "verkehr", "werkstatt": "verkehr",
    "zoo": "tiere",
}

# The 158 drills that had no node when batch 3 landed now have one: the second
# pass adds the 17 nodes below and routes each rule to its new home.
EXTRA_REGEL_MAP = {
    "adjektivdeklination": "adjektivdeklination",
    "nomen_verb": "nomenverb", "nomen_praep": "nomenverb",
    "infinitiv_zu": "infinitivkonstruktionen", "infinitiv_ohne_zu": "infinitivkonstruktionen",
    "infinitiv": "infinitivkonstruktionen", "doppelter_infinitiv": "infinitivkonstruktionen",
    "vorfeld_infinitiv": "infinitivkonstruktionen", "ohne_zu": "infinitivkonstruktionen",
    "statt_zu": "infinitivkonstruktionen",
    "zweiteilig": "zweiteilige-konnektoren", "je_desto": "zweiteilige-konnektoren",
    "je_umso": "zweiteilige-konnektoren", "umso_je": "zweiteilige-konnektoren",
    "nicht_nur": "zweiteilige-konnektoren", "weder_noch": "zweiteilige-konnektoren",
    "einerseits": "zweiteilige-konnektoren", "ausserdem": "zweiteilige-konnektoren",
    "imperativ": "imperativ",
    "konjunktiv_1": "konjunktiv1",
    "komparativ": "komparativ-superlativ", "superlativ": "komparativ-superlativ",
    "n_deklination": "ndeklination",
    "modal_subjektiv": "modal-subjektiv", "modal_konjunktiv": "modal-subjektiv",
    "partizipialattribut": "partizipialattribut",
    "lassen": "lassen",
    "possessiv": "pronomen", "personalpronomen": "pronomen", "pronomen": "pronomen",
    "pronomen_folge": "pronomen", "indefinit": "pronomen", "indefinit_folge": "pronomen",
    "futur_2": "futur2",
    "passiv_ersatz": "passiv-ersatz",
    "waehrend": "temporale-konjunktionen", "bevor": "temporale-konjunktionen",
    "nachdem": "temporale-konjunktionen", "seitdem": "temporale-konjunktionen",
    "sobald": "temporale-konjunktionen", "solange": "temporale-konjunktionen",
    "bis": "temporale-konjunktionen", "ehe": "temporale-konjunktionen",
    "kaum_dass": "temporale-konjunktionen", "kaum": "temporale-konjunktionen",
    "konjunktionaladverb": "konjunktionaladverbien", "adverb_sonst": "konjunktionaladverbien",
    "adverb_dann": "konjunktionaladverbien", "adverb_danach": "konjunktionaladverbien",
    "adverb_außerdem": "konjunktionaladverbien", "adverb_darum": "konjunktionaladverbien",
    "so_dass": "weitere-konnektoren", "sodass": "weitere-konnektoren",
    "indem": "weitere-konnektoren", "dadurch_dass": "weitere-konnektoren",
    "zumal": "weitere-konnektoren", "wobei": "weitere-konnektoren",
    "soweit": "weitere-konnektoren", "insoweit": "weitere-konnektoren",
    "sofern": "weitere-konnektoren", "an_statt_dass": "weitere-konnektoren",
    "ohne_dass": "weitere-konnektoren", "uneingeleiteter_konditional": "weitere-konnektoren",
    "als_ob": "weitere-konnektoren",
}

EXTRA_GRUPPE_OF = {
    "adjektivdeklination": "faelle",
    "nomenverb": "verben",
    "infinitivkonstruktionen": "verben",
    "zweiteilige-konnektoren": "konnektoren",
    "imperativ": "verben",
    "konjunktiv1": "verben",
    "komparativ-superlativ": "faelle",
    "ndeklination": "faelle",
    "modal-subjektiv": "verben",
    "partizipialattribut": "faelle",
    "lassen": "verben",
    "pronomen": "faelle",
    "futur2": "zeiten",
    "passiv-ersatz": "verben",
    "temporale-konjunktionen": "konnektoren",
    "konjunktionaladverbien": "konnektoren",
    "weitere-konnektoren": "konnektoren",
}

REGEL_MAP.update(EXTRA_REGEL_MAP)
GRUPPE_OF.update(EXTRA_GRUPPE_OF)
ib.REGELN |= set(EXTRA_GRUPPE_OF)

rejects = []


def reject(section, ident, reason):
    rejects.append({"section": section, "id": ident, "reason": reason})


grammatik = []
for row in data["grammatik"]:
    rule = REGEL_MAP.get(row.get("regel"))
    if not rule:
        reject("grammatik", row["id"], f'rule "{row.get("regel")}" has no node on the grammar map')
        continue
    row = dict(row)
    row["regel"] = rule
    row["gruppe"] = GRUPPE_OF[rule]
    grammatik.append(row)

wortschatz = []
for row in data["wortschatz"]:
    thema = THEMA_MAP.get(row.get("thema"))
    if not thema:
        reject("wortschatz", row["id"], f'theme "{row.get("thema")}" is not one of the 24 vocabulary tabs')
        continue
    row = dict(row)
    row["thema"] = thema
    wortschatz.append(row)

clean = {
    "lesen": data["lesen"],
    "hoeren": data["hoeren"],
    "schreiben": data["schreiben"],
    "grammatik": grammatik,
    "wortschatz": wortschatz,
}

# A word-order drill can legitimately offer whole sentences instead of filling a
# gap; keep those, but anything else without exactly one blank is a problem.
sentence_choice = {
    row["id"] for row in grammatik
    if "___" not in row["frage"] and all(len(opt.split()) >= 3 for opt in row["options"])
}

for section, checker in ib.CHECKERS.items():
    before = len(ib.problems)
    checker(clean.get(section) or [])
    kept = []
    for problem in ib.problems[before:]:
        ident = problem.split(":", 1)[0].split()[-1]
        if ident in sentence_choice and "no ___ gap" in problem:
            continue
        kept.append(problem)
    ib.problems[before:] = kept

print("== counts ==")
total = 0
for section in ["lesen", "hoeren", "schreiben", "grammatik", "wortschatz"]:
    rows = clean[section]
    if section == "lesen":
        c = Counter(p["level"] for p in rows for _ in p["questions"])
    elif section == "hoeren":
        c = Counter(t["level"] for t in rows for _ in t["items"])
    elif section == "wortschatz":
        c = Counter(w["niveau"] for w in rows)
    else:
        c = Counter(r["level"] for r in rows)
    total += sum(c.values())
    print(f"  {section:11s} items {len(rows):4d}  {dict(sorted(c.items()))}  total {sum(c.values())}")
print("  total questions/items", total)
print(f"== rejects: {len(rejects)} ==")
print(f"== problems: {len(ib.problems)} ==")
for p in ib.problems[:40]:
    print("  -", p)

pathlib.Path("rejects-b3.json").write_text(json.dumps(rejects, ensure_ascii=False, indent=1), encoding="utf-8")

if ib.problems:
    sys.exit(1)

lib = pathlib.Path("lib")
js = ib.js
audio = pathlib.Path("public/audio/hoeren")


def emit(path, header, name, type_name, rows, mapper):
    body = ",\n".join("  " + mapper(row) for row in rows)
    text = (f"{header}\nimport type {{ {type_name} }} from \"./{ib.SOURCE[type_name]}\";\n\n"
            f"export const {name}: {type_name}[] = [\n{body},\n];\n")
    path.write_text(text, encoding="utf-8")


def mapper_hoeren(row):
    out = dict(row)
    out["audioSrc"] = f"/audio/hoeren/{row['id']}.mp3"
    if not (audio / f"{row['id']}.mp3").exists():
        out["audioPending"] = True
    return js(out)


def mapper_wort(row):
    out = dict(row)
    out.setdefault("icon", row["id"])
    return js(out)


emit(lib / "bank3-lesen.ts", "// Generated from the third Gemini bank — practice page only.", "BANK3_LESEN", "ReadingPart", clean["lesen"], js)
emit(lib / "bank3-hoeren.ts", "// Generated from the third Gemini bank — voiced with edge-tts.", "BANK3_HOEREN", "HoerenText", clean["hoeren"], mapper_hoeren)
emit(lib / "bank3-schreiben.ts", "// Generated from the third Gemini bank — writing tasks with model answers.", "BANK3_SCHREIBEN", "SchreibenTask", clean["schreiben"], js)
emit(lib / "bank3-wortschatz.ts", "// Generated from the third Gemini bank — vocabulary cards.", "BANK3_WORTSCHATZ", "Wortbild", clean["wortschatz"], mapper_wort)

gram = ",\n".join("  " + js(row) for row in clean["grammatik"])
(lib / "bank3-grammatik.ts").write_text(
    "// Generated from the third Gemini bank — grammar drills, attached to the map by regel.\n"
    "import type { BankGrammatikFrage } from \"./bank-grammatik\";\n\n"
    "export const BANK3_GRAMMATIK: BankGrammatikFrage[] = [\n" + gram + ",\n];\n",
    encoding="utf-8")

print("wrote lib/bank3-*.ts and rejects-b3.json")
