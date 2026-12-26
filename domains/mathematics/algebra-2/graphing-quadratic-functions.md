---
id: graphing-quadratic-functions
title: 'Graphing Quadratic Functions: Vertex and Intercepts'
domain: mathematics
course: algebra-2
prerequisites:
- id: solving-quadratic-equations-completing-the-square
  type: hard
- id: quadratic-formula-review
  type: hard
- id: vertex-form
  type: soft
builds-toward:
- quadratic-inequalities
- conic-sections-parabolas
tags:
- quadratics
- graphing
- vertex-form
- parabolas
stage: abstract-reasoning
status: validated
---
# Graphing Quadratic Functions: Vertex and Intercepts

## Core Idea
The graph of y = ax² + bx + c, with a not 0, is a parabola. It is a smooth curve with one turning point, the vertex. The vertex lies at x = −b/(2a). Put this x into the rule to find its height.

If a is above 0, the curve opens up. If a is below 0, it opens down. Both sides are mirror images, so each point gives you a second one. The curve crosses the y-axis at c. It meets the x-axis at the real solutions of ax² + bx + c = 0, if there are any.

## How It's Best Learned
1. Look at a. Does the curve open up or down?
2. Find the vertex. First x = −b/(2a), then y. For y = x² − 4x + 1 it is (2, −3).
3. Mark the point on the y-axis, (0, 1), and its mirror point, (4, 1).
4. Add one more point on each side: (1, −2) and (3, −2).
5. Draw a smooth curve with no corners and no ruler.
6. Solve the equation for the zeros. They are 2 ± √3, about 0.3 and 3.7. Do they fit your drawing?

If you are stuck, make a table with the x of the vertex in the middle.

## Common Misconceptions
- “y = (x + 5)² − 3 has its vertex at 5.” The square is 0 at −5, so the vertex is (−5, −3).
- “The vertex is where the curve meets the y-axis.” That happens only if b = 0.
- “x = −b/(2a) is the highest value.” It tells where. Put it into the rule to get the height.
- “Every parabola has two zeros.” The graph of y = x² + 1 has none.
- “The larger a, the wider the curve.” The curve 5x² climbs faster than 0.2x², so it is narrower.

## Questions

```yaml
- question: "What is the vertex of y = (x + 5)² − 3?"
  type: multiple-choice
  options:
    - "(−3, −5)"
    - "(−5, −3)"
    - "(5, 3)"
    - "(−5, 3)"
  answer: 1
  explanation: "The square is 0 at x = −5, and then y = −3."

- question: "For a quadratic function, b² − 4ac is −4. What does the graph do?"
  type: multiple-choice
  options:
    - "It opens down"
    - "It crosses the x-axis twice"
    - "It never meets the x-axis"
    - "It touches the x-axis at one point"
  answer: 2
  explanation: "There is no real solution, so there is no point on the axis. A curve that opens up lies above it, and one that opens down lies below. The direction depends on a."

- question: "The upright line through the vertex cuts the parabola into two mirror images."
  type: true-false
  answer: true
  explanation: "The same step to the left and to the right of the vertex gives the same height."

- question: "A parabola that opens up always crosses the x-axis twice."
  type: true-false
  answer: false
  explanation: "The graph of y = x² + 1 opens up from the height 1 and never reaches 0."

- question: "Name five points of y = x² − 6x + 5 that are enough for a good sketch."
  type: short-answer
  answer: "The vertex is at x = 3, so it is (3, −4). The y-axis is met at (0, 5), and its mirror point is (6, 5). The zeros give (1, 0) and (5, 0)."
  explanation: "The mirror line is x = 3. Both 0 and 6 are 3 away from it, and 1 and 5 are 2 away. At x = 6, you get 36 − 36 + 5 = 5."
```

## Explainer

Make a table for y = x² − 4x + 3. For x = 0, 1, 2, 3, 4 you get 3, 0, −1, 0, 3.

The heights come back in reverse order. So there is a mirror line, here x = 2. On it lies the turning point (2, −1). This point is the **vertex**, and the curve is a **parabola**.

A rule tells you where the vertex is: x = −b/(2a). Here a = 1 and b = −4, so x = 4/2 = 2. The rule works even when the curve has no zeros.

The number a also gives the direction. Above 0, the curve opens up. Below 0, it opens down. With a = 5 the curve is narrow, and with a = 0.2 it is wide.

Here is a plan for a sketch: the direction, the vertex, the point on the y-axis with its mirror point, and then the zeros. A **zero** is an x where the height is 0.

**One example from start to end.** Sketch y = −x² + 2x + 8.

Since a = −1, it opens down.

At the vertex, x = −2/(−2) = 1. Then y = −1 + 2 + 8 = 9. So the vertex is (1, 9).

The y-axis is met at 8. The mirror point of (0, 8) is (2, 8).

For the zeros, solve x² − 2x − 8 = 0. You get 4 and −2.

Check them: −16 + 8 + 8 = 0 and −4 − 4 + 8 = 0. Both are 3 away from x = 1, as mirror points should be.

How many zeros can you expect? A curve that opens up has none if its vertex is above the axis. It has one if the vertex is on the axis, and two if it is below. For a curve that opens down, it is the other way around.

Draw the curve round, never with a ruler.
