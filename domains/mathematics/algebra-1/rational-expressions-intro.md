---
id: rational-expressions-intro
title: Introduction to Rational Expressions
domain: mathematics
course: algebra-1
prerequisites:
- id: factoring-completely
  type: hard
- id: multiplying-fractions
  type: hard
- id: negative-exponents
  type: soft
builds-toward:
- solving-rational-equations
- rational-functions-and-asymptotes
tags:
- rational-expressions
- fractions
- simplifying
- domain
stage: abstract-reasoning
status: validated
---
# Introduction to Rational Expressions

## Core Idea
A rational expression is a fraction with polynomials on top and bottom. Factor both, then cancel the factors that both have. For example, (x² − 4)/(x + 2) = (x + 2)(x − 2)/(x + 2) = x − 2, for x ≠ −2. The sign ≠ means “is not equal to”. A value of x that makes the bottom zero is left out, also after you cancel.

## How It's Best Learned
1. Begin with numbers: 12/18 = (6 · 2)/(6 · 3) = 2/3. A common factor goes.
2. Write down first which x makes the bottom zero.
3. Factor the top of (x² + 7x + 12)/(x + 3) into (x + 3)(x + 4).
4. Cancel x + 3. You have x + 4 left, for x ≠ −3.
5. Test with x = 1: 20/4 = 5 and 1 + 4 = 5.
6. Look at (x + 2)/(x + 4). Nothing is shared. At x = 1 it is 3/5, not 1/2.

If you get stuck, put parentheses around the whole top and the whole bottom. Cancel only what multiplies the whole top and the whole bottom.

## Common Misconceptions
- “(x + 2)/(x + 4) = 2/4.” The x is added, not multiplied. At x = 1 the value is 3/5.
- “(x² − 9)/(x − 3) is x + 3 for every x.” At 3 the first form has no value.
- “x = 5 is left out in (x − 5)/(x + 1).” There the value is 0, and −1 is left out.
- “(x + 7)/(x + 7) = 0.” Something divided by itself is 1.

## Questions

```yaml
- question: "Somebody crosses out x in (x² + 5x)/(x + 5) and writes x + 5. What is right?"
  type: multiple-choice
  options:
    - "x + 1, since x and 5 can be crossed out"
    - "x + 5, since x is on top and below"
    - "x, since x + 5 is a factor of both"
    - "x² + 1, since 5x and 5 can be crossed out"
  answer: 2
  explanation: "Factor the top: x(x + 5)/(x + 5) = x for x ≠ −5. Test x = 1: the value is 6/6 = 1, but x + 5 would give 6."

- question: "(x² − 9)/(x − 3) becomes x + 3. What do you know about x = 3?"
  type: multiple-choice
  options:
    - "It is allowed now, for no bottom is left."
    - "It stays left out, for the first bottom is 0."
    - "It gives 6 in both of the two forms."
    - "It gives 0 in the first form and 6 in the second."
  answer: 1
  explanation: "At 3 the first form is 0/0 and has no value. So you write x + 3, x ≠ 3."

- question: "(x + 7)/(x + 7) is 1 for every number x."
  type: true-false
  answer: false
  explanation: "At −7 it is 0/0 and has no value. For all other numbers it is 1."

- question: "If the top is a sum, look for its factors before you cancel anything."
  type: true-false
  answer: true
  explanation: "Only factors may be canceled. The sum x² − 4 shows none until you write it as (x + 2)(x − 2)."

- question: "Why can you cancel x − 2 in (x − 2)(x + 3)/(x − 2), but not x in (x + 3)/(x + 5)?"
  type: short-answer
  answer: "The part x − 2 multiplies the whole top and is the whole bottom. The x in the other fraction is only a part of two sums."
  explanation: "Test x = 1: 4/6 is 2/3. If x could be crossed out, 3/5 would come out."
```

## Explainer

A rational expression is a fraction with polynomials on top and bottom. It follows the same rules as a fraction of numbers.

Start with the left-out numbers. You cannot divide by 0, so ask where the bottom is 0. Then factor, and cancel only factors.

To find the factors, take out a common factor first. A difference of squares splits into a sum times a difference. For a trinomial, a sum of three terms, find two numbers with the right product and sum.

Here is a full example: (x² − 2x − 15)/(x² − 25).

The bottom is (x + 5)(x − 5), so x ≠ 5 and x ≠ −5. The top is (x − 5)(x + 3). Cancel x − 5:
(x + 3)/(x + 5)

The two left-out numbers stay left out, 5 and −5.

Check with x = 0. The first form gives −15/(−25) = 3/5, and the short form gives 3/5. With x = 1 both give 2/3.

Why may terms not go? In (1 + 2)/(1 + 4) the value is 3/5. If you cross out the 1s, you get 2/4, which is wrong.

A picture shows the gap. The graph of y = (x² − 4)/(x + 2) is the line y = x − 2. It has one missing point at x = −2.

To multiply such fractions, factor everything, cancel, and multiply what is left. To divide, turn the second fraction over first and then multiply.

Such fractions show up in stories. If a bus costs 60 dollars and each of x persons pays 8 more, each pays (60 + 8x)/x. That is 60/x + 8, so ten persons pay 14 dollars each.
