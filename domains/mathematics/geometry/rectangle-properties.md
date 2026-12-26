---
id: rectangle-properties
title: Rectangle Properties
domain: mathematics
course: geometry
prerequisites:
  - id: parallelogram-properties
    type: hard
builds-toward:
  - coordinate-geometry-proofs
tags: [quadrilaterals, rectangles, properties, diagonals]
stage: abstract-reasoning
status: validated
---

# Rectangle Properties

## Core Idea
A rectangle is a four-sided shape with four right angles, and it is always a parallelogram. Its diagonals are equally long and cut each other in half. A parallelogram with one right angle, or with equal diagonals, is a rectangle. A square is a rectangle with four equal sides.

## How It's Best Learned
1. Draw a rectangle of 6 cm by 8 cm and measure both diagonals. Each is 10 cm.
2. Check it with a² + b² = c²: 6² + 8² = 100 = 10².
3. Draw two equal lines that halve each other and join the ends. You get a rectangle, at any crossing angle.
4. Draw two equal lines that do not halve each other. The ends can make a trapezoid.
5. So test a real frame in two steps. First check that opposite sides are equal. Then check that the diagonals are equal.

If you are stuck, ask first whether the shape is a parallelogram. Only then use the diagonals or one corner.

## Common Misconceptions
- “A square is not a rectangle.” It has four right angles, so it is one.
- “The diagonals of a rectangle make right angles.” Only in a square.
- “Equal diagonals, so it is a rectangle.” Some trapezoids have them too. The diagonals must also halve each other.
- “One right angle is enough.” It is enough only for a parallelogram.

## Questions

```yaml
- question: "A parallelogram has equal diagonals. What is it for sure?"
  type: multiple-choice
  options:
    - "a square"
    - "a rectangle"
    - "a rhombus"
    - "nothing special"
  answer: 1
  explanation: "Equal diagonals make a parallelogram a rectangle. It could be a square, but nothing says that its sides are equal."

- question: "What is true of the diagonals in every rectangle?"
  type: multiple-choice
  options:
    - "They meet at right angles."
    - "They halve the corner angles."
    - "They are equal and halve each other."
    - "They are as long as the longer side."
  answer: 2
  explanation: "Right angles between the diagonals and halved corners belong to squares. A diagonal is longer than each side."

- question: "Every square is a rectangle."
  type: true-false
  answer: true
  explanation: "A rectangle needs four right angles, and a square has them. Its equal sides are an extra."

- question: "The diagonals of every rectangle are perpendicular: they meet at right angles."
  type: true-false
  answer: false
  explanation: "This happens only in a square. Draw a rectangle of 3 cm by 10 cm and look at the crossing."

- question: "A parallelogram has one angle of 90°. Why are all four angles 90°?"
  type: short-answer
  answer: "The opposite angle is equal, so it is 90°. The two neighbors add up to 180° with it, so they are 180 − 90 = 90 degrees."
  explanation: "One corner is enough, but only when you know that the shape is a parallelogram."
```

## Explainer

How can a carpenter test a frame without a protractor? First check the sides, then measure the two diagonals, the lines from corner to opposite corner.

A rectangle is a four-sided shape with four right angles. It is a parallelogram, so its opposite sides are equal and its diagonals cut each other in half. It has one more property: the diagonals are equally long.

Here is why, line by line. Call the rectangle ABCD.

AB = DC, because they are opposite sides.
BC = CB, because it is the same side.
The angles at B and C are both 90°, and each lies between these sides.
So the triangles ABC and DCB are congruent by SAS.
AC and DB are matching sides, so they are equal.

Now turn it around. Suppose a parallelogram has equal diagonals. Then AB = DC, BC = CB and AC = DB. So ABC and DCB are congruent by SSS. The angles at B and C are equal. As neighbors they add up to 180°, so each is 90°. It is a rectangle.

These are two sentences with two proofs. One is the other turned around, called its converse.

Here is an example. A frame has sides of 60, 80, 60 and 80 cm. Opposite sides are equal, so it is a parallelogram. A true rectangle would have this diagonal:

60² + 80² = 3600 + 6400 = 10,000
10,000 = 100², so the diagonal is 100 cm.

But one diagonal measures 98 cm and the other 102 cm. They differ, so the frame is pushed out of shape.

Be careful: equal diagonals alone are not enough. Draw a trapezoid with equal slanted sides. Its diagonals match, but its corners are not right angles.

And a square? It has four right angles, so it belongs to the rectangles.
