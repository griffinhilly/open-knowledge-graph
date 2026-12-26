---
id: parallelogram-properties
title: Parallelogram Properties
domain: mathematics
course: geometry
prerequisites:
- id: parallel-lines-and-transversals
  type: hard
- id: triangle-congruence-sas
  type: hard
- id: alternate-interior-angles
  type: hard
- id: cpctc
  type: soft
builds-toward:
- rectangle-properties
- rhombus-properties
- coordinate-geometry-proofs
tags:
- quadrilaterals
- parallelograms
- properties
- proof
stage: abstract-reasoning
status: validated
---
# Parallelogram Properties

## Core Idea
A parallelogram is a four-sided figure with both pairs of opposite sides parallel. It follows that opposite sides are equal and opposite angles are equal. Neighboring angles make 180° together, and the diagonals cut each other in half. Some of these facts also work backward: they show that a figure is a parallelogram.

## How It's Best Learned
1. Draw two pairs of parallel lines with both edges of a ruler. The figure in the middle is a parallelogram.
2. Measure its sides and angles. Write down what is equal.
3. Draw both diagonals and measure the four pieces. You find two equal pairs.
4. A slanted parallelogram has no fold line in general. Turn it half a turn instead, and it covers itself.
5. With x, ask first: opposite (equal) or next to each other (180°)? For A = 2x and B = x + 30°, you get x = 50 and A = 100°.
6. To show that a figure is a parallelogram, check one full test.

If you are stuck, draw one diagonal and look at the two triangles.

## Common Misconceptions
- “The diagonals are equal.” Only in rectangles. In every parallelogram they halve each other.
- “Angles next to each other are equal.” They make 180°.
- “One pair is parallel and the other pair equal, so it is one.” It can be an isosceles trapezoid.
- “AB = 5x and BC = 2x, so the way around is 7x.” Each side is there twice: 14x.
- “The diagonal halves the angle.” Only in a rhombus, which has four equal sides.

## Questions

```yaml
- question: "In a parallelogram ABCD, angle A = 2x and angle B = x + 30°. How large is A?"
  type: multiple-choice
  options:
    - "60 degrees"
    - "50 degrees"
    - "80 degrees"
    - "100 degrees"
  answer: 3
  explanation: "Neighbors make 180°, so 3x + 30 = 180 and x = 50. The number 60 comes from setting the two equal, 50 is x, and 80 is angle B."

- question: "The sides of a four-sided figure do not cross. Which fact alone shows that it is a parallelogram?"
  type: multiple-choice
  options:
    - "Its two diagonals are equally long."
    - "Its diagonals cut each other in half."
    - "One pair of its sides is parallel."
    - "One pair of its angles is equal."
  answer: 1
  explanation: "An isosceles trapezoid has equal diagonals and one parallel pair. A kite has one pair of equal angles."

- question: "The diagonals of every parallelogram are equally long."
  type: true-false
  answer: false
  explanation: "Only those of a rectangle are. In general they only halve each other."

- question: "If one angle of a parallelogram is 90°, all four are."
  type: true-false
  answer: true
  explanation: "The next one is 180 − 90 = 90°, and opposite angles are equal."

- question: "Why are opposite sides of a parallelogram equally long? Draw a diagonal."
  type: short-answer
  answer: "The diagonal AC crosses the parallel sides. So there are two pairs of equal alternate interior angles. The triangles ABC and CDA share AC, so they are congruent by ASA. So AB = CD and BC = DA."
  explanation: "The shared side lies between the two angles."
```

## Explainer

A folding table has two crossed legs, joined at their middles. The top stays level with the floor, however high you set it. Why?

A **parallelogram** is a four-sided figure with both pairs of opposite sides parallel. That is all the word says. Everything else must be shown.

Here is the proof for the sides.

- Draw the diagonal AC in parallelogram ABCD.
- AB ∥ DC, so angle BAC = angle DCA. They are alternate interior angles.
- BC ∥ AD, so angle BCA = angle DAC, for the same reason.
- AC belongs to both triangles.
- So ABC and CDA are congruent by ASA (same shape and size).
- So AB = CD and BC = DA, and angle B = angle D.

Now draw both diagonals, crossing at M. The triangles ABM and CDM are congruent by ASA. So AM = CM and BM = DM: the diagonals halve each other. Neighboring angles are same-side interior angles, so they make 180°.

**Worked example.** Angle A is 2x and angle B is x + 30°.

- Neighbors make 180° together.
- So 3x + 30 = 180.
- Then x = 50.
- So A is 100° and B is 80°.
- Then C is 100° and D is 80°. Check: 100 + 80 + 100 + 80 = 360.

You can also go back, from facts to the name. Each of these is a test for a parallelogram:

- both pairs of opposite sides are equal
- both pairs of opposite angles are equal
- the diagonals halve each other
- one pair of sides is both parallel and equal

Each test needs its own proof. Some facts are not enough. One pair parallel and the other pair equal can be another figure. So can equal diagonals.

Now the table. Its legs are diagonals that halve each other. So the four ends make a parallelogram, and the top is parallel to the floor.
