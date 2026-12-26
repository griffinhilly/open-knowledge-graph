---
id: quadratic-inequalities
title: Quadratic Inequalities
domain: mathematics
course: algebra-2
prerequisites:
- id: graphing-quadratic-functions
  type: hard
- id: quadratic-formula-review
  type: hard
- id: solving-inequalities
  type: hard
- id: solving-absolute-value-equations-review
  type: soft
builds-toward:
- polynomial-functions-degree-and-leading-coefficient
tags:
- quadratics
- inequalities
- sign-analysis
- intervals
stage: abstract-reasoning
status: validated
---
# Quadratic Inequalities

## Core Idea
The inequality x² − x − 6 < 0 asks for which x the curve y = x² − x − 6 is below the x-axis. First find the zeros, where the value is 0. Here they are −2 and 3, and they cut the number line into three pieces.

Inside a piece the sign cannot change. So one test number decides for the whole piece. At 0 the value is −6, so the solution is −2 < x < 3. With ≤ or ≥, the zeros belong to the solution too.

## How It's Best Learned
1. Bring everything to one side, with 0 on the other.
2. Find the zeros and mark them on a number line.
3. Put one number from each piece in. Write + or − over that piece.
4. Choose the pieces that fit, and decide about the ends.
5. Write one piece as a chain, −2 < x < 3. Write two pieces with “or”: x < −2 or x > 3.
6. Check with a quick drawing. Does the curve open up or down?
7. Watch for special cases. The inequality x² + 1 > 0 holds for all numbers, and x² + 1 < 0 for none.

If you are stuck, test 0, the easiest number.

## Common Misconceptions
- “x² > 9 means x > 3.” The number −4 fits too, so it is x < −3 or x > 3.
- “x² − x − 6 > 0 gives −2 < x < 3.” Test 0: the value −6 is not above 0.
- “x² ≤ 6x, so x ≤ 6.” You may not divide by x, since it may be negative.
- “No zeros, so no solution.” The inequality x² + 1 > 0 holds for every real number.
- “Two pieces can be written 3 < x < −2.” Write “x < −2 or x > 3”.

## Questions

```yaml
- question: "Which numbers solve x² − x − 6 > 0?"
  type: multiple-choice
  options:
    - "−2 < x < 3"
    - "x < −2 or x > 3"
    - "only x > 3"
    - "x < −3 or x > 2"
  answer: 1
  explanation: "The zeros are −2 and 3. At 0 the value is −6, at 4 it is 6, and at −3 it is 6. So the outer pieces fit."

- question: "Somebody solves (x − 2)(x − 3) < 0 and writes “x < 2 or x > 3”. What is wrong?"
  type: multiple-choice
  options:
    - "The zeros are −2 and −3"
    - "The zeros must be taken in as well"
    - "The pieces outside were taken"
    - "Nothing is wrong"
  answer: 2
  explanation: "At 0 the product is 6, not below 0. At 2.5 it is −0.25. So the solution is 2 < x < 3. The numbers 2 and 3 give 0 and do not fit."

- question: "The solution of x² − 4 > 0 is x > 2 and nothing else."
  type: true-false
  answer: false
  explanation: "The numbers x < −2 fit as well. For example, (−3)² − 4 = 5."

- question: "From x² > 3x you may conclude x > 3 by dividing both sides by x."
  type: true-false
  answer: false
  explanation: "The number x could be negative. At −1 you get 1 > −3, which is true. Bring 3x to the left: x(x − 3) > 0, so x < 0 or x > 3."

- question: "Why does x² − 4 > 0 have two separate pieces in its solution, but x² − 4 < 0 only one?"
  type: short-answer
  answer: "The curve opens up and crosses the axis at −2 and 2. It is above the axis on both outer sides, and below it only between the zeros."
  explanation: "So the first gives x < −2 or x > 2, and the second gives −2 < x < 2."
```

## Explainer

Draw y = x² − 2x − 3. It crosses the x-axis at −1 and 3. Where does it lie below the axis? Between those two points.

That is the solution of x² − 2x − 3 < 0. An **inequality** of this kind asks for all x that make it true.

You can solve it without a drawing. The **zeros**, where the value is 0, cut the number line into three pieces. The curve can change sides only at a zero. So one test number for each piece is enough.

At −2 you get 5. At 0 you get −3. At 4 you get 5. So only the middle piece is below 0.

Now look at the ends. With < and >, leave the zeros out. With ≤ and ≥, take them in.

Write one piece as a chain: −1 < x < 3. Write two pieces with “or”: x < −1 or x > 3. Never put two pieces into one chain.

Another way to write −1 < x < 3 is the interval (−1, 3). Round brackets leave the ends out. Square brackets take them in, so [−1, 3] takes both ends in.

**One example from start to end.** Solve x² ≥ 2x + 8.

Bring all to the left: x² − 2x − 8 ≥ 0. The zeros are −2 and 4.

Test −3 to get 7, test 0 to get −8, and test 5 to get 7. So the solution is x ≤ −2 or x ≥ 4.

Check in the first line. At 5, 25 ≥ 18 is true. At −2, 4 ≥ 4 is true. At 0, 0 ≥ 8 is false, as it should be.

Do not divide by x. It might be negative or 0.

Some curves have no zeros. Then x² + 1 > 0 holds for all real numbers, and x² + 1 < 0 holds for none.

A square can also give just one number. The inequality (x − 5)² ≤ 0 holds only for x = 5.
