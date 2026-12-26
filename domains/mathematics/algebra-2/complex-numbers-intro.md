---
id: complex-numbers-intro
title: Complex Numbers Introduction
domain: mathematics
course: algebra-2
prerequisites:
- id: square-roots-intro
  type: hard
- id: solving-quadratics-by-factoring
  type: soft
- id: operations-with-radicals
  type: soft
- id: discriminant
  type: soft
- id: quadratic-formula
  type: soft
builds-toward:
- operations-with-complex-numbers
- fundamental-theorem-of-algebra
tags: [complex-numbers, imaginary-unit, number-systems]
stage: abstract-reasoning
status: validated
---

# Complex Numbers Introduction

## Core Idea
No real number has a negative square, so x² = −1 has no real solution. So people defined a new number, i, with i² = −1. A complex number is written a + bi. The number a is the real part, and b, the number in front of i, is the imaginary part. With b = 0 you have a real number, so all real numbers are complex numbers too. Now x² = −9 has two solutions, 3i and −3i.

## How It's Best Learned
1. Square some numbers, also negative ones. None of them gives −1.
2. Write down the only new rule: i² = −1.
3. Find i³ and i⁴ by multiplying by i once more each time. You get −i and then 1.
4. Go on up to i⁸ and mark where the round of four starts again.
5. Write √−36 as √36 · i = 6i. Check by squaring: 36 · (−1) = −36.
6. Draw two axes, with the real part across and the imaginary part up.
7. Mark the points for 3 + 2i, −3 + 2i and −2i.

If you are stuck, put x in place of i and work as usual. At the end, put −1 where x² stands.

## Common Misconceptions
- “i means that there is no answer.” It is a number like others. It just does not lie on the real number line.
- “√−4 = −2.” The square of −2 is 4. The answer is 2i.
- “i is an unknown, like x.” It is one fixed number.
- “i³ is 3i.” It is i · i · i = −i.
- “3 + 5i = 8i.” The two parts stay apart.

## Questions

```yaml
- question: "Which number is √−36?"
  type: multiple-choice
  options:
    - "6"
    - "−6"
    - "6i"
    - "36i"
  answer: 2
  explanation: "6i times 6i is 36 · i² = −36. Both 6 · 6 and (−6) · (−6) are 36, not −36. The square of 36i is −1,296."

- question: "The letter i stands for an unknown number that you have to find."
  type: true-false
  answer: false
  explanation: "i is one fixed number with i² = −1. You do not solve for it, just as you do not solve for π."

- question: "What is i²³? Say how you found it."
  type: short-answer
  answer: "−i"
  explanation: "The powers go around in fours: i, −1, −i, 1. Since 23 = 4 × 5 + 3, the remainder is 3, and i²³ = i³ = −i."
```

## Explainer

Start with three squares: 3² = 9, (−3)² = 9 and 0² = 0. No real number has a negative square. So the equation x² = −1 has no real solution.

People have added new kinds of numbers before. Negative numbers give 3 − 5 an answer. Fractions give 1 ÷ 2 an answer. Here the new number is called **i**, and it has one rule:

i² = −1

A **complex number** has two parts and is written a + bi. In 4 − 7i, the **real part** is 4. The **imaginary part** is −7, the number in front of i, with its sign.

**Roots.** The square root of −25 is √−25 = 5i, because 5i · 5i = 25 · i² = −25. The sign √ means one value, here 5i. The equation x² = −25 has two solutions, 5i and −5i.

**Powers.** Multiply by i again and again:

i¹ = i, i² = −1, i³ = −i, i⁴ = 1

After that the same four values repeat. For a large exponent, divide it by 4 and use the remainder.

**The picture.** Draw the real part across and the imaginary part up. Then 3 + 2i is the point (3, 2). A real number lies on the line across. The number i sits one step up, away from that line.

**One example from start to end.** Solve x² + 49 = 0.

Take 49 from both sides: x² = −49.

Then x = 7i or x = −7i.

Now put each answer back in. First, (7i)² + 49 = 49 · (−1) + 49 = 0. Second, (−7i)² + 49 = −49 + 49 = 0. Both work.

The word “imaginary” is only a name. People who work with electric current and with waves use these numbers every day.
