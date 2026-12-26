---
id: scientific-notation-operations
title: Operations with Scientific Notation
domain: mathematics
course: prealgebra
prerequisites:
- id: scientific-notation-intro
  type: hard
- id: exponent-rules-product-power-quotient
  type: soft
- id: negative-exponents
  type: soft
builds-toward: []
tags:
- scientific-notation
- exponents
- multiplication
- division
stage: abstract-reasoning
status: validated
---
# Operations with Scientific Notation

## Core Idea
To multiply in scientific notation, multiply the front numbers and add the exponents: (3 × 10⁴) × (2 × 10⁵) = 6 × 10⁹. To divide, divide the front numbers and subtract the exponents: (8 × 10⁷) ÷ (4 × 10³) = 2 × 10⁴.

If the front number is 10 or more, or less than 1, adjust it and the exponent: 20 × 10⁷ = 2 × 10⁸. For plus and minus, make the powers equal first.

## How It's Best Learned
1. Write 10³ × 10⁴ as seven tens in a row. That is why the exponents are added.
2. For (3 × 10⁴) × (2 × 10⁵), the front numbers give 6 and the exponents give 9.
3. (4 × 10³) × (5 × 10⁴) = 20 × 10⁷. Since 20 = 2 × 10, it is 2 × 10⁸.
4. For (8 × 10⁷) ÷ (4 × 10³), work out 8 ÷ 4 = 2 and 7 − 3 = 4.
5. (2 × 10⁶) ÷ (8 × 10²) = 0.25 × 10⁴ = 2.5 × 10³.
6. Check one with plain numbers: 2,000,000 ÷ 800 = 2,500.
7. For a sum, write equal powers: 6 × 10⁴ + 0.2 × 10⁴.

If you are stuck, do the same with 10² and 10³ in plain numbers.

## Common Misconceptions
- “10⁴ × 10⁵ = 10²⁰.” Add the exponents, and you get 10⁹.
- “20 × 10⁷ is finished.” The value is right, but the form is not: 2 × 10⁸.
- “20 × 10⁷ = 2 × 10⁶.” The front number got smaller, so the power must get larger.
- “10³ + 10³ = 10⁶.” 1,000 + 1,000 = 2 × 10³.
- “(9 × 10²) ÷ (3 × 10⁻⁴) = 3 × 10⁻².” Since 2 − (−4) = 6, it is 3 × 10⁶.

## Explainer

A calculation with twelve zeros on paper invites slips. In scientific notation you only handle small numbers.

Why are exponents added? The product 10⁴ × 10⁵ is four tens and five tens as factors, so nine tens: 10⁹. To multiply, you multiply the front numbers and add the exponents: (3 × 10⁴) × (2 × 10⁵) = 6 × 10⁹. To divide, tens above and below cancel, so you subtract: (8 × 10⁷) ÷ (4 × 10³) = 2 × 10⁴.

Here is one example from start to end: how long is a light-year, the way light goes in a year? Light goes about 3 × 10⁵ km each second. A year has about 3.15 × 10⁷ seconds. Multiply the front numbers: 3 × 3.15 = 9.45. Add the exponents: 5 + 7 = 12. So a light-year is about 9.45 × 10¹² km.

Sometimes the front number needs a repair. (4 × 10³) × (5 × 10⁴) gives 20 × 10⁷, and that becomes 2 × 10⁸. It can go the other way: 0.3 × 10⁵ becomes 3 × 10⁴. One part grows, the other shrinks, and the value stays.

Sums work differently. The powers must be equal first. For 6 × 10⁴ + 2 × 10³, write 6 × 10⁴ + 0.2 × 10⁴. Then you get 6.2 × 10⁴. The exponents are not added.

When you are not sure of a result, check its size with plain numbers.

## Questions

```yaml
- question: "What is (3 × 10⁴) × (6 × 10³) in scientific notation?"
  type: multiple-choice
  options:
    - "1.8 × 10¹³"
    - "9 × 10⁷"
    - "1.8 × 10⁸"
    - "1.8 × 10⁷"
  answer: 2
  explanation: "3 × 6 = 18 and 4 + 3 = 7, so 18 × 10⁷ = 1.8 × 10⁸. The answer 1.8 × 10¹³ multiplies the exponents. 9 × 10⁷ adds the front numbers, and 1.8 × 10⁷ forgets to adjust the exponent."

- question: "What is (6 × 10⁸) ÷ (3 × 10⁵)?"
  type: multiple-choice
  options:
    - "2 × 10¹³"
    - "2 × 10³"
    - "3 × 10³"
    - "18 × 10³"
  answer: 1
  explanation: "6 ÷ 3 = 2 and 8 − 5 = 3. The answer 2 × 10¹³ adds the exponents. 3 × 10³ subtracts the front numbers, and 18 × 10³ multiplies them."

- question: "When you multiply two powers of 10, you multiply their exponents."
  type: true-false
  answer: false
  explanation: "You add them: 10² × 10³ = 100 × 1,000 = 100,000 = 10⁵."

- question: "12 × 10⁹ and 1.2 × 10¹⁰ are the same number."
  type: true-false
  answer: true
  explanation: "12 = 1.2 × 10, and this 10 goes into the power. Only the second is in scientific notation."

- question: "Work out (6 × 10⁴) × (5 × 10³) in scientific notation. Why is there one more step at the end?"
  type: short-answer
  answer: "30 × 10⁷ = 3 × 10⁸"
  explanation: "6 × 5 = 30 is not less than 10. One factor of 10 moves into the power, so the exponent grows by 1."
```
