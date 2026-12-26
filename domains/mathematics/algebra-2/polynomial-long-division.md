---
id: polynomial-long-division
title: Polynomial Long Division
domain: mathematics
course: algebra-2
prerequisites:
- id: polynomial-functions-degree-and-leading-coefficient
  type: hard
- id: multiplying-polynomials
  type: hard
- id: graphing-polynomial-functions
  type: soft
builds-toward:
- synthetic-division
- remainder-theorem
- rational-functions-and-asymptotes
tags:
- polynomials
- division
- long-division
- quotient-remainder
stage: abstract-reasoning
status: validated
---
# Polynomial Long Division

## Core Idea
You divide polynomials the way you divide whole numbers. Take 17 ÷ 5: it gives 3, remainder 2, so 17 = 5 · 3 + 2. In the same way, f(x) = divisor · quotient + remainder. The divisor is what you divide by, and the quotient is how often it fits.

In one round, divide the greatest terms, multiply back, subtract and bring down the next term. You are finished when what is left has a lower degree than the divisor. If the remainder is 0, the divisor is a factor.

## How It's Best Learned
1. Do 137 ÷ 5 on paper and name the steps.
2. Divide x² + 7x + 15 by x + 3 with the same steps. You get x + 4, remainder 3.
3. Put every power in its own column. A missing one gets 0.
4. When you subtract, change all signs of the row and add.
5. Check: divisor times quotient, plus remainder.
6. Then divide x³ + 5x − 3 by x² − 1. You get x, remainder 6x − 3.

If you are stuck, ask one thing only. What times the first term of the divisor gives the first term here?

## Common Misconceptions
- “x³ − 8 has two terms, so I write two columns.” Write x³ + 0x² + 0x − 8.
- “−5x − (−3x) = −8x.” Minus a minus is plus, so you get −2x.
- “4x − 3 is left, and there is an x, so I go on.” When you divide by x² + 1 you stop, since the degree is lower.
- “The quotient is x + 2 + 3.” The remainder stays over the divisor: x + 2 + 3/(x + 1).

## Questions

```yaml
- question: "You divide x³ + 5x − 3 by x − 1. How should you write x³ + 5x − 3 first?"
  type: multiple-choice
  options:
    - "5x + x³ − 3"
    - "x³ + 0x² + 5x − 3"
    - "x³ + 5x + 0 − 3"
    - "x³ + x² + 5x − 3"
  answer: 1
  explanation: "The first step gives x³ − x², so you need a column for x². The term 0x² holds the place and changes no value. The result is x² + x + 6, remainder 3."

- question: "You divide by x² + 3. When are you finished?"
  type: multiple-choice
  options:
    - "When nothing but 0 is left"
    - "When the rest has no x any more"
    - "When the rest has degree 0 or 1"
    - "Always after exactly two steps"
  answer: 2
  explanation: "The rest must have a lower degree than the divisor, whose degree is 2. It need not be 0."

- question: "Dividing x² + x − 6 by x − 2 leaves the remainder 0, so x − 2 is a factor."
  type: true-false
  answer: true
  explanation: "x² + x − 6 = (x − 2)(x + 3)."

- question: "To know when to stop, you compare the rest with the polynomial that you divided at the beginning."
  type: true-false
  answer: false
  explanation: "You compare it with the divisor. Stop when the rest has a lower degree than the divisor."

- question: "You found: x² − 2x − 9 divided by x − 4 is x + 2, remainder −1. How can you check this?"
  type: short-answer
  answer: "Multiply and add the remainder: (x − 4)(x + 2) − 1 = x² − 2x − 8 − 1 = x² − 2x − 9. That is what was divided."
  explanation: "Divisor times quotient, plus remainder, must give it back."
```

## Explainer

Start with numbers. Divide 137 by 5. Five fits into 13 twice, which makes 10, and 3 is left. Bring down the 7 to get 37. Five fits 7 times, and 2 is left. So 137 = 5 · 27 + 2.

Polynomials follow the same rhythm. Divide x² + 7x + 15 by x + 3.

What times x gives x²? It is x. Then x · (x + 3) = x² + 3x. Subtract, and 4x is left. Bring down the 15.

What times x gives 4x? It is 4. Then 4 · (x + 3) = 4x + 12. Subtract, and 3 is left.

So the **quotient** is x + 4 and the **remainder** is 3. Check: (x + 3)(x + 4) + 3 = x² + 7x + 15.

A missing power needs a place, just as 305 needs its 0. So x³ + 5x − 3 becomes x³ + 0x² + 5x − 3.

**One example from start to end.** Divide x³ + 5x − 3 by x − 1.

The first term of the quotient is x². Subtract x³ − x², and x² + 5x is left.

The next term is x. Subtract x² − x, and 6x − 3 is left.

The last term is 6. Subtract 6x − 6, and 3 is left.

The quotient is x² + x + 6, remainder 3. Check: (x − 1)(x² + x + 6) + 3 = x³ + 5x − 6 + 3.

When do you stop? Stop when the rest has a lower **degree**, or greatest exponent, than the **divisor**, the polynomial you divide by.

If the remainder is 0, the divisor is a factor. For example, x² + x − 6 divided by x − 2 gives x + 3, remainder 0.

You can always test your work. Multiply the divisor by the quotient and add the remainder. You must get back what you divided.
