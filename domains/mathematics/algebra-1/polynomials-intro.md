---
id: polynomials-intro
title: Introduction to Polynomials
domain: mathematics
course: algebra-1
prerequisites:
- id: variables-and-expressions-review
  type: hard
- id: exponent-rules-product-power-quotient
  type: hard
- id: zero-exponent
  type: soft
builds-toward:
- adding-subtracting-polynomials
- multiplying-polynomials
tags:
- polynomials
- degree
- terms
- classification
stage: abstract-reasoning
status: validated
---
# Introduction to Polynomials

## Core Idea
A polynomial is a sum of terms, such as 3x² + 2x − 5. Each term is a number times a power of x, and the exponents are whole numbers from 0 up. The degree is the largest exponent, so 3x² + 2x − 5 has degree 2. The terms 1/x and √x are not allowed, but numbers such as 1/2 or √3 may stand in front of x. By the number of terms you call it a monomial (one), binomial (two) or trinomial (three).

## How It's Best Learned
1. Sort these: 4x³ − 2x + 7, 5/x + 2, x/5 + 2, √x + 4 and 8. The first, third and fifth are polynomials.
2. Put terms in order: 7 + 2x² − x = 2x² − x + 7.
3. Read the degree 2, the leading coefficient 2 and the three terms.
4. Add: (x² + 3x) + (2x² − x) = 3x² + 2x.
5. Subtract, changing every sign in the second: (5x² + 2x) − (3x² − 4x) = 2x² + 6x.
6. Put a number in: x² − 3x + 2 for x = −1 is 1 + 3 + 2 = 6.

If you are stuck, write every term as a number times xⁿ.

## Common Misconceptions
- “1/x is a polynomial.” It is x⁻¹, and the exponent is negative.
- “x/5 is not a polynomial, because it has a fraction.” The 5 is only part of a number: (1/5)x.
- “Three terms, so degree 3.” x² + x + 1 has degree 2.
- “6 − x⁴ has the leading coefficient 6.” Look at the largest exponent: it is −1.
- “x² + 3x = 4x³.” Different powers stay apart.
- “7 is not a polynomial.” It is one of degree 0.

## Questions

```yaml
- question: "What are the degree and the number of terms of 5x⁴ − 3x + 1?"
  type: multiple-choice
  options: ["degree 3, four terms", "degree 5, three terms", "degree 4, three terms", "degree 4, five terms"]
  answer: 2
  explanation: "The largest exponent is 4. The three terms are 5x⁴, −3x and 1. The 5 is a coefficient."

- question: "Why is 1/x + 2 not a polynomial?"
  type: multiple-choice
  options: ["It has only two terms, not three or more.", "1/x is x⁻¹, a negative power of x.", "It has a fraction in it, and none is allowed.", "It has a number that stands without an x."]
  answer: 1
  explanation: "Fractions may stand in front of x, as in (1/2)x, and two terms are fine. Only the exponents of x must be whole and not negative."

- question: "A polynomial with three terms has degree 3."
  type: true-false
  answer: false
  explanation: "x² + x + 1 has three terms and degree 2. The degree is the largest exponent."

- question: "√3 · x² + 1 is a polynomial."
  type: true-false
  answer: true
  explanation: "The root is over the number 3 only. The exponents of x are 2 and 0."

- question: "You add two polynomials. Why is the sum always a polynomial, while a quotient need not be one?"
  type: short-answer
  answer: "Adding only counts like terms, so the exponents stay whole and not negative. Dividing can bring x below, as in 1 / x = x⁻¹."
  explanation: "Products work too: whole exponents are added and stay whole."
```

## Explainer

Polynomials are a family of expressions with one rule. Each term is a number times x raised to a whole power, from 0 up. You add or subtract these terms.

Some are in and some are out. 3x² + 2x − 5 is in. So is x/5, because it is (1/5)x. √3 · x is in, because the root is over a number. A plain 8 is in as well.

5/x is out, because x stands below the line. √x is out, because x is under a root. 2ˣ is out, because x is the exponent.

First put the terms in order, from the largest exponent down. Then you can read the degree, which is the largest exponent. You can also read the leading coefficient, the number in front of that term. The constant term is the number without x.

Here is a full example:
4 − 3x² + 5x + x² − 9.

Join like terms: −3x² + x² = −2x². The 5x stays. 4 − 9 = −5.
In order it is −2x² + 5x − 5.
The degree is 2, the leading coefficient is −2 and there are three terms.

Check by putting x = 2 into the first and the last form. The first gives 4 − 12 + 10 + 4 − 9 = −3. The last gives −8 + 10 − 5 = −3. They agree.

Why do unlike terms stay apart? Picture a square x by x and a strip x by 1. They are different pieces, so you cannot count them as one kind.

You already use polynomials when you write numbers. 325 is 3 · 10² + 2 · 10 + 5. That is a polynomial at x = 10.

Adding, subtracting and multiplying polynomials gives polynomials again. Dividing may leave the family.
