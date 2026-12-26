---
id: graphing-polynomial-functions
title: Graphing Polynomial Functions
domain: mathematics
course: algebra-2
prerequisites:
  - id: end-behavior-of-polynomials
    type: hard
  - id: polynomial-functions-degree-and-leading-coefficient
    type: hard
  - id: solving-quadratics-by-factoring
    type: hard
builds-toward:
  - polynomial-long-division
  - fundamental-theorem-of-algebra
tags: [polynomials, graphing, zeros, multiplicity, turning-points]
stage: abstract-reasoning
status: validated
---

# Graphing Polynomial Functions

## Core Idea
You can sketch a polynomial written as a product without a long table. The greatest power tells where the two ends go. Each factor gives a zero, a place where the height is 0.

At some zeros the graph crosses the axis, and at others it touches it and turns back. A factor that stands once or three times makes it cross. One that stands twice or four times makes it touch. The y-intercept is the value at x = 0. A test point in each piece between the zeros tells you above or below.

## How It's Best Learned
1. Compare y = x − 2, y = (x − 2)² and y = (x − 2)³ near x = 2. Note the sign left and right.
2. Take y = (x − 1)²(x + 2). Find the ends, the zeros and the y-intercept, which is 2.
3. Test one point in each piece.
4. Sketch in pencil. Then work out four more points and correct the sketch.
5. Count the turns. The number of turns is at most the degree minus 1.
6. Go backward. Choose some zeros and write a rule that has them.

If you are stuck, write a row of signs for each factor, one row below the other.

## Common Misconceptions
- “(x − 3)² gives a crossing at 3.” The graph touches there, because both sides have the same sign.
- “y = (x + 1)²(x − 2) has the zeros 1 and −2.” They are −1 and 2.
- “Degree 6 always has 5 turning points.” It has five at most, and x⁶ has only one.
- “The sketch shows how high the hill is.” It does not. Work out points for that.

## Questions

```yaml
- question: "y = (x − 3)²(x + 1). What does the graph do at x = 3 and at x = −1?"
  type: multiple-choice
  options:
    - "It crosses at both"
    - "It touches at 3 and crosses at −1"
    - "It crosses at 3 and touches at −1"
    - "It touches at both"
  answer: 1
  explanation: "The factor (x − 3)² does not change its sign, but x + 1 does."

- question: "A polynomial has odd degree and a number below 0 before its greatest power. Where do the ends go?"
  type: multiple-choice
  options:
    - "both down"
    - "left down, right up"
    - "left up, right down"
    - "both up"
  answer: 2
  explanation: "Think of −x³. At x = −10 it is 1,000, and at x = 10 it is −1,000."

- question: "Every polynomial of degree 6 has exactly 5 turning points."
  type: true-false
  answer: false
  explanation: "Five is the most. The graph of x⁶ has only one."

- question: "The graph of y = (x − 4)²(x + 1) touches the x-axis at 4 without crossing it."
  type: true-false
  answer: true
  explanation: "At x = 3 the value is 4, and at x = 5 it is 6. Both are above 0."

- question: "You know the ends, the zeros and the y-intercept of a polynomial. What can you sketch, and what is still open?"
  type: short-answer
  answer: "You can sketch where the graph lies above and below the axis and where it crosses or touches. How high the hills and how deep the valleys are is still open. Extra points give that."
  explanation: "y = x(x − 2)(x + 2) and 5 times as much have the same zeros, ends and y-intercept."
```

## Explainer

Start with y = x(x − 2)(x + 2). A product is 0 if one of its factors is 0. So the **zeros** are 0, 2 and −2.

The zeros cut the x-axis into pieces. Inside a piece, the graph stays on one side. So one test point per piece is enough. At −3 you get −15. At −1 you get 3. At 1 you get −3. At 3 you get 15.

So before you draw anything, you know a good deal. You know where the graph meets the axis. You know on which side it lies between the zeros.

Now look at a squared factor such as (x − 1)². It is never below 0. So the graph touches the axis at 1 and turns back.

How often a factor stands there is called its **multiplicity**. An odd multiplicity means the graph crosses. An even one means it touches. With three or more, the graph is also flat near the zero.

**One example from start to end.** Sketch y = (x − 1)²(x + 2).

The greatest term is x³. So the left end goes down and the right end up.

The zeros are 1, where the graph touches, and −2, where it crosses.

On the y-axis you get 1 · 2 = 2.

Test points: at −3 you get −16, at −1 you get 4, and at 2 you get 4.

Check by multiplying out: x³ − 3x + 2. At −3 this gives −27 + 9 + 2 = −16, as before.

A polynomial has at most one **turning point** fewer than its degree. A turning point is the top of a hill or the bottom of a valley.

One thing stays open: how high the hills are. For that you need more points. A later subject, calculus, finds the exact tops.
