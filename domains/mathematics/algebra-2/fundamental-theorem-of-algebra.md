---
id: fundamental-theorem-of-algebra
title: Fundamental Theorem of Algebra
domain: mathematics
course: algebra-2
prerequisites:
- id: complex-numbers-intro
  type: hard
- id: factor-theorem
  type: hard
- id: quadratic-formula-review
  type: soft
- id: graphing-polynomial-functions
  type: soft
- id: operations-with-complex-numbers
  type: soft
- id: rational-root-theorem
  type: soft
tags:
- polynomials
- fundamental-theorem
- complex-roots
- degree
stage: abstract-reasoning
status: validated
---
# Fundamental Theorem of Algebra

## Core Idea
Every polynomial of degree 1 or more has at least one zero among the complex numbers. From this follows that degree n means exactly n zeros. Count each zero as often as its factor stands there.

For example, x³ + 4x = x(x² + 4) has the zeros 0, 2i and −2i. If all numbers in front are real, zeros that are not real come in pairs, such as 3 + 2i and 3 − 2i. The theorem says that the zeros exist, not how to find them.

## How It's Best Learned
1. Find the zeros of x² − 4, x² − 4x + 4 and x² + 4. You get 2 and −2, then 2 twice, then 2i and −2i.
2. Factor x⁴ − 16 to the end. Its zeros are 2, −2, 2i and −2i.
3. Make a table with three columns: degree, real zeros and other zeros.
4. Use the pair rule. How many real zeros can degree 3, 4 and 5 have, if the numbers in front are real?
5. Build a polynomial with real numbers in front from the zeros 2 and 3i.

If you are stuck, write the product with one factor for each zero.

## Common Misconceptions
- “x² + 4 has no zeros.” It has no real ones, but 2i and −2i are zeros.
- “(x − 3)² has one zero, so the rule fails.” The 3 counts twice.
- “Degree 4 means four points on the axis.” The graph of x⁴ + 1 has none.
- “All three zeros of degree 3 may be non-real.” Not with real numbers in front, since such zeros come in pairs.
- “The partner of 4 − 7i is −4 + 7i.” Only the part with i turns, so it is 4 + 7i.

## Questions

```yaml
- question: "A polynomial of degree 4 with real numbers in front has the zeros 2, −1 and 3 + 2i. What is the fourth?"
  type: multiple-choice
  options:
    - "3 − 2i"
    - "−3 + 2i"
    - "−3 − 2i"
    - "−2"
  answer: 0
  explanation: "Zeros that are not real come in pairs. Only the sign of the part with i turns."

- question: "x³ + x² + x + 1 has real numbers in front. Can all three zeros be non-real?"
  type: multiple-choice
  options:
    - "yes, the theorem allows it"
    - "no, one must be real"
    - "yes, if the graph misses the axis"
    - "no, all three must be real"
  answer: 1
  explanation: "Pairs use up two zeros. The third has no partner, so it is real. Here it is −1, and the pair is i and −i."

- question: "A polynomial of degree 5 with real numbers in front can have just 1 real zero."
  type: true-false
  answer: true
  explanation: "In x⁵ + x = x(x⁴ + 1), the zero 0 is real, and the other four form two pairs."

- question: "x² − 6x + 9 has two different zeros, because its degree is 2."
  type: true-false
  answer: false
  explanation: "(x − 3)² has only the zero 3, which counts twice. The count of 2 includes repeats."

- question: "“x² + 4 has no zeros, since no real number has the square −4.” What is right here, and what is missing?"
  type: short-answer
  answer: "No real number is a zero, that is right. But 2i and −2i are complex zeros: (2i)² + 4 = −4 + 4 = 0. The theorem counts these too, so there are two."
  explanation: "The graph never meets the x-axis, because it shows only real x."
```

## Explainer

Look at three quadratics. The zeros of x² − 4 are 2 and −2. In x² − 4x + 4 the zero 2 comes twice. The zeros of x² + 4 are 2i and −2i. So you always count two, if repeats and complex numbers count.

The **fundamental theorem of algebra** says that every polynomial of degree 1 or more has at least one complex zero. A **zero** is a number that makes it 0. The **degree** is its greatest exponent.

From one zero you get to all of them. Take a zero c and divide by x − c. What is left has one degree less. Do this again and again. So degree n gives n factors, and n zeros.

If the numbers in front are real, zeros that are not real come in **pairs**, such as 3 + 2i and 3 − 2i. Their two factors multiply to x² − 6x + 13, where all numbers are real. So an odd degree with real numbers has at least one real zero.

**One example from start to end.** Find all zeros of x³ − 2x² + 9x − 18.

Try 2: 8 − 8 + 18 − 18 = 0. So 2 is a zero.

Divide by x − 2. What is left is x² + 9, with the zeros 3i and −3i.

That makes three zeros for degree 3.

Check 3i: its cube is −27i, and its square is −9. So you get −27i + 18 + 27i − 18 = 0.

The graph shows only the real zeros. Here it meets the x-axis once, at 2.

The theorem does not say how to find the zeros. You need other tools for that. Its proof also needs more mathematics than this page has.

When you meet a polynomial, first read its degree. That tells you how many zeros to look for.
