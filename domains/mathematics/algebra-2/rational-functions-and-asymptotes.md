---
id: rational-functions-and-asymptotes
title: Rational Functions and Asymptotes
domain: mathematics
course: algebra-2
prerequisites:
  - id: polynomial-long-division
    type: hard
  - id: polynomial-functions-degree-and-leading-coefficient
    type: hard
  - id: rational-expressions-intro
    type: hard
builds-toward:
  - graphing-rational-functions
  - solving-rational-equations
tags: [rational-functions, asymptotes, vertical, horizontal, oblique]
stage: abstract-reasoning
status: validated
---

# Rational Functions and Asymptotes

## Core Idea
A rational function is a fraction of two polynomials, such as y = (2x + 1)/(x − 1). Where the bottom is 0, here at x = 1, it has no value. Such an x is called a gap.

If the top is not 0 there, the graph shoots up or down beside a vertical asymptote. If the factor cancels completely, the graph has only a hole there. Far out, only the greatest powers count. Here that is 2x/x, so the graph comes close to the level line y = 2, its horizontal asymptote.

## How It's Best Learned
1. Put 1.1, 1.01, 0.9 and 0.99 into y = (2x + 1)/(x − 1).
2. Put in 10, 100 and 1,000. You get about 2.33, 2.03 and 2.003.
3. Name both lines: x = 1 and y = 2.
4. Factor top and bottom before you say hole or asymptote.
5. Compare degrees. A greater one below gives y = 0. With equal degrees, divide the leading numbers. A greater one above gives no level line.
6. Check a formula with x = 1,000.

If you are stuck, ask which question it is: near the gap, or far out?

## Common Misconceptions
- “A bottom of 0 means an asymptote.” The function (x² − 9)/(x − 3) has a hole at 3.
- “A common factor means a hole.” But (x − 2)/(x − 2)² is 1/(x − 2), with an asymptote.
- “(8x + 3)/(4x² − 1) comes close to 2.” The bottom has the greater degree, so it comes close to 0.
- “The graph never crosses y = 0.” The graph of x/(x² + 1) does, at 0. Only vertical asymptotes are never crossed.
- “(x² − 4)/(x + 2) is x − 2 everywhere.” It is so everywhere but at −2.

## Questions

```yaml
- question: "y = (x − 2)(x + 3)/((x − 2)(x − 5)). What happens at x = 2?"
  type: multiple-choice
  options:
    - "a zero of the function"
    - "a hole in the graph"
    - "a vertical asymptote"
    - "the highest point"
  answer: 1
  explanation: "The factor x − 2 cancels completely. Near 2 the graph follows (x + 3)/(x − 5), which is −5/3 there. At 2 itself there is no value."

- question: "What does y = (3x³ + x)/(6x³ − 2x² + 1) come close to for very large x?"
  type: multiple-choice
  options:
    - "0"
    - "1/2"
    - "3"
    - "no level line"
  answer: 1
  explanation: "The degrees are equal, so divide the leading numbers: 3/6 = 1/2."

- question: "The graph of a rational function can never cross its horizontal asymptote."
  type: true-false
  answer: false
  explanation: "y = x/(x² + 1) has the asymptote y = 0 and is 0 at x = 0. The line only tells what happens far out."

- question: "y = (x − 4)/((x − 4)(x + 1)) has a vertical asymptote at x = 4."
  type: true-false
  answer: false
  explanation: "The factor x − 4 cancels completely, so there is a hole at height 1/5. The asymptote is at x = −1."

- question: "Why should you factor before you call x = 3 a vertical asymptote of y = (x² − 9)/(x − 3)?"
  type: short-answer
  answer: "Top and bottom are both 0 at 3. Factored, it is (x − 3)(x + 3)/(x − 3), so x − 3 cancels. The graph is the line y = x + 3 with a hole at height 6."
  explanation: "Test it: at 3.01 the value is 6.01, not a huge number."
```

## Explainer

Look at 20/x. For x = 1, 0.1 and 0.01 you get 20, 200 and 2,000. For x = 10, 100 and 1,000 you get 2, 0.2 and 0.02.

So the graph comes closer and closer to two lines, x = 0 and y = 0. Such lines are called **asymptotes**.

A **rational function** is one polynomial divided by another. The bottom must not be 0.

**Vertical lines.** Factor top and bottom, then cancel. A factor that is still 0 below gives a vertical asymptote. A factor that is gone completely leaves a **hole**, one missing point.

**Level lines.** Far out, only the greatest terms count, so divide them. The **degree**, the greatest exponent, gives three cases:

- 7/(x − 4) has the greater degree below. It comes close to y = 0.
- (6x − 1)/(2x + 5) has equal degrees. It comes close to y = 3.
- (x² + 1)/(x − 2) has the greater degree above. It has no level line.

**One example from start to end.** Read y = (2x² − 8)/(x² − 5x + 6).

Factored, it is 2(x − 2)(x + 2)/((x − 2)(x − 3)). So 2 and 3 are not allowed.

The factor x − 2 cancels. There is a hole at 2, with the height 2 · 4/(−1) = −8. There is a vertical asymptote at x = 3.

Far out, the graph comes close to y = 2.

Check with x = 1,000: the value is 1,999,992/995,006, about 2.01. Check near the hole: at 2.01 it is about −8.1.

The graph may cross a level line in the middle, since that line only tells what happens far out. It never crosses a vertical asymptote, because there is no value at that x.

So ask first which question you have: near a gap, or far out?
