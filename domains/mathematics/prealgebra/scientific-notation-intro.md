---
id: scientific-notation-intro
title: Introduction to Scientific Notation
domain: mathematics
course: prealgebra
prerequisites:
  - id: exponents-intro
    type: hard
  - id: decimal-place-value
    type: hard
builds-toward:
  - scientific-notation-operations
  - negative-exponents
tags: [scientific-notation, exponents, place-value, large-numbers]
stage: abstract-reasoning
status: validated
---

# Introduction to Scientific Notation

## Core Idea
Very large and very small numbers get a short form: a front number times a power of 10. The front number is at least 1 and less than 10, as in 93,000,000 = 9.3 × 10⁷.

The exponent counts the places the point moves. A negative exponent makes a small number, not a negative one: 0.00045 = 4.5 × 10⁻⁴.

## How It's Best Learned
1. Write 45,000. Put the point behind the first digit to get 4.5.
2. Count the places from there back to the end. There are 4, so it is 4.5 × 10⁴.
3. Do the same with 0.00045. From 4.5 the point moves 4 places to the left: 4.5 × 10⁻⁴.
4. Ask each time whether the number is above or below 1. From 10 up, the exponent is positive. Below 1, it is negative.
5. Go back: 2.5 × 10³ = 2,500, and 7 × 10⁻² = 0.07.
6. Repair a wrong form: 63 × 10⁵ = 6.3 × 10⁶.
7. Compare two numbers by their exponents first.

If you are stuck, write 1, 10, 100, 1,000 in a row with the powers under them.

## Common Misconceptions
- “93 × 10⁶ is scientific notation.” The value is right, but the form is not: 9.3 × 10⁷.
- “0.005 = 5 × 10³.” That is 5,000. The number is 5 × 10⁻³.
- “The exponent is the number of zeros.” 45,000 has 3 zeros and the exponent 4.
- “10⁻⁴ is below zero.” It is 0.0001, small and positive.
- “9 × 10⁴ is more than 2 × 10⁵, because 9 is more than 2.” 90,000 is less than 200,000.

## Questions

```yaml
- question: "Somebody writes 0.000053 as 53 × 10⁻⁶. The value is right. What is wrong with the form?"
  type: multiple-choice
  options:
    - "The exponent must be a positive number."
    - "The front number must be under 10."
    - "The exponent must be −4 here."
    - "Such small numbers have no form."
  answer: 1
  explanation: "53 × 10⁻⁶ = 5.3 × 10⁻⁵. Both are 0.000053, but the front number has to be at least 1 and less than 10."

- question: "How many times as large as 2 × 10³ is 2 × 10⁷?"
  type: multiple-choice
  options:
    - "4 times"
    - "10 times"
    - "10,000 times"
    - "40,000 times"
  answer: 2
  explanation: "7 − 3 = 4 more tens as factors, and 10⁴ = 10,000. The 4 is only the difference of the exponents."

- question: "45 × 10³ is written in scientific notation."
  type: true-false
  answer: false
  explanation: "45 is not less than 10. The right form is 4.5 × 10⁴."

- question: "2 × 10⁻³ is a number between 0 and 1."
  type: true-false
  answer: true
  explanation: "10⁻³ is 0.001, so the number is 0.002, small but above zero."

- question: "Why must the front number be at least 1 and less than 10?"
  type: short-answer
  answer: "So that each number has exactly one form. Without the rule, 93,000,000 could be 9.3 × 10⁷, 93 × 10⁶ or 0.93 × 10⁸."
  explanation: "With one form for all, two numbers can be compared at a glance by their exponents."
```

## Explainer

The Sun is about 93,000,000 miles away. Zeros in numbers like that are easy to miscount. Scientific notation gives a shorter way.

The form is a number from 1 up to, but not including, 10, times a power of 10. A power of 10 is a row of tens multiplied together: 10³ = 1,000. Also 10⁰ = 1, and 10⁻³ = 0.001, which is 1 ÷ 1,000.

Here is one example from start to end, with a large number. Take 3,700,000. Put the point behind the first digit, so you have 3.7. From there the point must move 6 places to the right to give 3,700,000. So it is 3.7 × 10⁶. Check: 3.7 × 1,000,000 = 3,700,000.

Now a small number, 0.0028. The front number is 2.8. This time the point moves 3 places to the left, so it is 2.8 × 10⁻³. Check: 2.8 ÷ 1,000 = 0.0028.

The minus in the exponent says divide. It does not make the number negative.

Why the limits on the front number? They give each number only one form. If you meet 63 × 10⁵, repair it: 63 is 6.3 × 10, so you have 6.3 × 10⁶.

Comparing is easy. Look at the exponents first: 2 × 10⁵ is more than 9 × 10⁴. And 3 × 10⁸ is 1,000 times 3 × 10⁵, because three more tens are factors.

Many calculators show 5.2E9. This means 5.2 × 10⁹.
