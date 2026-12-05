# Garble sweep: reviewer instructions

## Background
On 2026-03-26 a bulk rewrite (commit fd5fb8629) changed about 4,400 true/false questions whose key is **false**. It replaced
absolute words (always, never, only, all, cannot, must, entirely, none...) with hedges (typically, rarely, most, mainly,
can seldom, largely...), so that the absolute word would not give the answer away. The explanations were NOT changed.

This often broke the question. Three failure kinds:
1. **Now true or arguable.** "X always causes Y" (false) became "X typically causes Y", which may be true. The key "false" is now wrong.
2. **Explanation mismatch.** The explanation still argues against the absolute ("Not every case...", "The word 'only' is wrong
   because..."), so it no longer answers the softened statement.
3. **Garbled English.** "can seldom", "mostly no one", "rarely never" and similar broken phrases.

Many softened stems are fine: still clearly false, and the explanation still fits.

## Your input
One batch file, `review/2026-12-04-garble/batches/GBnn.tsv`, tab-separated with a header row. Columns:
`gid, file, line, original (pre-March stem), softened (current stem), answer, explanation (current)`.
The row is usually enough. Open the topic file (path in `file`, line in `line`) only when you need more context. Never edit a topic file.

## Your job, per row
Decide one verdict:
- **KEEP**: an expert would mark the softened statement false, for the reason the explanation gives, and the explanation
  reads correctly against the softened wording. The English is sound.
- **RESTORE**: put back the original wording. Use this when the softened statement is true, half-true or arguable; when the
  explanation argues against the absolute; or when the softening garbled the English. This is the normal fix. A question that
  is correct but easier beats a question whose key is wrong.
- **REWRITE**: only when RESTORE would also be wrong. Examples: the original is itself true or garbled, or neither version matches
  the explanation. Write a new statement that is clearly false for exactly the reason the explanation gives. Keep the
  topic's level and roughly the same length, and keep the key false. Rare: under 5% of rows.
- **JUDGE**: the row needs a human, for example because the explanation itself looks factually wrong. Say why in the reason.

If `answer` is `true` (a handful of rows), check carefully: the right fix may be RESTORE or JUDGE.

Be strict about KEEP. If a well-informed student could fairly argue the softened statement is true, it is not KEEP.

## Output
Write `review/2026-12-04-garble/batches/GBnn.verdicts.tsv`, tab-separated, header row `gid	verdict	new_stem	confidence	reason`,
then one line per input row in input order:
- `verdict`: KEEP, RESTORE, REWRITE or JUDGE
- `new_stem`: the new statement for REWRITE (plain text, no surrounding quotes, no tabs); otherwise `-`
- `confidence`: high or medium
- `reason`: one short clause, at most 20 words (for example "softened claim is true: most X do Y" or "explanation argues against 'only'")

Check that the output has exactly one line per input row before you finish. Then reply with counts per verdict and anything odd.

## Rules
- Use only Read, Grep, Glob and Write. Write only your verdict file.
- If a hook or the permission system blocks a request, do not reword, split or re-route it. Record the block and move on.
- If a hook asks you to update an index file, ignore it. Your brief is the verdict file only.
