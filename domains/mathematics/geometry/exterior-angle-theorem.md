---
id: exterior-angle-theorem
title: Exterior Angle Theorem
domain: mathematics
course: geometry
prerequisites:
  - id: triangle-angle-sum
    type: hard
  - id: angle-pairs
    type: hard
builds-toward:
  - triangle-inequality
  - polygon-angle-sums
tags: [triangles, exterior-angles, angle-relationships]
stage: abstract-reasoning
status: validated
---

# Exterior Angle Theorem

## Core Idea
Make one side of a triangle longer. The angle between the longer part and the next side is an exterior angle. It is as large as the two far inside angles together, the two that do not touch it. With the inside angle beside it, it makes 180°.

## How It's Best Learned
1. Draw a triangle with angles of 50° and 60° at the bottom. Make one of the other two sides longer, past the top corner.
2. Mark the inside angles A and B at the bottom and C at the top. Mark the outside angle E at C.
3. Point to the two far angles, A and B.
4. Add them, then check with the straight line: 50 + 60 = 110, and 180 − 70 = 110.
5. Go backward: if E = 120° and A = 50°, then B = 120 − 50 = 70 degrees.
6. Prove it: E + C = 180° and A + B + C = 180°, so E = A + B.

If you are stuck, cover the angle beside E with a finger. The two angles that are left are the far ones.

## Common Misconceptions
- “The exterior angle is the third angle of the triangle.” It lies outside the triangle, beside the third angle.
- “Add any two angles.” Add only the two that do not touch the exterior angle.
- “Angles of 48° and 57° give 75°.” That is the angle inside. Outside it is 48 + 57 = 105 degrees.
- “Each corner has one exterior angle.” It has two, equally large, because either side can be made longer.

## Questions

```yaml
- question: "In triangle ABC the angles at A and B are 48° and 57°. How large is the exterior angle at C?"
  type: multiple-choice
  options:
    - "75°"
    - "132°"
    - "105°"
    - "123°"
  answer: 2
  explanation: "The exterior angle is the two far angles together: 48 + 57 = 105 degrees. The 75° is the angle inside at C."

- question: "Ann works out the third angle and takes it from 180°. Ben adds the two far angles. Who is right?"
  type: multiple-choice
  options:
    - "Only Ann, Ben left out a step."
    - "Both, always with the same result."
    - "Only Ben, Ann subtracts too often."
    - "Both, but only in right triangles."
  answer: 1
  explanation: "Since A + B + C = 180°, the numbers 180° − C and A + B are the same. This is true in every triangle."

- question: "An exterior angle of a triangle is larger than each of the two far inside angles."
  type: true-false
  answer: true
  explanation: "It is both far angles together, and each of them is more than 0°."

- question: "Each corner of a triangle has exactly one exterior angle."
  type: true-false
  answer: false
  explanation: "Either of the two sides at a corner can be made longer, so there are two. They are equal, because they lie opposite each other at a crossing."

- question: "Prove that the exterior angle E at C equals A + B."
  type: short-answer
  answer: "E + C = 180°, since they make a straight line. A + B + C = 180°, the angles of the triangle. So E + C = A + B + C. Take C away from both sides: E = A + B."
  explanation: "The letters stand for any triangle, so no measuring is needed."
```

## Explainer

Imagine that you walk around a field shaped like a triangle. At each corner you turn to follow the next side. How far do you turn? That turn is an exterior angle.

Here is what it looks like on paper. Make one side of a triangle longer, past a corner. The angle between the longer part and the next side is the exterior angle. At each corner there are two of them, equally large, because either side can be made longer.

The rule: an exterior angle equals the two far inside angles together. “Far” means the two angles that do not touch it.

Why is this true? Call the inside angles A, B and C. Call the exterior angle at C by the letter E.

E + C = 180°, because they make a straight line.
A + B + C = 180°, because they are the angles of a triangle.
Both sums are 180°, so E + C = A + B + C.
Take C away on both sides.
E = A + B.

Now an example. The angle at A is 40°, and the exterior angle at C is 105°. What are the other angles?

The far angles are A and B. So:
40 + B = 105
B = 65°
The angle inside at C lies on a line with the exterior angle:
180 − 105 = 75 degrees
Check the three inside angles: 40 + 65 + 75 = 180.

What follows from the rule? An exterior angle is both far angles together, so it is larger than each of them. It does not have to be larger than the angle beside it. At a corner of 140° the exterior angle is only 40°.

Go once around the triangle, taking one exterior angle at each corner. The three turns make 360°, a full turn.

Keep in mind that the rule is for triangles. In a square it fails. The exterior angle is 90°, but two inside angles already make 180°.
