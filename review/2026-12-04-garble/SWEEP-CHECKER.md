# Garble sweep: checker instructions

Read `review/2026-12-04-garble/SWEEP-INSTRUCTIONS.md` first: it explains the March softening rewrite, the three failure kinds
and the four verdicts (KEEP, RESTORE, REWRITE, JUDGE). You are the independent second check. Only your final verdicts are applied.

## Input
- `batches/GBnn.tsv`: the rows (gid, file, line, original, softened, answer, explanation).
- `batches/GBnn.verdicts.tsv`: the first reviewer's verdicts.

## Your job, per row
Judge the row yourself first, then compare with the first reviewer.
- If you agree, copy the verdict (and the new stem, for REWRITE).
- If you disagree, give your own verdict and say why.
- **KEEP rows:** these are the main risk, because a missed garble stays live with a wrong key. Ask: could a well-informed
  student fairly argue the softened statement is true? Does the explanation still argue against an absolute? If either is
  yes, change the verdict to RESTORE.
- **RESTORE rows:** confirm the original wording is false for the reason the explanation gives, and reads as sound English.
- **REWRITE rows:** fact-check the new stem. It must be clearly false for exactly the explanation's reason, at the topic's
  level, with no tab characters. Fix it or replace it with your own if needed.

## Output
Write `review/2026-12-04-garble/batches/GBnn.check.tsv`, tab-separated, header row `gid	final	new_stem	agree	reason`,
then one line per input row in input order:
- `final`: KEEP, RESTORE, REWRITE or JUDGE
- `new_stem`: the approved stem for REWRITE (plain text, no surrounding quotes, no tabs); otherwise `-`
- `agree`: Y if you kept the first reviewer's verdict, N if you changed it
- `reason`: at most 20 words; required when agree is N

Check that the output has exactly one line per input row. Then reply with counts per final verdict, the number of changed
verdicts by kind (for example KEEP to RESTORE: 9), and anything odd.

## Rules
- Use only Read, Grep, Glob and Write. Write only your check file. Never edit a topic file.
- If a hook or the permission system blocks a request, do not reword, split or re-route it. Record the block and move on.
- If a hook asks you to update an index file, ignore it.
