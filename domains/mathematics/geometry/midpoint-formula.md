---
id: midpoint-formula
title: Midpoint Formula
domain: mathematics
course: geometry
prerequisites:
  - id: segment-and-distance
    type: hard
  - id: coordinate-plane-intro
    type: hard
builds-toward:
  - perpendicular-bisectors
  - midsegment-theorem
  - coordinate-geometry-proofs
tags: [coordinates, midpoint, segments]
stage: abstract-reasoning
status: validated
---

# Midpoint Formula

## Core Idea
The **midpoint** is the point in the middle of a segment, equally far from both ends.
Take the mean of the x-values and the mean of the y-values.
As a rule: M = ((x₁ + x₂)/2, (y₁ + y₂)/2).
For example, the midpoint of (2, 3) and (8, 11) is (5, 7).

## How It's Best Learned
1. On a number line, find the middle of 2 and 8. It is 5, their mean.
2. Do the same for the up values 3 and 11. The mean is 7.
3. Put both together: (5, 7). Draw the segment and check with a ruler.
4. Try one with negative numbers. The midpoint of (−4, 1) and (6, 5) is (1, 3).
5. Go backward from A(1, 2) and M(4, 6). The step is 3 right and 4 up. Take it once more: B is (7, 10).
6. Compare with the length. It uses differences, squares and a root.

If you are stuck, write the two x-values side by side, then the two y-values.

## Common Misconceptions
- “(8 − 2)/2 = 3, so x = 3.” That is half the way. Begin at 2: 2 + 3 = 5.
- “The midpoint uses (2 + 3)/2 and (8 + 11)/2.” x goes with x, and y goes with y.
- “With A(1, 2) and M(4, 6), B is (2.5, 4).” M is the middle already, so B is (7, 10).
- “The midpoint is 6.” A point needs two numbers.

## Questions

```yaml
- question: "What is the midpoint of (−4, 1) and (6, 5)?"
  type: multiple-choice
  options:
    - "(5, 2)"
    - "(1, 3)"
    - "(2, 6)"
    - "(10, 4)"
  answer: 1
  explanation: "(−4 + 6)/2 = 1 and (1 + 5)/2 = 3. The pair (5, 2) is half the step, (2, 6) is not halved, and (10, 4) is the whole step."

- question: "A is (1, 2) and the midpoint of AB is (4, 6). Where is B?"
  type: multiple-choice
  options:
    - "(2.5, 4)"
    - "(3, 4)"
    - "(7, 10)"
    - "(5, 8)"
  answer: 2
  explanation: "From A to the middle is 3 right and 4 up. The same again gives (7, 10). The point (2.5, 4) is halfway between A and the middle."

- question: "A segment with whole-number ends always has a midpoint with whole numbers."
  type: true-false
  answer: false
  explanation: "The ends (1, 2) and (4, 9) have the midpoint (2.5, 5.5)."

- question: "It does not matter which end you call A. The midpoint is the same."
  type: true-false
  answer: true
  explanation: "2 + 8 = 8 + 2, since a sum does not depend on the order."

- question: "For A(3, 8) and B(7, 2) a student writes (5.5, 4.5). What did the student do, and what is right?"
  type: short-answer
  answer: "The student added x and y of the same point: (3 + 8)/2 and (7 + 2)/2. Right is (3 + 7)/2 = 5 and (8 + 2)/2 = 5, so (5, 5)."
  explanation: "x goes with x, and y goes with y."
```

## Explainer

A road has a mark at 40 miles and another at 112 miles. Where is the middle? Take the mean, which means add the two and halve: (40 + 112)/2 = 76.

Why does this work? The way between the marks is 72 miles, and half of it is 36. Start at 40 and add 36, and you reach 76. The start plus half the difference gives the same as the mean. Note that 36 alone is not the middle. It is only the step.

On a coordinate plane you do this twice, once across and once up. The point in the middle of a segment is its **midpoint**. The x-value is the mean of the two x-values. The y-value is the mean of the two y-values.

Here is a worked example. The ends are A(−5, 2) and B(3, 8).

Find the x-value:
(−5 + 3)/2 = −1
Find the y-value:
(2 + 8)/2 = 5
So the midpoint M is (−1, 5).

Check it. From A to M you go 4 right and 3 up. From M to B you go 4 right and 3 up. The two steps match.

The answer may have halves. The midpoint of (1, 2) and (4, 9) is (2.5, 5.5). Do not round it.

Keep two questions apart. The middle uses sums and then halves them, and its answer is a point with two numbers. The length uses differences, squares and a root, and its answer is one number.

You can also work backward. One end is (2, 1) and the middle is (5, 4). Where is the other end? From the end to the middle you go 3 right and 3 up. Do that step once more from the middle, and you reach (8, 7). Check it: (2 + 8) ÷ 2 = 5 and (1 + 7) ÷ 2 = 4.
