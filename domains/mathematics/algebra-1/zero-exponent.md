---
id: zero-exponent
title: Zero Exponent
domain: mathematics
course: algebra-1
prerequisites:
- id: exponent-rules-product-power-quotient
  type: hard
- id: exponents-intro
  type: hard
builds-toward:
- polynomials-intro
- negative-exponents
tags: [exponents, zero-exponent, rules]
stage: abstract-reasoning
status: validated
---

# Zero Exponent

## Core Idea
Any number except 0, raised to the power 0, is 1, so 5⁰ = 1 and (−8)⁰ = 1. Look at the pattern: 16, 8, 4, 2 are 2⁴, 2³, 2², 2¹. Each step divides by 2, so 2⁰ is 1. The exponent belongs only to what it touches: 3x⁰ = 3, but (3x)⁰ = 1. In school algebra, 0⁰ has no value.

## How It's Best Learned
1. Write 2⁴ = 16, 2³ = 8, 2² = 4 and 2¹ = 2 in a column. Each step divides by 2, so write the next line.
2. Do the same with 5 and with 10.
3. Work out 7² / 7² as numbers: 49/49 = 1. Then use the rule: 7²⁻² = 7⁰.
4. Circle what the exponent touches in 4x⁰, (4x)⁰, −6⁰ and (−6)⁰. The values are 4, 1, −1 and 1.
5. Put it into a sum: 5 · 8⁰ + 2 = 5 · 1 + 2 = 7.
6. Ask which value the letter must not have. In (x − 3)⁰ it is 3.

If you are stuck, say “one, times no factors”.

## Common Misconceptions
- “x⁰ is 0.” It is 1: x³, x², x¹, x⁰ are each the one before divided by x.
- “x⁰ is x.” That is x¹.
- “3x⁰ is 1.” Only the x has the exponent, so it is 3.
- “−5⁰ is 1.” The minus stands outside: it is −1, while (−5)⁰ is 1.
- “0⁰ is 1 like the others.” School algebra gives it no value. Some branches of mathematics set it to 1 because that suits their formulas.

## Questions

```yaml
- question: "What is −5⁰?"
  type: multiple-choice
  options: ["1", "0", "−1", "−5"]
  answer: 2
  explanation: "The exponent touches only the 5: −(5⁰) = −1. But (−5)⁰ would be 1."

- question: "Somebody says x⁰ = 1 was picked for no reason. What is the best answer?"
  type: multiple-choice
  options: ["It was measured, like the speed of sound in the air.", "xⁿ / xⁿ is 1, and the quotient rule calls it x⁰.", "Numbers to a small power are always close to 1.", "Any value would do, but 1 is the easiest to remember."]
  answer: 1
  explanation: "Only 1 fits the rules for powers. With any other value xⁿ / xⁿ and xⁿ⁻ⁿ would differ."

- question: "x⁰ is 0, because zero factors give nothing."
  type: true-false
  answer: false
  explanation: "2³ is 1 · 2 · 2 · 2. With no factor 2 the 1 stays. The quotient rule gives 1 as well."

- question: "For x not 0, (3x)⁰ is 1 and 3x⁰ is 3."
  type: true-false
  answer: true
  explanation: "In (3x)⁰ the whole 3x is the base. In 3x⁰ only x is, and 3 · 1 = 3."

- question: "The rule x⁰ = 1 leaves out x = 0. Why?"
  type: short-answer
  answer: "The reason is xⁿ / xⁿ = 1, and for x = 0 that is 0/0. You cannot divide by 0."
  explanation: "So (x − 3)⁰ = 1 holds for every x except 3. In school algebra 0⁰ has no value, and some branches of mathematics set it to 1."
```

## Explainer

Why should a number to the power 0 be 1, and not 0? There are two reasons.

The first is a pattern:
5⁴ = 625, 5³ = 125, 5² = 25, 5¹ = 5.
Each step divides by 5. The next step is 5 / 5 = 1. So 5⁰ = 1.

The second comes from a rule. 5² / 5² = 25/25 = 1. The quotient rule says to subtract the exponents: 5²⁻² = 5⁰. Both describe the same number, so 5⁰ is 1.

You can also see it this way. 5² is 1 · 5 · 5. With no factors 5 at all, the starting 1 is left.

Look closely at what the exponent touches. 3x⁰ is 3 · 1 = 3. But (3x)⁰ is 1. In the same way −5⁰ is −1, while (−5)⁰ is 1.

Here is a full example:
4 · (−2)⁰ − 3⁰ + 2².

Powers come first: (−2)⁰ = 1, 3⁰ = 1 and 2² = 4.
Then do the times: 4 · 1 = 4.
Then work from left to right: 4 − 1 + 4 = 7.

Check by putting the values in once more: 4 · 1 − 1 + 4 = 7. Somebody who takes the power 0 as 0 gets 4 · 0 − 0 + 4 = 4.

The base 0 is left out, because 0/0 has no value.

The game writes f(2), which means: put 2 in for x. For f(x) = 4 · 3ˣ, f(2) = 4 · 9 = 36 and f(0) = 4. The base may be a fraction, as in (1/2)ˣ: (1/2)³ is 1/8.

Go back to the powers of 5, which end with 5⁰ = 1. Divide by 5 once more, and you reach negative exponents.
