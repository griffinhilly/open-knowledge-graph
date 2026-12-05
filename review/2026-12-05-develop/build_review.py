"""Purpose: build review/2026-12-05-develop/review.html, the Dec 5 status page (numbers come from files and git, not narration).
Reads: lesson batches L240-L348 (review/2026-11-06-develop/batches), the garble sweep, explanation, self-correction and
numbered-option records (review/2026-12-04-garble), the course repair (review/2026-11-06-develop/repair), follow-up leads,
git log since the Dec 4 wrap commit 43f2de431, and the latest usage reading.
Usage: python review/2026-12-05-develop/build_review.py [--wrap]   (--wrap counts the commit that ships this page)"""
import pathlib, subprocess, collections, html, re, sys, json

ROOT = pathlib.Path(__file__).resolve().parents[2]
D = ROOT / 'review/2026-11-06-develop'; B = D / 'batches'; G = ROOT / 'review/2026-12-04-garble'
HERE = pathlib.Path(__file__).parent; OUT = HERE / 'review.html'
BASE = '43f2de431'          # Dec 4 wrap commit = origin/master after the approved 88-commit push
IDX = {l.split('\t')[0]: l.split('\t') for l in (B / 'index.tsv').read_text(encoding='utf-8').splitlines()[1:]}
def git(*a): return subprocess.run(['git', *a], cwd=ROOT, capture_output=True, text=True, encoding='utf-8').stdout
def esc(s): return html.escape(str(s))

LOG = [l.split(' ', 1) for l in git('log', '--format=%h %s', f'{BASE}..HEAD').splitlines()]
THEIRS = [h for h, s in LOG if s.startswith(('Interactive explainers', 'Explainer'))]   # okg-explainers' commits
MINE = len(LOG) - len(THEIRS) + ('--wrap' in sys.argv)
SHA = {}
for h, s in reversed(LOG):
    if s.startswith('Lessons:'):
        for b in re.findall(r'\bL\d{3}\b', s): SHA[b] = h
def first(pat):
    for h, s in LOG:
        if re.search(pat, s): return h
    return ''
def allc(pat): return ' '.join(h for h, s in reversed(LOG) if re.search(pat, s))

# ---- lesson batches committed since the Dec 4 wrap
rows, tot, by_course = [], collections.Counter(), collections.defaultdict(collections.Counter)
for n in range(240, 349):
    b = f'L{n:03d}'; chk = B / f'{b}.check.tsv'
    if not (B / f'{b}.report.md').exists(): continue
    c = collections.Counter()
    if chk.exists():
        for line in chk.read_text(encoding='utf-8').splitlines():
            x = line.split('\t')
            if len(x) < 5 or not x[2].strip().isdigit(): continue
            if x[1].startswith('old:'):
                fixed = x[4].strip() == 'fixed'; c['old'] += fixed; c['noted'] += not fixed; continue
            c['parts'] += 1; c['claims'] += int(x[2]); c['wrong'] += int(x[3])
    sha = SHA.get(b, ''); second = any((B / f'{b}.{s}').exists() for s in ('check2.tsv', 'q0check.tsv'))
    state = 'committed' if sha else ('checked' if chk.exists() else 'written, in check')
    topics = len((B / f'{b}.tsv').read_text(encoding='utf-8').splitlines()); course = IDX[b][2]
    rows.append((b, course, topics, state, c, sha, second))
    if sha:
        tot['topics'] += topics; tot['batches'] += 1; tot['second'] += second
        for k in ('parts', 'claims', 'wrong', 'old', 'noted'): tot[k] += c[k]
        bc = by_course[course.replace('-', ' ')]; bc['topics'] += topics
        for k in ('claims', 'wrong', 'old'): bc[k] += c[k]
pending = [r for r in rows if r[3] != 'committed']
left = [n for n in range(240, 349) if not (B / f'L{n:03d}.report.md').exists()]
left_topics = sum(len((B / f'L{n:03d}.tsv').read_text(encoding='utf-8').splitlines()) for n in left)

# ---- the passes
def finals(paths, key=1):
    c = collections.Counter()
    for p in paths:
        for l in p.read_text(encoding='utf-8').splitlines()[1:]:
            x = l.split('\t')
            if len(x) > key and x[0].strip() and x[key].strip(): c[x[key].split()[0]] += 1
    return c
GB = finals(sorted((G / 'batches').glob('GB*.check.tsv')))
GB_FILES = len({l.split('\t')[2] for l in (G / 'applied.tsv').read_text(encoding='utf-8').splitlines() if l.count('\t') >= 2})
EX = finals(sorted((G / 'expl').glob('EX0?.check.tsv')))
RP = finals(sorted((D / 'repair').glob('R0?.check.tsv')))
SC = finals([G / 'selfcorr/SC01.check.tsv'])
ON = finals(sorted((G / 'optnum').glob('ON0?.check.tsv')))
def prow(name, what, c, commit):
    n = sum(c.values()); hs = ' '.join(f'<code>{h}</code>' for h in commit.split())
    return (f'<tr><td>{esc(name)}</td><td>{n:,}</td><td>{c["OK"]:,}</td><td>{c["CORRECTED"]}</td>'
            f'<td>{c["NO-CHANGE"]}</td><td>{c["HUMAN"]}</td><td style="white-space:normal">{hs}</td></tr>')
PASS_ROWS = ''.join([
    prow('Explanation fixes', 'explanations the sweep sent on, plus flagged ones', EX, allc(r'explanation fixes EX0')),
    prow('Contemporary art repair', 'a course with placeholder Core Ideas', RP, allc(r'^Contemporary art')),
    prow('Self-correction leftovers', '"Wait, actually" left in questions', SC, allc(r'self-correction leftovers')),
    prow('Numbered option references', '"Option 0" style references', ON, allc(r'numbered option references')),
])
LEADS = [l.split('\t', 1) for l in (G / 'followup_leads.tsv').read_text(encoding='utf-8').splitlines() if l.strip()]
LEAD_ITEMS = ''.join(f'<li><code>{esc(a)}</code>: {esc(b[0] if b else "")}</li>' for a, *b in LEADS)

# ---- usage
try:
    rd = json.loads(pathlib.Path('C:/Users/griff/Projects/_scratch/usage-gate/reading.json').read_text(encoding='utf-8'))
    USAGE = float(rd['pct']); LEFT_S = rd['resets_at'] - rd['ts']
except Exception:
    USAGE, LEFT_S = float('nan'), float('nan')
DAYS_LEFT = LEFT_S / 86400; EVEN = 100 * (1 - LEFT_S / (7 * 86400))
PER_BATCH = 0.5             # points per lesson batch (writer + checker), measured 19:56-21:07 on Dec 5: ~8 points over ~15 batches

def hbar(items, maxv, fmt, unit):
    """Horizontal single-series bar chart as inline SVG. items: [(label, value, tooltip)]."""
    W, LW, RH, PAD = 640, 230, 30, 60
    H = RH * len(items) + 20
    sx = lambda v: LW + (W - LW - PAD) * v / maxv
    out = [f'<svg viewBox="0 0 {W} {H}" role="img" class="chart" preserveAspectRatio="xMinYMin meet">']
    for i, (lab, v, tip) in enumerate(items):
        y = 8 + i * RH; w = max(sx(v) - LW, 2)
        out.append(f'<text x="{LW-10}" y="{y+14}" text-anchor="end" class="lab">{esc(lab)}</text>')
        out.append(f'<g class="mark" data-tip="{esc(tip)}"><rect x="{LW}" y="{y}" width="{w:.1f}" height="18" rx="4" class="bar"/>'
                   f'<rect x="{LW}" y="{y-6}" width="{W-LW}" height="{RH}" fill="transparent"/></g>')
        out.append(f'<text x="{LW + 8 if w > 90 else LW + w + 6:.1f}" y="{y+14}" class="val{" in" if w > 90 else ""}">{fmt(v)}{unit}</text>')
    out.append(f'<line x1="{LW}" x2="{LW}" y1="2" y2="{8 + len(items) * RH - 6}" class="axis"/></svg>')
    return ''.join(out)
courses = sorted([kv for kv in by_course.items() if kv[1]['topics'] >= 10], key=lambda kv: -kv[1]['old'] / kv[1]['topics'])
OLD_CHART = hbar([(k, 10 * v['old'] / v['topics'],
                   f"{k}: {v['old']} older errors fixed in {v['topics']} topics; new text {v['wrong']} wrong of {v['claims']} claims")
                  for k, v in courses], max(10 * v['old'] / v['topics'] for _, v in courses) * 1.12, lambda v: f'{v:.1f}', '') if courses else ''

def tr(cells): return '<tr>' + ''.join(f'<td>{c}</td>' for c in cells) + '</tr>'
BATCH_ROWS = ''.join(tr([b + (' ²' if sec else ''), esc(course.replace('-', ' ')), t, f'<code>{sha}</code>' if sha else esc(s),
                         c['claims'] or '–', c['wrong'] if c['claims'] else '–', c['old'] if c['claims'] else '–'])
                     for b, course, t, s, c, sha, sec in rows)

T = (HERE / 'template.part').read_text(encoding='utf-8').replace(
    '{{STYLE}}', (ROOT / 'review/2026-12-04-develop/style.part').read_text(encoding='utf-8'))
LEFT_COST = PER_BATCH * len(left)
vals = {'DAYS_LEFT': f'{DAYS_LEFT:.1f}', 'EVEN': f'{EVEN:.0f}', 'LEFT_COST': f'{LEFT_COST:.0f}', 'FULL_END': f'{USAGE + LEFT_COST:.0f}',
        'THROTTLE_DAYS': f'{LEFT_COST / 10:.0f}', 'MINE': MINE, 'THEIRS': len(THEIRS), 'THEIRS_LIST': ', '.join(THEIRS), 'USAGE': f'{USAGE:.0f}',
        'GB_TOTAL': f'{sum(GB.values()):,}', 'GB_RESTORE': f"{GB['RESTORE']:,}", 'GB_REWRITE': GB['REWRITE'], 'GB_KEEP': GB['KEEP'],
        'GB_JUDGE': GB['JUDGE'], 'GB_COMMITS': len(allc(r'garble sweep GB').split()), 'GB_FILES': f'{GB_FILES:,}', 'PASS_ROWS': PASS_ROWS, 'LEAD_ITEMS': LEAD_ITEMS, 'N_LEADS': len(LEADS),
        'QUIZ_SHA': first(r'^Quiz: remap'), 'SYNTH_SHA': first(r'^Synthetic control'),
        'N_BATCHES': tot['batches'], 'N_TOPICS': tot['topics'], 'N_CLAIMS': f"{tot['claims']:,}", 'N_WRONG': tot['wrong'],
        'PCT_WRONG': f"{100 * tot['wrong'] / max(tot['claims'], 1):.1f}", 'N_OLD': f"{tot['old']:,}", 'N_NOTED': tot['noted'],
        'N_SECOND': tot['second'], 'OLD_PER10': f"{10 * tot['old'] / max(tot['topics'], 1):.1f}", 'OLD_CHART': OLD_CHART,
        'BATCH_ROWS': BATCH_ROWS, 'LEFT': len(left), 'LEFT_TOPICS': f'{left_topics:,}',
        'PENDING': f'{len(pending)} batches were still in writing or checking when this page was built.' if pending else
                   'Every batch started today was committed when this page was built.'}
for k, v in vals.items(): T = T.replace('{{' + k + '}}', str(v))
assert '{{' not in T, re.findall(r'\{\{\w+\}\}', T)
OUT.write_text(T, encoding='utf-8')
print('wrote', OUT, '| mine', MINE, 'theirs', len(THEIRS), '| lessons', dict(tot), '| pending', len(pending), '| left', len(left), left_topics,
      '| GB', dict(GB), '| EX', dict(EX), '| R', dict(RP), '| SC', dict(SC), '| ON', dict(ON), '| usage', USAGE)
