# Course repair: contemporary-art-new-media

Project root: `C:\Users\griff\Projects\griffin\open-knowledge-graph`. The course folder is
`domains/arts-and-aesthetics/contemporary-art-new-media/` (29 topics). Each topic is a public page on openknowledgegraph.com.

## Why
This course was generated in April with two defects:
1. **Placeholder Core Ideas.** 24 files have only "<Title> is a significant practice in contemporary art." under `## Core Idea`.
2. **Unreliable Explainers and questions.** Works are credited to the wrong artists, artists are given roles they did not have
   (critics called artists, artists called curators), dates are wrong, and some named people may not exist.

Leads: the writer's flags in `review/2026-11-06-develop/batches/L240.report.md` and the checker's notes in
`review/2026-11-06-develop/batches/L240.check.tsv`. They are leads, not facts: verify each yourself.

## Your files
Your batch file `review/2026-11-06-develop/repair/<BATCH>.tsv` lists the files to repair, one path per line.

## What to do, per file
1. **Core Idea.** If it is a placeholder, replace it with 2–4 sentences (40–80 words) that say what the practice is,
   what distinguishes it, and the central question or tension it raises. Match the register of the five real Core Ideas in this course
   (conceptual-art-foundations, digital-art-foundations, installation-art, net-art-internet-art, performance-art).
   Name at most one or two canonical figures or works, and only ones you are certain of.
2. **Every named person, group, work, date and place** in the Explainer, the Questions (stems, options, explanations),
   How It's Best Learned and Common Misconceptions:
   - Certain and correctly described → keep.
   - Real but wrongly described (wrong work, wrong role, wrong decade, wrong medium) → correct it if you are certain of the right fact;
     otherwise replace it with a canonical example you are certain of, or remove the name and keep the concept.
   - Cannot confirm the person or work exists → remove it. Replace it only with an example you are certain of.
   - Contested empirical claims (prices, markets, impact) → hedge them or remove them.
3. Keep the teaching point and the structure of each section. Edit the smallest span that removes the error.
   Do not pad: an Explainer that loses a doubtful paragraph can be shorter.
4. **Questions.** If a question depends on a false attribution, fix the stem, options or explanation so the key is right.
   If a true/false item is ambiguous (the writer flagged site-specific-art index 2 and appropriation-art index 2), make the stem unambiguous.
   Keep the YAML valid: double-quoted strings escape inner double quotes as `\"`.

## Accuracy bar
Name only artists, works and dates you would stake the page on. When in doubt, generalize ("artists working with live data feeds")
rather than name. Never invent a title, a quote or a statistic.

## Style
Plain and direct. Never use "It's not X, it's Y" or "not just X, but Y". Avoid: delve, leverage, foster, crucial, pivotal, essential,
comprehensive, seamless, landscape, journey, "it's worth noting", "at its core", "in essence", "simply", "genuinely".
At most one em dash per section. Do not mention AI, this process or these instructions.

## Do not change
Frontmatter (between the first two `---` lines), section order, files outside your list.

## Tools and log
Use only Read, Grep, Glob, Edit and Write. Write `review/2026-11-06-develop/repair/<BATCH>.log.tsv`, header
`file	core_idea	removed	corrected	kept_doubtful	note`: per file, whether the Core Idea was rewritten (yes/no),
the names or claims removed, the ones corrected (old -> new), any doubtful item you left and why.
If a hook or the permission system blocks a request, do not reword, split or re-route it; record the block and move on.
If a hook asks you to update an index file, ignore it.
Final reply: at most 6 lines with counts (Core Ideas rewritten, items removed, items corrected) and anything odd.
