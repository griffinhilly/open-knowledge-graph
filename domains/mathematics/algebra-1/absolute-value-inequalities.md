---
id: absolute-value-inequalities
title: Absolute Value Inequalities
domain: mathematics
course: algebra-1
prerequisites:
- id: absolute-value-equations
  type: hard
- id: compound-inequalities
  type: hard
- id: solving-inequalities
  type: hard
- id: absolute-value
  type: hard
builds-toward:
- piecewise-functions
tags:
- absolute-value
- inequalities
- compound
- graphing
stage: abstract-reasoning
status: validated
---
# Absolute Value Inequalities

## Core Idea
The bars in an inequality give a distance. The sign < means near, and > means far. “|x − 4| < 6” says that x is less than 6 away from 4, so −2 < x < 10. That is one piece. “|x − 4| > 6” says more than 6 away, so x < −2 or x > 10. Get the bars alone before you split.

## How It's Best Learned
1. Read “|x − 4| < 6” aloud: x is less than 6 away from 4.
2. Mark 4 on a number line. Go 6 to each side, to −2 and 10.
3. For near, color the piece between. For far, color the two outer parts.
4. Test 0 in “|x − 4| < 6”. It fits, because 4 < 6.
5. Now calculate: −6 < x − 4 < 6. Add 4 to all three parts.
6. Try “|x − 3| + 2 < 7”. First get the bars alone.
7. Say at once which numbers fit “|x| < −3” and “|x| > −3”.

If you get stuck, test the middle number. It tells you whether the inner piece fits.

## Common Misconceptions
- “|x| > 2 means x > 2.” A number like −3 is far from zero too. The answer is x < −2 or x > 2.
- “x < −2 and x > 10.” No number is both. Far away needs the word “or”.
- “|x − 3| + 2 < 7 gives −7 < x − 3 + 2 < 7.” Take 2 away first.
- The inequality “|x| > −2” has solutions. Every distance is above −2, so every number fits.
- “−2|x| < −8 gives |x| < 4.” Dividing by −2 turns the sign.

## Questions

```yaml
- question: "What are the solutions of |x| < −2?"
  type: multiple-choice
  options:
    - "−2 < x < 2"
    - "all numbers fit"
    - "There are none."
    - "x < −2"
  answer: 2
  explanation: "A distance is 0 or more, so it is never below −2. The inequality |x| > −2 is the one that every number fits."

- question: "Somebody solves |2x − 1| > 5 and writes −5 < 2x − 1 < 5. What went wrong?"
  type: multiple-choice
  options:
    - "The 1 should have been added first."
    - "That is the chain for “less than 5 away”."
    - "The 5 should have been halved first."
    - "Only 2x − 1 > 5 should have been written."
  answer: 1
  explanation: "More than 5 away means 2x − 1 < −5 or 2x − 1 > 5, so x < −2 or x > 3. Test 0: |−1| = 1, which is not above 5."

- question: "|x − 4| < 6 and |x − 4| > 6 have no number in common, and only two numbers are in neither."
  type: true-false
  answer: true
  explanation: "The first gives −2 < x < 10, the second x < −2 or x > 10. The numbers −2 and 10 are exactly 6 away from 4."

- question: "|x − 7| > −3 has no solution."
  type: true-false
  answer: false
  explanation: "Every distance is 0 or more, so it is above −3. Every number fits."

- question: "Why does < give one piece and > two pieces of the number line?"
  type: short-answer
  answer: "The sign < asks for the numbers near the middle, and they lie together around it. The sign > asks for the numbers far away, and some are on the left and some on the right."
  explanation: "For |x − 4| the middle is 4. That is why the first case needs “and” and the second needs “or”."
```

## Explainer

The bars stand for a distance. So |x − 4| is the distance from x to 4 on the number line.

Picture it before you calculate. “|x − 4| < 6” asks for the numbers near 4, less than 6 away. They fill one piece, from −2 to 10. “|x − 4| > 6” asks for the numbers far from 4. They lie in two pieces, left of −2 and right of 10.

Here is a full example: “|2x + 1| + 3 ≤ 10”.

First get the bars alone. Take 3 from both sides:
|2x + 1| ≤ 7

The sign asks for near, so write a chain:
−7 ≤ 2x + 1 ≤ 7

Take 1 from all three parts:
−8 ≤ 2x ≤ 6

Halve all three parts:
−4 ≤ x ≤ 3

Check some numbers in the first line. For 3 you get |7| + 3 = 10, which is allowed. For −4 you get |−7| + 3 = 10, also allowed. For 0 you get 4, which fits. For 4 you get |9| + 3 = 12, which does not.

With > the same inside is far away. Then you need two parts: 2x + 1 < −7 or 2x + 1 > 7. This gives x < −4 or x > 3.

Two cases are special. A distance below a negative number is impossible, so there is no solution. A distance above a negative number is always true, so every number fits.

Sometimes a number stands in front of the bars, as in “−2|x| < −8”. Divide both sides by −2 and turn the sign around: |x| > 4.

You meet this with allowed errors. A rod should be 80 mm long and may be 2 mm off. Its length L fits “|L − 80| ≤ 2”.
