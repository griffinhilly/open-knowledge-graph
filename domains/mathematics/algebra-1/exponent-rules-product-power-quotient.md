---
id: exponent-rules-product-power-quotient
title: Exponent Rules — Product, Power, and Quotient
domain: mathematics
course: algebra-1
prerequisites:
  - id: exponents-intro
    type: hard
  - id: multiplying-integers
    type: hard
builds-toward:
  - negative-exponents
  - zero-exponent
  - polynomials-intro
  - scientific-notation-operations
tags: [exponents, rules, product-rule, power-rule, quotient-rule]
stage: abstract-reasoning
status: validated
---

# Exponent Rules — Product, Power, and Quotient

## Core Idea
An exponent counts equal factors, so rules for powers are rules for counting factors. Same base, times: add, as in x³ · x² = x⁵. A power of a power: multiply, as in (x³)² = x⁶. Same base, divided by: subtract, as in x⁵ / x² = x³ when x is not 0. Different bases with different exponents cannot be joined, so x³ · y² stays as it is.

## How It's Best Learned
1. Write x³ · x² out: (x · x · x) · (x · x). Count 5 factors.
2. Write (x³)² out: x³ · x³. Count 6 factors.
3. Write x⁵ / x² out and cross out two pairs. Three factors are left.
4. Say each rule in your own words, using the word “factors”.
5. Mix the rules: (x²)³ / x⁴ = x⁶ / x⁴ = x².
6. Watch the numbers in front. (2x³)² = 4x⁶, but 2x³ · 5x² = 10x⁵. In the same way 12x⁶ / (4x²) = 3x⁴ and (x/5)² = x²/25.
7. Test a result with x = 2. Never test with x = 0 or x = 1, because wrong answers can look right there.

If you are stuck, take small exponents and write all the factors out.

## Common Misconceptions
- “x³ · x² = x⁶.” Three factors and two more are five: x⁵.
- “(x³)² = x⁵.” Two rows of three are six: x⁶.
- “x⁸ / x² = x⁴.” Two factors cancel, which leaves x⁶.
- “x³ · y² = (xy)⁵.” The bases differ, so it stays x³y².
- “2² · 2³ = 4⁵.” The base stays: 2⁵.
- “x² + x³ = x⁵.” There is no such rule for plus.
- “(3x²)³ = 3x⁶.” The 3 gets the power too: 27x⁶.

## Questions

```yaml
- question: "Which one is the same as x⁴ · x³?"
  type: multiple-choice
  options: ["x¹²", "x⁴³", "x⁷", "2x⁷"]
  answer: 2
  explanation: "Four factors and three more are seven. The power x¹² is (x⁴)³. Nothing is doubled, so no 2 appears in front."

- question: "(x³)⁴ is the same as x⁷."
  type: true-false
  answer: false
  explanation: "Four rows of three factors are 12 factors: x¹². The power x⁷ is x³ · x⁴."

- question: "Somebody writes x³ · y² = xy⁵. What went wrong?"
  type: short-answer
  answer: "The exponents of two different letters were added, and that needs the same base. x³ · y² stays as it is."
  explanation: "Test it with x = 2 and y = 1. Then x³ · y² is 8, but xy⁵ is 2."
```

## Explainer

An exponent tells you how many equal factors stand in a row. So x³ means x · x · x. You do not have to learn three rules by heart. You can find each one again by writing out the factors.

Start with times.
x³ · x² = (x · x · x) · (x · x).
Count them: there are 5 factors. So you add the exponents. This works when the base, the thing being repeated, is the same.

Now take a power of a power.
(x³)² = x³ · x³.
These are two rows of 3, which makes 6 factors. So you multiply the exponents.

Then comes divided by. In x⁵ / x², two pairs of x cancel, and 3 factors are left. So you subtract the exponents. Here x must not be 0, because you cannot divide by 0.

A number in front gets the power too.
(2x³)² = 2x³ · 2x³ = 4x⁶.

Here is a full example with all of this:
(2x²)³ · x⁴ / x³.

First do the power. The number gives 2 · 2 · 2 = 8. The letter gives three rows of 2, so x⁶. You now have 8x⁶.
Then do the times: x⁶ · x⁴ = x¹⁰.
Then do the divided by: x¹⁰ / x³ = x⁷.
The result is 8x⁷.

Check it with x = 2. First, (2 · 4)³ = 512. Next, 512 · 16 = 8,192. Then 8,192 / 8 = 1,024. Your result gives 8 · 2⁷ = 8 · 128 = 1,024. Both agree.

Sometimes no rule fits. In x³ · y² the bases differ, so you leave it as it is. Only when the exponents are equal can you pair up the bases: 3² · 5² = (3 · 5)² = 15². In x³ + x² the powers are added, not multiplied. The same holds for minus. There you have no single row of factors to count, so leave the exponents alone.
