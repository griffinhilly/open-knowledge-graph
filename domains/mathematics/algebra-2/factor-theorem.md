---
id: factor-theorem
title: Factor Theorem
domain: mathematics
course: algebra-2
prerequisites:
- id: remainder-theorem
  type: hard
- id: synthetic-division
  type: soft
builds-toward:
- rational-root-theorem
- fundamental-theorem-of-algebra
tags: [polynomials, factor-theorem, zeros, roots]
stage: abstract-reasoning
status: validated
---

# Factor Theorem

## Core Idea
The factor theorem says that x − c is a factor of a polynomial f(x) exactly when f(c) = 0. “Exactly when” means both ways. A factor gives a zero, and a zero gives a factor.

For example, x³ − 7x + 6 is 0 at x = 1, so x − 1 is a factor. Divide by it, and you are left with x² + x − 6. This rest is one degree lower and easier. The other zeros are the zeros of the rest.

## How It's Best Learned
1. Multiply (x − 1)(x − 2)(x + 3) to get x³ − 7x + 6. Put in 1, 2 and −3. You always get 0.
2. Put in 3. You get 12, so x − 3 is no factor.
3. Begin with a new one, x³ − 2x² − 5x + 6. Try 1, which gives 0.
4. Divide by x − 1. You get x² − x − 6.
5. Factor that into (x − 3)(x + 2).
6. Draw a graph and look for the zeros 1, 3 and −2.

If you are stuck, ask for which x the factor is 0. Put that number into the polynomial.

## Common Misconceptions
- “f(3) = 0, so x + 3 is a factor.” The factor x + 3 is 0 at −3. Here the factor is x − 3.
- “9 is divisible by 3, so x + 3 divides x² + 9.” Putting in −3 gives 18, not 0.
- “The theorem finds the zeros.” It only tests a number.
- “x³ + x² − 12x has the zeros 3 and −4.” It has 0 as well, because of the factor x.

## Questions

```yaml
- question: "You know that f(3) = 0. Which is a factor of f(x)?"
  type: multiple-choice
  options:
    - "x + 3"
    - "x − 3"
    - "3x"
    - "x³"
  answer: 1
  explanation: "The factor x − 3 is 0 at 3. The factor x + 3 would belong to f(−3) = 0."

- question: "x³ − 6x² + 11x − 6 is 0 at x = 2. What is left after dividing by x − 2?"
  type: multiple-choice
  options:
    - "x² − 6x + 11"
    - "x² − 8x + 27"
    - "x² − 4x + 3"
    - "x² + 4x − 3"
  answer: 2
  explanation: "The bottom row in synthetic division, a short way to divide, is 1, −4, 3, 0. Next, x² − 4x + 3 = (x − 1)(x − 3), so the zeros are 1, 2 and 3."

- question: "The factor theorem tells you which numbers to try."
  type: true-false
  answer: false
  explanation: "It only tests a number that you bring. The rational root theorem tells which ones are worth trying."

- question: "If x − 4 is a factor of f(x), the graph of f meets the x-axis at 4."
  type: true-false
  answer: true
  explanation: "Then f(4) = 0, so the graph crosses or touches the axis there. A factor x − 2i gives no such point, since 2i is not on that axis."

- question: "“4 is a zero of f”, “x − 4 is a factor of f(x)”, “the graph meets the x-axis at 4”: why do these three say the same?"
  type: short-answer
  answer: "A zero means f(4) = 0. Then the remainder on division by x − 4 is 0, so x − 4 is a factor. And f(4) = 0 means that the point (4, 0) lies on the graph."
  explanation: "It also works backward: a factor x − 4 makes the product 0 at 4."
```

## Explainer

Start with a product:

(x − 1)(x − 2)(x + 3) = x³ − 7x + 6

Put in 1, then 2, then −3. You get 0 each time, because one factor is 0.

Now go backward. You are given only x³ − 7x + 6, and you find that 1 gives 0. Is x − 1 a factor?

When you divide a polynomial f(x) by x − c, the number left over is f(c). This number is called the remainder. Here the remainder is f(1) = 0, so x − 1 divides without a remainder.

This is the **factor theorem**: x − c is a factor exactly when f(c) = 0.

A **zero** is a number that makes the polynomial 0. A **factor** is one of the parts that are multiplied. With the theorem you can peel off one factor after another. Each time, what is left has a lower **degree**, which is its greatest exponent.

**One example from start to end.** Take apart x³ − 2x² − 5x + 6.

Try 1: 1 − 2 − 5 + 6 = 0. So x − 1 is a factor.

Divide by x − 1. Synthetic division, a short way to divide, gives 1, −1, −6 and then 0. So what is left is x² − x − 6, which is (x − 3)(x + 2).

The zeros are 1, 3 and −2.

Check 3: 27 − 18 − 15 + 6 = 0. Check −2: −8 − 8 + 10 + 6 = 0. Both work.

On a graph, every real zero is a point on the x-axis.

The theorem works both ways. A factor x − c always means that c is a zero, because the factor is 0 there.

One thing the theorem does not do: it does not tell you which number to try. It only tests the number that you bring.
