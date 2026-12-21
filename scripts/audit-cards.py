"""Read every word card and report what a learner would trip over."""
import json, pathlib, re, collections, sys

root = pathlib.Path(".")
AR = re.compile(r"[\u0600-\u06FF]")
LATIN = re.compile(r"[A-Za-z]")

def load(name):
    out = []
    p = root / f"lib/{name}.ts"
    if not p.exists(): return out
    for line in p.read_text(encoding="utf-8").splitlines():
        s = line.strip()
        if s.startswith('{"id"') or s.startswith('{ "id"'):
            try: out.append(json.loads(s.rstrip(",")))
            except Exception as e: print("parse", name, e)
    return out

banks = ["wortbilder-data","bank-wortschatz","bank2-wortschatz","bank3-wortschatz","bank4-wortschatz",
         "bank5-wortschatz","bank6-wortschatz","bank7-wortschatz","bank8-wortschatz",
         "wortbilder-extra","wortbilder-extra-2","wortbilder-haushalt-koerper","wortbilder-kleidung",
         "wortbilder-natur-tiere","wortbilder-stadt-umwelt-medien"]
cards = []
for b in banks: cards += load(b)
print("cards:", len(cards))

problems = collections.defaultdict(list)
seen = {}
for c in cards:
    ident = c.get("id","?")
    wort = (c.get("wort") or "").strip()
    artikel = (c.get("artikel") or "").strip()
    plural = (c.get("plural") or "").strip()
    arab = (c.get("arabisch") or "").strip()
    niveau = c.get("niveau")
    beispiel = (c.get("beispiel") or "").strip()
    if not wort: problems["no word"].append(ident)
    if wort in seen: problems["duplicate word"].append(f"{wort} ({ident} / {seen[wort]})")
    seen[wort] = ident
    if not arab: problems["no arabic"].append(ident)
    elif LATIN.search(arab): problems["latin in arabic"].append(f"{wort}: {arab}")
    elif not AR.search(arab): problems["arabic missing letters"].append(f"{wort}: {arab}")
    if not niveau: problems["no level"].append(ident)
    # a noun needs an article and a plural, a verb or adjective must not have one
    looks_noun = wort[:1].isupper()
    if looks_noun:
        if artikel not in {"der","die","das"}: problems["noun without article"].append(f"{wort}: {artikel!r}")
        if not plural: problems["noun without plural"].append(wort)
    else:
        if artikel: problems["article on a non-noun"].append(f"{wort}: {artikel}")
    if beispiel and wort.lower() not in beispiel.lower():
        problems["word not in its example"].append(f"{wort}: {beispiel[:50]}")

for kind, items in sorted(problems.items(), key=lambda kv: -len(kv[1])):
    print(f"{kind}: {len(items)}")
    for item in items[:6]: print("   ", item)
