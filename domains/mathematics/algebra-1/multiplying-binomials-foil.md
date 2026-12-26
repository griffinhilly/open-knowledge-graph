---
id: multiplying-binomials-foil
title: Multiplying Binomials (FOIL)
domain: mathematics
course: algebra-1
prerequisites:
  - id: multiplying-polynomials
    type: hard
builds-toward:
  - factoring-trinomials
  - factoring-difference-of-squares
  - solving-quadratics-by-factoring
tags: [FOIL, binomials, multiplication, polynomials]
stage: abstract-reasoning
status: validated
---

# Multiplying Binomials (FOIL)

## Core Idea
When two terms multiply two terms, you get four products. FOIL helps you remember them: first, outer, inner, last. For example, (x + 3)(x − 5) = x² − 5x + 3x − 15 = x² − 2x − 15. The outer and inner products combine into the middle term. FOIL is just the distributive property for two terms times two terms.

## How It's Best Learned
1. Write (x + 3)(x − 5) and draw four arrows: first, outer, inner, last.
2. Write the four products with their signs: x², −5x, 3x and −15.
3. Combine the middle, which gives −2x.
4. Test with x = 10: 13 · 5 = 65, and 100 − 20 − 15 = 65.
5. To square, write (x + 4)² as (x + 4)(x + 4). The middle comes twice: 8x.
6. Try a sum times a difference: (x + 4)(x − 4). The middle cancels, leaving x² − 16.
7. Guess the middle term before you multiply by adding the two numbers.

If you get stuck, draw a rectangle with four boxes and fill them.

## Common Misconceptions
- “(x + 3)² = x² + 9.” With x = 2 the left side is 25, not 13. The middle term 6x is missing.
- “(x + 3)(x − 5) = x² − 5x + 3x − 15, finished.” Combine the middle into −2x.
- “FOIL works for (x + 2)(x² + 3x + 1).” There are six products.
- “(x − 5)(x − 1) ends with −5.” Minus times minus is plus, so it ends with 5.

## Questions

```yaml
- question: "Somebody writes (x + 5)² = x² + 25. What is right, and why?"
  type: multiple-choice
  options:
    - "x² + 5x + 25, since 5x comes once"
    - "x² − 25, since the middle cancels"
    - "x² + 10x + 25, since 5x comes twice"
    - "x² + 25, since both parts are squared"
  answer: 2
  explanation: "The product (x + 5)(x + 5) gives x², 5x, 5x and 25. Test x = 1: the left side is 36, but 1 + 25 is only 26."

- question: "Can you use FOIL for (x² + 3x + 2)(x + 1)?"
  type: multiple-choice
  options:
    - "No, the x² has no number in front."
    - "No, one factor has three terms."
    - "No, both must have the same degree."
    - "Yes, FOIL fits every product."
  answer: 1
  explanation: "Three terms times two make six products, and FOIL names four. Multiply each term by each to get x³ + 4x² + 5x + 2."

- question: "FOIL is a rule of its own and has nothing to do with the distributive property."
  type: true-false
  answer: false
  explanation: "It only gives names to the four products that the distributive property brings for two terms times two terms."

- question: "When (x + a)(x − a) is multiplied out, the middle terms cancel."
  type: true-false
  answer: true
  explanation: "The outer product is −ax and the inner is ax, so together they make 0. Then x² − a² is left, as in (x + 7)(x − 7) = x² − 49."

- question: "Where does the middle term in (x + 3)² = x² + 6x + 9 come from?"
  type: short-answer
  answer: "It comes from the outer and the inner product, 3x and 3x."
  explanation: "Picture a square with the side x + 3. It has a large square x², two strips of 3x and a corner of 9."
```

## Explainer

A binomial is a sum with two terms, such as x + 4. When you multiply two binomials, each term of one meets each term of the other. That makes four products.

Their names are first, outer, inner and last. The first letters make the word FOIL.

Here is a full example: (2x − 3)(x + 4).

First: 2x · x = 2x²
Outer: 2x · 4 = 8x
Inner: −3 · x = −3x
Last: −3 · 4 = −12

Combine the two middle products: 8x − 3x = 5x. The result is 2x² + 5x − 12.

Check it with x = 5. The first line gives 7 · 9 = 63. The result gives 50 + 25 − 12 = 63.

There is a pattern for (x + p)(x + q). The middle number is p + q, and the last is p · q. You will need it for factoring.

Squaring is a special case. In (x + 3)² = x² + 6x + 9 the middle comes twice.

A sum times a difference is another. In (x + 5)(x − 5) = x² − 25 the middle cancels. This gives quick sums: 52 · 48 = 2,500 − 4 = 2,496.

A picture shows the square. A square with side x + 3 holds a large square x², two strips of 3x each and a small corner of 9. Leave out the strips, and part of the square is missing.

You can often see the middle before you multiply. For (x + 4)(x + 6) it is 4 + 6 = 10, so the middle term is 10x, and the last number is 24.

FOIL has a limit. If one factor has three terms, there are six products. Then multiply each term by each.
