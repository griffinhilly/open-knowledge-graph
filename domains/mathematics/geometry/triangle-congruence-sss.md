---
id: triangle-congruence-sss
title: "Triangle Congruence: SSS"
domain: mathematics
course: geometry
prerequisites:
  - id: segment-and-distance
    type: hard
  - id: triangle-angle-sum
    type: soft
builds-toward:
  - cpctc
  - triangle-congruence-sas
tags: [congruence, triangles, SSS, proof]
stage: abstract-reasoning
status: validated
---

# Triangle Congruence: SSS

## Core Idea
Two triangles are **congruent** when one can be moved, turned or flipped exactly onto the other.
The **SSS** test says that if all three sides match, the triangles are congruent.
The reason is that with the three sides fixed, no angle can open or close.
Three equal angles are not enough, since a small and a large triangle can have the same angles.

## How It's Best Learned
1. Cut strips of 6, 8 and 9 cm and join them. Only one triangle comes out, apart from its mirror image.
2. Join four strips. The frame can be pushed. Add a strip from corner to corner, and it is stiff.
3. Draw a triangle from three sides with two circles.
4. To compare two triangles, write the sides of both from short to long.
5. Look for a shared side. It counts as an equal pair.
6. Write the corners in matching order.

If you are stuck, ask which pairs of sides you have, and which one is missing.

## Common Misconceptions
- “Two equal sides are enough.” The third side can still change.
- “The sides are 4, 5, 6 and 6, 5, 4, so they differ.” Sort them, and they are the same.
- “Three equal angles are enough.” They fix the shape, not the size.
- “The mirror image is another triangle.” Flipping is allowed.
- “The shared side does not count.” It is equal to itself, so it is a pair.

## Questions

```yaml
- question: "Two triangles have the sides 7, 8, 9 and 9, 7, 8. What do you know?"
  type: multiple-choice
  options:
    - "They differ in the order of sides."
    - "They are congruent by SSS."
    - "You also need one angle."
    - "They have equal angles only."
  answer: 1
  explanation: "Sorted, both lists are 7, 8, 9. The order of writing does not matter."

- question: "Two triangles have the angles 40°, 60° and 80°. What do you know?"
  type: multiple-choice
  options:
    - "They are surely congruent."
    - "They have equal sides."
    - "They have the same shape."
    - "They have equal areas."
  answer: 2
  explanation: "One can be larger than the other. Angles fix the shape, not the size."

- question: "A triangle with fixed sides cannot be pushed into another shape."
  type: true-false
  answer: true
  explanation: "The three sides fix all angles. That is why triangles hold bridges and shelves stiff."

- question: "If two sides of one triangle match two sides of another, the triangles are congruent."
  type: true-false
  answer: false
  explanation: "The angle between the two sides can differ, and then the third side differs too."

- question: "In the figure ABCD, AB = AD and CB = CD. Why are the triangles ABC and ADC congruent?"
  type: short-answer
  answer: "AB = AD, CB = CD, and AC belongs to both. That is three pairs of equal sides, which is SSS."
  explanation: "The shared side counts as a pair because it is equal to itself."
```

## Explainer

A wooden gate with four boards can sag into a slant. A carpenter nails one more board across it, from corner to corner. Why does that help?

Two figures are **congruent** when they have the same shape and size. One can be moved, turned or flipped onto the other. For triangles, write the corners in matching order: A with D, B with E, C with F.

The **SSS** test says that triangles with three matching sides are congruent. Here is why. Draw the side AB. The corner C is a fixed distance from A, so it lies on a circle around A. It is also a fixed distance from B, so it lies on a circle around B. The two circles cross at two points, one above and one below. They give mirror images, so there is really just one triangle.

Here is a worked example. A kite ABCD has AB = AD = 5 and CB = CD = 8. Draw AC.

List the pairs:
AB and AD, both 5
CB and CD, both 8
AC and AC, shared
So ABC and ADC are congruent by SSS. That means the angles at B and D are equal.

Fewer facts are not enough. With two equal sides, the angle between them can open or close. With three equal angles, the size is still free. Triangles with sides 6, 8, 10 and 3, 4, 5 have the same angles, but one is larger.

Now back to the gate. Four sides do not fix a frame, so it can lean. One board from corner to corner splits it into two triangles. Each triangle has three fixed sides, so it cannot change its shape, and the gate stays square.

When you compare two triangles, sort their sides first. Sides 4, 6, 7 and sides 7, 4, 6 are the same three lengths.
