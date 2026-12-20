import json
import pathlib
import re

root = pathlib.Path.home() / "pruffit"


def load_bank(name):
    rows = []
    path = root / f"lib/{name}.ts"
    if not path.exists():
        return rows
    for line in path.read_text(encoding="utf-8").split("\n"):
        s = line.strip()
        if s.startswith("{") and '"id"' in s:
            if s.endswith(","):
                s = s[:-1]
            rows.append(json.loads(s))
    return rows


banks = ["bank", "bank2", "bank3", "bank4", "bank5", "bank6"]
bank_words = [w for b in banks for w in load_bank(f"{b}-wortschatz")]

# hand-written cards in the base data files
base_words = []
for name in ["wortbilder-data", "wortbilder-extra", "wortbilder-extra-2"]:
    text = (root / f"lib/{name}.ts").read_text(encoding="utf-8")
    for m in re.finditer(r'\{\s*id: "[^"]+",\s*wort: "([^"]+)"', text):
        base_words.append(m.group(1))
# the themed card files hold WordRow tuples: ["slug", "Wort", "artikel", ...]
for name in ["wortbilder-kleidung", "wortbilder-natur-tiere", "wortbilder-stadt-umwelt-medien", "wortbilder-haushalt-koerper"]:
    path = root / f"lib/{name}.ts"
    if not path.exists():
        continue
    text = path.read_text(encoding="utf-8")
    for m in re.finditer(r'\[\s*"[^"]+",\s*"([^"]+)"', text):
        base_words.append(m.group(1))

all_words = sorted({w["wort"] for w in bank_words} | set(base_words), key=str.lower)

gb6 = [w for w in bank_words if w["id"].startswith("gb6-")]
level_lines = "\n".join(f"{w['id']} | {w['wort']} | {w['niveau']}" for w in gb6)

P = f"""برومبت تصحيح لجيمناي — مستويات الكلمات وإيموجي كل كلمة (PrüFit)
================================================================

إنت بتصلّح حاجتين في بنك كلمات منصة PrüFit (Goethe A1–B2). مفيش توليد كلمات جديدة
ومفيش نصوص — تصحيح بيانات بس.

المطلوب ملف JSON واحد صحيح، UTF-8، فيه مفتاحين بالظبط:

{{
  "levels": [{{"id": "gb6-w-a1-0001", "niveau": "B2"}}, ...],
  "emoji": {{"Abflussrohr": "🚿", "Kuchen": "🍰", ...}}
}}

----------------------------------------------------------------
1) المهمة الأولى: تصحيح مستوى 800 كلمة
----------------------------------------------------------------
تحت فيه 800 كلمة بمعرّفها ومستواها الحالي. المستوى الحالي مش مضبوط: فيه كلمات مركبة
صعبة متصنفة A1. صحّح المستوى حسب قوايم جوته الرسمية (Goethe-Zertifikat A1/A2/B1/B2
Wortlisten) وقواعد صريحة:

- A1 = من أول 500 كلمة أساسية في قايمة Goethe A1، وكلمات الحياة اليومية البسيطة.
- A2 = امتداد طبيعي لـA1، كلمات البيت والشغل والمواصلات والمصالح البسيطة.
- B1 = كلمات مواضيع الرأي والمجتمع والعمل والإدارة البسيطة.
- B2 = المفردات المركبة والإدارية والتقنية والمجردة.
- **قاعدة صريحة**: أي كلمة مركبة طويلة (أكتر من 15 حرف أو 3 أجزاء أو أكتر) ممنوع تبقى
  A1 أو A2 — أقل حاجة B1.
- **أي كلمة إدارية أو تقنية** (Amt، Versicherung، Arbeitsabläufe، Geräte، تقنية،
  إجراءات) أقل حاجة B2.
- الكلمة اللي مستواها الحالي صح سيبها زي ما هي.
- نفس الـid ونفس العدد: 800 عنصر، وممنوع تكرار id.

المستويات المسموحة: A1 أو A2 أو B1 أو B2 بس.

الكلمات:
{level_lines}

----------------------------------------------------------------
2) المهمة التانية: إيموجي لكل كلمة
----------------------------------------------------------------
تحت فيه كل كلمات المنصة ({len(all_words)} كلمة). عايز لكل كلمة **إيموجي واحد** يعبر عن
معناها هي نفسها، مش عن حروفها.

- المثال اللي حصل وخلّانا نطلب ده: كلمة Abflussrohr (ماسورة صرف) طلع لها إيموجي ودن 👂
  لأن النظام طابق حروف. ده غلط: الصح 🚿 أو 🪠 أو 🔧.
- اختار الإيموجي من معنى الكلمة: لو الكلمة حاجة مادية، إيموجي الحاجة. لو معنى مجرد
  (زي Entscheidung أو Geduld)، اختار إيموجي قريب من المعنى (⚖️، 🧘).
- إيموجي واحد بس لكل كلمة، من غير أي كلام إضافي.
- غطّي كل الكلمات في القايمة، ومتسيبش ولا كلمة من غير إيموجي.
- لو الكلمة مركبة، فكّر في الجزء الأساسي منها: Abflussrohr = Rohr = ماسورة.

الكلمات:
{", ".join(all_words)}

----------------------------------------------------------------
3) آخر الرد
----------------------------------------------------------------
ابعت الـJSON كامل مرة واحدة، وبعده سطر واحد: "عدد المستويات 800، عدد الإيموجي {len(all_words)}."
مفيش أي كلام تاني.
"""

out = pathlib.Path("/downloads/pruffit-gemini-fix-levels-emoji.txt")
out.write_text(P, encoding="utf-8")
print("chars", len(P), "levels", len(gb6), "emoji words", len(all_words))
