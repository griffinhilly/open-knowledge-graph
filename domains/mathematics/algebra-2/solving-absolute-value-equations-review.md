---
id: solving-absolute-value-equations-review
title: Solving Absolute Value Equations Review
domain: mathematics
course: algebra-2
prerequisites:
  - id: absolute-value
    type: hard
  - id: equations-variables-both-sides
    type: hard
builds-toward:
  - quadratic-inequalities
tags: [absolute-value, equations, review]
stage: abstract-reasoning
status: validated
---

# Solving Absolute Value Equations Review

## Core Idea
The bars mean distance from zero. So |A| = 5 has two cases: A = 5 or A = −5.

First get the bars alone on one side. Then look at the other side. A 0 gives one case, and a negative number gives no solution. With bars on both sides, the two insides are equal or opposite. If x stands on the other side too, put every result back in, since some do not fit.

## How It's Best Learned
1. Say |x − 3| = 5 as a sentence: x is 5 away from 3. Find both numbers on a number line.
2. Solve |2x − 3| = 7 with two cases. You get 5 and −2.
3. Get the bars alone first, as in 2|x − 3| + 4 = 14.
4. With bars on both sides, |x + 1| = |3x − 5| gives 3 and 1.
5. With x on the right, |x| = 2x + 3 gives −1 and −3. The −3 fails. Work out why.
6. Draw y = |x − 3| and y = 5 and read off where they cross.

If you are stuck, ask for which x the inside is 0. That is the middle.

## Common Misconceptions
- “|x − 5| = 3 has only the solution 8.” The number 2 is also 3 away from 5.
- “The second answer is the opposite of the first.” For |x − 5| = 3 the answers are 8 and 2.
- “|3x − 1| = −4 splits into two cases.” A distance is never negative, so there is no solution.
- “3 + |x| = 10 means 3 + x = 10 or −10.” First get the bars alone.
- “What I worked out correctly must fit.” In |x| = 2x + 3, the value −3 comes from a right step and still fails.

## Questions

```yaml
- question: "Which numbers solve |2x + 4| = 6?"
  type: multiple-choice
  options:
    - "only 1"
    - "only −5"
    - "1 and −5"
    - "1 and −1"
  answer: 2
  explanation: "2x + 4 = 6 gives 1, and 2x + 4 = −6 gives −5. Check: |6| = 6 and |−6| = 6. The number −1 gives only |2| = 2."

- question: "What are the solutions of |3x − 1| = −4?"
  type: multiple-choice
  options:
    - "−1 only"
    - "5/3 and −1 together"
    - "5/3 only"
    - "There are none"
  answer: 3
  explanation: "The bars give 0 or more, never −4. The numbers 5/3 and −1 solve |3x − 1| = 4."

- question: "The equation |x − 5| = 3 has exactly one solution, x = 8."
  type: true-false
  answer: false
  explanation: "The number 2 is also 3 away from 5: |2 − 5| = |−3| = 3."

- question: "If |A| = |B|, then A = B or A = −B."
  type: true-false
  answer: true
  explanation: "Equal distance from zero means the same number or its opposite. So |x + 1| = |3x − 5| gives two equations."

- question: "Solve |x| = 2x + 3. Why must you check both results?"
  type: short-answer
  answer: "The cases x = 2x + 3 and x = −(2x + 3) give −3 and −1. Only −1 fits: |−1| = 1 and 2 · (−1) + 3 = 1. For −3 the right side is −3, and a distance is never negative."
  explanation: "The two cases do not look at the sign of the right side. Only the check does."
```

## Explainer

The bars in |A| mean the distance of A from zero. A distance is never negative.

So think about what stands on the other side of |A| = c:

- For c above 0, there are two cases: A = c or A = −c.
- For c = 0, there is one case: A = 0.
- For c below 0, there is no solution.

Work in this order. Get the bars alone. Look at the other side. Split into cases. Check.

With bars on both sides, the insides are equal or opposite. Take |x + 1| = |3x − 5|. Equal insides give x = 3. Opposite insides give x + 1 = −3x + 5, so x = 1. Both fit.

**One example from start to end.** Solve |x + 1| = 2x.

Here x also stands outside the bars.

Case 1: x + 1 = 2x, so x = 1.

Case 2: x + 1 = −2x, so x = −1/3.

Now check 1. The left side is |2| = 2, and the right side is 2 · 1 = 2. It fits.

Check −1/3. The left side is 2/3, but the right side is −2/3. It does not fit.

So the only solution is 1.

A result that comes from correct steps and still does not fit is called an **extraneous solution**. It can appear here because the right side holds x and could be negative.

With a plain number above 0 on the right, the check only catches slips. It is still a good habit.

You can see all this on a graph too. The graph of y = |x − 3| is shaped like a V. The line y = 5 crosses it twice, at x = −2 and at x = 8. A line below 0 never meets it.
