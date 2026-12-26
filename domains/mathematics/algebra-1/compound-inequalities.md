---
id: compound-inequalities
title: Compound Inequalities
domain: mathematics
course: algebra-1
prerequisites:
  - id: solving-inequalities
    type: hard
  - id: one-step-inequalities
    type: hard
builds-toward:
  - absolute-value-inequalities
  - systems-of-inequalities
tags: [inequalities, compound, and, or, graphing]
stage: abstract-reasoning
status: validated
---

# Compound Inequalities

## Core Idea
A compound inequality joins two inequalities with “and” or “or”. With “and”, both must be true. The pair x > −3 and x < 7 is written −3 < x < 7, one piece of the number line. With “or”, at least one must be true, as in the two pieces x < −2 or x > 5. “And” may leave no number at all, and “or” may take in every number.

## How It's Best Learned
1. Draw x > −3 above a number line and x < 7 below it. Where both lie is “and”.
2. Write it in short: −3 < x < 7.
3. Solve “−3 < 2x + 1 < 7”. Take 1 from all three parts, then halve all three: −2 < x < 3.
4. Test 0, which fits, and 4, which does not.
5. Draw “x < −2 or x > 5”. Color everything that either part covers.
6. Try “x > 7 and x < 3”. Is there a number? Then try the same parts with “or”.

If you get stuck, split the chain into two inequalities. Solve them one at a time.

## Common Misconceptions
- “7 < x < 3 is fine.” No number is above 7 and below 3. The two outer numbers must fit together.
- “x < 2 or x > 6 is 6 < x < 2.” Two pieces cannot be written as one chain.
- “In −3 < 2x + 1 < 7 I take 1 from the right side.” Take it from all three parts.
- The word “or” does not mean only one of them. Both is fine too.
- “−6 < −3x < 9 gives 2 < x < −3.” Both signs turn, so the answer is −3 < x < 2.

## Questions

```yaml
- question: "A machine is safe above −5 °C and below 40 °C. Which line says this?"
  type: multiple-choice
  options:
    - "T < −5 or T > 40"
    - "−5 < T < 40"
    - "T > −5 or T < 40"
    - "T < −5 and T > 40"
  answer: 1
  explanation: "Both conditions must hold. “T < −5 or T > 40” is when it is not safe. “T > −5 or T < 40” is true at each temperature, and “T < −5 and T > 40” is never true."

- question: "You end with x > 8 and x < 3. What are the solutions?"
  type: multiple-choice
  options:
    - "3 < x < 8"
    - "x < 3 or x > 8"
    - "every number"
    - "There are none."
  answer: 3
  explanation: "A number above 8 is not below 3. The two stretches do not overlap."

- question: "An inequality with “or” can be true for every number."
  type: true-false
  answer: true
  explanation: "Take x < 10 or x > 2. A number that is not below 10 is above 2 for sure. Numbers such as 5 fit both."

- question: "An inequality with “and” always has at least one solution."
  type: true-false
  answer: false
  explanation: "The pair x > 7 and x < 3 has none, because the stretches do not overlap."

- question: "What is the difference between “and” and “or” on the number line?"
  type: short-answer
  answer: "“And” keeps only what lies in both stretches. “Or” takes in all that lies in at least one."
  explanation: "“And” can only make a stretch smaller or leave it as it is, down to nothing. “Or” can only make it larger or leave it, up to the whole line."
```

## Explainer

Sometimes one number has to meet two conditions. A compound inequality joins them with “and” or “or”.

With “and”, both must hold. On the number line you keep only the overlap of the two stretches. The school word for this is intersection.

With “or”, at least one must hold. You keep all that lies in either stretch, and both is fine too. The school word is union.

A chain such as “1 ≤ 5 − 2x < 9” always means “and”. Here is how to solve it.

Take 5 from all three parts:
−4 ≤ −2x < 4

Divide all three by −2. Dividing by a negative number turns both signs around:
2 ≥ x > −2

Write it from small to large:
−2 < x ≤ 2

Now check some numbers. For 2 the middle is 5 − 4 = 1, which is allowed. For −2 it is 5 + 4 = 9, which is not below 9. For 0 it is 5, which fits. For 3 it is −1, which does not.

In a drawing, put an open circle at −2 and a filled circle at 2. Color the piece between them.

An alarm that rings below 1 °C or above 7 °C needs “or”. Its solutions are two pieces. You cannot write them as one chain, so write both parts with the word “or”. At 4 °C it is quiet, because 4 is in neither piece. At 9 °C it rings, because 9 > 7.

Two cases can surprise you. “x > 7 and x < 3” has no solution, because no number is in both stretches. “x < 10 or x > 2” is true for every number.

Test each answer before you trust it. Try one number inside your piece, one outside, and each end. The ends tell you whether a circle is open or filled.
