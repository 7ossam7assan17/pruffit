import json
import pathlib
import re

rows = []
for path in ['/downloads/file-3282e3e7.json', '/downloads/file-3c58dcea.json']:
    d = json.load(open(path))
    rows += [{'src': "/audio/hoeren/%s.mp3" % t['id'], 'transcript': t['transcript_de']} for t in d['hoeren']]

s = pathlib.Path('/home/sandbox/pruffit/lib/hoeren-extra-3.ts').read_text()
pattern = re.compile(r'id: "(x4-[^"]+)",\s*\n\s*level: "[^"]+",\s*\n\s*part: \d+,\s*\n\s*title: "[^"]+",\s*\n\s*audioSrc: "([^"]+)",\s*\n\s*audioPending: true,\s*\n\s*transcript_de:\s*\n?\s*"((?:[^"\\]|\\.)*)"', re.S)
for m in pattern.finditer(s):
    rows.append({'src': m.group(2), 'transcript': m.group(3).replace('\\"', '"')})

out = pathlib.Path.home() / 'queue-all-pending.json'
out.write_text(json.dumps(rows, ensure_ascii=False, indent=1))
print('rows', len(rows))
