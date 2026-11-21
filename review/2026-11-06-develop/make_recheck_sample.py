"""Purpose: draw the stratified residual-error re-check sample from committed checker logs.
Strata (parts): how 60, mis 60, old: 50 (checker fixes to older text), q-fills 30. Seed fixed.
Writes recheck/R01..R08.tsv: <path>\t<part>\t<batch>\t<checker verdict>\t<checker note>.
Usage: python review/2026-11-06-develop/make_recheck_sample.py"""
import pathlib, random, collections
D = pathlib.Path('review/2026-11-06-develop'); B = D / 'batches'; R = D / 'recheck'; R.mkdir(exist_ok=True)
QUOTA = {'how': 60, 'mis': 60, 'old': 50, 'q': 30}
N_AGENTS = 8
pool = collections.defaultdict(list)
for f in sorted(B.glob('L*.check.tsv')):
    batch = f.name.split('.')[0]
    for line in f.read_text(encoding='utf-8').splitlines():
        c = line.split('\t')
        if len(c) < 5 or not pathlib.Path(c[0]).exists(): continue
        kind = c[1].split(':')[0]
        if kind in QUOTA: pool[kind].append((c[0], c[1], batch, c[4], c[5] if len(c) > 5 else ''))
rng = random.Random(20261120)
sample = []
for kind, n in QUOTA.items():
    sample += rng.sample(pool[kind], n)
rng.shuffle(sample)
for i in range(N_AGENTS):
    part = sorted(sample[i::N_AGENTS])
    (R / f'R{i+1:02d}.tsv').write_text(''.join('\t'.join(x) + '\n' for x in part), encoding='utf-8')
print({k: len(v) for k, v in pool.items()}, '| sampled', len(sample), 'into', N_AGENTS, 'files')
