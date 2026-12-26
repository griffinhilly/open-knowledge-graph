---
id: synthetic-division
title: Synthetic Division
domain: mathematics
course: algebra-2
prerequisites:
  - id: polynomial-long-division
    type: hard
builds-toward:
  - remainder-theorem
  - factor-theorem
  - rational-root-theorem
tags: [polynomials, division, synthetic-division, shortcut]
stage: abstract-reasoning
status: validated
---

# Synthetic Division

## Core Idea
Synthetic division is a short way to divide a polynomial by x − c. You write only the numbers in front of the powers, its coefficients. Bring the first one down, multiply by c, add to the next one, and go on.

The last number is the remainder. The others belong to the quotient, which is one degree lower. For x − 2 the number c is 2, and for x + 3 it is −3. Every missing power needs a 0 in the row.

## How It's Best Learned
1. Divide 2x³ − 3x² + x − 5 by x − 2 as long division.
2. Now write only the numbers: 2 in the box, and the row 2, −3, 1, −5.
3. Say “times, plus” as you go. The bottom row grows: 2, 1, 3, 1.
4. Read it: 2x² + x + 3, remainder 1.
5. Divide x⁴ − 1 by x − 1. The row is 1, 0, 0, 0, −1.
6. Check by multiplying back.

If you are stuck, ask for which x the divisor is 0. That number goes into the box.

## Common Misconceptions
- “For x + 4 the box holds 4.” It holds −4, the zero of x + 4.
- “x³ − 2x + 1 has the row 1, −2, 1.” The row is 1, 0, −2, 1.
- “I subtract, as in long division.” Here you add, since the sign was turned in the box.
- “The row 2, 1, 3, 1 means 2x³ + x² + 3x + 1.” It means 2x² + x + 3, remainder 1.
- “It works for every divisor.” This plain form works only for x − c.

## Questions

```yaml
- question: "You divide x³ + 2x² − 5x + 1 by x + 4. Which number goes into the box?"
  type: multiple-choice
  options:
    - "4"
    - "−4"
    - "1"
    - "−1"
  answer: 1
  explanation: "x + 4 is x − (−4), and it is 0 at −4."

- question: "You divide x³ + 4x² − 7 by x + 3. Which row do you write?"
  type: multiple-choice
  options:
    - "1, 4, −7"
    - "1, 4, 0, −7"
    - "3, 1, 4, −7"
    - "1, 4, −7, 0"
  answer: 1
  explanation: "The term with x is missing and needs its 0. Degree 3 takes four numbers, and the bottom row is then 1, 1, −3, 2."

- question: "To divide a polynomial of degree 4 by x − 2 you write exactly 5 numbers in the row."
  type: true-false
  answer: true
  explanation: "There is one for x⁴, x³, x², x and the plain number. A missing power gets a 0."

- question: "With one number in the box you can divide by x² − 3x + 2 in one round."
  type: true-false
  answer: false
  explanation: "The box fits x − c only. Here x² − 3x + 2 is (x − 1)(x − 2), so it takes two rounds, or long division."

- question: "Divide x³ + 4x² − 7 by x + 3 with synthetic division. Name the bottom row, the quotient and the remainder."
  type: short-answer
  answer: "The box holds −3, and the row is 1, 4, 0, −7. The bottom row is 1, 1, −3, 2. The quotient is x² + x − 3, and the remainder is 2."
  explanation: "Check: (x + 3)(x² + x − 3) + 2 = x³ + 4x² − 9 + 2."
```

## Explainer

Divide 2x³ − 3x² + x − 5 by x − 2 the long way. Then cross out all that is written twice: the letters and the copies.

What is left is a row of numbers, 2, −3, 1 and −5, and the 2 from x − 2. Working with just these is **synthetic division**.

Here are the steps:

- Bring down 2.
- 2 · 2 = 4, and −3 + 4 = 1.
- 1 · 2 = 2, and 1 + 2 = 3.
- 3 · 2 = 6, and −5 + 6 = 1.

The bottom row is 2, 1, 3, 1. Its last number is the remainder, 1. The others belong to the quotient. It starts one degree lower, at x², so it is 2x² + x + 3.

Check: (x − 2)(2x² + x + 3) + 1 = 2x³ − 3x² + x − 6 + 1.

Why do you add? The divisor x − 2 holds −2. Taking away −2 times something is the same as adding 2 times it.

**One example with a gap.** Divide x³ + 4x² − 7 by x + 3.

The box holds −3, because x + 3 is 0 there. No term has a plain x, so write a 0 for it: 1, 4, 0, −7.

Bring down 1. Then −3 and 1. Then −3 and −3. Then 9 and 2.

The quotient is x² + x − 3, and the remainder is 2.

Multiply back to check: (x + 3)(x² + x − 3) + 2 = x³ + 4x² − 9 + 2.

There are limits. The divisor must look like x − c. For 2x − 6, which is 2(x − 3), divide by x − 3 and halve the quotient. For x² + 1, use long division.

The remainder has a second meaning too. It is the value of the polynomial at c.
