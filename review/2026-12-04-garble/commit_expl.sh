#!/bin/bash
# Usage: commit_expl.sh diff EXnn            -> write expl/EXnn.diff (fixer's edits) + expl/EXnn.files for the checker
#        commit_expl.sh commit "<msg>" EXnn  -> after the checker: row-count gate, scoped validate, commit by explicit path
# Files = the input's file column + any domains/ path the fixer's log names (an error can recur in a sibling topic).
# Lessons run in parallel on disjoint files; never stage anything outside that list.
set -eo pipefail
cd /c/Users/griff/Projects/griffin/open-knowledge-graph
G=review/2026-12-04-garble; D=review/2026-11-06-develop; X=$G/expl
mode=$1; shift
if [ "$mode" = diff ]; then
  b=$1
  { tail -n +2 $X/$b.tsv | cut -f3; grep -o 'domains/[^ 	"]*\.md' $X/$b.log.tsv 2>/dev/null || true; } | sort -u | grep . > $X/$b.files
  git diff -- $(cat $X/$b.files) > $X/$b.diff
  echo "$b: $(grep -c '^diff --git' $X/$b.diff) files changed, $(grep -c '^[-+][^-+]' $X/$b.diff) lines +/-"; exit 0
fi
msg="$1"; shift
LIST=$G/.expl_commit_files.txt; : > $LIST
for b in "$@"; do
  n_in=$(( $(wc -l < $X/$b.tsv) - 1 )); n_ck=$(grep -c '^X[0-9]' $X/$b.check.tsv || true)
  [ "$n_in" = "$n_ck" ] || { echo "$b: check has $n_ck rows for $n_in items; not committing"; exit 1; }
  { tail -n +2 $X/$b.tsv | cut -f3; grep -o 'domains/[^ 	"]*\.md' $X/$b.log.tsv $X/$b.check.tsv 2>/dev/null | cut -d: -f2- || true; } | sort -u | grep . > $X/$b.files
  git diff --name-only -- $(cat $X/$b.files) >> $LIST
done
files=$(sort -u $LIST | grep . || true)
[ -z "$files" ] && { echo "no topic files changed"; exit 1; }
bash $D/validate_scoped.sh $files
{ echo "$files"; for b in "$@"; do for s in tsv log.tsv diff check.tsv files; do [ -f $X/$b.$s ] && echo "$X/$b.$s"; done; done
  for f in make_expl.py commit_expl.sh EXPL-INSTRUCTIONS.md EXPL-CHECKER.md explanation_flags.tsv; do echo "$G/$f"; done; } | grep -v '^$' > $LIST
git add --pathspec-from-file=$LIST
git commit -q --pathspec-from-file=$LIST -F - <<MSG
$msg

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017QZFXpAPf3PPhp15NHtACr
MSG
git log --oneline -1; echo "files: $(echo "$files" | grep -c .)"
