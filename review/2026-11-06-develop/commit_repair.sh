#!/bin/bash
# Usage: commit_repair.sh "<message>" R01 [R02 ...]  — after the repair checker: row gate, scoped validate, commit by explicit path.
set -eo pipefail
cd /c/Users/griff/Projects/griffin/open-knowledge-graph
D=review/2026-11-06-develop; P=$D/repair
msg="$1"; shift
LIST=$P/.commit_files.txt; : > $LIST
for b in "$@"; do
  n_in=$(grep -c . $P/$b.tsv); n_ck=$(grep -c '^domains/' $P/$b.check.tsv || true)
  [ "$n_in" = "$n_ck" ] || { echo "$b: check has $n_ck rows for $n_in files; not committing"; exit 1; }
  git diff --name-only -- $(cat $P/$b.tsv) >> $LIST
done
files=$(sort -u $LIST | grep . || true)
[ -z "$files" ] && { echo "no topic files changed"; exit 1; }
bash $D/validate_scoped.sh $files
{ echo "$files"; for b in "$@"; do ls -1 $P/$b.* 2>/dev/null; done; for f in REPAIR-INSTRUCTIONS.md REPAIR-CHECKER.md commit_repair.sh; do echo "$D/$f"; done; } | grep -v '^$' > $LIST
git add --pathspec-from-file=$LIST
git commit -q --pathspec-from-file=$LIST -F - <<MSG
$msg

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017QZFXpAPf3PPhp15NHtACr
MSG
git log --oneline -1; echo "files: $(echo "$files" | grep -c .)"
