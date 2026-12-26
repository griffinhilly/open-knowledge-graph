---
id: systems-graphing
title: Systems of Equations — Graphing Method
domain: mathematics
course: algebra-1
prerequisites:
  - id: graphing-linear-equations
    type: hard
  - id: slope-intercept-form
    type: hard
builds-toward:
  - systems-substitution
  - systems-elimination
  - systems-word-problems
tags: [systems, graphing, intersection, linear-equations]
stage: abstract-reasoning
status: validated
---

# Systems of Equations — Graphing Method

## Core Idea
A system is two equations that must be true together. Draw both lines, and the point where they cross is the solution, because it lies on both. The lines y = x + 1 and y = −x + 5 cross at (2, 3). Parallel lines never meet, so there is no solution. If both equations give one line, there are endlessly many. A drawing may be a little off, so test the pair in both equations.

## How It's Best Learned
1. Draw y = x + 1 and y = −x + 5 on one sheet. Read the crossing: (2, 3).
2. Test it: 2 + 1 = 3 and −2 + 5 = 3.
3. Draw y = 2x + 1 and y = 2x − 3. They have the same slope and no crossing.
4. Bring 2y = 4x + 2 to y = 2x + 1. It is the first line of step 3.
5. Before you draw, compare slopes and say how many solutions there will be.
6. Draw y = x + 2 and y = −2x + 3. The crossing lies between the squares, and the exact x is 1/3.

If you are stuck, make a table for both equations and look for the same y.

## Common Misconceptions
- “Two lines always cross.” Parallel lines do not.
- “No solution means (0, 0).” (0, 0) is a point, but no solution means no point at all.
- “Both have + 1, so they are parallel.” They meet at (0, 1). Equal slopes make lines parallel.
- “(1, 2) fits the first equation, so it is the solution.” It must fit both.
- “They do not meet on my sheet, so there is no solution.” Compare the slopes.
- “What I read is exact.” Test it in both equations.

## Questions

```yaml
- question: "Two different lines are parallel. What does this say about their system?"
  type: multiple-choice
  options: ["It has one solution, (0, 0).", "It has endlessly many solutions.", "It has no solution.", "It has one solution, far away."]
  answer: 2
  explanation: "A solution lies on both lines, and parallel lines share no point. Endlessly many belongs to one line in two forms."

- question: "You read a crossing with coordinates that are not whole numbers. Why is this not yet safe?"
  type: multiple-choice
  options: ["Solutions are always pairs of whole numbers.", "A reading from a drawing may be a little off.", "Lines may cross in more than one point.", "Graphs only work for lines that are parallel."]
  answer: 1
  explanation: "Fractions are fine as solutions. Put the pair into both equations, or solve with algebra."

- question: "The crossing of two lines solves the system because it lies on both and makes both equations true."
  type: true-false
  answer: true
  explanation: "A point lies on a line exactly when its numbers fit the equation."

- question: "If two equations give the same line, the system has no solution."
  type: true-false
  answer: false
  explanation: "Every point of the line fits both, so there are endlessly many. No solution belongs to parallel lines."

- question: "Why is a solution one pair (x, y) and not two separate answers?"
  type: short-answer
  answer: "Each equation speaks about x and y together. The pair names one point, and this point lies on both lines."
  explanation: "For y = x + 1 and y = −x + 5 the pair is (2, 3). Knowing x = 2 alone does not tell which point."
```

## Explainer

Two equations raise one question: which pair of numbers fits both?

Each line on a graph shows all the pairs that fit its equation. So a point where the two lines cross belongs to both. That point is your solution.

Here is a full example: y = 2x − 1 and x + y = 8.

For the first line, take the points (0, −1), (1, 1) and (2, 3).
For the second, take (0, 8) and (8, 0).
Draw both lines. They cross at (3, 5).

Check by putting the pair into both equations. 2 · 3 − 1 = 5, and 3 + 5 = 8. Both fit.

Two lines do not always cross once. The lines y = 2x + 1 and y = 2x − 3 have the same slope. They never meet, so there is no solution.

The equations y = 2x + 1 and 2y = 4x + 2 give one line twice. Then every point of it fits, so there are endlessly many solutions.

You can tell the number of solutions before you draw. Compare the slopes and the y-intercepts. Different slopes give one solution. The same slope with another crossing gives none. The same slope and crossing give endlessly many.

A drawing has limits. A crossing at x = 1/3 cannot be read exactly from squared paper. Algebra gives you the exact value. So always test what you read.

In a story, the crossing is the moment when two amounts are equal.
