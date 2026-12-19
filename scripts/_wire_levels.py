import pathlib

# --- lesen page: include the generated bank ---
p = pathlib.Path('app/lesen/page.tsx'); s = p.read_text()
if 'BANK_LESEN' not in s:
    s = s.replace('import { READING_EXTRA_3 } from "@/lib/lesen-extra-3";',
                  'import { READING_EXTRA_3 } from "@/lib/lesen-extra-3";\nimport { BANK_LESEN } from "@/lib/bank-lesen";')
    s = s.replace('return [...READING_TESTS, ...READING_EXTRA, ...READING_EXTRA_3].map',
                  'return [...READING_TESTS, ...READING_EXTRA, ...READING_EXTRA_3, ...BANK_LESEN].map')
    p.write_text(s); print('lesen page wired')

# --- lesen client tabs ---
p = pathlib.Path('app/lesen/LesenClient.tsx'); s = p.read_text()
s = s.replace('{(["B1", "B2"] as const).map((level) => (', '{(["A1", "A2", "B1", "B2"] as const).map((level) => (')
p.write_text(s); print('lesen tabs')

# --- hoeren page ---
p = pathlib.Path('app/hoeren/page.tsx'); s = p.read_text()
if 'BANK_HOEREN' not in s:
    s = s.replace('import { PRACTICE_TEXTS } from "@/lib/hoeren-data";',
                  'import { PRACTICE_TEXTS } from "@/lib/hoeren-data";\nimport { BANK_HOEREN } from "@/lib/bank-hoeren";')
    s = s.replace('return PRACTICE_TEXTS.map((text) => ({', 'return [...PRACTICE_TEXTS, ...BANK_HOEREN].map((text) => ({')
    p.write_text(s); print('hoeren page wired')

# --- hoeren client ---
p = pathlib.Path('app/hoeren/HoerenClient.tsx'); s = p.read_text()
s = s.replace('const [level, setLevel] = useState<"B1" | "B2">("B1");',
              'const [level, setLevel] = useState<"A1" | "A2" | "B1" | "B2">("B1");')
s = s.replace('{(["B1", "B2"] as const).map((option) => (', '{(["A1", "A2", "B1", "B2"] as const).map((option) => (')
s = s.replace('''                <span className="text-xs text-slate-400">
                  {level === "B1"
                    ? "نمط Goethe B1 – Hören Teil 1"
                    : `تدريب استماع B2 — أجزاء ${b2Parts.join(" و")}`}
                </span>''', '''                <span className="text-xs text-slate-400">
                  {level === "B1"
                    ? "نمط Goethe B1 – Hören Teil 1"
                    : level === "B2"
                      ? `تدريب استماع B2 — أجزاء ${b2Parts.join(" و")}`
                      : `نمط Goethe ${level} – Hören`}
                </span>''')
s = s.replace('''              <h1 className="text-lg font-bold">
                {level === "B1" ? "نصوص B1 — كل نص تسمعه مرتين" : `${texts.length} نصوص B2، كل نص تسمعه مرتين`}
              </h1>''', '''              <h1 className="text-lg font-bold">
                {level === "B1" ? "نصوص B1 — كل نص تسمعه مرتين" : `${texts.length} نصوص ${level}، كل نص تسمعه مرتين`}
              </h1>''')
s = s.replace('              {level === "B2" && (', '              {level !== "B1" && (')
p.write_text(s); print('hoeren client')
