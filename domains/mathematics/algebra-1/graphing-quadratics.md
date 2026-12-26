---
id: graphing-quadratics
title: Graphing Quadratic Functions
domain: mathematics
course: algebra-1
prerequisites:
- id: solving-quadratics-by-factoring
  type: hard
- id: graphing-linear-equations
  type: hard
builds-toward:
- vertex-form
- function-transformations
- conic-sections-overview
tags:
- quadratics
- graphing
- parabolas
- vertex
- axis-of-symmetry
stage: abstract-reasoning
status: validated
---
# Graphing Quadratic Functions

## Core Idea
The graph of y = ax² + bx + c is a U-shaped curve, a parabola. If a is above 0, it opens up, and if a is below 0, it opens down. Its lowest or highest point is the vertex, at x = −b/(2a). The upright line through the vertex is a mirror. The curve meets the y-axis at c, and the x-axis where ax² + bx + c = 0.

## How It's Best Learned
1. Look at the sign in front of x². Does it open up or down?
2. For y = x² − 6x + 5 you get x = 6/2 = 3. Put it in, and y = −4. The vertex is (3, −4).
3. Mark the height at x = 0, which is 5. Its mirror point is (6, 5).
4. Solve x² − 6x + 5 = 0 and get 1 and 5. Mark them on the x-axis.
5. Add one more pair: x = 2 and x = 4 both give −3.
6. Join the points with a smooth curve.

If you get stuck, make a table with seven x-values and look for equal heights. The vertex lies in their middle.

## Common Misconceptions
- “12x is positive, so it opens up.” Only the number in front of x² decides.
- “The vertex of y = 2x² + 8x + 3 is at 8/4 = 2.” It is at −8/4 = −2.
- The vertex is not always on the y-axis. That happens only if b is 0.
- “A larger a makes it wider.” It makes it narrower.
- “No crossing with the x-axis, so no graph.” The curve y = x² + 1 lies above the axis.

## Questions

```yaml
- question: "What does the graph of y = −3x² + 12x − 5 look like?"
  type: multiple-choice
  options:
    - "a curve that opens up, since 12 is positive"
    - "a curve that opens up, since squares are positive"
    - "a curve that opens down"
    - "a straight line that falls"
  answer: 2
  explanation: "The number in front of x² is −3, so the curve has a highest point. There x = −12/(−6) = 2 and y = 7."

- question: "For y = 2x² + 8x + 3 somebody works out the x of the vertex as 8/(2 · 2) = 2. What is right?"
  type: multiple-choice
  options:
    - "2, since it is b/(2a)"
    - "−2, since it is −b/(2a)"
    - "−4, since it is −b/a"
    - "3, since that is the last number"
  answer: 1
  explanation: "You get −8/4 = −2. Test it: x = −3 and x = −1 both give −3, so the mirror stands at −2."

- question: "Every parabola y = ax² + bx + c opens up, because squares are never negative."
  type: true-false
  answer: false
  explanation: "The square x² is multiplied by a. With a = −1, all heights of y = −x² are 0 or less."

- question: "A parabola that never meets the x-axis has no graph."
  type: true-false
  answer: false
  explanation: "The curve y = x² + 1 has its lowest point at (0, 1) and lies above the axis."

- question: "How does the mirror line help you to draw a parabola?"
  type: short-answer
  answer: "Points at equal distance left and right of it have the same height. So each point you work out gives a second one."
  explanation: "For example, take the mirror line x = 2 and the point (0, 5). Then (4, 5) is on the curve too."
```

## Explainer

A line rises in equal steps. With x² in the equation, the steps grow, so the graph bends. That curve is a parabola.

The sign of a, the number in front of x², tells the direction: positive opens up, negative opens down. The size of a tells the width. At x = 1, the curves x², 3x² and x²/3 reach 1, 3 and 1/3. So a larger size means a narrower curve.

The turning point is called the vertex, and it sits at x = −b/(2a). Why there? The part ax² + bx is 0 at x = 0 and at x = −b/a. The mirror line runs halfway between them. The number c only lifts the curve.

Here is a full example: y = −x² + 4x + 5.

The number a is −1, so it opens down. The vertex has x = −4/(−2) = 2. Put 2 in: y = −4 + 8 + 5 = 9. So the vertex is (2, 9).

On the y-axis you get (0, 5). Its mirror point is (4, 5).

For the x-axis, solve −x² + 4x + 5 = 0. That is x² − 4x − 5 = 0, or (x − 5)(x + 1) = 0. The crossings are 5 and −1.

Check your work. The middle of −1 and 5 is 2, and x = 1 and x = 3 both give 8.

A parabola can meet the x-axis twice, once at its vertex, or never. The curve is there in all three cases.

To draw it, mark the vertex, the y-axis point with its partner, and the crossings. Join them with a smooth curve, not with straight pieces.

Here is a use. With 20 m of fence, a rectangle with width x has the area x(10 − x). The vertex (5, 25) gives the largest area: 25 m².
