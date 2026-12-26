---
id: right-triangle-trigonometry-intro
title: Right Triangle Trigonometry Introduction
domain: mathematics
course: geometry
prerequisites:
- id: similar-triangles-aa
  type: hard
- id: pythagorean-theorem
  type: hard
- id: proportions-in-similar-triangles
  type: soft
- id: similar-right-triangles-geometric-mean
  type: soft
builds-toward:
- sine-cosine-tangent-ratios
tags:
- trigonometry
- right-triangles
- ratios
- introduction
stage: abstract-reasoning
status: validated
---
# Right Triangle Trigonometry Introduction

## Core Idea
In a right triangle, one acute angle fixes the shape, and the size does not matter. So the ratio of any two sides depends only on this angle. Seen from the angle, the side across is the opposite side. The side that joins it to the right angle is the adjacent side, and the longest side is the hypotenuse. Three ratios have names: sine, cosine and tangent.

## How It's Best Learned
1. Draw a right triangle. Mark the right angle and one acute angle A.
2. Write the names. The hypotenuse is across from the right angle, the opposite side across from A. The third is adjacent.
3. Now look from the other acute angle. Opposite and adjacent change places.
4. Draw a second triangle with the same angle, twice as large. Divide opposite by hypotenuse in both. You get the same number.
5. Say why. The right angle and angle A are equal, so the triangles are similar.
6. Only then learn the names: sine = opposite/hypotenuse, cosine = adjacent/hypotenuse, tangent = opposite/adjacent. Many learners use SOH, CAH, TOA.

If you are stuck, ask which side the angle does not touch.

## Common Misconceptions
- “A larger triangle has a larger sine.” Both sides are multiplied by the same number.
- “The opposite side is always the same one.” It depends on the angle you look from.
- “Both sides at the angle are adjacent.” The longest one is the hypotenuse.
- “It works in every triangle.” The names need a right angle.

## Questions

```yaml
- question: "Two right triangles both have an angle of 40°. One is much larger. What about opposite/hypotenuse, seen from that angle?"
  type: multiple-choice
  options:
    - "It is larger in the large one."
    - "It is the same in both."
    - "It is smaller in the large one."
    - "It is equal only if both are congruent."
  answer: 1
  explanation: "Both have a right angle and 40°, so they are similar by AA. Both sides of the ratio are multiplied by the same number."

- question: "The opposite side is the same side, whichever acute angle you look from."
  type: true-false
  answer: false
  explanation: "The side opposite A is adjacent to B. Only the hypotenuse keeps its name."

- question: "Why does the sine of an angle not depend on the size of the right triangle?"
  type: short-answer
  answer: "Right triangles with the same acute angle are similar by AA. Every side is multiplied by the same number, and in opposite/hypotenuse this number cancels."
  explanation: "So one table, or one key on a calculator, serves all right triangles."
```

## Explainer

Think of a steep slide and a flat one. The angle with the ground tells you how steep a slide is. So does its height divided by its length. These two belong together.

First the names. Take a triangle ABC with the right angle at C. The side AB, across from the right angle, is the hypotenuse. It is the longest side.

Now look from the angle at A. The side BC lies across from it: that is the opposite side. The side AC joins A to the right angle: that is the adjacent side. Look from B, and the two change places. BC is now adjacent and AC is opposite. The hypotenuse stays.

Why does a ratio belong to the angle? Take two right triangles with the same angle at A.

Both have a right angle.
Both have the angle A.
So they are similar by AA.
Each side of one is k times the matching side of the other.
(k · opposite) / (k · hypotenuse) = opposite / hypotenuse

The number k cancels, so the size does not matter.

The ratios have names. Sine is opposite over hypotenuse. Cosine is adjacent over hypotenuse. Tangent is opposite over adjacent. They are written sin A, cos A and tan A.

Here is an example with a triangle with sides 3, 4 and 5. Let A be the corner where the sides 4 and 5 meet.

Opposite is 3, adjacent is 4, hypotenuse is 5.
sin A = 3/5 = 0.6
cos A = 4/5 = 0.8
tan A = 3/4 = 0.75

Now make each side twice as long: 6, 8 and 10. Then sin A = 6/10 = 0.6, the same as before.

From the other angle B, the opposite side of the first triangle is 4 and the adjacent side is 3. So sin B = 4/5 = 0.8.

One warning: all of this is for right triangles only. Without a right angle there is no hypotenuse.
