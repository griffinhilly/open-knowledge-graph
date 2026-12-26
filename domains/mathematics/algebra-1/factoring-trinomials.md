---
id: factoring-trinomials
title: Factoring Trinomials
domain: mathematics
course: algebra-1
prerequisites:
- id: multiplying-binomials-foil
  type: hard
- id: factoring-gcf
  type: hard
- id: multiplying-polynomials
  type: soft
builds-toward:
- factoring-completely
- solving-quadratics-by-factoring
tags: [factoring, trinomials, quadratics, polynomials]
stage: abstract-reasoning
status: validated
---

# Factoring Trinomials

## Core Idea
A trinomial is a sum of three terms. To factor x² + bx + c into (x + p)(x + q), look for two numbers with the product c and the sum b. For x² + 7x + 12 they are 3 and 4, because 3 · 4 = 12 and 3 + 4 = 7. So you get (x + 3)(x + 4). If a number a stands in front of x², look for the product a · c and the sum b. Then split the middle term. Check by multiplying out.

## How It's Best Learned
1. Play with numbers first. Which two have product 12 and sum 7? Product −12 and sum −1?
2. For x² + 7x + 12, write all pairs with the product 12 and add each pair.
3. The pair with the sum 7 goes into the parentheses: (x + 3)(x + 4).
4. Read the signs. If the last number is plus, both signs are alike. If it is minus, they differ.
5. With a number in front, as in 2x² + 7x + 3, find the product 6 and sum 7: 6 and 1.
6. Write 2x² + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3).
7. Multiply out as a check, and look at the x-term.

If you get stuck, ask two things. Is there a common factor? Is your list of pairs complete?

## Common Misconceptions
- “x² − x − 12 = (x + 4)(x − 3).” That has +x. The larger number needs the minus: (x − 4)(x + 3).
- “2 · 6 = 12, so (x + 2)(x + 6).” The sum has to fit too.
- “2x² + 9x + 4 = (x + 8)(x + 1).” The numbers 8 and 1 only split the middle. The answer is (2x + 1)(x + 4).
- Not every trinomial can be split. With whole numbers, x² + 5x + 3 cannot.

## Questions

```yaml
- question: "Which two numbers do you need for x² − x − 12?"
  type: multiple-choice
  options:
    - "4 and −3"
    - "−4 and 3"
    - "−6 and 2"
    - "−3 and −4"
  answer: 1
  explanation: "You need the product −12 and the sum −1. The pair 4 and −3 has the sum 1, −6 and 2 the sum −4, and −3 and −4 the product 12."

- question: "Which one is 2x² + 7x + 3?"
  type: multiple-choice
  options:
    - "(2x + 3)(x + 1)"
    - "(x + 6)(x + 1)"
    - "(2x + 1)(x + 3)"
    - "(2x + 7)(x + 3)"
  answer: 2
  explanation: "The x-term is 6x + x = 7x. The product (2x + 3)(x + 1) has 5x, and (x + 6)(x + 1) has x² without the 2."

- question: "If the last number is positive and the middle one negative, both numbers in the parentheses are negative."
  type: true-false
  answer: true
  explanation: "The product is positive, so the signs are alike. The sum is negative, so both are negative, as in x² − 8x + 15 = (x − 3)(x − 5)."

- question: "Every trinomial x² + bx + c with whole numbers b and c splits into two factors with whole numbers."
  type: true-false
  answer: false
  explanation: "The trinomial x² + 5x + 3 does not. The only positive pair for 3 is 1 and 3, and its sum is 4."

- question: "Why do you look for two numbers with the product c and the sum b?"
  type: short-answer
  answer: "Multiplying gives (x + p)(x + q) = x² + (p + q)x + pq. So the sum stands in front of x, and the product is the last number."
  explanation: "Factoring reads this line backwards. For x² + 7x + 12 it is 3 + 4 and 3 · 4."
```

## Explainer

Multiply (x + 3)(x + 4) and you get x² + 7x + 12. The sum 3 + 4 ends up in the middle, and the product 3 · 4 at the end. So factoring is a puzzle: find two numbers with the right product and the right sum.

The signs tell you a lot before you try. If the last number is plus, both numbers have the same sign as the middle term. If it is minus, one is positive and one negative.

Here is a full example: x² + 2x − 15.

The pairs with the product −15 are 1 and −15, −1 and 15, 3 and −5, and −3 and 5. Their sums are −14, 14, −2 and 2. The pair −3 and 5 fits:
(x − 3)(x + 5)

Check by multiplying: x² + 5x − 3x − 15 = x² + 2x − 15. Or test x = 10: the first line gives 105, and 7 · 15 = 105.

Sometimes a number stands in front, as in 3x² + 10x + 8. Now you need the product 3 · 8 = 24 and the sum 10. That is 6 and 4. Split the middle term and group:
3x² + 6x + 4x + 8
3x(x + 2) + 4(x + 2)
(3x + 4)(x + 2)

If no pair fits, the trinomial does not split with whole numbers. That happens with x² + 5x + 3.

Always look for a common factor first. It makes the numbers smaller, as in 4x² + 20x + 24 = 4(x² + 5x + 6) = 4(x + 2)(x + 3).
