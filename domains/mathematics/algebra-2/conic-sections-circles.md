---
id: conic-sections-circles
title: 'Conic Sections: Circles'
domain: mathematics
course: algebra-2
prerequisites:
- id: circle-basics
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
- circles
- center
- radius
- standard-form
stage: abstract-reasoning
status: validated
---
# Conic Sections: Circles

## Core Idea
A circle is made of all points that have the same distance from one center, (h, k). That distance is the radius, r. The distance formula, squared, gives the equation (x − h)² + (y − k)² = r².

The numbers in the parentheses have the opposite sign of the center. So x + 5 means that the center has x = −5. The right side is the radius squared, so take its root. A long form such as x² + y² − 6x + 4y = 3 turns into this form when you complete two squares.

## How It's Best Learned
1. Draw the circle around (0, 0) with radius 5. Check that (3, 4), (−4, 3) and (0, 5) fit x² + y² = 25.
2. Move the center to (2, −1). The equation becomes (x − 2)² + (y + 1)² = 25.
3. Read equations backward. For which x and y are the squares 0? That point is the center.
4. Test points. A sum of squares below r² is inside, and above r² is outside.
5. For a long form, put the x-terms together and the y-terms together. Complete both squares, and add both numbers on the right too.

If you are stuck, draw the right triangle from the center to the point.

## Common Misconceptions
- “(x − 3)² + (y + 2)² = 16 has the center (3, 2).” The center is (3, −2), because both squares are 0 there.
- “That circle has the radius 16.” The number 16 is r², so r = 4.
- “I add 9 on the left and go on.” Add 9 on the right side as well.
- “Every equation with x² and y² is a circle.” The curve x² + 4y² = 16 is not one. And x² + y² = −4 has no point at all.

## Questions

```yaml
- question: "What are the center and the radius of (x − 4)² + (y + 3)² = 25?"
  type: multiple-choice
  options:
    - "(4, 3) and 5"
    - "(−4, 3) and 5"
    - "(4, −3) and 5"
    - "(4, −3) and 25"
  answer: 2
  explanation: "Both squares are 0 at (4, −3). The right side is r² = 25, so r = 5. The number 25 is the square of the radius."

- question: "Which equation describes all points 6 units from (−2, 5)?"
  type: multiple-choice
  options:
    - "(x + 2)² + (y − 5)² = 6"
    - "(x + 2)² + (y − 5)² = 36"
    - "(x − 2)² + (y + 5)² = 36"
    - "(x − 2)² + (y + 5)² = 6"
  answer: 1
  explanation: "At (−2, 5) both squares are 0, and 6² = 36. The other equations turn the signs or forget to square the 6."

- question: "The circle (x − 3)² + (y + 2)² = 16 has center (3, 2) and radius 16."
  type: true-false
  answer: false
  explanation: "There are two slips. The center is (3, −2), and the radius is √16 = 4."

- question: "The equation of a circle is the Pythagorean theorem for the distance from the center."
  type: true-false
  answer: true
  explanation: "The lengths x − h and y − k are the short sides, and r is the longest: (x − h)² + (y − k)² = r²."

- question: "Why is the center of (x + 5)² + (y − 2)² = 36 at x = −5 and not at 5?"
  type: short-answer
  answer: "The equation measures x − h, the way from the center. The term x + 5 is x − (−5), so h = −5. At the center both squares are 0."
  explanation: "Test it: at x = −5 the first square is 0, but at x = 5 it is 100."
```

## Explainer

Take the point (3, 4). How far is it from (0, 0)? Go 3 across and 4 up, and you have a right triangle. The distance is √(9 + 16) = 5.

The points (4, 3), (−3, 4) and (0, 5) are also 5 away. All of them fit one equation:

x² + y² = 25

That is the equation of the circle with radius 5 around (0, 0). A **circle** is all points at one distance from its **center**. That distance is the **radius**.

For another center (h, k), measure from there:

(x − h)² + (y − k)² = r²

**Reading an equation.** Ask where both squares are 0. In (x − 3)² + (y + 2)² = 16, that happens at (3, −2). So this point is the center. The right side is r², so the radius is 4.

**Testing a point.** Put it into the left side. A sum below r² means the point is inside. A sum above r² means it is outside.

**One example from start to end.** Find the center and radius of x² + y² − 6x + 4y − 3 = 0.

Put the x-terms together and the y-terms together, and move the 3:

x² − 6x + y² + 4y = 3

Now complete both squares. Add 9 and 4 on both sides:

(x − 3)² + (y + 2)² = 16

The center is (3, −2), and the radius is 4. Check with the point (7, −2), which is 4 to the right of the center. In the first equation it gives 49 + 4 − 42 − 8 − 3 = 0, so it fits.

Not every such equation is a circle. If the right side becomes 0, you get one point. If it is below 0, you get nothing.

You also see a circle when you cut a cone level. That is why it belongs to the **conic sections**, the curves cut from a cone.
