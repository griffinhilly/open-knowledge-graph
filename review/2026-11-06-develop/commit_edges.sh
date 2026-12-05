#!/bin/bash
# Usage: commit_edges.sh "<message>" verdict files...   — applies high-confidence verdicts to files NOT in launched batches, commits only those.
set -eo pipefail
cd /c/Users/griff/Projects/griffin/open-knowledge-graph
D=review/2026-11-06-develop
msg="$1"; shift
# Args after --stage are committed but NEVER applied (e.g. so_*.verdicts.tsv: a second reviewer's own
# verdicts must not be applied; only <stem>.agreed.tsv is). Lesson 2026-12-04: passing so_ verdicts applied 9 disputed DROPs.
APPLY=(); STAGE=(); mode=apply
for a in "$@"; do if [ "$a" = "--stage" ]; then mode=stage; elif [ $mode = apply ]; then APPLY+=("$a"); else STAGE+=("$a"); fi; done
for a in "${APPLY[@]}"; do case "$a" in *so_*) echo "refusing to apply second-opinion file $a (use --stage)"; exit 1;; esac; done
# Busy = topic files of lesson batches IN FLIGHT right now (inflight.txt, kept by the lead), not every batch ever launched
# (launched.txt listed L001-L154, all long committed, which deferred their edges for no reason). 2026-12-04.
{ for b in $(cat $D/inflight.txt 2>/dev/null); do cut -f1 $D/batches/$b.tsv; done; cat $D/busy_extra.txt 2>/dev/null; } > $D/busy.txt
ls $D/../../domains >/dev/null
before=$(git diff --name-only -- domains 2>/dev/null | sort)
/c/Python314/python $D/apply_edges.py --apply --busy $D/busy.txt "${APPLY[@]}"
for v in "${APPLY[@]}"; do basename "$v" >> $D/edges/applied_files.txt; done
after=$(git diff --name-only -- domains 2>/dev/null | sort)
files=$(cat $D/edges/touched.txt | grep -v -x -F -f $D/busy.txt || true)
# also files already dirty before but not busy (shouldn't happen) are excluded on purpose
[ -z "$files" ] && { echo "no edge files changed"; exit 0; }
/c/Python314/python $D/fm_diff.py $files | grep -q 'OTHER CHANGED' && { echo "non-edge frontmatter change!"; exit 1; } || true
bash $D/validate_scoped.sh $files
# Commit ONLY these paths (another session may have files staged in this repo; 2026-12-04).
LIST=$D/.edge_commit_files.txt
{ echo "$files"; for v in "${APPLY[@]}" "${STAGE[@]}"; do echo "$v"; done; echo $D/edges/applied.tsv; echo $D/edges/applied_files.txt; echo $D/edges/judgment.tsv; } | grep -v '^$' > $LIST
git add --pathspec-from-file=$LIST
git commit -q --pathspec-from-file=$LIST -F - <<MSG
$msg

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017QZFXpAPf3PPhp15NHtACr
MSG
git log --oneline -1; echo "files: $(echo "$files" | wc -l)"
