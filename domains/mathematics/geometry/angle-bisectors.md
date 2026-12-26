---
id: angle-bisectors
title: Angle Bisectors
domain: mathematics
course: geometry
prerequisites:
  - id: angle-basics-and-classification
    type: hard
  - id: segment-and-distance
    type: hard
builds-toward:
  - coordinate-geometry-proofs
tags: [bisectors, angles, incenter, equidistance]
stage: abstract-reasoning
status: validated
---

# Angle Bisectors

## Core Idea
An **angle bisector** is a ray that cuts an angle into two equal parts.
Every point on it is equally far from both sides of the angle.
A triangle has three of these bisectors, and they meet in one point inside, called the **incenter**.
That point is equally far from all three sides.
So it is the center of the circle that just fits inside.

## How It's Best Learned
1. Fold a paper angle so that its sides cover each other. The fold is the bisector.
2. Choose a point on the fold. Measure to both sides at a right angle. The two distances are equal.
3. Calculate. An angle of 76° gives 38° and 38°. If one part is 27°, the whole is 54°.
4. Try letters. The parts 3x and x + 40 are equal, so x = 20 and each part is 60°.
5. Cut out a triangle and fold all three corners. The folds meet in one point.
6. Draw the circle that touches all three sides.

If you are stuck, write “one part = the other part” before you calculate.

## Common Misconceptions
- “It cuts the opposite side in half.” That is the median. Both agree only when the two sides at the corner are equal.
- “The incenter is equally far from the corners.” It is equally far from the sides.
- “The incenter can be outside.” It never is, since every bisector runs inside its angle.
- “The two parts add up to 180.” The two parts are equal, and they add up to the whole angle.
- “The distance to a side can go any way.” It is the shortest way, at a right angle.

## Questions

```yaml
- question: "A bisector makes the angles 3x and x + 40 degrees. How large is the whole angle?"
  type: multiple-choice
  options:
    - "60°"
    - "120°"
    - "20°"
    - "180°"
  answer: 1
  explanation: "The parts are equal, so 3x = x + 40 and x = 20. Each part is 60°, and the whole is 120°."

- question: "From what is the incenter of a triangle equally far?"
  type: multiple-choice
  options:
    - "from the three corners"
    - "from the middles of the sides"
    - "from the three sides"
    - "from the longest side only"
  answer: 2
  explanation: "Each bisector gives equal distances to two sides. The point equally far from the corners is the circumcenter, where the perpendicular bisectors meet."

- question: "An angle bisector of a triangle always meets the opposite side in its middle."
  type: true-false
  answer: false
  explanation: "It halves the angle. It meets the middle only when the two sides at that corner are equal."

- question: "The incenter always lies inside the triangle."
  type: true-false
  answer: true
  explanation: "Each bisector runs between the two sides of its angle. So they meet inside, also with a very wide angle."

- question: "Two bisectors of a triangle meet at I. Why does the third one also pass through I?"
  type: short-answer
  answer: "On the first bisector, I is equally far from two sides. On the second, it is equally far from the next two. So it is equally far from all three, and it lies inside. That puts it on the third bisector."
  explanation: "Inside an angle, a point that is equally far from both sides lies on the bisector."
```

## Explainer

Two paths leave a gate and form an angle. A bench should be equally far from both paths. Where can it stand?

The answer is on the **angle bisector**. That is a ray that cuts an angle into two equal parts. To find it, fold a paper angle so that one side lies on the other. The fold is the bisector. With numbers it is just as direct: an angle of 76° becomes two angles of 38°.

Why is every point on the fold equally far from both sides? Take a point P on the bisector. From P, draw a line to each side that meets it at a right angle. These lines are the shortest ways, so they are the distances. You now have two triangles. They have the same angles and share one side. That makes them congruent, which means same shape and same size (the test is called AAS). So the two distances are equal. It works backward too. A point inside the angle that is equally far from both sides lies on the bisector.

Here is a worked example. A bisector makes two angles, 2x + 10 and 3x − 5 degrees. How large is the whole angle?

The two parts are equal:
2x + 10 = 3x − 5
x = 15
Each part is 2 × 15 + 10 = 40°, so the whole is 80°.
Check the other part: 3 × 15 − 5 = 40.

Now take a triangle. A point where two bisectors meet is equally far from all three sides. So it lies on the third bisector too. This point is the **incenter**. It is always inside, and it is the center of the circle that just fits. In a triangle with sides 13, 14 and 15 the area is 84. Join the incenter to the corners. The three small triangles all have height r, so 42 × r ÷ 2 = 84, and r = 4.

Keep two other lines apart. A median goes to the middle of a side, but a bisector usually misses the middle. A perpendicular bisector crosses a side at its middle at a right angle. Its points are equally far from two corners.
