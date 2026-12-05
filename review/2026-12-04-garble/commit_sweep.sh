#!/bin/bash
# Usage: commit_sweep.sh "<message>" GB01 [GB02 ...]
# After each batch's CHECKER has written GBnn.check.tsv: apply final verdicts (exact line, byte-exact), scoped validate,
# commit ONLY the touched topic files + this sweep's own records (okg-explainers shares the repo; never commit the index).
set -eo pipefail
cd /c/Users/griff/Projects/griffin/open-knowledge-graph
G=review/2026-12-04-garble; D=review/2026-11-06-develop
msg="$1"; shift
for b in "$@"; do
  n_in=$(( $(wc -l < $G/batches/$b.tsv) - 1 )); n_ck=$(( $(wc -l < $G/batches/$b.check.tsv) - 1 ))
  [ "$n_in" = "$n_ck" ] || { echo "$b: check has $n_ck rows for $n_in input rows; not applying"; exit 1; }
done
/c/Python314/python $G/apply_sweep.py "$@"
files=$(cat $G/touched.txt)
[ -z "$files" ] && { echo "no topic files changed"; }
[ -n "$files" ] && bash $D/validate_scoped.sh $files
LIST=$G/.commit_files.txt
{ echo "$files"; for b in "$@"; do for s in tsv verdicts.tsv check.tsv; do [ -f $G/batches/$b.$s ] && echo "$G/batches/$b.$s"; done; done
  for f in applied.tsv judgment.tsv make_candidates.py apply_sweep.py commit_sweep.sh SWEEP-INSTRUCTIONS.md SWEEP-CHECKER.md candidates.tsv lines.json; do [ -f $G/$f ] && echo "$G/$f"; done; } | grep -v '^$' > $LIST
git add --pathspec-from-file=$LIST
git commit -q --pathspec-from-file=$LIST -F - <<MSG
$msg

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017QZFXpAPf3PPhp15NHtACr
MSG
git log --oneline -1; echo "files: $(echo "$files" | grep -c . || true)"
