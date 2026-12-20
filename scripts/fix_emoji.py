import json
import pathlib
import re

root = pathlib.Path.home() / "pruffit"
data = json.loads(pathlib.Path("/downloads/file-c3a6f4a5.json").read_text(encoding="utf-8"))
emoji = dict(data["emoji"])

# German compounds carry their meaning in the last part, so the head decides the
# picture. This table is checked on the end of the word, longest head first.
HEADS = {
    "wohnung": "🏠", "haus": "🏠", "zimmer": "🚪", "tür": "🚪", "fenster": "🪟",
    "bett": "🛏️", "laken": "🛏️", "kissen": "🛏️", "decke": "🛏️", "schrank": "🗄️",
    "regal": "🗄️", "tisch": "🪑", "stuhl": "🪑", "sofa": "🛋️", "lampe": "💡",
    "licht": "💡", "teppich": "🧶", "vorhang": "🪟", "spiegel": "🪞", "bad": "🛁",
    "dusche": "🚿", "küche": "🍳", "herd": "🍳", "ofen": "🔥", "kühlschrank": "🧊",
    "müll": "🗑️", "tonne": "🗑️", "eimer": "🪣", "besen": "🧹", "reiniger": "🧴",
    "mittel": "🧴", "brot": "🍞", "brötchen": "🥐", "kuchen": "🍰", "torte": "🍰",
    "suppe": "🍲", "salat": "🥗", "fleisch": "🥩", "fisch": "🐟", "obst": "🍎",
    "gemüse": "🥕", "apfel": "🍎", "banane": "🍌", "kartoffel": "🥔", "tomate": "🍅",
    "zucker": "🍬", "salz": "🧂", "milch": "🥛", "wasser": "💧", "saft": "🧃",
    "kaffee": "☕", "tee": "🍵", "bier": "🍺", "wein": "🍷", "ei": "🥚",
    "käse": "🧀", "wurst": "🌭", "pizza": "🍕", "eis": "🍦", "schokolade": "🍫",
    "nahrung": "🍼", "zeit": "⏰", "uhr": "⏰", "termin": "📅", "kalender": "📅",
    "datum": "📅", "jahr": "📅", "tag": "📅", "woche": "📅", "monat": "📅",
    "stunde": "⏰", "minute": "⏰", "karte": "🗺️", "ticket": "🎫", "brief": "✉️",
    "post": "📮", "paket": "📦", "sendung": "📦", "zeugnis": "📄", "bescheinigung": "📄",
    "antrag": "📝", "formular": "📝", "vertrag": "📄", "dokument": "📄", "blatt": "📄",
    "zeitung": "📰", "zeitschrift": "📰", "buch": "📚", "heft": "📓", "geld": "💶",
    "preis": "🏷️", "kosten": "💶", "rechnung": "🧾", "gehalt": "💶", "konto": "🏦",
    "kredit": "💳", "versicherung": "🛡️", "steuer": "🧾", "straße": "🛣️", "weg": "🛣️",
    "platz": "📍", "bahnhof": "🚉", "zug": "🚆", "bus": "🚌", "bahn": "🚆",
    "auto": "🚗", "wagen": "🚗", "fahrrad": "🚲", "flugzeug": "✈️", "flug": "✈️",
    "flughafen": "✈️", "reise": "🧳", "urlaub": "🏖️", "hotel": "🏨", "arzt": "🩺",
    "praxis": "🩺", "krankenhaus": "🏥", "apotheke": "💊", "medikament": "💊",
    "tablette": "💊", "tropfen": "💧", "pflaster": "🩹", "schmerz": "🤕", "fieber": "🤒",
    "krankheit": "🤒", "untersuchung": "🩺", "therapie": "🩺", "impfung": "💉",
    "schule": "🏫", "klasse": "🏫", "kurs": "🎓", "lehrer": "🧑‍🏫", "prüfung": "📝",
    "aufgabe": "📚", "unterricht": "🏫", "studium": "🎓", "ausbildung": "🎓",
    "beruf": "💼", "arbeit": "💼", "stelle": "💼", "büro": "🏢", "firma": "🏢",
    "betrieb": "🏭", "kollege": "🧑‍💻", "chef": "👔", "bewerbung": "📄",
    "lebenslauf": "📄", "pause": "☕", "schicht": "🕒", "computer": "💻", "handy": "📱",
    "telefon": "📞", "internet": "🌐", "mail": "📧", "software": "💻", "programm": "💻",
    "bildschirm": "🖥️", "akku": "🔋", "ladegerät": "🔌", "kabel": "🔌", "miete": "🔑",
    "schlüssel": "🔑", "nachbar": "👋", "familie": "👨‍👩‍👧", "kind": "🧒", "kinder": "🧒",
    "sohn": "👦", "tochter": "👧", "mutter": "👩", "vater": "👨", "eltern": "👨‍👩‍👧",
    "bruder": "👦", "schwester": "👧", "oma": "👵", "opa": "👴", "freund": "🫂",
    "freundin": "🫂", "hochzeit": "💍", "geburtstag": "🎂", "fest": "🎉", "feier": "🎉",
    "geschenk": "🎁", "kleidung": "👕", "hemd": "👔", "hose": "👖", "rock": "👗",
    "kleid": "👗", "jacke": "🧥", "mantel": "🧥", "schuh": "👟", "stiefel": "🥾",
    "socke": "🧦", "hut": "🎩", "mütze": "🧢", "schal": "🧣", "handschuh": "🧤",
    "brille": "👓", "tasche": "👜", "rucksack": "🎒", "gürtel": "👖", "wetter": "🌦️",
    "regen": "🌧️", "schnee": "❄️", "sonne": "☀️", "wind": "💨", "sturm": "🌪️",
    "wolke": "☁️", "gewitter": "⛈️", "hitze": "🔥", "kälte": "🥶", "temperatur": "🌡️",
    "sport": "⚽", "fußball": "⚽", "schwimmen": "🏊", "training": "🏋️", "spiel": "🎮",
    "mannschaft": "👥", "verein": "👥", "wettkampf": "🏆", "gewinn": "🏆", "tier": "🐾",
    "hund": "🐕", "katze": "🐈", "pferd": "🐎", "vogel": "🐦", "biene": "🐝",
    "kuh": "🐄", "schwein": "🐖", "huhn": "🐔", "maus": "🐭", "bär": "🐻",
    "baum": "🌳", "blume": "🌸", "rose": "🌹", "garten": "🌳", "wald": "🌲",
    "pflanze": "🪴", "gras": "🌿", "erde": "🌍", "boden": "🟫", "see": "🌊",
    "meer": "🌊", "fluss": "🏞️", "berg": "⛰️", "strand": "🏖️", "amt": "🏛️",
    "behörde": "🏛️", "ausweis": "🪪", "pass": "🪪", "anmeldung": "📝", "ummeldung": "📝",
    "lärm": "🔊", "musik": "🎵", "film": "🎬", "fernsehen": "📺", "radio": "📻",
    "foto": "📷", "kamera": "📷", "bild": "🖼️", "sicherheit": "🛡️", "schutz": "🛡️",
    "gefahr": "⚠️", "unfall": "⚠️", "notfall": "🚨", "feuer": "🔥", "polizei": "🚓",
    "energie": "⚡", "strom": "⚡", "heizung": "🔥", "gas": "💨", "solar": "☀️",
    "umwelt": "♻️", "abfall": "🗑️", "plan": "📋", "planung": "📋", "ordnung": "📋",
    "liste": "📋", "archiv": "🗄️", "box": "📦", "kiste": "📦", "behälter": "📦",
    "raum": "🚪", "gebäude": "🏢", "etage": "🏢", "stock": "🏢", "dach": "🏠",
    "keller": "🏠", "balkon": "🏠", "zustand": "📊", "entwicklung": "📈",
    "statistik": "📊", "bilanz": "📊", "bericht": "📄", "beitrag": "📝", "wechsel": "🔄",
    "wende": "🔄", "prozess": "🔄", "runde": "🔄", "tausch": "🔄", "kunst": "🎨",
    "handwerk": "🔨", "werkzeug": "🔨", "hammer": "🔨", "schraube": "🔧", "bohrer": "🔧",
    "leiter": "🪜", "pumpe": "⚙️", "gerät": "⚙️", "maschine": "⚙️", "motor": "⚙️",
    "system": "⚙️", "ton": "🔊", "stimme": "🗣️", "sprache": "🗣️", "wort": "🔤",
    "satz": "🔤", "text": "📄", "seite": "📄", "nummer": "🔢", "ziffer": "🔢",
    "zeichen": "🔣", "farbe": "🎨", "form": "🔷", "größe": "📏", "länge": "📏",
    "breite": "📏", "höhe": "📏", "gewicht": "⚖️", "menge": "🔢", "zahl": "🔢",
    "bein": "🦴", "anlage": "📈", "einsatz": "👥", "rolle": "👤", "becher": "🥤",
    "quelle": "💡", "nachweis": "📜", "seite": "📄", "stempel": "🔏", "frist": "⏳", "fach": "🗂️", "waage": "⚖️",
}

SPECIFIC = {
    "Abdeckplane": "⛺",
    "Biolebensmittel": "🥗",
    "Dachdecker": "🔨",
    "Abflugbereich": "✈️",
    "Displayfolie": "📱",
    "Dienstsiegel": "📜",
    "Bankkarte": "💳",
    "EC-Karte": "💳",
    "Debitkarte": "💳",
    "Bordkarte": "✈️",
    "Bibliothekskarte": "📚",
    "Aufenthaltskarte": "🪪",
    "Fensterbank": "🪟",
    "Bachbett": "🏞️",
    "Fischschwarm": "🐟",
    "Lärmpegel": "🔊",
    "Nachthemd": "🌙",
    "Ladezustand": "🔋",
    "Mietrückstand": "🧾",
    "Gewohnheitsänderung": "🔄",
    "Fachterminus": "🔤",
    "Kindergeburtstag": "🎂",
    "Liegewagen": "🛏️",
    "Frischetheke": "🥗",
    "Stauende": "🚗",
    "Elternrolle": "👨‍👩‍👧",
    "Nasenbein": "👃",
    "Geldanlage": "📈",
    "Personaleinsatz": "👥",
    "Eierbecher": "🥚",
    "Gepäckfach": "🧳",
    "Fachbereich": "📍",
    "Lichtquelle": "💡",
    "Schneedecke": "❄️",
    "Eigentumsnachweis": "📜",
    "Sonnenseite": "☀️",
    "Kehle": "🗣️",
    "Abteilungsleiter": "🧑‍💼",
    "Amtsleiter": "🧑‍💼",
    "Bankfilialleiter": "🧑‍💼",
    "Projektleiter": "🧑‍💼",
    "Teamleiter": "🧑‍💼",
    "Hausmeister": "🧹",
    "Sanitärmeister": "🔧",
    "Kundenberater": "🧑‍💼",
    "Fachkraft": "🧑‍🔧",
    "Pflegekraft": "🧑‍⚕️",
    "Kaufkraft": "💶",
    "Wasserkraft": "💧",
    "Abwehrkraft": "🛡️",
}

heads = sorted(HEADS, key=len, reverse=True)
resolved = dict(emoji)
fixed = 0
for word in list(resolved):
    if word in SPECIFIC:
        if resolved[word] != SPECIFIC[word]:
            fixed += 1
        resolved[word] = SPECIFIC[word]
        continue
    low = word.lower()
    for head in heads:
        if low.endswith(head):
            if resolved[word] != HEADS[head]:
                fixed += 1
            resolved[word] = HEADS[head]
            break

pathlib.Path("/tmp/emoji_resolved.json").write_text(json.dumps(resolved, ensure_ascii=False), encoding="utf-8")
print("words:", len(resolved), "changed by the head table:", fixed)
for w in ["Fensterbank", "Bachbett", "Lärmpegel", "Fischschwarm", "Ladezustand", "Abflussrohr", "Abdeckplane", "Kindergeburtstag", "Mietrückstand", "Fachterminus"]:
    print("  ", w, "->", resolved.get(w))
