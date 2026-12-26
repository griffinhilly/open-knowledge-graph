---
id: combining-like-terms
title: Combining Like Terms
domain: mathematics
course: prealgebra
prerequisites:
- id: variable-expressions
  type: hard
- id: adding-integers
  type: hard
- id: subtracting-integers
  type: hard
- id: properties-of-operations
  type: soft
- id: associative-property-addition-1st
  type: soft
builds-toward:
- one-step-equations
- two-step-equations
- adding-subtracting-polynomials
tags:
- like-terms
- simplifying
- expressions
- algebra
stage: abstract-reasoning
status: validated
---
# Combining Like Terms

## Core Idea
Like terms have the same letters with the same exponents. So 3x and 5x are like terms, but 3x and 3x² are not.

You combine like terms by adding the numbers in front: 3x + 5x = 8x. The letter stays as it is, because you are counting how many x there are. Plain numbers go together too: 4x + 2 + 3x + 5 = 7x + 7.

## How It's Best Learned
1. Write 4x + 7 − x + 2.
2. Underline the x terms with their signs: 4x and −x.
3. Circle the plain numbers: 7 and 2.
4. Combine each kind. You get 3x and 9.
5. Write the result: 3x + 9.
6. Test it with x = 2. The first line gives 8 + 7 − 2 + 2 = 15. The result gives 6 + 9 = 15.
7. Now try two letters: 4x + 2y + 3x − y = 7x + y.

If you are stuck, say “x means one x” and count the x again. Then do the same for each other kind.

## Common Misconceptions
- “3x + 5x = 8x².” You count x here and do not multiply them: 8x.
- “3x + 4 = 7x.” For x = 0 the left side is 4, and 7x is 0.
- “6a − a = 6.” The letter a means 1a, so the result is 5a.
- “3x² + 5x = 8x².” The terms x² and x are different kinds.
- “6k − 2 − 4k = 10k − 2.” The minus belongs to 4k, so the result is 2k − 2.

## Questions

```yaml
- question: "What is the simplest form of 3x² + 5x?"
  type: multiple-choice
  options:
    - "Together 8x²"
    - "Together 8x³"
    - "Still 3x² + 5x"
    - "Together 15x³"
  answer: 2
  explanation: "The terms x² and x are different kinds. For x = 2 the expression is 22, but 8x² is 32 and 8x³ is 64. For x = 1, 15x³ gives 15 instead of 8."

- question: "Simplify 6x + 5y + 2x − y."
  type: multiple-choice
  options:
    - "8x + 6y"
    - "8x + 4y"
    - "12xy"
    - "8x + 5"
  answer: 1
  explanation: "6x + 2x = 8x, and 5y − y = 4y, because y means 1y. The answer 8x + 6y misses the minus."

- question: "6a − a = 5a, because a means 1a."
  type: true-false
  answer: true
  explanation: "6 − 1 = 5. For a = 2 it is 12 − 2 = 10."

- question: "3x³ + 5x³ = 8x⁶."
  type: true-false
  answer: false
  explanation: "You count how many x³ there are, so the sum is 8x³. Exponents are added only when you multiply."

- question: "Why is 3x + 5x = 8x, while 3x + 5x² cannot be combined?"
  type: short-answer
  answer: "3x and 5x count the same thing, x, so there are 8 of it. But x and x² are different numbers: for x = 2 they are 2 and 4."
  explanation: "The distributive property gives 3x + 5x = (3 + 5)x. For x and x² there is no such common count."
```

## Explainer

An expression can be long and still say something simple. To shorten it, you combine like terms. A term is one part of a sum, with its sign.

Start with 3x + 5x. The term 3x means three times the number x, and 5x means five times x. Together you have x eight times, so 3x + 5x = 8x. The reason is the distributive property: 3x + 5x = (3 + 5) × x.

Terms are alike when they have the same letters with the same exponents. So 2ab and 5ba are like terms, because the order of factors does not matter. Also 3x² and −x² are like terms. Plain numbers are like each other too.

A letter alone has a hidden 1: x is 1x, and −x is −1x.

Here is one example from start to end: 5 − 3x + 2x² + x + 4. First find the kinds. The plain numbers are 5 and 4. The x terms are −3x and x. There is one x² term, 2x². Each sign travels with its term. Now combine each kind. The numbers give 9, the x terms give −2x, and 2x² stays. The result is 2x² − 2x + 9.

Test it with x = 2. The first line gives 5 − 6 + 8 + 2 + 4 = 13. The result gives 8 − 4 + 9 = 13. They agree. One test is no proof, but it finds most slips.

Some things cannot be joined. The sums 3x + 4, 3x + 4y and 3x² + 5x stay as they are. If you doubt it, put in a number. For x = 2, 3x + 4 is 10, but 7x is 14.

Also keep times and plus apart. The product x × x is x², but the sum x + x is 2x. For x = 5 these are 25 and 10.
