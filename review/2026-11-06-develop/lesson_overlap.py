"""Purpose: list non-core lesson batches (L240-L348) and whether any of their files are busy in the garble sweep
(pending sweep batches, or the explanation-fix list). Writers must not edit a file the sweep may still change,
because each pipeline commits whole files by path.
Usage: python lesson_overlap.py GB21 GB23 GB24 ...   (the sweep batches not yet committed)"""
import csv, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
D = ROOT / 'review/2026-11-06-develop/batches'; G = ROOT / 'review/2026-12-04-garble'
busy = {}
for b in sys.argv[1:]:
    for r in csv.DictReader(open(G / 'batches' / f'{b}.tsv', encoding='utf-8'), delimiter='\t'): busy[r['file']] = b
cand = {r['gid']: r['file'] for r in csv.DictReader(open(G / 'candidates.tsv', encoding='utf-8'), delimiter='\t')}
for line in (G / 'explanation_flags.tsv').read_text(encoding='utf-8').splitlines():
    for g in re.findall(r'G\d{4}', line.split('\t')[0]):
        if g in cand: busy.setdefault(cand[g], 'expl')
for jl in (G / 'judgment.tsv').read_text(encoding='utf-8').splitlines() if (G / 'judgment.tsv').exists() else []:
    for g in re.findall(r'G\d{4}', jl.split('\t')[0] if jl else ''):
        if g in cand: busy.setdefault(cand[g], 'expl')
free, hit = [], []
for n in range(240, 349):
    p = D / f'L{n}.tsv'
    if not p.exists(): continue
    files = [l.split('\t')[0] for l in p.read_text(encoding='utf-8').splitlines() if l.strip()]
    clash = sorted({busy[f] for f in files if f in busy})
    (hit if clash else free).append((f'L{n}', len(files), clash, sum(1 for f in files if f in busy)))
print('free', len(free), ':', ' '.join(b for b, *_ in free))
print('clash', len(hit), ':', ' '.join(f'{b}({k} files: {",".join(c)})' for b, _, c, k in hit))
print('topics', sum(n for _, n, *_ in free + hit))
