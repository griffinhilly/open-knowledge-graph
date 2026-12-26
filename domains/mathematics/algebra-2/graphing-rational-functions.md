---
id: graphing-rational-functions
title: Graphing Rational Functions
domain: mathematics
course: algebra-2
prerequisites:
  - id: rational-functions-and-asymptotes
    type: hard
  - id: direct-and-inverse-variation
    type: soft
builds-toward:
  - solving-rational-equations
tags: [rational-functions, graphing, asymptotes, intercepts]
stage: abstract-reasoning
status: validated
---

# Graphing Rational Functions

## Core Idea
You can sketch a rational function, a fraction of polynomials, from a few facts. These are its gaps, zeros, y-intercept, level line (called the horizontal asymptote) and signs.

Factor first. A factor that is 0 only above gives a zero. A factor that stays below and is 0 gives a vertical asymptote, a line the graph runs along and never meets. Cut the x-axis at the zeros and at the gaps. One test number in each piece tells whether the graph is above or below the axis. Then draw each part close to the dashed lines at its ends.

## How It's Best Learned
1. Take y = (x + 2)/(x − 1). Draw the dashed lines x = 1 and y = 1.
2. Mark the zero at −2. On the y-axis the height is −2.
3. Name the three pieces: left of −2, from −2 to 1, and right of 1.
4. Test −5, −1 and 4. You get 0.5, −0.5 and 2.
5. Draw the two parts of the graph.
6. Set the function equal to 1. It leads to x + 2 = x − 1, which is false. So the graph never meets the level line.

If you are stuck, write the signs of the top and the bottom in two rows under a number line.

## Common Misconceptions
- “Only gaps change the sign.” The sign of y = (x − 1)/(x − 4) changes at 1 and at 4.
- “I join the last point on the left with the first on the right.” The graph is cut at the gap.
- “(x² − 4)/(x − 2) has the zeros 2 and −2.” At 2 there is a hole.
- “If one side goes up, the other goes down.” The graph of 1/(x + 2)² goes up on both sides.
- “It has the level line y = 3, so it never has the height 3.” Solve the equation to find out.

## Questions

```yaml
- question: "The graph of a rational function has the level line y = 3 as its asymptote. What must be true?"
  type: multiple-choice
  options:
    - "It never has the height 3"
    - "It comes close to 3 far out"
    - "It has the height 3 at x = 0"
    - "It lies below 3 everywhere"
  answer: 1
  explanation: "This kind of asymptote tells only what happens for very large x. In the middle the graph may have the height 3, as y = 3 + x/(x² + 1) has at 0."

- question: "At which x can y = (x − 1)/((x − 4)(x + 2)) change its sign?"
  type: multiple-choice
  options:
    - "only at 1"
    - "only at −2 and 4"
    - "at −2, 1 and 4"
    - "only at 0"
  answer: 2
  explanation: "It can change at the zero 1 and at both gaps. Test −3, 0, 2 and 5: you get −4/7, 1/8, −1/8 and 4/7."

- question: "The graph of a rational function never crosses its vertical asymptote."
  type: true-false
  answer: true
  explanation: "At that x the bottom is 0, so there is no value and no point."

- question: "If you know the zeros and the vertical asymptotes, you also know where the graph is above the x-axis."
  type: true-false
  answer: false
  explanation: "y = 1/(x − 2) and y = −1/(x − 2) have the same gap and no zeros. One is above where the other is below. You need a test point."

- question: "Into which pieces do you cut the x-axis for y = (x + 2)/(x − 1)? Where is the graph above the axis?"
  type: short-answer
  answer: "The cuts are the zero −2 and the gap 1. At −5 it is 0.5, at −1 it is −0.5, and at 4 it is 2. So it is above the axis left of −2 and right of 1."
  explanation: "With a cut at 1 only, one test would stand for the whole left side. Part of it differs."
```

## Explainer

You can sketch a **rational function**, one polynomial divided by another, without many points. Follow this order:

1. Factor the top and the bottom.
2. Find the gaps and holes.
3. Find the zeros.
4. Find the point on the y-axis.
5. Find the level line, called the horizontal asymptote.
6. Find the sign in each piece.
7. Draw.

A **gap** is an x where the bottom is 0, so there is no value. If that factor cancels away, you get a **hole**, drawn as a small open circle. If it stays below, you get a **vertical asymptote**, an upright line the graph runs along.

Why do the zeros cut the x-axis too? At a zero the top can change its sign. At a gap the bottom can change its sign. So the sign of the whole fraction can change at both.

**One example from start to end.** Sketch y = (x + 2)/(x − 1).

The gap is at 1. The zero is at −2. On the y-axis the height is −2. Far out, the fraction is close to x/x = 1.

The pieces get one test each. At −5 it is 0.5. At −1 it is −0.5. At 4 it is 2. So the graph is above, below and above.

Now draw. The left part starts just below y = 1. It crosses the x-axis at −2, passes (0, −2) and falls beside x = 1. The right part comes down from high up and gets close to y = 1.

Check whether the graph ever has the height 1. That needs x + 2 = x − 1, which is false. So it never does. Check one more point: at x = 2 the height is 4, on the right part.

A square below behaves in its own way. The graph of 1/(x + 2)² goes up on both sides of −2.
