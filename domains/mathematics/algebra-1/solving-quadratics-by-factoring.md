---
id: solving-quadratics-by-factoring
title: Solving Quadratics by Factoring
domain: mathematics
course: algebra-1
prerequisites:
- id: factoring-completely
  type: hard
- id: solving-multi-step-equations
  type: hard
- id: factoring-difference-of-squares
  type: soft
- id: factoring-trinomials
  type: hard
- id: factoring-gcf
  type: soft
- id: multiplying-binomials-foil
  type: soft
builds-toward:
- quadratic-formula
- graphing-quadratics
tags: [quadratics, factoring, zero-product-property, solving]
stage: abstract-reasoning
status: validated
---

# Solving Quadratics by Factoring

## Core Idea
If a product is 0, at least one factor is 0. So bring all terms to one side, factor, and set each factor to 0. For x² − 5x + 6 = 0 you get (x − 2)(x − 3) = 0, so x = 2 or x = 3. An equation like this can have two solutions, one or none.

## How It's Best Learned
1. Say why 0 is special: 7 · ? = 0 has only one answer.
2. Solve (x + 4)(x − 3) = 0 without multiplying. The answers are −4 and 3.
3. Solve x² − 5x + 6 = 0. Factor it, then set each factor to 0.
4. Now try x² − 5x = 6. First take 6 from both sides, then write (x − 6)(x + 1) = 0.
5. Do x² = 7x without dividing by x. From x(x − 7) = 0 you get 0 and 7.
6. Put each solution into the first equation.
7. Look at the graph. The solutions are where it meets the x-axis.

If you get stuck, ask whether one side is 0. If not, begin there.

## Common Misconceptions
- “x(x − 5) = 6, so x = 6 or x − 5 = 6.” You can split only a product of 0 like this.
- “x² = 7x, so x = 7.” Dividing by x loses the solution 0.
- “(x + 4) = 0 gives 4.” It gives −4.
- “x² = 0 has no solution.” The solution is 0.

## Questions

```yaml
- question: "Somebody solves x² − 5x = 6 like this: x(x − 5) = 6, so x = 6 or x − 5 = 6. What is wrong?"
  type: multiple-choice
  options:
    - "x² − 5x is not x(x − 5)."
    - "The product is 6, not 0."
    - "There can be only one solution."
    - "x − 5 = 6 should give 1."
  answer: 1
  explanation: "Only a product of 0 forces a factor. From x² − 5x − 6 = 0 you get (x − 6)(x + 1) = 0, so 6 and −1. The number 11 does not fit: 11 · 6 = 66."

- question: "Which equation has exactly one solution?"
  type: multiple-choice
  options:
    - "x² − 5x + 6 = 0"
    - "x² − 4 = 0"
    - "x² − 6x + 9 = 0"
    - "x² + 2x − 8 = 0"
  answer: 2
  explanation: "The equation (x − 3)² = 0 gives 3 twice. The others give 2 and 3, 2 and −2, and 2 and −4."

- question: "To solve (x + 4)(x − 3) = 0 you may set each factor to 0 by itself."
  type: true-false
  answer: true
  explanation: "A product is 0 only if a factor is 0. So the solutions are −4 and 3."

- question: "(x + 2)(x − 3) = 6 can be solved by setting x + 2 = 6 or x − 3 = 6."
  type: true-false
  answer: false
  explanation: "The value x = 9 does not fit, since 11 · 6 = 66, and x = 4 fits only by luck. Bring it to x² − x − 12 = 0, which gives 4 and −3."

- question: "Why must one side be 0 before you split the product into two equations?"
  type: short-answer
  answer: "If a product is 0, one factor must be 0. For any other number, such as 6, there are many pairs of factors."
  explanation: "Since 6 = 2 · 3 = 12 · 0.5, nothing follows for a single factor."
```

## Explainer

Now there is a new question: for which x is a polynomial equal to 0?

The number 0 is special. A product is 0 only if at least one factor is 0. No other number works that way.

The order is this. Get 0 on one side. Factor the other side. Set each factor to 0. Then check.

Here is a full example: x² = 3x + 10.

Bring all to one side:
x² − 3x − 10 = 0

Look for the product −10 and the sum −3. The numbers are −5 and 2:
(x − 5)(x + 2) = 0

So x = 5 or x = −2.

Check in the first equation. For 5 you get 25 = 15 + 10. For −2 you get 4 = −6 + 10. Both are true.

Sometimes there is only one solution. x² − 6x + 9 = 0 is (x − 3)² = 0, which gives 3. On a graph, the curve just touches the x-axis there.

Do not divide by x. The equation x² = 7x has two solutions, 0 and 7, and dividing loses the 0.

A story can rule out a solution. A rectangle 3 cm longer than wide with area 40 cm² gives w(w + 3) = 40. The solutions are 5 and −8. A width is not negative, so it is 5 cm.

If no whole pair fits, as in x² + 3x − 5 = 0, there may still be solutions. The quadratic formula finds them.
