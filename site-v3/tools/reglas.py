# Junta las reglas del repositorio de bluetardigrade con su nombre con tildes, su traducción y el paso del ataque.
# Uso: python -I tools/reglas.py <carpeta de bluetardigrade>   ->  src/datos/reglas.json
import sys, glob, re, yaml, json, unicodedata, collections, os
sys.stdout.reconfigure(encoding='utf-8')
base = sys.argv[1]
aqui = os.path.dirname(os.path.abspath(sys.argv[0]))
PASO = {'reconnaissance':'mirar','initial-access':'entrar','execution':'ejecutar','persistence':'quedarse','privilege-escalation':'subir','defense-evasion':'esconderse','credential-access':'claves','discovery':'explorar','lateral-movement':'saltar','collection':'recoger','command-and-control':'mando','exfiltration':'sacar','impact':'romper'}
crudas = []
for f in sorted(glob.glob(base + '/rules/**/*.y*ml', recursive=True)):
    for d in yaml.safe_load_all(open(f, encoding='utf-8')):
        crudas += d if isinstance(d, list) else d.get('rules', [d])
filas = [l.rstrip('\n').split('\t') for l in open(aqui + '/reglas.tsv', encoding='utf-8') if l.strip()]
frases = [l.rstrip('\n').split('\t') for l in open(aqui + '/frases.tsv', encoding='utf-8') if l.strip()]
assert len(filas) == len(frases) == len(crudas) == 132, (len(filas), len(frases), len(crudas))
assert [f[0] for f in filas] == [f[0] for f in frases]
llano = lambda s: re.sub(r'[^a-z0-9]+', ' ', unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()).split()
out, raros = [], []
for (n, paso, es, en), (_, fes, fen), r in zip(filas, frases, crudas):
    tags = [str(t).lower() for t in r.get('tags') or []]
    tac = [t[7:] for t in tags if t.startswith('attack.') and not re.match(r'attack\.t\d', t)]
    tec = [t[7:].upper() for t in tags if re.match(r'attack\.t\d', t)]
    comunes = len(set(llano(es)) & set(llano(r['name']))) / max(1, len(set(llano(r['name']))))
    if comunes < .7: raros.append((n, r['name'], es))
    if tac and PASO[tac[0]] != paso: raros.append((n, 'PASO', tac, paso))
    if not tac and not tec and paso != 'red': raros.append((n, 'SIN TECNICA', paso))
    out.append({'id': r['id'], 'n': [es, en], 'f': [fes, fen], 'p': paso, 's': r['severity'], 't': tec})
print('por revisar:', raros)
c = collections.Counter(x['p'] for x in out)
print(c, sum(c.values()))
print('severidad', collections.Counter(x['s'] for x in out))
print('tecnicas', len({t for x in out for t in x['t']}))
json.dump(out, open(aqui + '/../src/datos/reglas.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(os.path.getsize(aqui + '/../src/datos/reglas.json'), 'bytes')
