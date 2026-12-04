---
id: mitotic-spindle-checkpoint
title: Mitotic Spindle Checkpoint and Chromosome Segregation
domain: biology
course: cell-biology
prerequisites:
- id: mitosis
  type: hard
- id: cell-cycle-checkpoints-cancer
  type: soft
tags:
- mitosis
- spindle-checkpoint
- mad-bub-proteins
- anaphase
stage: formal-systems
status: validated
---

# Mitotic Spindle Checkpoint and Chromosome Segregation

## Core Idea
The spindle assembly checkpoint (SAC) monitors kinetochore attachment to spindle microtubules, preventing anaphase until all chromosomes are bi-oriented (one sister chromatid pulled to each pole). Unattached or improperly attached kinetochores recruit Mad1/Mad2 complexes, which inhibit Cdc20 and prevent activation of the anaphase-promoting complex (APC), blocking cyclin B degradation and mitotic exit. Once all kinetochores are attached, Cdc20 is released, APC ubiquitinates cyclin B and securin, and anaphase proceeds with accurate chromosome segregation.

## How It's Best Learned
Write the pathway as a chain: unattached kinetochore, active Mad2, Cdc20 held, APC/C off, securin and cyclin B kept, separase blocked and Cdk1 active. Then change one link at a time, such as deleting Mad2 or adding a securin that cannot be degraded, and predict whether sister chromatids separate. Tracking each inhibition step by step keeps the double negatives straight.

## Common Misconceptions
- The checkpoint lets anaphase start once most chromosomes are attached. (A single unattached kinetochore can hold the whole cell in metaphase, because its signal is catalytic and spreads through the cytoplasm.)
- The checkpoint blocks separase directly. (It acts on Cdc20; APC/C then cannot destroy securin, and securin is the protein that inhibits separase.)
- Any microtubule attachment to a kinetochore satisfies the checkpoint. (Attachments without tension, such as both sister kinetochores bound to the same pole, are destabilized and corrected, so the cell keeps waiting while the error is fixed.)

## Questions

```yaml
- question: "A human cell is in metaphase with 46 chromosomes. 45 are properly bi-oriented; one chromosome has both kinetochores attached to microtubules from the same spindle pole. What does the spindle assembly checkpoint predict?"
  type: multiple-choice
  options:
    - "The cell proceeds to anaphase since 45 out of 46 chromosomes are correctly attached"
    - "The cell proceeds to anaphase but will produce one aneuploid daughter cell"
    - "The cell halts at metaphase — even a single improperly attached kinetochore generates a catalytic inhibitory signal that blocks all anaphase"
    - "The cell arrests permanently and triggers apoptosis after detecting the misattachment"
  answer: 2
  explanation: "The SAC is exquisitely sensitive: one unattached or improperly attached chromosome out of all 46 in a human cell is sufficient to block anaphase entirely. The unattached kinetochore catalytically converts inactive Mad2 to active Mad2, which diffuses throughout the cytoplasm and sequesters Cdc20. Without Cdc20, APC/C cannot activate, and anaphase cannot proceed. The 'voting' metaphor captures this: every kinetochore must signal 'attached' before the checkpoint clears."

- question: "The catalytic nature of the spindle assembly checkpoint signal means that:"
  type: multiple-choice
  options:
    - "The speed of anaphase onset is proportional to how many kinetochores are correctly attached"
    - "One unattached kinetochore acts as a template that converts inactive Mad2 into active Mad2 in quantity, amplifying the inhibitory signal throughout the cell"
    - "The checkpoint requires energy proportional to the number of unattached chromosomes to maintain inhibition"
    - "Checkpoint proteins must be synthesized de novo each time the cell detects an attachment problem"
  answer: 1
  explanation: "The SAC is not just a sensor — it is a signal amplifier. An unattached kinetochore recruits Mad1 and creates a conformational template that catalyzes the conversion of cytoplasmic Mad2 from inactive (open) to active (closed) form. This active Mad2 then diffuses away, binds Cdc20, and prevents APC/C activation. The catalytic amplification means one kinetochore can produce enough inhibitory signal to halt a cell with 46 chromosomes — a remarkable example of biological signal amplification."

- question: "The spindle assembly checkpoint prevents anaphase by directly inhibiting separase, the enzyme that cleaves cohesin holding sister chromatids together."
  type: true-false
  answer: false
  explanation: "The SAC does not directly inhibit separase. Instead, it inhibits Cdc20, which prevents APC/C activation. Active APC/C is needed to ubiquitinate and degrade securin — and securin is the direct inhibitor of separase. So the pathway is: SAC → inhibits Cdc20 → APC/C inactive → securin not degraded → separase inhibited. Separase is controlled indirectly, through the APC/C → securin pathway, not by direct checkpoint protein binding."

- question: "Bi-orientation means each chromosome's two kinetochores are attached to microtubules from opposite spindle poles, creating tension across the centromere."
  type: true-false
  answer: true
  explanation: "Bi-orientation (amphitelic attachment) is the correct attachment state that satisfies the checkpoint. Each sister chromatid has one kinetochore, and for proper segregation, the two kinetochores of a chromosome must attach to opposite poles. The tension generated by opposing forces pulling the chromatids toward each pole is itself a signal that correct attachment has occurred — tension stabilizes microtubule-kinetochore interactions and silences the checkpoint signal at that kinetochore."

- question: "Why must the APC/C degrade both securin AND cyclin B for anaphase to proceed successfully? What would happen if only one were degraded?"
  type: short-answer
  answer: "Securin degradation releases separase, which cleaves cohesin and allows sister chromatids to separate — this is required for the physical act of segregation. Cyclin B degradation inactivates Cdk1, which is required for mitotic exit — without it, the spindle persists, chromosomes cannot decondense, and the nuclear envelope cannot reform. If only securin is destroyed, chromatids separate but the cell remains trapped in a mitotic state. If only cyclin B is destroyed, the cell exits mitosis with chromatids still attached. Both must be degraded for accurate, complete cell division."
  explanation: "The APC/C functions as a master demolition switch that simultaneously dismantles multiple aspects of the mitotic state. Securin and cyclin B are both degraded by APC/C^Cdc20, but they serve different downstream functions: securin controls the cohesion-dissolution event (the 'cut') and cyclin B controls mitotic exit (the 'reset'). This dual requirement ensures that chromosome segregation and mitotic exit are coordinated — the cell cannot exit mitosis without also completing chromatid separation."
```

## Explainer

From your study of mitosis, you know that the goal of cell division is to deliver exactly one copy of every chromosome to each daughter cell. You also know from cell cycle checkpoints that the cell pauses at critical moments to verify that conditions are safe before proceeding. The **spindle assembly checkpoint (SAC)** is the specific checkpoint that operates during mitosis to answer one question: are all chromosomes properly attached to the spindle before we pull them apart? If even a single chromosome is misattached, the answer is no, and the cell halts at the metaphase-to-anaphase transition until the problem is corrected.

The mechanism works through a "wait" signal generated by unattached **kinetochores** — the protein structures on each chromosome where spindle microtubules grab hold. Each sister chromatid pair must achieve **bi-orientation**: one kinetochore attached to microtubules from one spindle pole, the other kinetochore attached to microtubules from the opposite pole. When a kinetochore lacks attachment or is attached to the wrong pole, it recruits checkpoint proteins — particularly **Mad1** and **Mad2**. These proteins undergo a conformational change at the unattached kinetochore that converts Mad2 into an active inhibitor. Active Mad2 then sequesters **Cdc20**, a key activator of the anaphase-promoting complex (APC/C). Without Cdc20, the APC/C cannot function, and the cell stays locked in metaphase.

Think of it as a voting system where every kinetochore must signal "attached" before the cell proceeds. A single unattached kinetochore continuously produces the Mad2 inhibitory signal, which is amplified and spread throughout the cell. This means the checkpoint is exquisitely sensitive — one unattached chromosome out of 46 in a human cell is enough to block anaphase entirely. The signal is catalytic: the unattached kinetochore acts as a template that converts inactive Mad2 into active Mad2, which then diffuses away to inhibit Cdc20 throughout the cytoplasm.

Once all kinetochores achieve proper bi-oriented attachment and are under tension from opposing spindle poles, the "wait" signal stops. Cdc20 is released from inhibition and activates the **APC/C**, a ubiquitin ligase that tags two critical substrates for destruction: **securin** and **cyclin B**. Securin normally holds the enzyme separase in check — once securin is degraded, separase cleaves the cohesin rings that physically hold sister chromatids together, allowing them to be pulled to opposite poles. Cyclin B degradation inactivates Cdk1, which triggers mitotic exit: the spindle disassembles, chromosomes decondense, and the nuclear envelope reforms. When this checkpoint fails — through mutations in Mad or Bub proteins, for instance — cells can mis-segregate chromosomes, producing aneuploid daughter cells. This is a hallmark of many cancers, which is why the SAC is considered a critical tumor suppressor mechanism.
