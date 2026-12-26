---
id: factoring-gcf
title: Factoring Out the GCF
domain: mathematics
course: algebra-1
prerequisites:
- id: distributive-property
  type: hard
- id: polynomials-intro
  type: hard
- id: adding-subtracting-polynomials
  type: soft
- id: distributive-property-multiplication-3rd
  type: hard
- id: gcf-and-lcm
  type: soft
builds-toward:
- factoring-trinomials
- factoring-completely
- solving-quadratics-by-factoring
tags:
- factoring
- GCF
- polynomials
- distributive-property
stage: abstract-reasoning
status: validated
---
# Factoring Out the GCF

## Core Idea
Taking out the greatest common factor is multiplying out backwards. Look for the largest number that divides every term. Then look for the lowest power of x that stands in every term. In 6x³ + 9x² = 3x²(2x + 3), that is 3x². Multiply out to check, and see whether the terms inside still share a factor.

## How It's Best Learned
1. Write 6x³ as 2 · 3 · x · x · x and 9x² as 3 · 3 · x · x.
2. Circle what both have: 3, x and x. That is 3x².
3. Divide each term by it, which leaves 2x and 3. Write 3x²(2x + 3).
4. Multiply out to get 6x³ + 9x² back.
5. Do 5x + 5. The second term leaves 1, so you get 5(x + 1).
6. Do −4x − 10 with −2 in front. Each sign inside changes: −2(2x + 5).
7. Look inside once more. Is there still a common factor?

If you get stuck, take out any factor you see and go on from there. Two small steps are as good as one large one.

## Common Misconceptions
- “12x + 18 = 2(6x + 9), finished.” A 3 can still come out: 6(2x + 3).
- “6x² + 9x = 3(2x² + 3x), finished.” The x is common too: 3x(2x + 3).
- “5x + 5 = 5(x + 0).” Since 5 / 5 is 1, it is 5(x + 1).
- You do not take the highest power. The lowest one is what both terms have.

## Questions

```yaml
- question: "Somebody writes 12x⁴ + 8x² = 4(3x⁴ + 2x²). Why is this not finished?"
  type: multiple-choice
  options:
    - "2 should come out and not 4."
    - "x² is common to both terms as well."
    - "x⁴ should come out, the highest power."
    - "It is finished, since 4 is the greatest number."
  answer: 1
  explanation: "The greatest common factor has a number part, 4, and a letter part, x². Finished, it is 4x²(3x² + 2)."

- question: "What is 5x³ + 5x², factored as far as this method goes?"
  type: multiple-choice
  options:
    - "5(x³ + x²)"
    - "5x(x² + x)"
    - "5x²(x + 1)"
    - "5x²(x + 0)"
  answer: 2
  explanation: "Both terms hold 5 and x². The second term is taken out whole and leaves 1. With 0 inside it would be gone."

- question: "6x + 6 can be written as 6(x + 0)."
  type: true-false
  answer: false
  explanation: "The product 6(x + 0) is only 6x, so one 6 is lost. Since 6 / 6 = 1, it is 6(x + 1)."

- question: "You can check a factored form by multiplying it out."
  type: true-false
  answer: true
  explanation: "Multiplying out must give the sum you began with. It does not show whether the factor was the greatest, so look inside once more."

- question: "A classmate factors 8x³ + 12x² as 2(4x³ + 6x²). Is it wrong? Is it finished?"
  type: short-answer
  answer: "It is not wrong, because it multiplies out correctly. It is not finished, because 4x³ and 6x² still share 2x². Finished, it is 4x²(2x + 3)."
  explanation: "The number part is 4 and the letter part is x². Then 8x³ / (4x²) = 2x and 12x² / (4x²) = 3."
```

## Explainer

When you multiply 3x²(2x + 3), you get 6x³ + 9x². Factoring goes the other way. It turns a sum back into a product.

This works because each term holds the same factor. That factor can then stand once, in front of parentheses. The greatest common factor is the largest one that all terms share.

Here is a full example: 12x³ − 18x².

Start with the numbers. The largest number that divides 12 and 18 is 6. Now the letters. The first term has x · x · x and the second has x · x, so they share x². The greatest common factor is 6x².

Divide each term by it:
12x³ / (6x²) = 2x
18x² / (6x²) = 3

The result is 6x²(2x − 3).

Check it. 6x² · 2x = 12x³ and 6x² · 3 = 18x². Or test x = 2. The first line gives 96 − 72 = 24, and the result gives 24 · 1 = 24.

Take a second look inside. The terms 2x and 3 share nothing, so you are finished.

Sometimes a term is taken out whole. In 7x² + 7x the factor is 7x. Since 7x / (7x) = 1, you get 7x(x + 1). The 1 has to stay.

You may also take out a negative factor. Then each sign inside changes: −3x² + 12x = −3x(x − 4).

Sometimes there is nothing to take out. The terms of 7x + 9 share only 1.

Do this step first. Later kinds of factoring become easier once the common factor is out.
