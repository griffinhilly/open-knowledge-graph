---
id: perpendicular-bisectors
title: Perpendicular Bisectors
domain: mathematics
course: geometry
prerequisites:
- id: midpoint-formula
  type: hard
- id: segment-and-distance
  type: hard
- id: cpctc
  type: soft
- id: isosceles-triangle-theorem
  type: soft
builds-toward:
- coordinate-geometry-proofs
tags:
- bisectors
- perpendicular
- circumcenter
- equidistance
stage: abstract-reasoning
status: validated
---
# Perpendicular Bisectors

## Core Idea
The **perpendicular bisector** of a segment crosses its middle at a right angle.
Every point on it is equally far from both ends, and every point equally far from both ends lies on it.
In a triangle the three perpendicular bisectors meet in one point, equally far from the corners: the **circumcenter**.
It is the center of the circle through all three corners, and it can lie outside the triangle.

## How It's Best Learned
1. Mark A and B on paper. Fold A onto B. The fold is the perpendicular bisector.
2. Choose three points on it. Measure to A and to B.
3. With a compass, draw arcs of the same radius around A and B, more than half of AB. Join the two crossings. Use a firm pad, since the point is sharp.
4. Calculate one. AB is 16, and P is 6 above the middle. 8² + 6² = 100, so P is 10 from both ends.
5. Mark three points and fold two pairs. The crossing is equally far from all three.
6. Try a triangle with a wide angle. The point lies outside.

If you are stuck, ask two questions: does it pass the middle, and is the angle 90°? You need both.

## Common Misconceptions
- “Any line through the middle will do.” It needs the right angle too.
- “Only the middle is equally far.” Every point on the line is.
- “The meeting point is always inside.” With an angle over 90° it lies outside. In a right triangle it lies on the longest side.
- “It is equally far from the sides.” It is equally far from the corners. The sides belong to angle bisectors.
- “It goes through a corner.” Only when the two sides at that corner are equal.

## Questions

```yaml
- question: "AB is 16 cm long. P lies on its perpendicular bisector, 6 cm from the middle. How far is P from A?"
  type: multiple-choice
  options:
    - "14 cm"
    - "8 cm"
    - "10 cm"
    - "22 cm"
  answer: 2
  explanation: "Half of 16 is 8, and 8² + 6² = 100. So P is also 10 cm from B."

- question: "Where do the three perpendicular bisectors of a right triangle meet?"
  type: multiple-choice
  options:
    - "at the corner with the right angle"
    - "in the middle of the longest side"
    - "inside, away from all sides"
    - "outside the triangle"
  answer: 1
  explanation: "This point is equally far from all three corners, by half of the longest side."

- question: "A point that is equally far from A and B must be the middle of AB."
  type: true-false
  answer: false
  explanation: "Every point on the perpendicular bisector is equally far from both."

- question: "The point equally far from the three corners of a triangle can lie outside it."
  type: true-false
  answer: true
  explanation: "That happens when one angle is over 90 degrees."

- question: "P lies on the perpendicular bisector of AB, and M is the middle of AB. Why is PA = PB?"
  type: short-answer
  answer: "MA = MB, both angles at M are 90 degrees, and PM belongs to both triangles. So PMA and PMB are congruent by SAS."
  explanation: "Matching sides of congruent triangles are equal."
```

## Explainer

Two towns want to share a school. It should be equally far from both. Where can it stand?

The answer is a whole line. The **perpendicular bisector** of a segment crosses its middle at a right angle. Call the towns A and B and the middle M. Take any point P above M on that line. Look at the triangles PMA and PMB. MA equals MB, both angles at M are right angles, and PM belongs to both. So the triangles are **congruent**, which means same shape and same size (the test is SAS). That makes PA equal PB.

It works backward too. If PA = PB, the line from P to the middle splits the triangle into two halves. Each has three sides equal to the other’s (SSS). So it meets AB at a right angle. On A’s side of the line, every point is nearer to A.

Here is a worked example. Take A(0, 0) and B(4, 2). The middle is (2, 1).

Is (1, 3) on the line? Compare the squared distances:
to A: 1 + 9 = 10
to B: 9 + 1 = 10
They match, so it is.

Is (3, 3) on the line?
to A: 9 + 9 = 18
to B: 1 + 1 = 2
No. It is nearer to B.

Now take three points. Draw the lines for two pairs. Where they cross is equally far from A, B and C. So it is the center of a circle through all three. This point is the **circumcenter**. With all angles under 90° it is inside the triangle. In a right triangle it is in the middle of the longest side. With a wider angle it is outside.

Do not mix it up with the angle bisector. That is equally far from two sides. The perpendicular bisector is equally far from two points.
