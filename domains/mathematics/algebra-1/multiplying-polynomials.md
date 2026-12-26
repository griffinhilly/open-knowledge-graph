---
id: multiplying-polynomials
title: Multiplying Polynomials
domain: mathematics
course: algebra-1
prerequisites:
- id: polynomials-intro
  type: hard
- id: distributive-property
  type: hard
- id: exponent-rules-product-power-quotient
  type: hard
- id: adding-subtracting-polynomials
  type: soft
builds-toward:
- multiplying-binomials-foil
- factoring-trinomials
- factoring-difference-of-squares
tags:
- polynomials
- multiplication
- distributive-property
stage: abstract-reasoning
status: validated
---
# Multiplying Polynomials

## Core Idea
To multiply polynomials, multiply every term of the first by every term of the second. Then combine like terms. In 3x(2x² − 4x + 1) = 6x³ − 12x² + 3x, the numbers are multiplied, and exponents of the same letter are added. Two terms times three terms give six products.

## How It's Best Learned
1. Start with one term: 3x(2x² − 4x + 1). The 3x visits all three.
2. Draw a grid for (x + 3)(x² − 2x + 1), with 2 rows and 3 columns.
3. Fill the six boxes: x³, −2x², x, 3x², −6x and 3.
4. Combine like terms: x³ + x² − 5x + 3.
5. Test with x = 2: 5 · 1 = 5, and 8 + 4 − 10 + 3 = 5.
6. Count before you begin. 2 terms times 3 terms is six products.

If you get stuck, multiply one row only and write it down. Then do the next row.

## Common Misconceptions
- “(x + 3)(x² − 2x + 1) = x³ − 2x² + x + 3.” The 3 has to meet all three terms too.
- “x² · x³ = x⁶.” Exponents are added, which gives x⁵.
- “x² + 3x² = 4x⁴.” When you combine, the power stays: 4x².
- “FOIL works for all.” FOIL means first, outer, inner, last. It names four products, but 2 terms times 3 terms make six.

## Questions

```yaml
- question: "What is (x + 3)(x² − 2x + 1)?"
  type: multiple-choice
  options:
    - "x³ − 2x² + x + 3"
    - "x³ + 5x² + 7x + 3"
    - "x³ + x² − 5x + 3"
    - "x³ + x² + 5x + 3"
  answer: 2
  explanation: "The x gives x³ − 2x² + x, and the 3 gives 3x² − 6x + 3. Together that is x³ + x² − 5x + 3. You get x³ − 2x² + x + 3 if the 3 meets the 1 only."

- question: "You multiply two terms by three terms. How many products do you write before you combine?"
  type: multiple-choice
  options:
    - "3, one for each term on the right"
    - "6, since each of two meets three"
    - "4, as the word FOIL says it"
    - "5, since there are five terms in all"
  answer: 1
  explanation: "Count 2 · 3 = 6. In a grid that is 2 rows with 3 boxes."

- question: "3x · 2x² is 6x³."
  type: true-false
  answer: true
  explanation: "Multiply 3 · 2 = 6 and x · x² = x³. The exponents 1 and 2 are added."

- question: "FOIL names all the products for any two polynomials."
  type: true-false
  answer: false
  explanation: "It names four, enough for two terms times two terms. For (x + 1)(x² + x + 4) there are six."

- question: "Why does a grid keep you from forgetting a product?"
  type: short-answer
  answer: "Each row is a term of one factor, and each column is a term of the other. Each pair has its own box, so a missing product is an empty box."
  explanation: "The number of boxes is rows times columns, so you can count before you begin."
```

## Explainer

You know the rule a(b + c) = ab + ac. Multiplying polynomials uses the same idea again and again. Each term of one factor meets each term of the other.

Here is a full example: (x + 2)(x² − 5x + 3).

First let the x meet all three terms:
x³ − 5x² + 3x

Then let the 2 meet all three:
2x² − 10x + 6

Now combine like terms. The x² terms give −5x² + 2x² = −3x². The x terms give 3x − 10x = −7x. The result is x³ − 3x² − 7x + 6.

Each term takes its sign with it. Here the 2 meets −5x and gives −10x, so write the sign into the box with the number.

Check with x = 1. The factors give 3 · (−1) = −3, and the result gives 1 − 3 − 7 + 6 = −3. With x = 2 both give −12.

Count before you begin. Two terms times three terms is 2 · 3 = 6 products.

Some things you can see at once. The highest term comes from x · x², and the last number from 2 · 3.

A grid keeps you in order. Give each term of one factor a row and each term of the other a column. Each pair gets one box.

This links to numbers. For (x + 3)(x² + 2x + 1) with x = 10 you get 13 · 121 = 1,573. Long multiplication does the same with ones, tens and hundreds.

FOIL, which you meet next, is this grid with 2 rows and 2 columns.
