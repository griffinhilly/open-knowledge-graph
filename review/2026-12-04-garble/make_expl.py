"""Purpose: build the explanation-fix inputs (expl/EXnn.tsv) from the sweep's JUDGE rows (checked final verdicts) and
explanation_flags.tsv (errors reviewers reported in rows whose stem was otherwise fine). One item per gid; problems merged.
Usage: python make_expl.py [--per 30]"""
import csv, pathlib, re, sys, collections

HERE = pathlib.Path(__file__).parent; B = HERE / 'batches'; OUT = HERE / 'expl'
PER = int(sys.argv[sys.argv.index('--per') + 1]) if '--per' in sys.argv else 30
CAND = {r['gid']: r for r in csv.DictReader(open(HERE / 'candidates.tsv', encoding='utf-8'), delimiter='\t')}
probs = collections.defaultdict(list)

for chk in sorted(B.glob('GB*.check.tsv')):
    b = chk.name.split('.')[0]
    first = {r['gid']: r for r in csv.DictReader(open(B / f'{b}.verdicts.tsv', encoding='utf-8'), delimiter='\t')}
    for r in csv.DictReader(open(chk, encoding='utf-8'), delimiter='\t'):
        if (r.get('final') or '').strip().upper() != 'JUDGE': continue
        g = r['gid'].strip(); notes = [first.get(g, {}).get('reason', ''), r.get('reason', '')]
        probs[g].append('JUDGE: ' + ' | '.join(n.strip() for n in notes if n and n.strip()))

for line in (HERE / 'explanation_flags.tsv').read_text(encoding='utf-8').splitlines():
    if not line.strip(): continue
    ids, where, problem = (line.split('\t') + ['', ''])[:3]
    for g in re.findall(r'G\d{4}', ids): probs[g].append(f'FLAG ({where}): {problem}')

rows = []
for g in sorted(probs, key=lambda g: CAND[g]['file'] if g in CAND else g):
    c = CAND.get(g, {})
    rows.append([g, c.get('file', '?'), c.get('line', '?'), ' || '.join(dict.fromkeys(probs[g])),
                 c.get('original', ''), c.get('softened', ''), c.get('answer', '')])
OUT.mkdir(exist_ok=True)
n = max(1, -(-len(rows) // PER)); size = -(-len(rows) // n)
for k in range(n):
    with open(OUT / f'EX{k+1:02d}.tsv', 'w', encoding='utf-8', newline='') as fh:
        w = csv.writer(fh, delimiter='\t', lineterminator='\n')
        w.writerow(['item', 'gid', 'file', 'line', 'problem', 'original_stem', 'current_stem', 'answer'])
        for i, r in enumerate(rows[k*size:(k+1)*size]): w.writerow([f'X{k+1:02d}-{i+1:02d}'] + r)
print('items', len(rows), '| files', len({r[1] for r in rows}), '| batches', n, 'x', size,
      '| judge', sum(1 for g in probs if any(p.startswith('JUDGE') for p in probs[g])), '| flag-only',
      sum(1 for g in probs if all(p.startswith('FLAG') for p in probs[g])))
