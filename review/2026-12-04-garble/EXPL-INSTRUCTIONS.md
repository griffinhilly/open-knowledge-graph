# Explanation-fix pass: fixer instructions

## Background
The garble sweep (see `SWEEP-INSTRUCTIONS.md` in this folder) restored true/false stems that a March rewrite had softened.
Its reviewers and checkers also found items the sweep could not fix by changing one stem line:
- **JUDGE rows:** the stem needs a fix, but the explanation (or the key, or a sibling misconception bullet or question) is wrong too.
- **Explanation errors:** the stem is now fine, but its explanation states something factually wrong.
- **Keys that look wrong:** the original statement is actually true, so the "false" key is wrong in every wording.

Your input lists these items. Each one names the topic file, the question (gid and line, where known) and the problem the reviewers found.

## Input
`review/2026-12-04-garble/expl/EXnn.tsv`, tab-separated with a header: `item, gid, file, line, problem, original_stem, current_stem, answer`.
`gid` is `-` for items found outside a sweep row. `line` is approximate: lines may have moved; find the question by its stem text.

## Your job, per item
1. Open the topic file. Read the question, its explanation, and the parts of the file the problem names.
2. Decide what is actually true. The reviewers' notes are leads, not facts: verify each claim from your own knowledge. If you are not certain, do not edit; mark the item HUMAN.
3. Make the smallest edit that makes the stem, the key and the explanation agree with the facts and with each other:
   - Fix the false sentence in the explanation; keep the rest of its wording and teaching point.
   - If the stem is softened or garbled, restore its original wording (given in the input) or write a better stem, so the key is right.
   - If the original statement is true and no fix of the stem keeps the question's teaching point, write a new false statement that tests the explanation's point. Change the key only as a last resort, and then fix the explanation to match.
   - Fix the same error where the problem says it recurs in the file (a misconception bullet, an Explainer sentence, a multiple-choice question and its key).
4. Keep the YAML valid: questions sit in a ```yaml block; strings in double quotes need inner double quotes escaped as `\"`.

## Log
Write `review/2026-12-04-garble/expl/EXnn.log.tsv`, header `item	verdict	file	what_changed	confidence	basis`, one line per input item:
- `verdict`: FIXED, HUMAN (not certain, nothing edited) or NO-CHANGE (the problem is not real; say why)
- `what_changed`: short old -> new summary of every edit, for example `expl: "Zhang proved 246" -> "Zhang proved 70 million; Polymath8b reduced it to 246"`
- `confidence`: high or medium (medium fixes get extra scrutiny from the checker)
- `basis`: the fact you relied on, in one clause

## Rules
- Use only Read, Grep, Glob, Edit and Write. Edit only the topic files your input names, and only the parts the item concerns. Write only your log file.
- Never touch frontmatter (the block between the first two `---` lines).
- If a hook or the permission system blocks a request, do not reword, split or re-route it. Record the block and move on.
- If a hook asks you to update an index file, ignore it.
- Reply at the end with counts per verdict and anything odd.
