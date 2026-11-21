"""Purpose: build review/2026-11-20-beefup/review.html from tonight's logs (numbers come from files, not narration).
Reads: develop batches L155+ (*.tsv, *.check.tsv, git log for committed), recheck/R*.result.tsv, SIZE dict below.
Usage: python review/2026-11-20-beefup/build_review.py"""
import pathlib, subprocess, collections, html, re

ROOT = pathlib.Path(__file__).resolve().parents[2]
D = ROOT / 'review/2026-11-06-develop'; B = D / 'batches'; OUT = pathlib.Path(__file__).with_name('review.html')
IDX = {l.split('\t')[0]: l.split('\t') for l in (B / 'index.tsv').read_text(encoding='utf-8').splitlines()[1:]}
# Site size (MB, uncompressed), measured 2026-11-20 on the deployed file list (CI run 42328806471) with today's content.
SIZE = {'before': 1052.0, 'after': 827.0, 'cap': 1000.0}

log = subprocess.run(['git', 'log', '--format=%h %s', '-80'], cwd=ROOT, capture_output=True, text=True, encoding='utf-8').stdout
SHA = {}
for line in reversed(log.splitlines()):
    if ' Lessons:' in line:
        for b in re.findall(r'\bL\d{3}\b', line): SHA[b] = line.split()[0]
def commit_of(b): return SHA.get(b, '')

rows, tot = [], collections.Counter()
for n in range(155, 349):
    b = f'L{n:03d}'; chk = B / f'{b}.check.tsv'; rep = B / f'{b}.report.md'
    if not rep.exists(): continue
    state = 'checked' if chk.exists() else 'written, awaiting check'
    c = collections.Counter()
    if chk.exists():
        for line in chk.read_text(encoding='utf-8').splitlines():
            x = line.split('\t')
            if len(x) < 5 or not x[2].strip().isdigit(): continue
            if x[1].startswith('old:'):
                c['old'] += x[4] == 'fixed'; c['noted'] += x[4] != 'fixed'; continue
            c['parts'] += 1; c['claims'] += int(x[2]); c['wrong'] += int(x[3])
    sha = commit_of(b) if chk.exists() else ''
    if sha: state = 'committed'
    topics = len((B / f'{b}.tsv').read_text(encoding='utf-8').splitlines())
    _, dom, course, *_ = IDX[b]
    rows.append((b, dom, course, topics, state, c, sha))
    if state == 'committed':
        tot['topics'] += topics; tot['batches'] += 1
        for k in ('parts', 'claims', 'wrong', 'old', 'noted'): tot[k] += c[k]

rc = collections.defaultdict(lambda: [0, 0, 0, 0])
for f in sorted((D / 'recheck').glob('R*.result.tsv')):
    for line in f.read_text(encoding='utf-8').splitlines():
        x = line.split('\t')
        if len(x) < 4 or not x[2].strip().isdigit(): continue
        k = x[1].split(':')[0]; r = rc[k]
        r[0] += 1; r[1] += int(x[2]); r[2] += int(x[3]); r[3] += int(x[3]) > 0
RC_LABEL = {'how': 'New How It\'s Best Learned', 'mis': 'New Common Misconceptions', 'q': 'New question answers/explanations', 'old': 'Older text a checker had fixed'}
rc_rows = [(RC_LABEL[k], *rc[k]) for k in ('how', 'mis', 'q', 'old') if k in rc]
rc_parts = sum(r[1] for r in rc_rows); rc_claims = sum(r[2] for r in rc_rows); rc_wrong = sum(r[3] for r in rc_rows)

def hbar(items, maxv, fmt, unit, cap=None, cap_label=''):
    """Horizontal single-series bar chart as inline SVG. items: [(label, value, tooltip)]."""
    W, LW, RH, PAD = 640, 230, 34, 60
    H = RH * len(items) + 34
    sx = lambda v: LW + (W - LW - PAD) * v / maxv
    out = [f'<svg viewBox="0 0 {W} {H}" role="img" class="chart" preserveAspectRatio="xMinYMin meet">']
    for i, (lab, v, tip) in enumerate(items):
        y = 10 + i * RH
        out.append(f'<text x="{LW-10}" y="{y+15}" text-anchor="end" class="lab">{html.escape(lab)}</text>')
        w = max(sx(v) - LW, 2)
        out.append(f'<g class="mark" data-tip="{html.escape(tip)}"><rect x="{LW}" y="{y}" width="{w:.1f}" height="20" rx="4" class="bar"/>'
                   f'<rect x="{LW}" y="{y-6}" width="{W-LW}" height="{RH}" fill="transparent"/></g>')
        if w > 110:  # wide bar: label inside its end, clear of the cap line and the right edge
            out.append(f'<text x="{LW + 8}" y="{y+15}" class="val in">{fmt(v)}{unit}</text>')
        else:
            out.append(f'<text x="{LW + w + 6:.1f}" y="{y+15}" class="val">{fmt(v)}{unit}</text>')
    base = 10 + len(items) * RH
    out.append(f'<line x1="{LW}" x2="{LW}" y1="4" y2="{base-8}" class="axis"/>')
    if cap is not None:
        x = sx(cap)
        out.append(f'<line x1="{x:.1f}" x2="{x:.1f}" y1="2" y2="{base-6}" class="cap"/>'
                   f'<text x="{x:.1f}" y="{base+10}" text-anchor="middle" class="caplab">{html.escape(cap_label)}</text>')
    out.append('</svg>')
    return ''.join(out)

rc_chart = hbar([(lab, 100 * w / c, f'{lab}: {w} of {c} claims wrong; {pw} of {p} parts had an error') for lab, p, c, w, pw in rc_rows],
                max(8, max(100 * w / c for _, _, c, w, _ in rc_rows) * 1.15), lambda v: f'{v:.1f}', '% of claims wrong')
size_chart = hbar([('Before (inline CSS on every page)', SIZE['before'], f"{SIZE['before']:.0f} MB"),
                   ('After (shared stylesheets)', SIZE['after'], f"{SIZE['after']:.0f} MB")],
                  1200, lambda v: f'{v:,.0f}', ' MB', cap=SIZE['cap'], cap_label='GitHub Pages cap, 1 GB')

def tr(cells): return '<tr>' + ''.join(f'<td>{c}</td>' for c in cells) + '</tr>'
batch_html = ''.join(tr([b, html.escape(course.replace('-', ' ')), t, f'<code>{sha}</code>' if sha else html.escape(s),
                         c['claims'] or '–', c['wrong'] if c['claims'] else '–', c['old'] if c['claims'] else '–'])
                     for b, dom, course, t, s, c, sha in rows)
rc_html = ''.join(tr([html.escape(l), p, c, w, f'{100*w/c:.1f}%', f'{pw} ({100*pw/p:.0f}%)']) for l, p, c, w, pw in rc_rows)

T = (OUT.with_name('template.html')).read_text(encoding='utf-8')
for k, v in {'RC_CHART': rc_chart, 'SIZE_CHART': size_chart, 'BATCH_ROWS': batch_html, 'RC_ROWS': rc_html,
             'N_BATCHES': tot['batches'], 'N_TOPICS': tot['topics'], 'N_CLAIMS': f"{tot['claims']:,}", 'N_WRONG': tot['wrong'],
             'PCT_WRONG': f"{100*tot['wrong']/max(tot['claims'],1):.1f}", 'N_OLD': tot['old'], 'N_NOTED': tot['noted'], 'RC_PARTS': rc_parts,
             'RC_CLAIMS': f'{rc_claims:,}', 'RC_WRONG': rc_wrong,
             'PENDING_SENTENCE': (lambda n: 'Every batch was committed when this page was built.' if n == 0 else
                                  f'{n} batches were still in progress when this page was built.')(sum(1 for r in rows if r[4] != 'committed'))}.items():
    T = T.replace('{{' + k + '}}', str(v))
OUT.write_text(T, encoding='utf-8')
print('wrote', OUT, '| committed', dict(tot), '| pending', sum(1 for r in rows if r[4] != 'committed'))
