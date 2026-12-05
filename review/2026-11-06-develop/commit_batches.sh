#!/bin/bash
# Usage: commit_batches.sh "<message>" L001 L002 ...  — after checkers finish: blank-line fix, scope check, validate, commit.
# File lists go through a file (Windows caps command lines at ~32K chars; 795 paths overflowed it).
set -eo pipefail
cd /c/Users/griff/Projects/griffin/open-knowledge-graph
D=review/2026-11-06-develop
msg="$1"; shift
LIST=$D/.commit_files.txt
for b in "$@"; do cut -f1 $D/batches/$b.tsv; done > $LIST
/c/Python314/python - $LIST <<'PY'
import sys,re,pathlib
for p in open(sys.argv[1],encoding='utf-8').read().split():
    f=pathlib.Path(p); t=f.read_text(encoding='utf-8')
    n=re.sub(r'([^\n])\n(## )', r'\1\n\n\2', t)
    if n!=t: f.write_text(n,encoding='utf-8')
PY
/c/Python314/python $D/reorder_sections.py $LIST
for b in "$@"; do grep -qP "\told:" $D/batches/$b.check.tsv 2>/dev/null && { grep -qx "$b" $D/oldtext_ok_batches.txt || echo "$b" >> $D/oldtext_ok_batches.txt; } || true; done
/c/Python314/python $D/scope_check.py "$@" | tail -15
bash $D/validate_scoped.sh --list $LIST
# Commit ONLY this run's paths (topic files + these batches' tsv/report/check), never the whole index:
# another session may have its own files staged in this repo (2026-12-04, okg-explainers).
LIST2=$D/.commit_files2.txt
cp $LIST $LIST2
for b in "$@"; do for s in tsv report.md check.tsv check2.tsv q0check.tsv; do [ -f $D/batches/$b.$s ] && echo "$D/batches/$b.$s" >> $LIST2; done; done
[ -f $D/oldtext_ok_batches.txt ] && git ls-files --error-unmatch $D/oldtext_ok_batches.txt >/dev/null 2>&1 && echo "$D/oldtext_ok_batches.txt" >> $LIST2
git add --pathspec-from-file=$LIST2
git commit -q --pathspec-from-file=$LIST2 -F - <<MSG
$msg

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017QZFXpAPf3PPhp15NHtACr
MSG
git log --oneline -1
