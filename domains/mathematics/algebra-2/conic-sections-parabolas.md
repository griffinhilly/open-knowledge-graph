---
id: conic-sections-parabolas
title: 'Conic Sections: Parabolas'
domain: mathematics
course: algebra-2
prerequisites:
- id: graphing-quadratic-functions
  type: hard
- id: solving-quadratic-equations-completing-the-square
  type: hard
- id: coordinate-geometry-proofs
  type: soft
builds-toward:
- conic-sections-ellipses
- conic-sections-overview
tags:
- conics
- parabolas
- focus
- directrix
stage: abstract-reasoning
status: validated
---
# Conic Sections: Parabolas

## Core Idea
Take a fixed point, the focus, and a fixed line, the directrix. A parabola is made of all points that are equally far from both. Its turning point, the vertex, lies in the middle between them.

With the vertex at (0, 0), the curve x² = 4p · y opens up if p is above 0. It opens down if p is below 0, and the focus is (0, p). The curve y² = 4p · x opens to the right or to the left. The graph of every y = ax² + bx + c, where a is not 0, is such a curve.

## How It's Best Learned
1. Fold a parabola. Bring the lower edge of a sheet through a marked point, many times.
2. Measure from one point of the curve to the marked point and to the edge.
3. Read x² = 8y. Here 4p = 8, so p = 2. The focus is (0, 2), and the directrix is y = −2. Test (4, 2): both distances are 4.
4. Look at which letter is squared. With x² the curve opens up or down. With y² it opens left or right.
5. Look at the sign of p for the direction.
6. Move the vertex, as in (x − 3)² = 4(y − 1).
7. Write y = 2x² as x² = y/2. Then p = 1/8.

If you are stuck, draw the vertex, focus and directrix before you write anything.

## Common Misconceptions
- “x² = 8y has its focus at (0, 8).” The 8 is 4p, so p = 2 and the focus is (0, 2).
- “Focus and directrix lie on the same side.” The vertex is halfway between them.
- “y² = −8x opens down.” Here y is squared, so it goes left or right. The minus means left.
- “The focus is the turning point.” The turning point is the vertex. The focus lies inside the bend.
- “Only y = ax² + bx + c gives a parabola.” The curve x = y² is one too.

## Questions

```yaml
- question: "Which way does (y − 2)² = −8(x + 1) open?"
  type: multiple-choice
  options:
    - "up"
    - "down"
    - "left"
    - "right"
  answer: 2
  explanation: "The y-part is squared, so the curve opens left or right. The number −8 is below 0, so it opens left."

- question: "A parabola has the focus (0, 3) and the directrix y = −3. A point P on it is 7 from the focus. How far is P from the directrix?"
  type: multiple-choice
  options:
    - "3"
    - "4"
    - "10"
    - "7"
  answer: 3
  explanation: "Every point of a parabola is equally far from the focus and the directrix."

- question: "The curve y² = 4x is not the graph of a function of x."
  type: true-false
  answer: true
  explanation: "At x = 4, both y = 4 and y = −4 fit. A function gives only one y for each x."

- question: "The vertex and the focus of a parabola are the same point."
  type: true-false
  answer: false
  explanation: "The vertex lies on the curve, halfway between the focus and the directrix. The focus lies inside the bend."

- question: "What is special about signals that reach a dish antenna along its axis? Where must the receiver be?"
  type: short-answer
  answer: "A dish is shaped like a parabola turned around its axis. All signals that arrive along the axis are sent to one point, the focus. The receiver sits there."
  explanation: "A car’s headlight works the other way. Light from the focus leaves as a straight beam."
```

## Explainer

Mark a point F near the lower edge of a sheet of paper. Fold the paper so that the edge runs through F. Do this many times.

Each crease holds points that are just as far from F as from one place on the edge. Together the folds surround a curve.

That curve is a **parabola**: all points equally far from a point and a line. The point is the **focus**. The line is the **directrix**.

The **vertex**, the turning point, lies halfway between them. The number p is the way from the vertex to the focus. It has a sign: up or right is plus, down or left is minus.

With the vertex at (0, 0), a curve that opens up or down is x² = 4p · y. One that opens left or right is y² = 4p · x.

**One example from start to end.** The focus is (0, 2) and the directrix is y = −2.

The vertex is (0, 0) and p = 2. So the equation is x² = 8y. At x = 4 you get 16 = 8y, so y = 2.

Check the point (4, 2). It is 4 from the focus. It is 2 + 2 = 4 above the line.

Try x = 8 too. Then y = 8. The distance to the focus is √(64 + 36) = 10, and to the line it is 8 + 2 = 10.

You may know the rule y = ax². It is the same curve, written x² = y/a, so p = 1/(4a). For y = x², the focus is (0, 1/4).

For another vertex (h, k), write x − h in place of x and y − k in place of y. Take y = 2(x − 3)² + 1. It is (x − 3)² = (y − 1)/2, so the vertex is (3, 1) and p = 1/8.

Dish antennas and headlights use this shape, because of the focus.
