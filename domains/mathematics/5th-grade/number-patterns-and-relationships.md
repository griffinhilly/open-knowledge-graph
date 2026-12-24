---
id: number-patterns-and-relationships
title: Number Patterns and Relationships
domain: mathematics
course: 5th-grade
prerequisites:
- id: patterns-and-sequences
  type: hard
- id: input-output-tables
  type: hard
- id: plotting-ordered-pairs
  type: soft
- id: arithmetic-patterns-3rd
  type: soft
builds-toward: []
tags:
- algebra-readiness
- patterns
- relationships
- graphing
stage: concrete-operations
status: validated
---
# Number Patterns and Relationships

## Core Idea
In fifth grade, students analyze two related number patterns simultaneously and identify the relationship between them. Given the rule "add 3" starting from 0 and the rule "add 6" starting from 0, the sequences are (0, 3, 6, 9, 12) and (0, 6, 12, 18, 24). Students observe that each term in the second sequence is twice the corresponding term in the first. They form ordered pairs from corresponding terms -- (0,0), (3,6), (6,12), (9,18), (12,24) -- and plot them on the coordinate plane, discovering they form a straight line. This is the earliest encounter with the idea that a relationship between two quantities can be expressed as a rule and visualized as a graph.

## How It's Best Learned
1. Write two rows, one under the other. A starts at 0 and adds 2. B starts at 0 and adds 8.
2. Read along a row to see how much is added. Read down, at the same place: 2 and 8, 4 and 16. B is always 4 times A.
3. Change the start. A starts at 0 and adds 2. B starts at 5 and adds 2. Now B is always 5 more than A.
4. Say it in words and test it at three places at least.
5. Look far ahead. At step 10, A is 20, so B is 80, or 25 in the second one.
6. Make pairs (A, B), draw a grid, and go across for A and up for B. The dots lie on a straight line, because each step is the same. The first line starts in the corner (0, 0), and the second at 5 up the side.
7. Try B starting at 1 and doubling each time. The dots bend up.

If you are stuck, cover all but one place and ask how the two numbers go together there.

## Common Misconceptions
- You give the step of a row when the two rows are to be compared. Cover all but one place.
- You name what fits one pair only, such as "3 more" for 3 and 6. Test the next pair, 6 and 12.
- You pair numbers from different places. Write the rows under one another and ring each pair.
- You mix up "4 more" and "4 times." Try both on a later pair.
- You forget the start. With add 5 and add 10, B is always twice A when B starts at twice A's start, as when both begin at 0.
- You go up first on the grid. Go A across, then B up.

## Questions

```yaml
- question: "Sequence A uses 'add 4' starting from 0: (0, 4, 8, 12, 16). Sequence B uses 'add 8' starting from 0: (0, 8, 16, 24, 32). What is the relationship between corresponding terms?"
  type: multiple-choice
  options:
    - "Each term in Sequence B is 4 more than the corresponding term in Sequence A"
    - "Each term in Sequence B is twice the corresponding term in Sequence A"
    - "There is no consistent relationship — it changes at different term positions"
    - "Each term in Sequence A is twice the corresponding term in Sequence B"
  answer: 1
  explanation: "At every position: 8 = 2×4, 16 = 2×8, 24 = 2×12, 32 = 2×16. The multiplicative relationship is constant because Sequence B's rule (add 8) is exactly double Sequence A's rule (add 4). The relationship between the rules determines the relationship between corresponding outputs. Option A is the common confusion — adding 4 describes the pattern *within* Sequence A, not the relationship *between* sequences."

- question: "You pair corresponding terms from two sequences — 'add 3' and 'add 6,' both starting at 0 — as ordered pairs: (0,0), (3,6), (6,12), (9,18). When you plot these on a coordinate plane, what do you see?"
  type: multiple-choice
  options:
    - "A curved arc that bends upward"
    - "A zigzag pattern alternating high and low"
    - "A straight line"
    - "A random scatter with no visible pattern"
  answer: 2
  explanation: "From dot to dot it is always 3 across and 6 up, so the dots lie on a straight line. Both patterns start at 0, so the line starts at (0, 0)."

- question: "Pattern A starts at 0 and adds 3, pattern B starts at 0 and adds 6. At some places B is twice A, at others it is not."
  type: true-false
  answer: false
  explanation: "3 and 6, 6 and 12, 30 and 60: B is twice A at every place. The reason is that both start at 0 and B grows twice as fast."

- question: "Sequence A and Sequence B both start at 0. If A uses 'add 5' and B uses 'add 10,' each term in B is exactly double the term at the same place in A."
  type: true-false
  answer: true
  explanation: "Since 10 = 2 × 5, Sequence B adds twice as much per step as Sequence A. Starting both from 0: Sequence A is 0, 5, 10, 15, 20... and Sequence B is 0, 10, 20, 30, 40... Each term in B is exactly double the corresponding term in A. The multiplicative relationship between the rules is preserved in every pair of corresponding terms."

- question: "Explain why the relationship between two paired sequences depends on the rules that generated them, not just on a few specific terms."
  type: short-answer
  answer: "The start and the step of both rules decide it. If both start at 0 and one adds twice as much, it is always twice as much. If they have the same step and another start, it is always the same amount more. A few pairs could fit by chance, but the rules tell it for all of them."
  explanation: "Students who check only one or two pairs might think the relationship could be different elsewhere. But because both rules operate at a constant rate from 0, the ratio between corresponding terms equals the ratio between the rules — permanently. This is what makes the relationship predictable enough to graph as a line."
```

## Explainer

You've worked with sequences before — rules like "add 3" that generate a chain of numbers (0, 3, 6, 9, ...). You've also used input-output tables to track how one quantity changes with another, and you've plotted ordered pairs on a coordinate grid. This topic brings all three together: when you run two sequences side by side and pair their corresponding terms, you're creating a **relationship between two quantities** that you can describe, tabulate, and graph all at once.

Start with two rules: "add 3" and "add 6," both beginning from 0. The first sequence is 0, 3, 6, 9, 12... and the second is 0, 6, 12, 18, 24... Line them up in a table — the first pair of corresponding terms is (0, 0), then come (3, 6), (6, 12) and (9, 18). Look across each row: the second number is always exactly double the first. That doubling relationship isn't a coincidence — it comes from the fact that the second rule adds twice as much per step as the first rule does. The start counts too: here both patterns start at 0. If A starts at 0 and adds 3, and B starts at 5 and adds 3, then B is always 5 more than A.

When you plot those ordered pairs on a coordinate plane — (0, 0), (3, 6), (6, 12), (9, 18), (12, 24) — they fall in a straight line. The reason for the straight line is that each time A goes up by the same amount, B goes up by the same amount too. If B doubled each time, the dots would bend. Here the line starts at the origin (0, 0) because both sequences start at 0. If the second rule were "add 6" but started at a different value, the points would still be collinear — but the line wouldn't pass through the origin.

This is the earliest form of **algebraic thinking**: the idea that a rule connecting two quantities can be described in words ("the second is always double the first"), captured as specific pairs in a table, and seen as a geometric pattern on a graph. These three representations — rule, table, graph — all encode the same underlying relationship. When you study functions in later courses, you'll express the same idea with an equation like y = 2x, and you'll work with all three representations again in much greater depth. The foundation being built here is learning to move fluidly between them and recognizing that the pattern is the same thing no matter which form it appears in.
