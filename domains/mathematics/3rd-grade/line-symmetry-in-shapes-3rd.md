---
id: line-symmetry-in-shapes-3rd
title: Line Symmetry in Shapes
domain: mathematics
course: 3rd-grade
prerequisites:
- id: line-symmetry-3rd
  type: hard
tags:
- symmetry
- shapes
- lines
stage: concrete-operations
status: validated
---

# Line Symmetry in Shapes

## Core Idea
A shape has a line of symmetry if you can fold it on that line and both halves lie right on each other. Some shapes have no such line, and some have one or more. A rectangle has 2, a square 4 and a triangle with three equal sides 3. In a circle every line through the middle works, so you never come to an end.

## How It's Best Learned
1. Draw a shape on thin paper and cut it out sitting down, with blunt scissors. Put them away after.
2. Guess: how many folds will work?
3. Fold. Do all edges and corners meet? If yes, draw the fold with a pencil.
4. Open it, turn it and try the next fold: up and down, across, from corner to corner.

Go in this order: a triangle with three different sides, one with two equal sides, a rectangle, a triangle with three equal sides, a square.

Write the sides on each shape and how many lines you found. What do you notice?

Last comes a circle. Can you find a fold through the middle that does not work?

Stuck? Lay the folded shape on dark paper. You see what sticks out.

## Common Misconceptions
- A shape with more sides has more lines of symmetry. (A rectangle that is not a square has 4 sides and 2 lines of symmetry, while a triangle with three equal sides has 3 lines.)
- If a shape has one line of symmetry, it must have a second one crossing it. (A triangle with just two equal sides has only one.)
- A circle has a set number of lines of symmetry, such as 4 or 8. (Every line through the center of a circle is a line of symmetry, so there are infinitely many.)

## Questions

```yaml
- question: "You fold a rectangle, 3 inches by 7, from corner to corner. The halves do not meet. Why?"
  type: multiple-choice
  options:
    - "The fold was not made carefully enough; it always works"
    - "A short side comes to lie on a long side"
    - "A rectangle has no line of symmetry at all"
    - "The two halves do not have the same size"
  answer: 1
  explanation: "Both halves are the same size, but 3 inches and 7 inches cannot cover each other. In a square all sides are equal, so there it works."

- question: "A shape has 4 equal sides and 4 right angles. How many lines of symmetry does it have?"
  type: multiple-choice
  options:
    - "1"
    - "2"
    - "4"
    - "0"
  answer: 2
  explanation: "This shape is a square. A square has 4 lines of symmetry: the horizontal midline, the vertical midline, and both diagonals. All four folds produce matching halves because all sides are equal and all angles are right angles. A non-square rectangle only has 2 lines of symmetry (horizontal and vertical) because its unequal side lengths prevent the diagonal folds from working."

- question: "A square has more lines of symmetry than a non-square rectangle because a square has more equal sides."
  type: true-false
  answer: true
  explanation: "Both shapes have 4 right angles and 2 pairs of parallel sides. The square's extra attribute — all 4 sides equal in length — is precisely what enables the diagonal folds to produce matching halves. A rectangle's longer sides prevent corner-to-corner folds from working. The number of lines of symmetry directly reflects how equal and regular a shape is."

- question: "A circle has exactly 8 lines of symmetry — one for each compass direction."
  type: true-false
  answer: false
  explanation: "A circle has infinitely many lines of symmetry, not 8. Any diameter — a straight line passing through the center — divides the circle into two identical halves. Because there are infinitely many possible diameters, there are infinitely many lines of symmetry. The circle is the most symmetrical shape in 2D geometry precisely because every point on it is the same distance from the center, making every fold through the center valid."

- question: "Why does a square have more lines of symmetry than a non-square rectangle, even though both shapes have 4 right angles and 2 pairs of parallel sides?"
  type: short-answer
  answer: "A square has all 4 sides equal in length, which allows both the diagonal folds to work — folding corner-to-corner produces two identical right triangles. A non-square rectangle has unequal length and width, so a diagonal fold lands a short side on a long side, and the halves don't match. The equal sides give the square 2 extra lines of symmetry (the diagonals) that the rectangle lacks."
  explanation: "This is the key insight: lines of symmetry depend not just on angle properties but also on side-length equality. Two shapes can share the same angle attributes (4 right angles) and still differ in symmetry because their side lengths differ. This illustrates why attribute-based classification captures more than just angle counting — side lengths and symmetry are independent attributes that each add information about a shape's structure."
```

## Explainer

Fold a paper shape. If both halves lie right on each other, the fold is a line of symmetry. How many such lines can a shape have? Look at its sides.

A triangle with three different sides, 3, 4 and 5, has none, because no side can lie on another. A triangle with two equal sides, 5, 5 and 8, has one: one fold brings them together.

A rectangle, 3 by 7, has two. Fold it up and down, or across. From corner to corner does not work: both halves are the same size, but corners stick out. A square has those two folds and both folds from corner to corner, so four. A triangle with three equal sides has three.

Do more sides mean more lines? No. The rectangle has four sides and only two lines. Only if all sides and all corners are equal are there as many lines as sides: five sides, five lines.

A kite has one, which runs between the equal sides. A leaning shape with two long and two short sides has none. If all four sides are equal, it has two, from corner to corner.

In a circle each fold through the middle works. However many you draw, there is always one more.
