---
id: rational-root-theorem
title: Rational Root Theorem
domain: mathematics
course: algebra-2
prerequisites:
  - id: factor-theorem
    type: hard
  - id: synthetic-division
    type: hard
builds-toward:
  - fundamental-theorem-of-algebra
tags: [polynomials, rational-roots, factoring, candidates]
stage: abstract-reasoning
status: validated
---

# Rational Root Theorem

## Core Idea
Take a polynomial whose numbers are all whole, such as 2x³ + x² − 7x − 6. Suppose a fraction p/q in lowest terms is a zero. Then p divides the last number, and q divides the leading number. So only a few numbers are worth a try. Here they are ±1, ±2, ±3, ±6, ±1/2 and ±3/2.

The list says maybe, never surely, so put each candidate in. If none fits, no zero is rational. There can still be zeros such as √2 or 2i.

## How It's Best Learned
1. Solve 2x − 3 = 0 to get 3/2. The last number stands above, the leading number below.
2. Write both lists of divisors for 2x³ + x² − 7x − 6: 1, 2, 3, 6 and 1, 2.
3. Build the fractions with both signs. Strike out doubles, such as 2/2 and 6/2.
4. Try 1 and −1 first. You get −10 and 0.
5. Divide by x + 1 to get 2x² − x − 6. Solve it: 2 and −3/2.
6. If the last number is 0, take out x first.

If you are stuck, test the rule with 2x − 1, whose zero is 1/2.

## Common Misconceptions
- “p comes from the leading number.” The polynomial 2x − 3 is 0 at 3/2, so the 3 is above.
- “1/2 is on the list, so it is a zero.” Put it in, since only 0 counts.
- “No candidate fits, so there is no zero.” The polynomial x² − 2 has √2 and −√2.
- “No rational zero, so no factors.” x⁴ + 4 = (x² + 2x + 2)(x² − 2x + 2).
- “I try 1, 2, 3 and 6.” The negative ones belong to the list as well.

## Questions

```yaml
- question: "Which list holds all candidates for rational zeros of 3x³ + 5x² − 4x + 6?"
  type: multiple-choice
  options:
    - "±1, ±3, ±1/2, ±3/2, ±1/6"
    - "±1, ±2, ±3, ±6, ±1/3, ±2/3"
    - "±1, ±2, ±3, ±6"
    - "±1, ±5, ±4, ±6, ±5/3"
  answer: 1
  explanation: "Above stand the divisors of 6, below those of 3. The fractions 3/3 and 6/3 are already there as 1 and 2."

- question: "No candidate gives 0 for a polynomial of degree 4 with whole numbers. What follows for sure?"
  type: multiple-choice
  options:
    - "It has no zeros at all"
    - "It has no rational zero"
    - "It cannot be factored"
    - "It has four real zeros"
  answer: 1
  explanation: "The list holds every rational number that could be a zero. There may be zeros such as √2 or 2i. The case x⁴ + 4 shows that there can still be factors."

- question: "If dividing f(x) by x − 3 leaves 0, then 3 is a zero of f."
  type: true-false
  answer: true
  explanation: "The remainder of that division is f(3)."

- question: "Every polynomial with whole numbers has at least one rational zero."
  type: true-false
  answer: false
  explanation: "The polynomial x² − 2 has only the zeros √2 and −√2."

- question: "In the candidate p/q, where do p and q come from? Why must the fraction be in lowest terms?"
  type: short-answer
  answer: "p divides the last number, and q divides the leading number. This is always true in lowest terms. For 2x − 1 the zero is 1/2. Written as 2/4, it would break the rule, since 2 does not divide 1."
  explanation: "Lowest terms also means that no candidate stands on the list twice."
```

## Explainer

Solve 2x − 3 = 0. You get 3/2. The last number, 3, stands above. The leading number, 2, stands below.

Multiply (2x − 3)(x + 5) to get 2x² + 7x − 15. The 3 divides 15, and the 2 divides 2.

The **rational root theorem** says this for every polynomial with whole numbers. If p/q in lowest terms is a zero, then p divides the last number and q divides the leading number. A **zero** is also called a root. A rational number is one that can be written as a fraction.

Why? Take a whole zero c of x³ + 2x + 6. Then c(c² + 2) = −6. So c divides 6.

To make the list, write the divisors that may stand above and those that may stand below. Take both signs and drop doubles.

**One example from start to end.** Find the zeros of 2x³ + x² − 7x − 6.

The list is ±1, ±2, ±3, ±6, ±1/2 and ±3/2.

Try 1: you get −10. Try −1: −2 + 1 + 7 − 6 = 0. So −1 is a zero.

Divide by x + 1. Synthetic division, a short way to divide, gives 2, −1, −6 and 0. So what is left is 2x² − x − 6, which is (2x + 3)(x − 2).

The zeros are −1, 2 and −3/2.

Check 2: 16 + 4 − 14 − 6 = 0.

If the last number is 0, take out x first. If there are fractions in front, multiply them away first.

If no candidate fits, there is no rational zero. Still, x² − 2 has √2. And x⁴ + 4 has no real zero, yet it has two factors with whole numbers.

So the list tells you where to look. It does not promise that you will find anything there.
