---
id: negative-exponents
title: Negative Exponents
domain: mathematics
course: algebra-1
prerequisites:
- id: exponent-rules-product-power-quotient
  type: hard
- id: zero-exponent
  type: soft
- id: scientific-notation-intro
  type: soft
- id: exponents-intro
  type: hard
builds-toward:
- scientific-notation-operations
- rational-expressions-intro
tags:
- exponents
- negative-exponents
- reciprocals
stage: abstract-reasoning
status: validated
---
# Negative Exponents

## Core Idea
A negative exponent means 1 divided by the power: 2⁻³ = 1 / 2³ = 1/8. In letters, x⁻ⁿ = 1 / xⁿ for any x except 0. The minus does not make the number negative. It tells you to move the power across the fraction bar. Look at 8, 4, 2, 1, which are 2³, 2², 2¹, 2⁰: each step divides by 2, so 2⁻¹ is 1/2.

## How It's Best Learned
1. Write 2³, 2², 2¹, 2⁰ with their values: 8, 4, 2, 1.
2. Go on dividing by 2: 1/2, 1/4, 1/8. These are 2⁻¹, 2⁻², 2⁻³.
3. Do the same with 10: 0.1, 0.01, 0.001.
4. Work out x² / x⁵ in two ways. Crossing out gives 1/x³, and the rule gives x⁻³.
5. With letters, circle what the exponent touches. 5x⁻² = 5/x², but (5x)⁻² = 1/(25x²).
6. Below the bar it goes the other way: 1 / x⁻³ = x³.
7. A fraction turns over: (2/3)⁻² = (3/2)² = 9/4.

If you are stuck, put a number in for the letter, such as 2.

## Common Misconceptions
- “2⁻³ is −8.” It is 1/8, a positive number.
- “x⁻² is −x².” It is 1/x².
- “5x⁻² is 1/(5x²).” The exponent touches only x, so it is 5/x².
- “1/x⁻³ is 1/x³.” Dividing by 1/x³ gives x³.
- “A negative exponent always gives a number below 1.” (1/2)⁻³ is 8.
- “2⁻⁵ is more than 2⁻³.” 1/32 is less than 1/8.

## Questions

```yaml
- question: "Somebody works out 3⁻² and writes −9. What is right?"
  type: multiple-choice
  options: ["3⁻² is −6; the exponent is a factor here.", "3⁻² is 9; the two minus signs cancel.", "3⁻² is 1/9; the minus means “1 divided by”.", "3⁻² is 1/6; you divide by 3 times 2."]
  answer: 2
  explanation: "3⁻² = 1/3² = 1/9. The number −9 would be −3². The minus of the exponent never makes the value negative."

- question: "Which one is the same as 2x⁻³ / y⁻²?"
  type: multiple-choice
  options: ["2y² / x³", "−2x³ / y²", "2 / (x³y²)", "y² / (2x³)"]
  answer: 0
  explanation: "x⁻³ on top moves down as x³, and y⁻² below moves up as y². The 2 has no negative exponent and stays on top."

- question: "A negative exponent makes the value a negative number."
  type: true-false
  answer: false
  explanation: "2⁻³ = 1/8 is positive. (−2)⁻³ = −1/8 is negative because of its base."

- question: "If the rule xᵃ / xᵇ = xᵃ⁻ᵇ is to hold for x² / x⁵ as well, x⁻³ must be 1/x³."
  type: true-false
  answer: true
  explanation: "Crossing out gives 1/x³, and the rule gives x²⁻⁵ = x⁻³. Both must be the same number."

- question: "Write 5², 5¹, 5⁰, 5⁻¹, 5⁻² with their values and say what each step does."
  type: short-answer
  answer: "25, 5, 1, 1/5, 1/25. Each step divides by 5."
  explanation: "Negative exponents go on with the same pattern below 1. The values get smaller but never reach 0."
```

## Explainer

You know that x⁵ / x³ is x². But what is x³ / x⁵?

Write it out: three x on top and five x below. Cross out three pairs, and 1/x² is left. The rule for dividing says to subtract the exponents: x³⁻⁵ = x⁻². Both can only be right if x⁻² means 1/x².

You can see the same thing in a pattern with 2:
8, 4, 2, 1, 1/2, 1/4.
These are 2³, 2², 2¹, 2⁰, 2⁻¹, 2⁻². Each step to the right divides by 2.

So a negative exponent means 1 divided by the power. It does not make a negative number. All the numbers in the pattern are positive.

Here is a full example:
3 · 2⁻³ + 2⁰.

First work out the powers. 2⁻³ = 1/2³ = 1/8, and 2⁰ = 1.
Then do the times: 3 · 1/8 = 3/8.
Then do the plus: 3/8 + 1 = 11/8.

Check it with decimals. 1/8 = 0.125, and 3 · 0.125 = 0.375. Adding 1 gives 1.375. The fraction 11/8 is 1.375 too.

With letters, look at what the exponent touches. In 5x⁻² it touches only the x, so you get 5/x². The 5 stays on top.

The rules for powers still hold: x⁴ · x⁻⁶ = x⁻², (x⁻³)² = x⁻⁶ and x² / x⁻⁴ = x⁶.

Below the fraction bar it goes the other way: 1/x⁻³ = x³. Think of it with numbers. Dividing by an eighth is the same as taking it times 8.

A fraction turns over. (2/3)⁻² = (3/2)² = 9/4. That is more than 1.

In all of these, x is never 0, because nothing can be divided by 0.
