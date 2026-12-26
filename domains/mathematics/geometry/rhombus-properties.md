---
id: rhombus-properties
title: Rhombus Properties
domain: mathematics
course: geometry
prerequisites:
  - id: parallelogram-properties
    type: hard
builds-toward:
  - coordinate-geometry-proofs
tags: [quadrilaterals, rhombus, properties, diagonals]
stage: abstract-reasoning
status: validated
---

# Rhombus Properties

## Core Idea
A rhombus is a four-sided shape with four equal sides, and it is always a parallelogram. Its diagonals, the lines from corner to opposite corner, cut each other in half at right angles. Each diagonal also halves the angles at its ends. The area is half of the two diagonals multiplied. A square is a rhombus with right angles.

## How It's Best Learned
1. Fold a sheet twice, so that the folds make a right angle. Cut off the folded corner with one straight cut and open it. It is a rhombus.
2. Fold it along each diagonal. The halves cover each other.
3. Measure the half diagonals and a side. With halves of 3 cm and 4 cm the side is 5 cm, by a² + b² = c².
4. Work out the area: diagonals of 6 and 8 give 6 · 8 / 2 = 24.
5. Test sentences both ways. A rhombus has diagonals at right angles. Does every shape with such diagonals have equal sides? Draw a kite.

If you are stuck, draw both diagonals and look at one of the four right triangles.

## Common Misconceptions
- “A rhombus has no right angles.” A square is a rhombus too.
- “Diagonals at right angles, so it is a rhombus.” A kite has them as well. The rule holds for parallelograms.
- “The diagonals of a rhombus are equal.” Only in a square. Equal diagonals belong to rectangles.
- “The area is 6 · 8 = 48.” The rhombus fills half of the rectangle around it: 24.
- “The side is the hypotenuse of 6 and 8.” Use the halves, 3 and 4.

## Questions

```yaml
- question: "The diagonals of a parallelogram cut each other in half. Someone says: “So it is a rhombus.” What is wrong?"
  type: multiple-choice
  options:
    - "Nothing, that makes a rhombus."
    - "Every parallelogram has such diagonals."
    - "Only rectangles have such diagonals."
    - "Such diagonals are always equal."
  answer: 1
  explanation: "The halving comes with every parallelogram. Right angles between the diagonals would make it a rhombus."

- question: "The diagonals of a rhombus are 6 cm and 8 cm. What is its area?"
  type: multiple-choice
  options:
    - "48 square cm"
    - "14 square cm"
    - "24 square cm"
    - "28 square cm"
  answer: 2
  explanation: "Half of 6 · 8 is 24. You can also count four right triangles with legs 3 and 4, each of 6 square cm."

- question: "A rhombus can never have right angles."
  type: true-false
  answer: false
  explanation: "A square has four equal sides, so it is a rhombus, and it has right angles."

- question: "Every four-sided shape with diagonals at right angles is a rhombus."
  type: true-false
  answer: false
  explanation: "A kite with sides 3, 3, 5 and 5 has such diagonals too. The sentence holds for parallelograms."

- question: "Why do the diagonals of a rhombus ABCD meet at right angles?"
  type: short-answer
  answer: "Let them meet at E. AB = AD, BE = DE and AE is shared, so ABE and ADE are congruent by SSS. The angles at E are equal and make a straight line, so each is 90°."
  explanation: "Equal sides were needed for AB = AD. In other parallelograms this step fails."
```

## Explainer

Take four equal sticks and join them at their ends. You can push this frame into many shapes, but every one of them is a rhombus.

A rhombus has four equal sides. It is a parallelogram, so its opposite angles are equal and its diagonals cut each other in half. A diagonal is a line from a corner to the opposite corner.

There is more: the diagonals meet at right angles. Here is why, line by line. Call the rhombus ABCD, and let the diagonals meet at E.

AB = AD, because all sides are equal.
BE = DE, because the diagonals of a parallelogram halve each other.
AE = AE, the same segment.
So the triangles ABE and ADE are congruent by SSS.
The two angles at E match, so they are equal.
B, E and D lie on one line, so the two angles make 180°.
So each of them is 90°.

The same triangles show that the diagonal AC halves the angle at A.

Here is an example. The diagonals of a rhombus are 10 and 24. How long is a side, and what is the area?

The halves are 5 and 12.
5² + 12² = 25 + 144 = 169 = 13², so each side is 13.
The area is 10 · 24 / 2 = 120.
Check it with the four small triangles. Each has an area of 5 · 12 / 2 = 30, and 4 · 30 = 120.

Watch the direction of a sentence. A rhombus always has diagonals at right angles. The other way round, right angles force a rhombus only in a parallelogram. A kite has them too, and it need not have four equal sides.

One member of the family is special. A square is a rhombus and a rectangle at the same time.
