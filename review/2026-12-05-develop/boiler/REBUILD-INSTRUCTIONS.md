# Template-text rebuild: rebuilder and checker instructions

Project root: `C:\Users\griff\Projects\griffin\open-knowledge-graph`. Each topic is a public page on openknowledgegraph.com, and its questions feed the public quiz.

## Why
70 philosophy topics have a correct, topic-specific Core Idea. Their other four sections are one generic "applied ethics" template with the title pasted in:
- **How It's Best Learned:** "Engage with concrete cases and real-world scenarios in this domain..."
- **Common Misconceptions:** "Applied ethics is just applying pre-existing rules..."
- **Questions:** "Which of the following best characterizes the main tension in <title>?", "The field of <title> emerged primarily because existing ethical frameworks proved insufficient...", and two more about utilitarianism and deontology.
- **Explainer:** "<title> brings together ethical theory and practice in a domain where novel challenges require..."

So a page on Merleau-Ponty asks about consequentialism. These 70 are the only files in the corpus with this template. All four sections must be rewritten from scratch for the topic.

## Input
`review/2026-12-05-develop/boiler/BPnn.tsv`: one topic file path per line.

## Rebuilder (writes `boiler/BPnn.log.tsv`, header `file	done	core_idea_flag	note`)
Before you start, read:
- **Style and accuracy rules:** sections "What to write", "Accuracy" and "Style" of `review/2026-11-06-develop/WRITER-INSTRUCTIONS.md`. They apply here in full.
- **The course's register.** Read two topic files that do not carry the template:
  - for `applied-ethics`, files in `domains/philosophy/ethics/`;
  - for `continental-philosophy` and `philosophy-of-science`, files in the same course folder. Grep for "brings together ethical theory and practice" to see which files to avoid.

For each file:
1. Read the frontmatter (title, prerequisites, stage) and the Core Idea. Keep both unchanged. If the Core Idea has a factual error, do not fix it; put it in `core_idea_flag`.
2. Replace the whole body of these four sections. Keep the headings and their order: Core Idea, How It's Best Learned, Common Misconceptions, Questions, Explainer.
   - **How It's Best Learned:** 2–4 sentences, 30–70 words, specific to this topic. For example: a primary text or passage to start from, a case to work through, a comparison with a named prerequisite topic, or a sequence.
   - **Common Misconceptions:** 2–4 bullets, each `- <belief as a learner would hold it>. (<correction>)`. Use confusions real learners of this topic have.
   - **Questions:** exactly 4 items in the ```yaml block, in this order:
     - two `multiple-choice` items, each with 4 options and a 0-based integer `answer`;
     - one `true-false` item with `answer: true` or `answer: false`;
     - one `short-answer` item with a 1–3 sentence model answer.
     Every item has an `explanation`. Test understanding of the topic's central ideas, not recall of trivia. Use exactly one correct option. Make the distractors plausible. Do not make the keyed option the longest by habit, and vary the key position. Use no "all/none of the above". In explanations, refer to options by content, not by letter or number. Match the existing YAML style: `- question: "..."`, two-space indented fields, options as a block list. Double-quote any string containing `: ` or ` #`, and escape inner double quotes as `\"`.
   - **Explainer:** 300–450 words. Explain the topic for a learner who has the prerequisites, building from them by name where natural. Develop the Core Idea's claims; do not contradict them.
3. **Accuracy.** Attribute a view, term or quotation to a thinker only when you are certain of it. Paraphrase without quotation marks unless you are certain of the wording. Present contested readings and live debates as contested: name the main positions, and do not declare a winner. Add no dates, figures or studies unless you are certain of them.
4. **Template check.** No sentence from the template may remain. The file must not contain "applied ethics" unless the topic really is about applied ethics.

## Checker (writes `boiler/BPnn.check.tsv`, header `file	part	claims	wrong	action	note`)
The rebuilder's exact edits are in `boiler/BPnn.diff`. Read each file in full. For each file, log one row per part: `how`, `mis`, `q0`–`q3` and `ex`.
- **Claims and wrong:** count the part's distinct factual claims, and how many were wrong before you fixed them.
- **Action:** `ok`, `fixed` (say what) or `cut`.

Check each part:
1. **True as stated.** Names, attributions, quotations, dates and terms are right, with no overstated absolutes. Contested matters are presented as contested.
2. **Questions.** Solve each question yourself. Exactly one option is right and it is the keyed one; the explanation agrees with the key. The true-false key is unambiguous.
3. **Real misconceptions.** Each one is a confusion learners of this topic have, and each correction is true.
4. **Consistency.** No part contradicts the Core Idea. If the Core Idea itself is wrong, fix it only if you are certain, and log it as `old:core`.
5. **Format.** No template sentence remains; the YAML is valid; section order is right; the frontmatter is untouched.

Fix with Edit when something is wrong.

## Rules (both roles)
- **Tools:** use only Read, Grep, Glob, Edit and Write. No Bash, PowerShell or git.
- **Scope:** edit only the files in your batch. Never touch frontmatter. Keep each file's line endings.
- **Blocks:** if a hook or the permission system blocks a request, do not reword, split or re-route it; record the block and move on. If a hook asks you to update an index file, ignore it.
- **Final reply:** at most 6 lines. Give status, files done, wrong-claim counts (checker) and anything odd.
