# Numbered option references: fixer and checker instructions

Project root: `C:\Users\griff\Projects\griffin\open-knowledge-graph`. Topics are public pages on openknowledgegraph.com.

## Why
Topic pages and the quiz label multiple-choice options A, B, C, D (A = the first option, index 0 in the YAML).
Some question lines cite options by number instead ("Option 0 is too broad", "unlike option 2"), which the reader cannot map:
"Option 0" does not exist on the page, and "option 2" may mean B (counting from 1) or C (counting from 0).
The quiz shuffles options and remaps letter references to the new order, but it cannot remap numbers.

## Input
`review/2026-12-04-garble/optnum/ONnn.tsv`: `item, file, line, snippet`. The line is a question line (stem, answer or explanation)
that contains "option N" / "options N and M".

## Fixer (writes `optnum/ONnn.log.tsv`, header `item	verdict	what_changed	basis`)
Per item:
1. Read the whole question: stem, options in order, the `answer` index, explanation.
2. Work out which option each number means. Decide the base from the text itself: the explanation's description of the
   cited option, and whether "option N is correct" agrees with the `answer` index (0-based) or with answer+1 (1-based).
   Some lines mix bases; judge each reference on its content.
3. Replace each numbered reference with the letter shown on the page (index 0 = A, 1 = B, 2 = C, 3 = D, 4 = E):
   "Option 0" -> "Option A", "options 1 and 3" -> "options B and D". Change nothing else in the line.
4. If a number names something other than an answer option (e.g. a policy "Option 1" defined in the stem), leave it: NO-CHANGE.
5. If you cannot tell which option a number means, edit nothing: HUMAN.
6. While reading, if the key or explanation is plainly wrong, do not fix it; note it in `basis` with the word FLAG.
Verdicts: FIXED, NO-CHANGE, HUMAN.

## Checker (writes `optnum/ONnn.check.tsv`, header `item	final	note`)
The fixer's exact edits are in `optnum/ONnn.diff`. For every item: confirm each new letter names the option the sentence
describes (A = first option in the YAML list), that nothing else in the line changed, and that the YAML quoting is intact.
Fix with Edit when wrong. For each FLAG, check the claim; fix it only if you are certain, and say so in `note`.
`final`: OK, CORRECTED (say how), NO-CHANGE, or HUMAN.

## Rules (both roles)
Use only Read, Grep, Glob, Edit and Write. Edit only the files the input names, and only the question the item concerns.
Never touch frontmatter. Keep each file's line endings. If a hook or the permission system blocks a request, do not reword,
split or re-route it; record the block and move on. If a hook asks you to update an index file, ignore it.
Final reply: counts per verdict and anything odd, at most 6 lines.
