---
id: vertex-form
title: Vertex Form of Quadratic Functions
domain: mathematics
course: algebra-1
prerequisites:
- id: graphing-quadratics
  type: hard
- id: solving-multi-step-equations
  type: hard
builds-toward:
- function-transformations
tags:
- vertex-form
- quadratics
- parabolas
- transformations
stage: abstract-reasoning
status: validated
---
# Vertex Form of Quadratic Functions

## Core Idea
The vertex form y = a(x − h)² + k shows the vertex at once: it is (h, k). The number h is the x that makes the parentheses 0. So (x − 3)² means h = 3, and (x + 3)² means h = −3. The number a tells which way the curve opens and how narrow it is, and k is the height of the vertex. It is the same curve as y = ax² + bx + c, written another way.

## How It's Best Learned
1. Make a table for y = x² and for y = (x − 3)². Where is the 0 now?
2. Add 1 to get y = (x − 3)² + 1. Each height grows by 1.
3. Read the vertex: solve x − 3 = 0, then take the last number. It is (3, 1).
4. Draw it. From the vertex go 1 to the side and 1 up, then 2 to the side and 4 up.
5. With a = 2, go 1 to the side and 2 up, then 2 to the side and 8 up.
6. Multiply out to x² − 6x + 10, and test one x in both forms.
7. To go back, use h = −b/(2a), and k is the height there.

If you get stuck, put the x of your vertex in. The square must be 0.

## Common Misconceptions
- “y = (x + 3)² + 1 has the vertex (3, 1).” The parentheses are 0 at −3, so the vertex is (−3, 1).
- “3(x − 2)² is (3x − 6)².” The square comes first, then the 3.
- “A larger a makes it wider.” It makes it narrower, because it rises faster.
- Vertex form is not another curve. Multiplied out, it is the same one.

## Questions

```yaml
- question: "What is the vertex of y = 3(x − 4)² + 7?"
  type: multiple-choice
  options:
    - "(−4, 7)"
    - "(4, −7)"
    - "(4, 7)"
    - "(−4, −7)"
  answer: 2
  explanation: "The square is 0 for x = 4, and then y = 7. At x = −4 the height is 3 · 64 + 7 = 199."

- question: "How does y = (1/3)(x − 2)² + 1 look beside y = x²?"
  type: multiple-choice
  options:
    - "narrower, 2 to the right and 1 up"
    - "wider, 2 to the right and 1 up"
    - "wider, 2 to the left and 1 up"
    - "turned over, 2 to the right and 1 up"
  answer: 1
  explanation: "Three steps from the vertex it is only 3 higher, while y = x² is 9 higher."

- question: "The vertex of y = (x + 3)² + 1 is (3, 1)."
  type: true-false
  answer: false
  explanation: "The part x + 3 is 0 for x = −3, so the vertex is (−3, 1). At x = 3 the height is 37."

- question: "y = (x − 3)² + 1 and y = x² − 6x + 10 are the same curve."
  type: true-false
  answer: true
  explanation: "The square (x − 3)² is x² − 6x + 9, and 1 more makes 10."

- question: "Why does y = (x − 3)² lie to the right of y = x² and not to the left?"
  type: short-answer
  answer: "The lowest point is where the square is 0, and x − 3 is 0 at x = 3. So the lowest point moved from 0 to 3."
  explanation: "The height that y = x² has at 0 comes three steps later, at x = 3. The height it has at 1 comes at 4."
```

## Explainer

The curve y = x² has its lowest point at (0, 0), because a square is never negative.

You can move that curve. The number k in y = (x − h)² + k moves it up or down. The number h moves it sideways. The sign seems turned: (x − 3)² is 0 at x = 3, so the curve moves 3 to the right.

The number a in front tells the shape. If it is positive, the curve opens up, and if negative, down. A larger size makes it narrower.

Here is a full example: y = 2(x − 1)² − 8.

The parentheses are 0 at x = 1, so the vertex is (1, −8). It opens up, and it is narrower than y = x².

Now find points. One step to the side of the vertex, go 2 up: (0, −6) and (2, −6). Two steps to the side, go 8 up: (−1, 0) and (3, 0).

Check by multiplying out: 2(x² − 2x + 1) − 8 = 2x² − 4x − 6. At x = 0 this gives −6, and at x = 3 it gives 18 − 12 − 6 = 0.

You can also go back. From y = 2x² − 4x − 6 you get h = 4/4 = 1. The height there is k = 2 − 4 − 6 = −8.

This form is useful because it shows the largest or smallest value at once. A fountain with y = −(x − 2)² + 5 in meters rises to 5 meters.


