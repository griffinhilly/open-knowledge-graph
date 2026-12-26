---
id: geometric-sequences-and-series
title: Geometric Sequences and Series
domain: mathematics
course: algebra-2
prerequisites:
- id: arithmetic-sequences-and-series
  type: soft
- id: exponential-functions-and-graphs
  type: hard
builds-toward:
- sigma-notation
- series-definition-and-partial-sums
tags:
- sequences
- series
- geometric
- common-ratio
stage: formal-systems
status: validated
---
# Geometric Sequences and Series

## Core Idea
In a geometric sequence each term is the one before it times the same number r, which is not 0: aₙ = a₁ · rⁿ⁻¹. A series is the sum of the terms. The first n terms add up to a₁(1 − rⁿ)/(1 − r) if r ≠ 1, and to n · a₁ if r = 1. If |r| < 1, the sums close in on one number, a₁/(1 − r), and this number is called the sum of the infinite series. If |r| ≥ 1, there is no such number.

## How It's Best Learned
1. Write the partial sums of 8 + 4 + 2 + 1 + …, that is, the sums of the first one, two, three terms and so on: 8, 12, 14, 15, … Beside each, write its distance from 16: 8, 4, 2, 1.
2. Do the same for 1 + 2 + 4 + … and for 1 − 1 + 1 − … . Say in words what differs.
3. Derive the sum formula: write S and r · S below each other, moved by one place, and subtract.
4. Turn 0.272727… into a fraction with the formula. Then divide 3 by 11 to check.

If you are stuck, write the first four partial sums before you use any formula.

## Common Misconceptions
- “2, 4, 6, 8 has the ratio 2.” There 2 is added each time. In a geometric sequence you multiply: 2, 4, 8, 16.
- Using the sum formula when r = 1 (division by zero; the sum is simply n*a_1).
- Applying the infinite series formula when |r| >= 1 (the series diverges).
- “1 − r is 1 − 1/2 when r = −1/2.” It is 1 + 1/2. Put r in parentheses.
- “If the terms shrink to 0, the series has a sum.” True for geometric series, but not in general: 1 + 1/2 + 1/3 + 1/4 + … passes every bound.

## Questions

```yaml
- question: "Somebody uses S = a₁/(1 − r) for 2 + 4 + 8 + 16 + … and gets 2/(1 − 2) = −2. What is the error?"
  type: multiple-choice
  options:
    - "The first term has to be 1 before the formula may be used"
    - "The formula needs |r| < 1, and here r is 2"
    - "The sign is lost: a₁/(r − 1) gives the right sum, 2"
    - "The ratio is not constant, so it is no geometric series"
  answer: 1
  explanation: "The formula comes from rⁿ shrinking to 0, which happens only for |r| < 1. The partial sums 2, 6, 14, 30 grow beyond every bound, so there is no sum in the usual sense. The value 2 cannot be right either: the first two terms already make 6."

- question: "The repeating decimal 0.272727... is an infinite geometric series. What is its exact fractional value?"
  type: multiple-choice
  options:
    - "3/11"
    - "27/100"
    - "272/999"
    - "3/10"
  answer: 0
  explanation: "0.272727... = 27/100 + 27/10000 + 27/1000000 + .... This is a geometric series with a₁ = 27/100 and r = 1/100. Since |r| = 0.01 < 1, the formula applies: S = (27/100)/(1 − 1/100) = (27/100)/(99/100) = 27/99 = 3/11. Verify: 3/11 = 0.272727..., confirming the formula gives the exact fractional equivalent of a repeating decimal. This technique works for any repeating decimal."

- question: "Every infinite geometric series with a positive common ratio has a finite sum."
  type: true-false
  answer: false
  explanation: "Only geometric series with |r| < 1 have finite sums. If r ≥ 1, the terms do not shrink to zero — each term is at least as large as the previous one — and the partial sums grow without bound. For example, 1 + 2 + 4 + 8 + ... has r = 2 and diverges. Even r = 1 produces an infinite sum (1 + 1 + 1 + ... = ∞). A positive common ratio is no guarantee of convergence; the required condition is strictly |r| < 1."

- question: "In the geometric sequence with a₁ = 80 and r = −0.5 the terms get closer and closer to 0."
  type: true-false
  answer: true
  explanation: "The terms are 80, −40, 20, −10, 5, … Their size is halved each time, because |r| = 0.5. The sign alternates, because r is negative. Size and sign are two separate questions."

- question: "Why does S = a₁/(1 − r) hold only for |r| < 1, and what happens otherwise?"
  type: short-answer
  answer: "After n terms the sum is a₁(1 − rⁿ)/(1 − r). If |r| < 1, rⁿ comes as close to 0 as you like, and a₁/(1 − r) is left. If r ≥ 1 the sums grow (or fall) beyond every bound. If r ≤ −1 they jump up and down and settle nowhere."
  explanation: "It is not enough that the terms get smaller: 1 + 1/2 + 1/3 + … has shrinking terms and no sum. What counts is that rⁿ goes to 0. For r = 1 the formula cannot even be written, because 1 − r is 0; the first n terms then add up to n · a₁."
```

## Explainer

You already understand exponential functions: y = a · r^x, where a is the starting value and r is the growth (or decay) factor applied repeatedly. A **geometric sequence** is the discrete version of exactly this idea. Instead of a continuous curve, you have a list: a₁, a₁r, a₁r², a₁r³, …. Each term is r times the previous one. The number r is the **common ratio** — the defining characteristic that makes a sequence geometric. To check whether a sequence is geometric, divide any term by the one before it: if you always get the same number, it is geometric.

The nth term formula a_n = a₁ · r^(n−1) follows directly from the exponential structure. Starting at a₁ (when n = 1, r⁰ = 1), each successive step multiplies by r. This connects to every exponential model you have seen: compound interest starts with a principal and multiplies by (1 + rate) each period; radioactive decay multiplies by a fraction each half-life; a bouncing ball reaches r times the previous height on each bounce. All of these are geometric sequences. Two questions tell you what the terms do in the long run. Is |r| above or below 1? Then their size grows or shrinks. Is r negative? Then the signs alternate. The two are independent: with r = −1/2 the terms shrink and alternate.

The **finite sum formula** S_n = a₁(1 − r^n)/(1 − r) is derived by an elegant algebraic trick. Write S_n = a₁ + a₁r + a₁r² + … + a₁r^(n−1). Multiply both sides by r: rS_n = a₁r + a₁r² + … + a₁r^n. Subtract: S_n − rS_n = a₁ − a₁r^n, so S_n(1 − r) = a₁(1 − r^n), giving the formula. This "multiply and subtract" technique is a foundational algebraic strategy that reappears in many contexts, including proving limits and summing other special series.

The **infinite series formula** S = a₁/(1 − r) for |r| < 1 emerges from taking the limit as n → ∞. When |r| < 1, the term r^n shrinks toward zero, so the factor (1 − r^n) in the numerator approaches 1, leaving a₁/(1 − r). What is missing to a₁/(1 − r) after n terms is a₁rⁿ/(1 − r), and this gets as small as you like.

**A worked example.** Which fraction is 0.333…? Step 1: write it as a sum: 3/10 + 3/100 + 3/1000 + …. Step 2: a₁ = 3/10, and each term is 1/10 of the one before, so r = 1/10. Step 3: |r| < 1, so the formula may be used. Step 4: 1 − r = 9/10, so S = (3/10)/(9/10) = 3/9 = 1/3. Step 5: check with the partial sums 0.3, 0.33, 0.333. To 1/3 they still miss 1/30, 1/300, 1/3000. So 0.333… and 1/3 are the same number.

**Where the formula stops.** For |r| ≥ 1 it still gives a number, but not a sum. For 1 + 2 + 4 + … it says 1/(1 − 2) = −1, while the partial sums 1, 3, 7, 15 grow beyond every bound. Mathematicians do have wider definitions that give such series a value, but these are other definitions of the word “sum”. Unless a text says so, there is no sum.
