"""Purpose: list every true/false stem softened by the Mar 26 rewrite (fd5fb8629) that is still in the file unchanged,
and split them into review batches.
Outputs (this folder): candidates.tsv (gid, file, line, original, softened, answer, explanation);
         lines.json {gid: [file, original_line, softened_line]} (exact YAML lines, used by apply_sweep.py);
         batches/GBnn.tsv (~150 stems each, file order so a domain/course stays together).
Usage: python review/2026-12-04-garble/make_candidates.py"""
import subprocess, pathlib, re, collections, csv, json

ROOT = pathlib.Path(__file__).resolve().parents[2]
HERE = pathlib.Path(__file__).parent
HDR = ['gid', 'file', 'line', 'original', 'softened', 'answer', 'explanation']

diff = subprocess.run(['git', 'show', '--format=', '-U0', 'fd5fb8629', '--', 'domains'], cwd=ROOT,
                      capture_output=True, text=True, encoding='utf-8').stdout
pairs, cur, minus = [], None, []
for line in diff.splitlines():
    if line.startswith('+++ b/'): cur = line[6:]; minus = []
    elif line.startswith('--- '): continue
    elif line.startswith('-'): minus.append(line[1:])
    elif line.startswith('+') and cur: pairs.append((cur, minus.pop(0) if minus else '', line[1:]))

qrx = re.compile(r'^\s*-?\s*question:\s*(.*)$')
stat, rows, LINES = collections.Counter(), [], {}
for f, old, new in pairs:
    p = ROOT / f
    if not p.exists(): stat['file gone'] += 1; continue
    lines = p.read_text(encoding='utf-8').splitlines()
    hits = [i for i, l in enumerate(lines) if l == new]
    if not hits: stat['changed since'] += 1; continue
    i = hits[0]
    stem_new = qrx.sub(r'\1', new).strip().strip('"'); stem_old = qrx.sub(r'\1', old).strip().strip('"')
    ans, expl = '', ''
    for j in range(i + 1, min(i + 12, len(lines))):
        if re.match(r'^\s*-\s*question:', lines[j]): break
        m = re.match(r'^\s*answer:\s*(.*)$', lines[j])
        if m and not ans: ans = m.group(1).strip()
        m = re.match(r'^\s*explanation:\s*(.*)$', lines[j])
        if m and not expl: expl = m.group(1).strip().strip('"')
    stat['still present'] += 1
    gid = f'G{len(rows)+1:04d}'
    rows.append([gid, f, i + 1, stem_old, stem_new, ans, expl]); LINES[gid] = [f, old, new]

def write(path, rs):
    with open(path, 'w', encoding='utf-8', newline='') as fh:
        w = csv.writer(fh, delimiter='\t', lineterminator='\n'); w.writerow(HDR); w.writerows(rs)

write(HERE / 'candidates.tsv', rows)
(HERE / 'lines.json').write_text(json.dumps(LINES, ensure_ascii=False, indent=0), encoding='utf-8')
B = HERE / 'batches'; B.mkdir(exist_ok=True)
n = (len(rows) + 149) // 150; size = -(-len(rows) // n)
for k in range(n): write(B / f'GB{k+1:02d}.tsv', rows[k*size:(k+1)*size])
print('pairs', len(pairs), dict(stat), '| answers', collections.Counter(r[5] for r in rows).most_common(4),
      '| files', len({r[1] for r in rows}), '| batches', n, 'x', size)
