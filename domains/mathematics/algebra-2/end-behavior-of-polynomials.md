---
id: end-behavior-of-polynomials
title: End Behavior of Polynomials
domain: mathematics
course: algebra-2
prerequisites:
  - id: polynomial-functions-degree-and-leading-coefficient
    type: hard
builds-toward:
  - graphing-polynomial-functions
tags: [polynomials, end-behavior, leading-term]
stage: abstract-reasoning
status: validated
---

# End Behavior of Polynomials

## Core Idea
Far to the right and far to the left, a polynomial does what its greatest power does. With an even degree, both ends go the same way. They go up for a number above 0 in front, and down for one below 0.

With an odd degree, the ends go opposite ways. If the number in front is above 0, the left end goes down and the right end up. The other terms shape the middle, not the ends. The sign x → ∞ is short for “x grows without end.”

## How It's Best Learned
1. Put 10 and −10 into x², x³, −x² and −x³. Note the signs.
2. Compare x³ and 20x² at 1, 10, 20 and 100.
3. For any polynomial, find the greatest power. Look at its exponent, even or odd, and at its sign.
4. For a product, multiply only the greatest terms of the factors.
5. Test with x = 1,000.
6. Draw just the two arrows for the ends. Then ask what is still unknown: the middle.

If you are stuck, work out only the sign of the result at 100 and at −100.

## Common Misconceptions
- “x³ + 1,000x² goes up on both sides.” At x = −2,000 it is −4 billion.
- “5 − x³ begins with 5, so it stays level.” The greatest power decides, and that is −x³.
- “An even degree means both ends go up.” The graph of −x² goes down on both sides.
- “Both ends go up, so it never goes below 0.” At x = 1, x⁴ − 100x² is −99.

## Questions

```yaml
- question: "Where does the right end of y = −3x⁵ + 100x⁴ + 5,000 go?"
  type: multiple-choice
  options:
    - "up, because of 100x⁴"
    - "down, because of −3x⁵"
    - "up, because of 5,000"
    - "level, at 5,000"
  answer: 1
  explanation: "The greatest power decides. At x = 1,000, the first term is −3,000 trillion, and the second is only 100 trillion."

- question: "Which polynomial goes up at both ends?"
  type: multiple-choice
  options:
    - "−x⁴ + 9x³"
    - "x⁵ + x⁴"
    - "2x⁶ − 50x"
    - "−2x³ + 7"
  answer: 2
  explanation: "Degree 6 is even, and 2 is above 0. The graph of −x⁴ + 9x³ goes down on both sides. The two with odd degrees have opposite ends."

- question: "The graph of y = x³ + 1,000x² goes up at both ends."
  type: true-false
  answer: false
  explanation: "The term x³ decides, so the left end goes down. At x = −2,000 you get −8 billion + 4 billion."

- question: "The graphs of y = 2x⁵ − 7x³ and y = 2x⁵ + 80x⁴ have ends that go the same ways."
  type: true-false
  answer: true
  explanation: "The greatest term is 2x⁵ in both. The other terms count only in the middle."

- question: "Why does x³ decide the ends of y = x³ − 20x², though 20 is a large number?"
  type: short-answer
  answer: "x³ is x · x², and 20x² is 20 · x². As soon as x is more than 20, x³ is larger. Far out it is many times larger."
  explanation: "At x = 100 you compare 1,000,000 with 200,000."
```

## Explainer

Let two terms race. Compare x³ with 20x².

At x = 1 they are 1 and 20. At x = 10 they are 1,000 and 2,000. So 20x² is ahead. At x = 20 both are 8,000. At x = 100, x³ is 1,000,000, and 20x² is only 200,000.

The reason is that x³ is x · x², and 20x² is 20 · x². One more factor x beats any number in front, far enough out. So in a **polynomial**, a sum of powers of x, the greatest power decides the ends.

Signs come next. An even power of a negative number is positive. An odd power of a negative number is negative. That gives four cases:

- x²: both ends go up.
- −x²: both ends go down.
- x³: left end down, right end up.
- −x³: left end up, right end down.

The **degree** is the greatest exponent. The writing x → ∞ means that x grows without end. The writing y → −∞ means that y falls without end.

**One example from start to end.** Where do the ends of y = 7x − 2x⁴ + x³ go?

The greatest term is −2x⁴, although it is not written first. Its exponent is even, and its number is below 0. So both ends go down.

Check with numbers. At x = 10 you get 70 − 20,000 + 1,000 = −18,930. At x = −10 you get −70 − 20,000 − 1,000 = −21,070. Both are far below 0.

For a product, multiply only the greatest terms of the factors. So (3 − x)(x + 1) begins with −x².

The ends do not tell you about the middle. Both ends of x⁴ − 100x² go up, yet it dips below 0.

With an odd degree, one end is below the x-axis and the other above. So the graph crosses the x-axis at least once. An x where the graph meets the axis is called a real zero.
