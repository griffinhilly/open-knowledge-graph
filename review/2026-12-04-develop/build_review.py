"""Purpose: build review/2026-12-04-develop/review.html from tonight's logs (numbers come from files, not narration).
Reads: develop batches L201+ (*.tsv, *.check.tsv, *.report.md), git log (commit per batch, unpushed count),
       a grep of domains/ for the garbled-stem marker, edges/so_*.tsv and bt_*.tsv sizes.
Usage: python review/2026-12-04-develop/build_review.py"""
import pathlib, subprocess, collections, html, re

ROOT = pathlib.Path(__file__).resolve().parents[2]
D = ROOT / 'review/2026-11-06-develop'; B = D / 'batches'; HERE = pathlib.Path(__file__).parent
OUT = HERE / 'review.html'
IDX = {l.split('\t')[0]: l.split('\t') for l in (B / 'index.tsv').read_text(encoding='utf-8').splitlines()[1:]}
def git(*a): return subprocess.run(['git', *a], cwd=ROOT, capture_output=True, text=True, encoding='utf-8').stdout

SHA = {}
for line in reversed(git('log', '--format=%h %s', 'd1ae84c9d..HEAD').splitlines()):
    if ' Lessons:' in line:
        for b in re.findall(r'\bL\d{3}\b', line): SHA[b] = line.split()[0]
UNPUSHED = int(git('rev-list', '--count', 'origin/master..HEAD').strip() or 0)
# --wrap: the page ships in one more local commit (the wrap commit), so count it. 2026-12-04.
import sys
UNPUSHED += '--wrap' in sys.argv

GARBLE = re.compile(r'garbl|soften|hedg|seldom|absolute', re.I)
rows, tot, by_course = [], collections.Counter(), collections.defaultdict(collections.Counter)
for n in range(201, 349):
    b = f'L{n:03d}'; chk = B / f'{b}.check.tsv'; rep = B / f'{b}.report.md'
    if not rep.exists(): continue
    c = collections.Counter()
    if chk.exists():
        for line in chk.read_text(encoding='utf-8').splitlines():
            x = line.split('\t')
            if len(x) < 5 or not x[2].strip().isdigit(): continue
            if x[1].startswith('old:'):
                fixed = x[4].strip() == 'fixed'
                c['old'] += fixed; c['noted'] += not fixed
                c['garble'] += fixed and bool(GARBLE.search(x[5] if len(x) > 5 else ''))
                continue
            c['parts'] += 1; c['claims'] += int(x[2]); c['wrong'] += int(x[3])
    sha = SHA.get(b, '')
    state = 'committed' if sha else ('checked' if chk.exists() else 'written, awaiting check')
    topics = len((B / f'{b}.tsv').read_text(encoding='utf-8').splitlines())
    _, dom, course, *_ = IDX[b]
    rows.append((b, dom, course, topics, state, c, sha))
    if sha:
        tot['topics'] += topics; tot['batches'] += 1
        for k in ('parts', 'claims', 'wrong', 'old', 'noted', 'garble'): tot[k] += c[k]
        bc = by_course[course.replace('-', ' ')]; bc['topics'] += topics
        for k in ('claims', 'wrong', 'old'): bc[k] += c[k]
pending = sum(1 for r in rows if r[4] != 'committed')

# Corpus-wide spread of the garbled-stem marker (verified by grep on 2026-12-04: 181 files, 19 domains).
seldom = [p for p in (ROOT / 'domains').rglob('*.md') if 'can seldom' in p.read_text(encoding='utf-8', errors='ignore')]
seldom_domains = len({p.relative_to(ROOT / 'domains').parts[0] for p in seldom})
# Topic files still at status: draft (found 2026-12-04: 932), against the project note that all topics are validated.
n_draft = sum(1 for p in (ROOT / 'domains').rglob('*.md') if not p.name.startswith('_')
              and re.search(r'(?m)^status: draft\s*$', p.read_text(encoding='utf-8', errors='ignore').split('\n---', 1)[0]))

E = D / 'edges'
def nlines(p): return sum(1 for l in p.read_text(encoding='utf-8').splitlines() if l.strip()) if p.exists() else 0
EDGE_NEW = sum(nlines(E / f) for f in ('bt_economics.tsv', 'bt_language-and-communication.tsv', 'bt_literature_p00.tsv', 'bt_literature_p01.tsv')) \
           + nlines(E / 'bt_history.tsv') - nlines(E / 'bt_history.verdicts.tsv')
SO = sum(nlines(E / f'so_{s}.tsv') for s in ('bt_mathematics_p00', 'bt_mathematics_p01', 'zero_p00', 'zero_p01',
                                             'bt_computer-science_p00', 'bt_computer-science_p01', 'bt_earth-and-space-sciences'))
# Edge inputs: judged tonight (verdicts file present) or still open. Applied counts come from edges/applied_tonight.tsv if present.
EDGE_INPUTS = {'history': ['bt_history'], 'literature': ['bt_literature_p00', 'bt_literature_p01'],
               'language': ['bt_language-and-communication'], 'economics': ['bt_economics']}
SO_INPUTS = {'math': ['bt_mathematics_p00', 'bt_mathematics_p01'], 'no-prerequisite topics': ['zero_p00', 'zero_p01'],
             'computer science': ['bt_computer-science_p00', 'bt_computer-science_p01'], 'earth science': ['bt_earth-and-space-sciences']}
def judged(stem): return nlines(E / f'{stem}.verdicts.tsv') >= nlines(E / f'{stem}.tsv') > 0
open_edges = [k for k, v in EDGE_INPUTS.items() if not all(judged(s) for s in v)]
open_so = [k for k, v in SO_INPUTS.items() if not all(judged('so_' + s) for s in v)]
EDGE_ITEMS = ''
if open_edges:
    EDGE_ITEMS += f"<li>Edge reviews not finished tonight: {', '.join(open_edges)} ({EDGE_NEW:,} candidate prerequisite links not yet judged).</li>"
if open_so:
    EDGE_ITEMS += f"<li>Second opinions not finished tonight: {', '.join(open_so)}. A medium-confidence link is applied only when two reviewers agree.</li>"
# Tonight's applied edges = ledger lines not present at the Nov 20 wrapup commit (d1ae84c9d).
before = set(git('show', 'd1ae84c9d:review/2026-11-06-develop/edges/applied.tsv').splitlines())
tonight = [l for l in (E / 'applied.tsv').read_text(encoding='utf-8').splitlines() if l.strip() and l not in before]
EA = collections.Counter(l.split('\t')[0] for l in tonight)
# Disagreements from tonight's two-reviewer merges: first-pass medium verdicts with a second verdict, not agreed.
def disagreements(stem):
    so, ag, first = E / f'so_{stem}.verdicts.tsv', E / f'{stem}.agreed.tsv', E / f'{stem}.verdicts.tsv'
    if not (so.exists() and ag.exists()): return 0
    second = {tuple(l.split('\t')[1:3]) for l in so.read_text(encoding='utf-8').splitlines() if l.count('\t') >= 3}
    med = {tuple(r[1:3]) for r in (l.split('\t') for l in first.read_text(encoding='utf-8').splitlines())
           if len(r) >= 5 and r[0] in ('ADD', 'DROP', 'REMOVE', 'SOFTEN') and r[4] != 'high'}
    return len([p for p in med if p in second]) - nlines(ag)
TONIGHT_SO = ['bt_history', 'bt_language-and-communication', 'bt_economics', 'bt_literature_p00', 'bt_literature_p01',
              'bt_mathematics_p00', 'bt_mathematics_p01', 'zero_p00']
DISAGREE = sum(disagreements(s) for s in TONIGHT_SO)
left_core = [r for r in range(201, 240) if not (B / f'L{r:03d}.report.md').exists()]
left_core_topics = sum(len((B / f'L{r:03d}.tsv').read_text(encoding='utf-8').splitlines()) for r in left_core)
left_nc = [r for r in range(240, 349) if not (B / f'L{r:03d}.report.md').exists()]
left_nc_topics = sum(len((B / f'L{r:03d}.tsv').read_text(encoding='utf-8').splitlines()) for r in left_nc)

def hbar(items, maxv, fmt, unit):
    """Horizontal single-series bar chart as inline SVG. items: [(label, value, tooltip)]."""
    W, LW, RH, PAD = 640, 230, 30, 60
    H = RH * len(items) + 20
    sx = lambda v: LW + (W - LW - PAD) * v / maxv
    out = [f'<svg viewBox="0 0 {W} {H}" role="img" class="chart" preserveAspectRatio="xMinYMin meet">']
    for i, (lab, v, tip) in enumerate(items):
        y = 8 + i * RH
        out.append(f'<text x="{LW-10}" y="{y+14}" text-anchor="end" class="lab">{html.escape(lab)}</text>')
        w = max(sx(v) - LW, 2)
        out.append(f'<g class="mark" data-tip="{html.escape(tip)}"><rect x="{LW}" y="{y}" width="{w:.1f}" height="18" rx="4" class="bar"/>'
                   f'<rect x="{LW}" y="{y-6}" width="{W-LW}" height="{RH}" fill="transparent"/></g>')
        if w > 90: out.append(f'<text x="{LW + 8}" y="{y+14}" class="val in">{fmt(v)}{unit}</text>')
        else: out.append(f'<text x="{LW + w + 6:.1f}" y="{y+14}" class="val">{fmt(v)}{unit}</text>')
    out.append(f'<line x1="{LW}" x2="{LW}" y1="2" y2="{8 + len(items) * RH - 6}" class="axis"/></svg>')
    return ''.join(out)

courses = sorted(by_course.items(), key=lambda kv: -kv[1]['old'] / kv[1]['topics'])
old_chart = hbar([(k, 10 * v['old'] / v['topics'],
                   f"{k}: {v['old']} older errors fixed in {v['topics']} topics; new text {v['wrong']} wrong of {v['claims']} claims")
                  for k, v in courses], max(10 * v['old'] / v['topics'] for _, v in courses) * 1.12, lambda v: f'{v:.1f}', '')

def tr(cells): return '<tr>' + ''.join(f'<td>{c}</td>' for c in cells) + '</tr>'
batch_html = ''.join(tr([b, html.escape(course.replace('-', ' ')), t, f'<code>{sha}</code>' if sha else html.escape(s),
                         c['claims'] or '–', c['wrong'] if c['claims'] else '–', c['old'] if c['claims'] else '–'])
                     for b, dom, course, t, s, c, sha in rows)

T = (HERE / 'template.part').read_text(encoding='utf-8').replace('{{STYLE}}', (HERE / 'style.part').read_text(encoding='utf-8'))
vals = {'OLD_CHART': old_chart, 'BATCH_ROWS': batch_html, 'N_BATCHES': tot['batches'], 'N_TOPICS': tot['topics'],
        'N_CLAIMS': f"{tot['claims']:,}", 'N_WRONG': tot['wrong'], 'PCT_WRONG': f"{100*tot['wrong']/max(tot['claims'],1):.1f}",
        'N_OLD': tot['old'], 'N_NOTED': tot['noted'], 'N_GARBLE': tot['garble'], 'OLD_PER10': f"{10*tot['old']/max(tot['topics'],1):.1f}",
        'NEW_PER10': f"{10*tot['wrong']/max(tot['topics'],1):.1f}", 'UNPUSHED': UNPUSHED,
        'SELDOM': len(seldom), 'SELDOM_DOMAINS': seldom_domains, 'EDGE_NEW': f'{EDGE_NEW:,}', 'SO': SO,
        'LEFT_CORE': len(left_core), 'LEFT_CORE_TOPICS': left_core_topics, 'LEFT_NC': len(left_nc), 'LEFT_NC_TOPICS': f'{left_nc_topics:,}',
        'EDGE_ITEMS': EDGE_ITEMS, 'E_TOTAL': f'{len(tonight):,}', 'E_ADD': EA['ADD'], 'E_DROP': EA['DROP'],
        'E_REMOVE': EA['REMOVE'] + EA['SOFTEN'], 'E_DISAGREE': DISAGREE, 'N_DRAFT': n_draft,
        'PENDING_SENTENCE': 'Every batch tonight was committed when this page was built.' if pending == 0 else
                            f'{pending} batches were still in progress when this page was built.'}
for k, v in vals.items(): T = T.replace('{{' + k + '}}', str(v))
assert '{{' not in T, re.findall(r'\{\{\w+\}\}', T)
OUT.write_text(T, encoding='utf-8')
print('wrote', OUT, '| committed', dict(tot), '| pending', pending, '| unpushed', UNPUSHED, '| seldom', len(seldom), seldom_domains,
      '| edges new', EDGE_NEW, 'so', SO, '| left core', len(left_core), left_core_topics, 'nc', len(left_nc), left_nc_topics)
