"""Purpose: find question lines (stem, answer, explanation) where the generator left its own self-correction in the text
("Wait — actually", "let me recalculate", "Hmm,"); such items often carry a wrong key too. Writes selfcorr/SCnn.tsv
(item, file, line, snippet) for a fixer, skipping files in lesson batches that are in flight (passed as args).
Usage: python make_selfcorr.py [--optnum] [--per 30] L249 L251 ...   (in-flight lesson batches)"""
import re, sys, pathlib, csv
ROOT = pathlib.Path(__file__).resolve().parents[2]; OUT = pathlib.Path(__file__).parent / 'selfcorr'
args = sys.argv[1:]; PER = 30
OPTNUM = '--optnum' in args   # instead: explanations that cite options by number ("Option 0"), while pages show A-D
if OPTNUM: args.remove('--optnum'); OUT = OUT.parent / 'optnum'
if '--per' in args: i = args.index('--per'); PER = int(args[i + 1]); del args[i:i + 2]
busy = set()
for b in args:
    for l in (ROOT / 'review/2026-11-06-develop/batches' / f'{b}.tsv').read_text(encoding='utf-8').splitlines():
        if l.strip(): busy.add(l.split('\t')[0])
FIELD = re.compile(r'^\s*(-\s*)?(question|answer|explanation):')
PAT = re.compile(r"\b[Ww]ait\s*(—|–|,\s*(actually|no\b|that|let|this))|\bHmm\b|\bhmm,|[Ll]et me (re|check|redo|try|think)|"
                 r"I made an? (error|mistake)|[Cc]orrection:|[Oo]n second thought|[Aa]ctually,? (wait\b|no,|let)|that's not right|"
                 r"[Rr]e-?reading the stem")
if OPTNUM: PAT = re.compile(r'\b[Oo]ptions? \(?[0-9]\b')
rows, skipped = [], 0
for p in sorted((ROOT / 'domains').rglob('*.md')):
    rel = p.relative_to(ROOT).as_posix()
    for n, line in enumerate(p.read_text(encoding='utf-8', errors='replace').splitlines(), 1):
        if not FIELD.match(line) or 'HMM' in line: continue
        m = PAT.search(line)
        if not m: continue
        if rel in busy: skipped += 1; continue
        s = max(0, m.start() - 160); rows.append([rel, n, line[s:m.end() + 160].replace('\t', ' ')])
OUT.mkdir(exist_ok=True)
nb = max(1, -(-len(rows) // PER)); size = -(-len(rows) // nb)
batches, cur = [], []   # keep all rows of one file in one batch, so two fixers never edit the same file
for f in dict.fromkeys(r[0] for r in rows):
    grp = [r for r in rows if r[0] == f]
    if cur and len(cur) + len(grp) > size: batches.append(cur); cur = []
    cur += grp
if cur: batches.append(cur)
for k, bt in enumerate(batches):
    with open(OUT / (f'ON{k+1:02d}.tsv' if OPTNUM else f'SC{k+1:02d}.tsv'), 'w', encoding='utf-8', newline='') as fh:
        w = csv.writer(fh, delimiter='\t', lineterminator='\n'); w.writerow(['item', 'file', 'line', 'snippet'])
        for i, r in enumerate(bt): w.writerow([('N' if OPTNUM else 'S') + f'{k+1:02d}-{i+1:02d}'] + r)
print('lines', len(rows), '| files', len({r[0] for r in rows}), '| batches', len(batches), [len(b) for b in batches],
      '| skipped (in-flight lessons)', skipped)
