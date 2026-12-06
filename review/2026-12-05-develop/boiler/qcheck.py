"""Purpose: parse the Questions YAML of each file in a rebuild batch and check shape (4 items: MC, MC, TF, SA; keys valid) and no template text."""
import sys, re, pathlib, yaml
SIG = ['brings together ethical theory and practice', 'Engage with concrete cases and real-world scenarios in this domain',
       'Applied ethics is just applying pre-existing rules', 'Most advanced ethics topics involve navigating']
bad = 0
for f in pathlib.Path(sys.argv[1]).read_text(encoding='utf-8').split():
    t = pathlib.Path(f).read_text(encoding='utf-8')
    m = re.search(r'^## Questions\s*\n+```yaml\n(.*?)```', t, re.M | re.S)
    try: qs = yaml.safe_load(m.group(1))
    except Exception as e: print('YAML FAIL', f, e); bad += 1; continue
    types = [q.get('type') for q in qs]
    ok = types == ['multiple-choice', 'multiple-choice', 'true-false', 'short-answer'] and all('explanation' in q for q in qs) \
         and all(isinstance(q['answer'], int) and 0 <= q['answer'] < len(q['options']) == 4 for q in qs[:2]) and isinstance(qs[2]['answer'], bool)
    sig = [s for s in SIG if s in t]
    secs = re.findall(r'^## (.+?)\s*$', t, re.M)
    if not ok or sig or secs != ['Core Idea', "How It's Best Learned", 'Common Misconceptions', 'Questions', 'Explainer']:
        print('PROBLEM', f, types, sig, secs); bad += 1
    else:
        ex = re.search(r'^## Explainer\s*\n(.*)', t, re.M | re.S).group(1); print('ok', len(ex.split()), 'words', f.split('/')[-1])
print('bad', bad)
