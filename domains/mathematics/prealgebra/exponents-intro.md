---
id: exponents-intro
title: Introduction to Exponents
domain: mathematics
course: prealgebra
prerequisites:
- id: multiplying-integers
  type: hard
builds-toward:
  - scientific-notation-intro
  - exponent-rules-product-power-quotient
  - negative-exponents
  - zero-exponent
tags: [exponents, powers, repeated-multiplication]
stage: abstract-reasoning
status: validated
---

# Introduction to Exponents

## Core Idea
An **exponent** tells how many times the **base** is used as a factor: 3⁴ = 3 × 3 × 3 × 3 = 81.
The large number is the base, and the small raised one is the exponent.
Read 3² as “three squared”, the area of a square with side 3.
Read 3³ as “three cubed”, the volume of a cube with edge 3.
So 3⁴ is not 3 × 4.

## How It's Best Learned
1. Write 2⁵ out as 2 × 2 × 2 × 2 × 2. Multiply step by step: 4, 8, 16, 32.
2. Make a table for base 2 and base 3, up to exponent 5. See how the steps grow.
3. Swap the numbers. 2⁵ = 32, but 5² = 25.
4. In a longer sum, work out the power first: 4 + 3 · 2³ = 4 + 3 · 8 = 28.
5. Try negative numbers. (−2)⁴ = 16, but −2⁴ = −16. The exponent belongs to what it touches.
6. Fold paper and count the layers: 2, 4, 8, 16.

If you are stuck, write all the factors out.

## Common Misconceptions
- “3⁴ is 3 × 4 = 12.” It is four factors of 3, which is 81.
- “−2⁴ is 16.” Without parentheses the exponent belongs to the 2 only, so it is −16. (−2)⁴ is 16.
- “2 · 5² is 10².” Only the 5 is squared, so it is 50.
- “7¹ is 1.” It is one factor of 7, which is 7.
- “2⁶ is a little more than 2⁵.” It is twice as much.

## Questions

```yaml
- question: "What is (−3)²?"
  type: multiple-choice
  options:
    - "−9"
    - "9"
    - "−6"
    - "6"
  answer: 1
  explanation: "(−3) × (−3) has two negative factors, so the product is positive. The number −9 is −3², without parentheses, and −6 is −3 × 2."

- question: "2⁵ equals 10."
  type: true-false
  answer: false
  explanation: "It is five factors of 2: 2 × 2 × 2 × 2 × 2 = 32. The number 10 is 2 × 5."

- question: "Write out 2³ × 2⁴. How many factors 2 are there, and which power of 2 is it?"
  type: short-answer
  answer: "(2 × 2 × 2) × (2 × 2 × 2 × 2) has seven factors, so it is 2⁷ = 128."
  explanation: "Three factors and four more make seven. As a check, 8 × 16 = 128."
```

## Explainer

You know a short way to write 5 + 5 + 5. It is 3 × 5. There is also a short way to write 5 · 5 · 5. It is 5³.

The large number, 5, is the **base**. It is the factor. The small raised number, 3, is the **exponent**. It counts how many times the base is a factor. So 5³ is 125, not 15.

Look at the powers of 2: 2, 4, 8, 16, 32, 64. Each step doubles the one before. That is why the steps grow. From 2¹ to 2² you gain only 2, but from 2⁵ to 2⁶ you gain 32.

When a sum mixes operations, powers come first. Then come times and divided by, and last plus and minus. Parentheses change this order.

Here is a worked example. Find 50 − 2 · (−3)².

First the power. The parentheses show that the base is −3:
(−3)² = (−3) · (−3) = 9
Then multiply:
2 · 9 = 18
Last, subtract:
50 − 18 = 32

Watch what the exponent touches. In (−3)², it touches the parentheses, so the answer is 9. In −3², it touches only the 3. That is the opposite of 3², which is −9. For an odd exponent both ways agree: (−2)³ and −2³ are both −8.

Two exponents have their own names. A number to the power 2 is **squared**, like the area of a square. A square with side 5 has area 5². A number to the power 3 is **cubed**, like the volume of a cube with edge 5, which is 5³.

The exponent 1 is the simplest case. The base is a factor just once, so 7¹ is 7. And when you are unsure what a power means, write all its factors out in a row. Then work them out one step at a time.

A power does not always make a number larger. With a base between 0 and 1, it gets smaller: (1/2)³ = 1/8.
