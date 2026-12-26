---
id: conic-sections-hyperbolas
title: 'Conic Sections: Hyperbolas'
domain: mathematics
course: algebra-2
prerequisites:
- id: conic-sections-ellipses
  type: hard
- id: rational-functions-and-asymptotes
  type: soft
builds-toward:
- conic-sections-overview
tags:
- conics
- hyperbolas
- foci
- asymptotes
- transverse-axis
stage: abstract-reasoning
status: validated
---
# Conic Sections: Hyperbolas

## Core Idea
Take two fixed points, called the foci. A hyperbola is made of all points whose distances to the foci differ by the same number. It has two separate branches.

The curve x²/9 − y²/16 = 1 opens left and right, because the part with x² is positive. Its vertices, where the branches turn, are 3 from the center. Draw a box that goes 3 across and 4 up from the center. Its diagonals are the asymptotes, lines that the branches come closer and closer to. The foci lie farther out than the vertices, at distance c, where c² = a² + b².

## How It's Best Learned
1. Look for the positive part. It tells you the direction and gives a².
2. Mark the vertices, a away from the center.
3. Draw the box. It reaches a in this direction and b in the other.
4. Draw the two diagonals through the corners.
5. Work out one more point, and then draw both branches.
6. Find the foci with c² = a² + b². Here 9 + 16 = 25, so c = 5.
7. Draw the ellipse x²/25 + y²/9 = 1 beside it. An ellipse uses a sum, with its foci inside. A hyperbola uses a difference, with its foci farther out.

If you are stuck, put 0 for x and then 0 for y. Only one of the two gives real points.

## Common Misconceptions
- “a is the larger number.” The number a² stands under the positive part.
- “c² = a² − b².” That is the ellipse. Here you add.
- “For y²/4 − x²/25 = 1, the slope is 5/2.” Slope is up over across, so it is 2/5.
- “The branches touch the asymptotes in the end.” The gap gets smaller and smaller, but it stays.
- “It is one curve.” It has two branches with a gap between them.

## Questions

```yaml
- question: "How far are the foci of x²/16 − y²/9 = 1 from the center?"
  type: multiple-choice
  options:
    - "√7"
    - "3"
    - "4"
    - "5"
  answer: 3
  explanation: "Here c² = 16 + 9 = 25, so c = 5. The number √7 comes from subtracting, as in an ellipse. The number 4 is the distance to the vertices."

- question: "What is a in the hyperbola (y − 3)²/4 − (x + 1)²/25 = 1?"
  type: multiple-choice
  options:
    - "5"
    - "4"
    - "2"
    - "25"
  answer: 2
  explanation: "The number a² stands under the positive part, so a² = 4 and a = 2. That 25 is larger does not matter here, though it would in an ellipse."

- question: "In a hyperbola the foci are farther from the center than the vertices."
  type: true-false
  answer: true
  explanation: "Since c² = a² + b², c is more than a."

- question: "The asymptotes of a hyperbola go through its vertices."
  type: true-false
  answer: false
  explanation: "They are the diagonals of the box and go through the center. The vertices lie in the middle of two sides of the box."

- question: "Why does a hyperbola have two branches?"
  type: short-answer
  answer: "The distances to the foci F and G differ by 2a. A point can be nearer to F by 2a, or nearer to G by 2a. These are two sets of points, one around each focus."
  explanation: "An ellipse has a fixed sum instead, and that keeps all its points on one closed curve."
```

## Explainer

Take two fixed points, the **foci**. For an ellipse, the two distances to them have a fixed sum. For a **hyperbola**, they have a fixed difference.

A point can be nearer to one focus or nearer to the other. So there are two **branches**, one around each focus. Each focus lies inside the bend of its branch.

Two equations show the two directions. The curve x²/a² − y²/b² = 1 opens left and right. The curve y²/a² − x²/b² = 1 opens up and down. The number a always belongs to the positive part, whether it is large or small.

The **vertices** are the turning points, a away from the center. The foci are farther out, at distance c, where c² = a² + b².

Now draw a box. Go a from the center in the direction the curve opens, and b the other way. The diagonals of the box are the **asymptotes**. An asymptote is a line that a curve comes closer and closer to.

**One example from start to end.** Read x²/9 − y²/16 = 1.

Here a = 3 and b = 4. The vertices are (3, 0) and (−3, 0). The asymptotes have the slopes 4/3 and −4/3. Then c² = 25, so c = 5.

Check with the point (5, 16/3). In the equation, 25/9 − 16/9 = 1, so it fits. Its distances to (5, 0) and (−5, 0) are 16/3 and 34/3. They differ by 6, which is 2a.

Why does the curve never meet the diagonals? On them, the left side of the equation is 0. On the curve, it is 1.

Hyperbolas have a use in finding places. Suppose a sound or signal reaches two places at different times. That fixed difference puts its source on one branch of a hyperbola. You know the branch, not yet the exact place.
