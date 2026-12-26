---
id: polynomial-functions-degree-and-leading-coefficient
title: 'Polynomial Functions: Degree and Leading Coefficient'
domain: mathematics
course: algebra-2
prerequisites:
- id: graphing-quadratic-functions
  type: hard
- id: multiplying-polynomials
  type: hard
- id: quadratic-inequalities
  type: soft
builds-toward:
- end-behavior-of-polynomials
- graphing-polynomial-functions
tags:
- polynomials
- degree
- leading-coefficient
- classification
stage: abstract-reasoning
status: validated
---
# Polynomial Functions: Degree and Leading Coefficient

## Core Idea
A polynomial is a sum of terms such as 4x³, −2x or 7. Each term is a number times x to a whole power. Combine like terms first. The greatest exponent that is left is the degree. The number in front of that power is the leading coefficient, wherever the term stands.

A graph of degree n crosses the x-axis at most n times. It turns at most n − 1 times. It may do both less often.

## How It's Best Learned
1. Write 5x³ − 2x⁴ + x − 7 in order, greatest power first: −2x⁴ + 5x³ + x − 7.
2. Read off the degree, 4, and the leading coefficient, −2.
3. Combine first. The sum 4x³ + 2x − 4x³ has degree 1.
4. For a product, take the greatest term of each factor and multiply. So (2x + 1)(3x² − x) begins with 6x³.
5. Test what is allowed. The expression x² + 1/x is no polynomial, but x²/3 is one.
6. Draw curves with 1, 2 and 3 turns. Name the least degree for each.

If you are stuck, list all the exponents and circle the greatest.

## Common Misconceptions
- “x⁵ + 1 has degree 2, because it has two terms.” The greatest exponent is 5.
- “In 7 − 2x + 3x⁴ the leading coefficient is 7.” It is 3, the number before x⁴.
- “4x³ − 4x³ + 2x has degree 3.” The cubes cancel, so the degree is 1.
- “Degree 4 means four x-intercepts.” It means four at most, and x⁴ + 1 has none.
- “x³ · x² has degree 6.” The product is x⁵.

## Questions

```yaml
- question: "What is the degree of 5x³ − 2x⁴ + x − 7?"
  type: multiple-choice
  options:
    - "3"
    - "4"
    - "5"
    - "1"
  answer: 1
  explanation: "The greatest exponent is 4, although its term stands second. The 5 is a number in front, and 3 is only the first exponent."

- question: "A polynomial of degree 4 always has exactly 4 x-intercepts."
  type: true-false
  answer: false
  explanation: "Four is the most. The graph of x⁴ + 1 has none, and x⁴ has one."

- question: "What are the degree and the leading coefficient of (x + 2)(x − 1)(x + 3)? You need not multiply everything out."
  type: short-answer
  answer: "degree 3, leading coefficient 1"
  explanation: "The greatest term is x · x · x = x³, and nothing else reaches the third power."
```

## Explainer

A square with side x has the area x². A cube with edge x has the volume x³. Add such powers together, each times a number, and you get something like x³ + 2x² − 5.

That is a **polynomial**: a sum of numbers times whole powers of x. The exponents may be 0, 1, 2 and so on. So 1/x, √x and 2ˣ are not allowed. Fractions and roots are fine as numbers in front.

The **degree** is the greatest exponent that is left after you combine like terms. The **leading coefficient** is the number before that power, with its sign. It helps to write the greatest power first.

Some degrees have names. Degree 1 is linear, degree 2 is quadratic and degree 3 is cubic.

In a product, you multiply the greatest terms. So the degrees add.

**One example from start to end.** Find the degree and leading coefficient of (3 − 2x)(x² + 4x) + 5x.

The greatest terms in the parentheses are −2x and x². Their product is −2x³. So the degree is 3 and the leading coefficient is −2.

Check by multiplying everything out: 3x² + 12x − 2x³ − 8x² + 5x. Combined, this is −2x³ − 5x² + 17x. It agrees.

The degree also limits the graph. With degree n, there are at most n places where it meets the x-axis, called x-intercepts. There are at most n − 1 **turning points**, the tops of hills and bottoms of valleys.

These are limits, not counts. Look at degree 4. The graph of x⁴ + 1 has no x-intercept. The graph of x⁴ has one. The graph of x²(x − 1)(x − 2) has three.

So when a graph shows three x-intercepts, you know the degree is at least 3. It may well be higher. You cannot read the exact degree from the crossings alone.
