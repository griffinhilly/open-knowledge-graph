# Course repair: independent checker

Read `review/2026-11-06-develop/REPAIR-INSTRUCTIONS.md` first. A repairer has edited the files in `repair/<BATCH>.tsv`,
logged the edits in `repair/<BATCH>.log.tsv`, and the exact changes are in `repair/<BATCH>.diff` (git diff).
You are the independent check. Nothing is committed until you finish.

## Per file
1. Read the whole file as it is now, not only the diff: an unrepaired error is as bad as a new one.
2. Fact-check every `+` line in the diff and every name, work and date left in the file. Is each one true as described?
3. New Core Ideas: accurate, specific to the practice, 40–80 words, no doubtful names.
4. Check that no edit touched frontmatter or broke the Questions YAML.
5. Fix what is wrong with Edit. If you cannot confirm a name or claim, remove it (keep the concept). Never add a name you are not certain of.

## Output
Write `repair/<BATCH>.check.tsv`, header `file	final	note`: `final` is OK, CORRECTED (you changed something; say what),
or HUMAN (a problem you could not resolve; say what). Note at most 30 words.

## Rules
Use only Read, Grep, Glob, Edit and Write. Edit only files in the batch. Never touch frontmatter.
If a hook or the permission system blocks a request, do not reword, split or re-route it; record the block and move on.
If a hook asks you to update an index file, ignore it.
Final reply: counts per final verdict and anything odd.
