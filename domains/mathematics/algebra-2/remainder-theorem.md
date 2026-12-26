---
id: remainder-theorem
title: Remainder Theorem
domain: mathematics
course: algebra-2
prerequisites:
  - id: synthetic-division
    type: hard
  - id: polynomial-long-division
    type: hard
builds-toward:
  - factor-theorem
tags: [polynomials, remainder-theorem, evaluation]
stage: abstract-reasoning
status: validated
---

# Remainder Theorem

## Core Idea
When you divide a polynomial f(x) by x − c, the remainder is f(c), its value at c. So you can find a remainder without dividing: just put c in. And you can find a value by dividing.

The reason is one zero. You can write f(x) = (x − c) · q(x) + r, where q(x) is the quotient. At x = c the first part is 0, so only r is left. For x + 4, the number to put in is −4.

## How It's Best Learned
1. Divide x² + 3x + 5 by x − 2. You get x + 5, remainder 15.
2. Put 2 into x² + 3x + 5. You get 15 again.
3. Write x² + 3x + 5 = (x − 2)(x + 5) + 15 and put 2 in: 0 + 15.
4. Try x + 2. Put in −2 to get 3.
5. Forecast the remainder of x¹⁰⁰ + 1 divided by x − 1.
6. Find a missing number. If x² + kx + 1 leaves 5 for x − 1, then k = 3.

If you are stuck, ask which number makes the divisor 0.

## Common Misconceptions
- “For x + 2 I put in 2.” Put in the number that makes it 0, which is −2.
- “The remainder of x² + 3x + 5 is 5.” That holds only if you divide by x.
- “f(c) is the quotient.” It is the remainder.
- “x¹⁰⁰ + 1 at 1 is 101.” The power 1¹⁰⁰ is 1, so the value is 2.

## Questions

```yaml
- question: "What is the remainder when x³ + 3x² − 2x + 5 is divided by x − 2?"
  type: multiple-choice
  options:
    - "21"
    - "13"
    - "5"
    - "−7"
  answer: 0
  explanation: "Put in 2: 8 + 12 − 4 + 5 = 21. The number 13 comes from putting in −2, and 5 is only the last term."

- question: "x³ + kx² − 4 divided by x + 1 leaves −7. What is k?"
  type: multiple-choice
  options:
    - "2"
    - "−3"
    - "−2"
    - "3"
  answer: 2
  explanation: "Put in −1: −1 + k − 4 = −7, so k = −2. Check: −1 − 2 − 4 = −7."

- question: "You can find f(3) by dividing f(x) by x − 3 and reading the remainder."
  type: true-false
  answer: true
  explanation: "f(x) = (x − 3) · q(x) + r, and at 3 only r is left."

- question: "To find the remainder on division by x + 4, you put 4 into the polynomial."
  type: true-false
  answer: false
  explanation: "The divisor x + 4 is 0 at −4, so put in −4."

- question: "Why is the remainder equal to f(c) when you divide f(x) by x − c?"
  type: short-answer
  answer: "f(x) = (x − c) · q(x) + r, and r is a plain number. Put in x = c: the first part becomes 0 · q(c) = 0. So f(c) = r."
  explanation: "For example, x² + 3x + 5 = (x − 2)(x + 5) + 15, and at 2 this is 0 + 15."
```

## Explainer

Divide x² + 3x + 5 by x − 2. You get x + 5 and the **remainder** 15. The remainder is what is left over.

Now put 2 into x² + 3x + 5: 4 + 6 + 5 = 15. The same number. Is that an accident?

Write the division as one line:

x² + 3x + 5 = (x − 2)(x + 5) + 15

At x = 2 the parentheses x − 2 are 0. So only 15 is left. This is no accident.

The **remainder theorem** says this for every polynomial: the remainder on division by x − c is f(c). Here f(c) means the value you get when you put c in for x.

**One example from start to end.** Find the remainder of x³ − 7x + 4 divided by x + 3.

First ask which number makes x + 3 equal to 0. It is −3, so c = −3.

Put it in: −27 + 21 + 4 = −2. That is the remainder.

Check with synthetic division, a short way to divide. The numbers are 1, 0, −7 and 4. The bottom row is 1, −3, 2 and −2. It ends in −2, as it should.

The rule has two good uses.

First, very high powers are easy. Divide x¹⁰⁰ + 1 by x − 1, and the remainder is 1 + 1 = 2.

Second, you can find a missing number. Suppose 2x³ + kx − 1 leaves 8 when divided by x − 3. Then 54 + 3k − 1 = 8, so k = −15. Check: 54 − 45 − 1 = 8.

If the remainder is 0, then x − c is a factor.

The theorem gives you the remainder only. If you also need the quotient, you still have to divide, for example with synthetic division.


