---
id: medians-and-centroids
title: Medians and Centroids
domain: mathematics
course: geometry
prerequisites:
  - id: midpoint-formula
    type: hard
  - id: triangle-angle-sum
    type: soft
builds-toward:
  - coordinate-geometry-proofs
tags: [triangles, medians, centroid, balance-point]
stage: abstract-reasoning
status: validated
---

# Medians and Centroids

## Core Idea
A **median** goes from a corner to the middle of the opposite side, so a triangle has three.
They meet in one point inside, the **centroid**.
The centroid cuts each median 2 to 1, with the longer part at the corner.
With coordinates, it is the mean of the three x-values and the mean of the three y-values.
A cardboard triangle balances there.

## How It's Best Learned
1. Cut out a cardboard triangle. Mark the middle of each side and draw the medians.
2. Balance it on the flat end of a pencil.
3. Measure both parts of one median. They are 2 to 1.
4. Calculate one. On a median of length 12, the parts are 8 and 4.
5. Take the corners (0, 0), (6, 0) and (3, 9). The centroid is (3, 3).
6. Draw a height from the same corner as a median. It is another line, unless the triangle is symmetric there.

If you are stuck, find the middle of a side first.

## Common Misconceptions
- “A median meets the side at a right angle.” That is a height. A median ends in the middle.
- “The centroid is the middle of the median.” It is two thirds of the way from the corner.
- “The longer part is at the side.” The longer part is at the corner.
- “Add the corners and divide by 2.” There are three corners, so divide by 3.
- “A median makes one half larger.” Both halves have the same area.

## Questions

```yaml
- question: "A median is 18 cm long. How far is the centroid from the corner?"
  type: multiple-choice
  options:
    - "9 cm"
    - "6 cm"
    - "12 cm"
    - "27 cm"
  answer: 2
  explanation: "It is two thirds of 18. The number 6 cm is the part at the side, and 9 cm would be the middle."

- question: "Which line goes from a corner to the middle of the opposite side?"
  type: multiple-choice
  options:
    - "a height"
    - "a median"
    - "an angle bisector"
    - "a perpendicular bisector"
  answer: 1
  explanation: "A height meets the side at a right angle, and a bisector halves the angle. A perpendicular bisector need not touch a corner."

- question: "The centroid of a triangle can lie outside the triangle."
  type: true-false
  answer: false
  explanation: "Every median runs inside, so they meet inside. Heights can meet outside."

- question: "A median cuts a triangle into two parts with the same area."
  type: true-false
  answer: true
  explanation: "Both parts have half of the base and the same height."

- question: "A triangle has the corners (0, 0), (6, 0) and (3, 9). Where is the centroid, and how can you check it with one median?"
  type: short-answer
  answer: "(0 + 6 + 3)/3 = 3 and (0 + 0 + 9)/3 = 3, so it is (3, 3). The median from (3, 9) ends at (3, 0). It is 9 long, and 6 of that lies above the point."
  explanation: "The parts 6 and 3 are 2 to 1, with the longer part at the corner."
```

## Explainer

Cut a triangle out of cardboard. Where must your finger be so that it stays level?

The balance point lies on a **median**, a line from a corner to the middle of the opposite side. Here is why. Picture the triangle cut into thin strips, all parallel to side BC. Each strip balances at its own middle. All those middles lie on the median from A. So the whole triangle balances on that line. The same holds for the medians from B and C. The balance point is where they meet, and it is called the **centroid**.

The centroid cuts every median in two parts, 2 to 1. The longer part is at the corner. On a median 12 long, the parts are 8 and 4.

Here is a worked example. The corners are A(1, 2), B(7, 4) and C(4, 9). Where is the centroid, G?

Take the mean of the x-values:
(1 + 7 + 4)/3 = 12/3 = 4
Take the mean of the y-values:
(2 + 4 + 9)/3 = 15/3 = 5
So G is (4, 5).

Check it on the median from C. The middle of AB is (4, 3). From C to that point is 6. From C to G is 4, and from G to the side is 2. That is 2 to 1.

A median also splits the area evenly. Both parts have half of the base and the same height.

Medians always meet inside the triangle, and so do angle bisectors. Heights can meet outside.

Keep four lines apart. A median goes from a corner to the middle of a side. A height goes from a corner and meets a side at a right angle. An angle bisector halves an angle. A perpendicular bisector crosses the middle of a side at a right angle.

The three medians split a triangle into six small triangles. All six have the same area, even when their shapes differ.
