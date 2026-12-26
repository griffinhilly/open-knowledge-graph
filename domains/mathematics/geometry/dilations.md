---
id: dilations
title: 'Geometric Transformations: Dilations'
domain: mathematics
course: geometry
prerequisites:
- id: similar-triangles-aa
  type: hard
- id: coordinate-plane-intro
  type: hard
- id: geometric-transformations-translations
  type: soft
builds-toward:
- coordinate-geometry-proofs
tags:
- transformations
- dilations
- similarity
- scale-factor
stage: abstract-reasoning
status: validated
---
# Geometric Transformations: Dilations

## Core Idea
A dilation makes a figure larger or smaller from one fixed point, the center. Each point moves along its line from the center, to k times its distance. The number k is called the scale factor. Angles and shape stay the same, and lengths are multiplied by the size of k. With the center (0, 0) the point (x, y) lands on (kx, ky).

## How It's Best Learned
1. Draw a small triangle and a point O beside it.
2. Draw lines from O through the corners. Mark each new corner twice as far from O.
3. Check: each side is twice as long and parallel to the old one.
4. On a grid with center (0, 0), factor 3 sends (2, −1) to (6, −3).
5. Try another center. From (1, 1) to (4, 3) it is 3 across and 2 up. Double that to 6 and 4. Start again at the center: (7, 5).
6. Try k = 1/2 and k = −1. The second is a half turn.

If you are stuck, check that you measured from the center, never from the old point.

## Common Misconceptions
- “A factor of 1/2 is negative.” It makes the figure smaller, on the same side.
- “A negative factor flips it like a mirror.” It is a half turn around the center, with a change of size.
- “Factor 3, so the area is 3 times as large.” It is 3 · 3 = 9 times as large.
- “The center is always (0, 0).” It can be any point. Count the steps from it.
- “Larger figure, larger angles.” The angles stay.

## Questions

```yaml
- question: "A triangle is dilated from (0, 0) with the factor −2. What does the new one look like?"
  type: multiple-choice
  options:
    - "twice as large, on the same side"
    - "half as large, after a half turn"
    - "twice as large, after a half turn"
    - "twice as large, flipped in a mirror"
  answer: 2
  explanation: "The size of the factor is 2. The minus sends each point to the other side of the center, and that is a half turn."

- question: "A corner of a figure is 5 cm from the center. The factor is 3/4. What happens?"
  type: multiple-choice
  options:
    - "It is 3.75 cm away, the angle there shrinks."
    - "It is 3.75 cm away, the angle there stays."
    - "It is 4.25 cm away, the angle there stays."
    - "It is 6.67 cm away, the angle there grows."
  answer: 1
  explanation: "The new distance is 5 · 3/4 = 3.75. A dilation keeps all angles."

- question: "A dilation changes the place of every point."
  type: true-false
  answer: false
  explanation: "The center stays where it is. With k = 1 no point moves at all."

- question: "After a dilation each side is parallel to the old one, or lies on the same line."
  type: true-false
  answer: true
  explanation: "Both ends move along lines from the center by the same factor. On a grid, steps up and across grow alike, so the slope stays."

- question: "When does a dilation give a congruent figure, one of the same size?"
  type: short-answer
  answer: "When k = 1, and then nothing moves. Or when k = −1: a half turn around the center."
  explanation: "Lengths are multiplied by the size of k without its sign. Only a size of 1 leaves them as they are."
```

## Explainer

Picture a small lamp, a paper shape and its shadow on a wall. The shape is held parallel to the wall. The lamp is the center, and the shadow is an enlarged copy of the shape. A change like this is called a dilation.

Here is the rule. Pick a center O. Draw a line from O through each point. Put the new point k times as far from O. The number k is the scale factor.

With k = 3 the figure grows. With k = 1/2 it shrinks. With k = −1 each point goes to the other side of O, just as far. That is a half turn. With k = −2 it is a half turn and twice as large.

The angles, the shape and the directions of the sides stay. Lengths are multiplied by the size of k. Areas are multiplied by k · k.

Here is an example. The center is (1, 1), the factor is 2, and the triangle has A(4, 3), B(2, 1) and C(1, 4).

Count the steps across and up from the center.
A: 3 and 2
B: 1 and 0
C: 0 and 3
Double them.
6 and 4, 2 and 0, 0 and 6
Start again at the center.
A′(7, 5), B′(3, 1), C′(1, 7)

Check one side. From B to C the steps are −1 and 3. From B′ to C′ they are −2 and 6. That is twice as long and in the same direction.

Why do sides stay parallel? Say the steps of A from the center are a, and those of B are b. From A to B the steps are b − a. After the dilation they are k · b − k · a = k · (b − a). That is the same direction, or the opposite one, and the size of k times as long.

Two figures are similar when a dilation, together with moving, turning or flipping, makes one out of the other.
