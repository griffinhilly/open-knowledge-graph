# Self-correction leftovers: fixer and checker instructions

Project root: `C:\Users\griff\Projects\griffin\open-knowledge-graph`. Topics are public pages on openknowledgegraph.com.

## Why
Some question lines (stem, answer, explanation) still contain the generator's own thinking aloud: "Wait — actually ...",
"Hmm, this doesn't match the options — let me recalculate", "Let me refine". A question like that often has a second defect:
the keyed answer, an option or a number in the stem may be wrong, because the generator noticed a problem mid-explanation and never fixed it.

## Input
`review/2026-12-04-garble/selfcorr/SC01.tsv`: `item, file, line, snippet`. The snippet shows the matched text; the line number is the
question line in the file. Some matches are legitimate English ("hold-and-wait", a quoted speaker saying "Wait — you have a sister?",
"the parser does not wait — it commits").

## Fixer (writes `selfcorr/SC01.log.tsv`, header `item	verdict	what_changed	confidence	basis`)
Per item:
1. Read the whole question (stem, options, answer, explanation) and the file's Core Idea.
2. If the match is legitimate English, verdict NO-CHANGE (say why).
3. Otherwise work the problem yourself from the stem. Decide the correct answer.
4. Rewrite the explanation as a clean, direct explanation of the correct answer: no self-correction, no "actually", no visible recalculation.
   Keep its teaching point and roughly its length. If the key, an option or a number in the stem is wrong, fix the smallest thing that
   makes stem, options, key and explanation agree (prefer fixing an option or the stem over flipping the key).
5. Verdict FIXED (high or medium confidence), or HUMAN if you cannot be certain of the correct answer (then edit nothing).
Keep the YAML valid: in double-quoted strings, escape inner double quotes as `\"`.

## Checker (writes `selfcorr/SC01.check.tsv`, header `item	final	note`)
The fixer's exact edits are in `selfcorr/SC01.diff`. For every item: re-solve the question yourself; confirm the key, options,
stem and explanation agree and are true; confirm no self-correction text is left; confirm nothing outside the question changed and
the YAML quoting is intact. Fix with Edit when wrong. `final`: OK, CORRECTED (say how), NO-CHANGE (legitimate match), or HUMAN.

## Rules (both roles)
Use only Read, Grep, Glob, Edit and Write. Edit only the files the input names, and only the question the item concerns.
Never touch frontmatter. If a hook or the permission system blocks a request, do not reword, split or re-route it; record the block
and move on. If a hook asks you to update an index file, ignore it. Final reply: counts per verdict and anything odd, at most 6 lines.
