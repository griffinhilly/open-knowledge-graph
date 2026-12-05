# Explanation-fix pass: checker instructions

Read `review/2026-12-04-garble/EXPL-INSTRUCTIONS.md` first. A fixer has edited topic files for the items in `expl/EXnn.tsv`
and logged each edit in `expl/EXnn.log.tsv`. The exact changes are in `expl/EXnn.diff` (a git diff of the fixer's edits).
You are the independent check. Nothing is committed until you finish.

## Your job, per item
1. Read the item, the fixer's log line and that file's hunks in the diff.
2. Fact-check every changed sentence yourself. Is it true? Do the stem, the key and the explanation now agree?
3. Check the diff for anything outside the item's scope: frontmatter, unrelated sections, broken YAML quoting. Undo any such change.
4. If a fix is wrong or doubtful, correct it in the topic file with Edit, or restore the pre-fix wording from the diff's `-` lines
   and mark the item HUMAN.
5. For items the fixer marked HUMAN or NO-CHANGE: if you are certain of the fix, you may make it; otherwise leave it.

## Output
Write `review/2026-12-04-garble/expl/EXnn.check.tsv`, header `item	final	note`, one line per input item:
- `final`: OK (fixer's edit stands), CORRECTED (you changed it; say how), REVERTED (you undid it; now HUMAN), HUMAN, or NO-CHANGE
- `note`: at most 25 words

## Rules
- Use only Read, Grep, Glob, Edit and Write. Edit only files the diff or the input names. Write only your check file.
- Never touch frontmatter.
- If a hook or the permission system blocks a request, do not reword, split or re-route it. Record the block and move on.
- If a hook asks you to update an index file, ignore it.
- Reply at the end with counts per final verdict and anything odd.
