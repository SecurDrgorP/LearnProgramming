"""Makes assets/bank.js from every content.js: titles, words and quiz questions.
The warm-up page and the search on the home page read it. Run it after you change a content.js:
    python tools/make_bank.py
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def read(path):
    text = path.read_text(encoding='utf-8')
    return json.loads(text[text.index('{'):text.rindex('}') + 1])


bank = {}
for path in sorted(ROOT.glob('blocks/*/content.js')):
    block = read(path)
    for s in block['sessions']:
        bank[s['n']] = {'title': s['title'], 'icon': s['icon'], 'url': f"blocks/{block['folder']}/index.html", 'quiz': s['quiz'], 'words': [[w['word'], w['means']] for w in s['words']]}

rows = ',\n'.join(json.dumps(str(n)) + ': ' + json.dumps(s, ensure_ascii=False) for n, s in bank.items())
(ROOT / 'assets' / 'bank.js').write_text('/* Made by tools/make_bank.py. Do not change it by hand. */\nwindow.BANK = {\n' + rows + '\n};\n', encoding='utf-8')
print(len(bank), 'sessions,', sum(len(s['quiz']) for s in bank.values()), 'questions,', sum(len(s['words']) for s in bank.values()), 'words')
