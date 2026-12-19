import json
import pathlib
import re

s = pathlib.Path('/home/sandbox/pruffit/lib/hoeren-extra-2.ts').read_text()
m = re.search(r'id: "x3-b2-4",(?:(?!\n  \},).)*?transcript_de:\s*\n?\s*"((?:[^"\\]|\\.)*)"', s, re.S)
text = m.group(1).replace('\\"', '"')
rows = [{'src': '/audio/hoeren/x3-b2-4.mp3', 'transcript': text}]
out = pathlib.Path.home() / 'queue-compare.json'
out.write_text(json.dumps(rows, ensure_ascii=False, indent=1))
print('chars', len(text))
