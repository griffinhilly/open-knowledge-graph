"""Purpose: apply the CHECKED garble-sweep verdicts (batches/GBnn.check.tsv) to topic files, one exact line each.
RESTORE puts back the pre-March line from git (lines.json); REWRITE swaps in the checker-approved stem, keeping the line's
prefix and quote style. KEEP / JUDGE change nothing (JUDGE goes to judgment.tsv). A line that is no longer exactly the
softened one is skipped (someone changed it since), never guessed.
Usage: python apply_sweep.py GB01 [GB02 ...] [--dry]   -> writes applied.tsv / judgment.tsv / touched.txt"""
import sys, json, csv, pathlib, re, collections

HERE = pathlib.Path(__file__).parent; ROOT = HERE.parents[1]
LINES = json.loads((HERE / 'lines.json').read_text(encoding='utf-8'))
args = [a for a in sys.argv[1:] if not a.startswith('--')]; DRY = '--dry' in sys.argv
QRX = re.compile(r'^(\s*-?\s*question:\s*)(.*)$')
NL, CR, BS, DQ, SQ = chr(10), chr(13), chr(92), chr(34), chr(39)

def requote(prefix, body, stem):
    b = body.strip()
    if b.startswith(SQ): return prefix + SQ + stem.replace(SQ, SQ + SQ) + SQ
    return prefix + DQ + stem.replace(BS, BS + BS).replace(DQ, BS + DQ) + DQ

AP = HERE / 'applied.tsv'
done = {l.split('\t')[0] for l in AP.read_text(encoding='utf-8').splitlines()} if AP.exists() else set()
stat, applied, judge, edits = collections.Counter(), [], [], collections.defaultdict(list)
for b in args:
    for r in csv.DictReader(open(HERE / 'batches' / f'{b}.check.tsv', encoding='utf-8'), delimiter='\t'):
        gid, v = r['gid'].strip(), (r.get('final') or '').strip().upper()
        if gid in done: stat['already applied'] += 1; continue
        if v == 'KEEP': stat['keep'] += 1; continue
        if v == 'JUDGE': judge.append([gid, b, r.get('reason', '')]); stat['judge'] += 1; continue
        f, old, new = LINES[gid]
        if v == 'RESTORE': repl = old
        elif v == 'REWRITE':
            stem = (r.get('new_stem') or '').strip()
            if not stem or stem == '-': stat['rewrite without stem'] += 1; judge.append([gid, b, 'REWRITE without stem']); continue
            m = QRX.match(new); repl = requote(m.group(1), m.group(2), stem)
        else: stat[f'unknown verdict {v}'] += 1; continue
        edits[f].append((gid, v, new, repl))

touched = []
for f, es in edits.items():
    # Byte-exact I/O (newline=''): working-tree files are a mix of CRLF and LF; keep each file's own endings.
    p = ROOT / f; t = open(p, encoding='utf-8', newline='').read(); lines = t.split(NL); changed = False
    for gid, v, new, repl in es:
        idx = [i for i, l in enumerate(lines) if l.rstrip(CR) == new]
        if len(idx) != 1:
            stat['softened line not found once'] += 1; judge.append([gid, '-', 'softened line no longer present exactly once']); continue
        lines[idx[0]] = repl + (CR if lines[idx[0]].endswith(CR) else '')
        changed = True; stat[v.lower()] += 1; applied.append([gid, v, f])
    if changed:
        touched.append(f)
        if not DRY: open(p, 'w', encoding='utf-8', newline='').write(NL.join(lines))

print(('DRY ' if DRY else '') + 'applied', dict(stat), '| files', len(touched))
if not DRY:
    with open(AP, 'a', encoding='utf-8', newline='') as fh: csv.writer(fh, delimiter='\t', lineterminator=NL).writerows(applied)
    with open(HERE / 'judgment.tsv', 'a', encoding='utf-8', newline='') as fh: csv.writer(fh, delimiter='\t', lineterminator=NL).writerows(judge)
    (HERE / 'touched.txt').write_text(''.join(f + NL for f in touched), encoding='utf-8')
