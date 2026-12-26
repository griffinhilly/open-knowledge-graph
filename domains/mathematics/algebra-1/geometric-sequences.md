---
id: geometric-sequences
title: Geometric Sequences
domain: mathematics
course: algebra-1
prerequisites:
- id: arithmetic-sequences
  type: soft
- id: exponent-rules-product-power-quotient
  type: hard
- id: multiplying-integers
  type: hard
builds-toward:
- geometric-series
- exponential-functions-and-graphs
tags:
- sequences
- geometric
- common-ratio
- exponential
stage: abstract-reasoning
status: validated
---
# Geometric Sequences

## Core Idea
In a geometric sequence you multiply by the same number each time: 2, 6, 18, 54, …. That number is the common ratio r, and here r = 3. You find it by dividing a term by the one before it. Term n is aₙ = a₁ · rⁿ⁻¹, because from term 1 to term n there are n − 1 steps. In an arithmetic sequence you add the same number instead.

## How It's Best Learned
1. Write 3, 6, 12, 24. Divide neighbors: you always get 2.
2. Write 3, 6, 9, 12 beside it. Subtract neighbors: you always get 3. That one is arithmetic.
3. Find term 7 of the first list by going on. Then work out 3 · 2⁶ = 192 and compare.
4. Try r = 1/2 from 80: you get 80, 40, 20, 10.
5. Try r = −3 from 2: you get 2, −6, 18, −54.
6. Go back one step in a list by dividing by r.
7. Mark term number and term on squared paper. These points bend upward. Those of the arithmetic list lie on a line.

If you are stuck, write the terms one by one and count the steps between them.

## Common Misconceptions
- “4, 20, 100: the ratio is 16.” That is the gap. Divide instead: 20/4 = 5.
- “Term 5 is a₁ · r⁵.” There are only 4 steps: a₁ · r⁴.
- “2 · 3⁵ is 6⁵.” The power belongs to the 3 only: 2 · 243 = 486.
- “A negative ratio makes all terms negative.” The signs switch: 2, −6, 18, −54.
- “100, 50, 25 gets smaller, so it is arithmetic.” The gaps differ, but the ratio 1/2 stays.
- “With ratio 1/2 it reaches 0 in the end.” Half of something is never nothing.

## Questions

```yaml
- question: "The first term of a geometric sequence is 5 and the ratio is 2. Which one gives the 4th term?"
  type: multiple-choice
  options: ["5 + 4 · 2 = 13", "5 · 2⁴ = 80", "5 · 2³ = 40", "5 · 4 = 20"]
  answer: 2
  explanation: "From term 1 to term 4 there are 3 steps: 5, 10, 20, 40. The number 80 is term 5."

- question: "100, 50, 25, 12.5, …: What is true?"
  type: multiple-choice
  options: ["It is arithmetic: it falls by the same amount each time.", "It is arithmetic: every list that falls steadily is.", "It is neither: the terms end at 0 after a few more steps.", "It is geometric: each term is half of the one before."]
  answer: 3
  explanation: "The gaps are 50, 25 and 12.5, so they are not equal. The ratio is always 0.5, and the terms never reach 0."

- question: "In aₙ = a₁ · rⁿ⁻¹ the first term is a₁ · r."
  type: true-false
  answer: false
  explanation: "For n = 1 the exponent is 0, and r⁰ = 1, so the first term is a₁. a₁ · r is the second term."

- question: "A geometric sequence with a negative ratio always moves toward 0."
  type: true-false
  answer: false
  explanation: "With r = −3 the sizes grow: 2, −6, 18, −54. Only a size below 1, as in r = −0.5, leads toward 0. The minus makes the signs switch."

- question: "Why does the formula use rⁿ⁻¹ and not rⁿ?"
  type: short-answer
  answer: "The first term is not multiplied at all, the second once and the third twice. Term n is multiplied n − 1 times."
  explanation: "Test it with n = 1: a₁ · r⁰ = a₁. With rⁿ every term would be one step too far."
```

## Explainer

There are two common ways to build a list of numbers. You can add the same number each time. Or you can multiply by the same number each time. A list built by multiplying is a geometric sequence.

Look at 3, 6, 12, 24. Test each pair by dividing: 6/3 = 2, 12/6 = 2 and 24/12 = 2. The number you get is the common ratio, called r. Here r = 2.

Call the first term a₁. To reach term n, you multiply by r a total of n − 1 times. That gives aₙ = a₁ · rⁿ⁻¹. For the first term, the exponent is 0. Since r⁰ = 1, the first term stays as it is.

Here is a full example. The list is 5, 15, 45, …. Find term 7.

First find the ratio: 15/5 = 3, and 45/15 = 3 as well.
From term 1 to term 7 there are 6 steps.
So you need 3⁶ = 729.
Then 5 · 729 = 3,645.

Check it by going on: 5, 15, 45, 135, 405, 1,215, 3,645. The seventh term is 3,645.

The ratio does not have to be a large number. A ratio between 0 and 1 makes the terms shrink. From 80 with r = 1/2 you get 80, 40, 20, 10. These get closer to 0 but never reach it.

A negative ratio makes the signs switch. From 2 with r = −3 you get 2, −6, 18, −54.

Mark term number and term as points on squared paper. For an arithmetic list the points lie on a straight line. For a geometric list with a ratio above 1 they bend upward.

You meet these lists when you make a copy of a copy. You meet them when a ball bounces lower each time. You also meet them when something doubles again and again.
