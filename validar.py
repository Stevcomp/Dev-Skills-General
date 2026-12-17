"""Rode com Python 3.9+ e Node.js 20+."""
import json
from pathlib import Path
import re
import sqlite3
import subprocess

root = Path(__file__).resolve().parent
for p in root.rglob('*.md'):
    texto = p.read_text(encoding='utf8')
    for link in re.findall(r'\]\(([^)]+)\)', texto):
        if not link.startswith(('https://', '#')):
            assert (p.parent / link.split('#')[0]).exists(), (p, link)
    if p.name == 'SKILL.md':
        cab = texto.split('---', 2)[1]
        assert 'name: ' + p.parent.name + '\n' in cab and 'description: "' in cab
json.loads((root/'ferramentas/vscode-settings.json').read_text(encoding='utf8'))
db = sqlite3.connect(':memory:')
db.executescript((root/'tecnologias/banco-de-dados/tenken.sql').read_text(encoding='utf8'))
assert list(db.execute('SELECT alunos FROM totais ORDER BY id')) == [(2,), (1,), (0,)]
for par in [(1,1),(2,999)]:
    try:
        db.execute('INSERT INTO matriculas VALUES (?,?)', par)
    except sqlite3.IntegrityError:
        continue
    raise ValueError('Matrícula inválida aceita')
print('Links locais, cabeçalhos, JSON e SQL conferidos.')
subprocess.run(['node','--test','tecnologias/javascript-node/rendfy.test.mjs'], cwd=root, check=True)
