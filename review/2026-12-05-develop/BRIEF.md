# OKG content run: session brief, Dec 4–5, 2026

**Status:** paused at Griffin's request on the evening of Dec 5. Decisions since: push A (reorder, push lessons only), pace C (no lesson batches until the Dec 12 reset), feature geometry rewritten (786bbf71d), rebuild stays ahead of lessons. Nothing has been pushed since the push he approved on Dec 4. 77 commits from this session wait locally.

## Background

- **The site.** The Open Knowledge Graph has 15,495 topics, published at openknowledgegraph.com. Each topic page has a Core Idea, How It's Best Learned, Common Misconceptions, Questions (these also feed the public quiz) and an Explainer.
- **The task.** PLAN.md queued "lesson batches": about 30 topics each, numbered L201–L348, filling in missing How It's Best Learned and Common Misconceptions sections. Core subjects (L201–L239) ran first, then non-core subjects (L240–L348).
- **The method.**
  - A writer agent drafts each batch.
  - An independent checker agent then checks every claim and reworks every number. It fixes errors in the older text too, but only when it is certain.
  - Each batch passes the validator with 0 warnings before it is committed.
- **The shared folder.** Another session, okg-explainers, works in the same folder. Both sessions commit only their own files, named explicitly.

## What was done

**Dec 4: core subjects finished.**
- 39 batches added lessons to 821 topics. 0.7% of the 7,100 new claims were wrong in draft, and checkers fixed all of them.
- Checkers also fixed 839 errors in older text.
- Griffin approved pushing these 88 commits, and they are live (origin/master is `43f2de431`).

**Dec 5.**
1. **Garble sweep (approved by Griffin).** A March rewrite had softened absolute words in true/false questions ("cannot" became "can seldom"). That often made a false statement half true. Agents judged 3,772 of these questions:
   - 2,786 got their original wording back.
   - 43 were rewritten.
   - 883 kept the softer wording, which read as natural English.
   - 60 needed more than a wording change and went to the explanation repairs in item 2.
2. **Four repair passes that came out of the sweep:**
   - 92 explanations fixed.
   - The contemporary-art course repaired: 29 topics had placeholder Core Ideas and named artists who do not exist.
   - 30 explanations still showed the generator thinking aloud ("Wait — actually"). They were cleaned up, and 3 of their answer keys were wrong.
   - 137 references like "Option 0" changed to the A–D letters the pages show.
3. **Quiz bug.** The quiz shuffles answer options but did not update letters in the text. About 1 explanation in 5 pointed at the wrong option. The fix is in `tools/generate_quiz_page.py`. It was tested in Chrome on all 28,575 multiple-choice questions.
4. **Non-core lessons.**
   - 37 batches (L240–L276) added lessons to 897 topics.
   - Checkers read 9,098 new claims. 91 (1.0%) were wrong, and all were fixed.
   - Checkers fixed 1,302 older errors. They noted 152 more that they were not certain enough to fix.
   - The worst older text was in model theory (about 22 wrong answer keys, all checked a second time), control systems and cognitive neuroscience.
5. **Tacoma Narrows.** 4 topics no longer say the 1940 bridge collapse was forced resonance. The standard account is aeroelastic flutter.
6. **Template rebuild (found tonight).** 70 philosophy topics had a correct Core Idea, but every other section was one generic "applied ethics" template with the title pasted in. Their quiz questions came from the same template, so the Merleau-Ponty page asked about consequentialism.
   - **Scope:** all 35 applied-ethics topics, 19 continental-philosophy topics and 16 philosophy-of-science topics. A search of the whole corpus found no other course with this problem.
   - **Done:** 45 topics are rebuilt, checked and committed (BP01, BP02, BP05, BP06, BP07).
   - **Checker fixes:** 22 wrong claims, 9 of them in older Core Ideas. Examples: Benjamin on copies, Marcuse's "repressive desublimation", a phrase wrongly credited to Lacan, Levinas, and the access problem credited to Gödel instead of Benacerraf.

## Where it stopped

- **Three rebuild batches were mid-write at the pause:** BP03 (9 applied-ethics topics), BP04 (8 applied-ethics topics) and BP08 (8 philosophy-of-science topics). Their edits will be on disk but uncommitted and unchecked. No checkers were started.
- **Parked:** lesson batches L277–L348 (72 batches, 1,488 topics). They wait behind the rebuild.

## Waiting on Griffin

1. **Push.** The 77 local commits are mixed in with 4 okg-explainers commits (24 explainer pages you have not approved).
   - **A (recommended):** reorder the history so my commits push alone.
   - **B:** approve the explainers and push everything.
   - Or hold.
2. **Pace for the 72 remaining lesson batches.** Weekly usage is 42%; it resets Sat Dec 12 at 01:00. The remaining batches cost about 36 points.
   - **A:** full speed.
   - **B (recommended):** about 10 points a day.
   - **C:** pause until the reset.
3. **Feature geometry topic.** Its whole text treats the phonological feature tree as language-specific. The classic theory is one universal tree. Recommended: rewrite it around the universal tree. The alternative is to leave it.
4. **Order of work.** I put the template rebuild ahead of the lessons, because those 70 pages were actively wrong, not just incomplete. Reply "lessons first" to reverse that.

## Follow-up leads (16, not yet acted on)

Problems checkers saw outside their scope. Examples:
- control-systems topics that reverse lead and lag, or call marginal stability unstable;
- a repeated error about double dissociation across 29 topics;
- prerequisites that point at a same-named topic in the wrong course (Foucault, Žižek);
- possible near-duplicate topic pairs;
- one Braidotti claim that needs a source check.

Full list: `review/2026-12-04-garble/followup_leads.tsv`.

## Where things live

- **Dec 5 decision page:** https://claude.ai/artifact/UnDLqrjH9naS6sdQnDvNRQ
- **Running log of every step:** `review/2026-11-06-develop/tracker.log`
- **Lesson batches:**
  - `review/2026-11-06-develop/batches/` holds, for each batch, the file list (`.tsv`), the writer's report (`.report.md`) and the checker's log (`.check.tsv`).
  - The agent briefs are `WRITER-INSTRUCTIONS.md` and `CHECKER-INSTRUCTIONS.md`.
  - The commit script is `commit_batches.sh`.
- **Garble sweep and repair passes:** `review/2026-12-04-garble/`
- **Template rebuild:** `review/2026-12-05-develop/boiler/`. The agent brief is `REBUILD-INSTRUCTIONS.md`, the format checker is `qcheck.py`, and each batch has its `BPnn.*` files.

## How to resume

1. **Finish BP03, BP04 and BP08.** Each is written and passed `qcheck.py`, but none is fact-checked. Each is saved as `boiler/BPnn.diff` and also stashed. For each batch:
   1. Restore it: `git apply review/2026-12-05-develop/boiler/BPnn.diff`.
   2. Run `python boiler/qcheck.py boiler/BPnn.tsv`.
   2a. Core Idea flags to give the checker: informed-consent-ethics (BP03: Nuremberg 1947 reads as after Tuskegee); science-and-democracy (BP08: one view stated as all of democratic theory).
   3. Launch a checker with the Checker part of `REBUILD-INSTRUCTIONS.md`.
   4. Run the scoped validator.
   5. Commit by explicit path.
2. **Resume lessons at L277** at the pace Griffin picks, with the same writer, checker and commit steps.
3. **Push** only after Griffin answers the push decision.
