---
id: segment-and-distance
title: Segments and Distance
domain: mathematics
course: geometry
prerequisites:
- id: points-lines-planes
  type: hard
- id: absolute-value
  type: soft
- id: radical-expressions-simplifying
  type: soft
builds-toward:
- midpoint-formula
- triangle-inequality
tags: [measurement, segments, distance-formula]
stage: abstract-reasoning
status: validated
---

# Segments and Distance

## Core Idea
A segment is the part of a line between two end points.
Its length is the distance between them, which is zero or more, never negative.
On a number line, subtract and take the absolute value: |a − b|.
If B lies between A and C on the segment, the parts add up: AB + BC = AC.
In the plane, the distance comes from a right triangle of steps across and up.

## How It's Best Learned
1. On a number line, mark −4 and 9. Count the steps, then check that |−4 − 9| = 13.
2. Turn it around: |9 − (−4)| gives the same.
3. Mark B at 2 between them. Then 6 + 7 = 13.
4. Now use squared paper. From (1, 2) to (4, 6) you go 3 across and 4 up.
5. Draw the right triangle. Work out 3² + 4² = 25. The root of 25 is 5.
6. Compare with the way along the grid, which is 7. The straight way is shorter.

If you are stuck, draw it and write each known length on the drawing.

## Common Misconceptions
- “From 3 to −5 it is −8.” A distance is never negative, so it is 8.
- “B is between A and C, so it is the middle.” B can be anywhere on the segment.
- “From (1, 2) to (4, 6) it is 3 + 4 = 7.” That is the way along the grid. Straight it is 5.
- “√(9 + 16) is 3 + 4.” Add first, and then √25 = 5.
- “AB + BC = AC for any three points.” Only if B lies on the segment AC.

## Questions

```yaml
- question: "On a number line A is at 3, B at 7 and C at 12. What is AB + BC?"
  type: multiple-choice
  options:
    - "4"
    - "9"
    - "12"
    - "19"
  answer: 1
  explanation: "Here AB = 4 and BC = 5, which makes 9. That is the same as AC = 12 − 3, because B lies between A and C. The number 12 is only the place of C, and 19 adds places."

- question: "Tom finds the distance from (1, 2) to (4, 6) as 3 + 4 = 7. What is the distance?"
  type: multiple-choice
  options:
    - "7"
    - "5"
    - "25"
    - "13"
  answer: 1
  explanation: "The steps 3 across and 4 up are the short sides of a right triangle, so 9 + 16 = 25 and the root is 5. The number 7 is the way along the grid, and 25 comes before the root. The number 13 adds coordinates instead of subtracting."

- question: "Distance between two points can be negative if the second point is to the left of the first on a number line."
  type: true-false
  answer: false
  explanation: "A distance is never negative. It is 0 when A and B are the same point. If A is at 8 and B is at 3, the distance is |3 − 8| = |−5| = 5."

- question: "The rule AB + BC = AC holds only when B lies on the segment from A to C."
  type: true-false
  answer: true
  explanation: "B is between A and C only when it lies on the segment from A to C. Then AB + BC = AC. If B lies beside the segment, the way over B is longer than AC."

- question: "Why do you need the absolute value for a distance on a number line, but no bars in the distance rule for the plane?"
  type: short-answer
  answer: "A distance is never negative. But 3 − 7 = −4, so you need the bars and write |a − b|. In the plane, each difference is squared. A square is never negative, so no bars are needed."
  explanation: "Both ways get rid of the minus sign. On the line, the bars do it. In the plane, the square does it. The formula in the plane is the Pythagorean theorem."
```

## Explainer

How far is it from your home to a friend’s home? Along the roads it may be long. In a straight line, as a bird flies, it is shorter. Here you learn to work out straight distances.

A **segment** is a part of a line with two end points. Its length is the distance between them. A length is zero or more.

On a number line, subtract and take the absolute value: |a − b|. From 2 to 7 it is 5, in either order.

Now take three points. If B lies on the segment AC, then AB + BC = AC. This is called the **Segment Addition Postulate**, a rule we accept without proof. Between does not mean in the middle. B can be close to one end.

In the plane, you cannot just count along one line. The steps across and the steps up make the two short sides of a right triangle. The distance is its longest side.

Here is a worked example. How far is it from (−2, 1) to (4, 9)?

Find the steps across:
4 − (−2) = 6
Find the steps up:
9 − 1 = 8
Square each and add:
6² + 8² = 36 + 64 = 100
Take the root:
√100 = 10
So the distance is 10. Check it: it is longer than 8, and shorter than 6 + 8 = 14.

Written as a rule:
d = √((x₂ − x₁)² + (y₂ − y₁)²)
The order of the points does not matter, because each difference is squared.

This also shows why going over a third point is longer. If that point is not on the segment, the two legs together are more than the straight distance. That matches what you see when you cut across a field instead of walking round it.
