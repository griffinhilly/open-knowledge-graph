---
id: coordinate-plane-all-four-quadrants
title: Coordinate Plane — All Four Quadrants
domain: mathematics
course: prealgebra
prerequisites:
  - id: integers-and-number-line
    type: hard
  - id: adding-integers
    type: soft
builds-toward:
  - graphing-linear-equations
  - slope-concept
tags: [coordinate-plane, ordered-pairs, graphing, quadrants]
stage: abstract-reasoning
status: validated
---

# Introduction to the Coordinate Plane

## Core Idea
Two number lines cross at zero: the x-axis is level and the y-axis is upright.
The crossing point is the origin, (0, 0).
Each point has an ordered pair (x, y): x tells right or left, y tells up or down.
Left and down are negative, and the order counts: (3, 5) and (5, 3) differ.
The axes cut the plane into four parts, the quadrants.

## How It's Best Learned
1. Draw both axes on squared paper, with numbers from −8 to 8 and zero at the crossing.
2. Mark (−4, 3). Start at (0, 0), go 4 to the left, then 3 up. Say the words while you move.
3. Mark (3, −4). It is far from the first point, because the order counts.
4. Mark (0, 5) and (−6, 0). With a zero you stay on an axis.
5. Close your eyes and put a finger on a crossing of grid lines. Open them and write the pair.
6. Before you mark a point, say its quadrant from the signs. Quadrant 1 is right and up. Then 2, 3 and 4 follow counterclockwise.

If you are stuck, cover the second number and go right or left. Then cover the first and go up or down.

## Common Misconceptions
- “(3, 5) means 5 across and 3 up.” The first number goes right or left, the second up or down.
- “(0, −5) is in quadrant 4.” With a zero, the point lies on an axis, in no quadrant.
- “The quadrants go clockwise.” They start at the top right and go counterclockwise.
- “From (−6, 4) to (3, 4) it is 3 steps.” Count 6 to the y-axis and 3 beyond: 9.
- “A point with bigger numbers lies higher.” Only the second number tells the height, so (9, −2) lies lower than (1, 1).

## Questions

```yaml
- question: "Mia should mark (−4, 7). She goes 7 to the left and 4 up. What went wrong?"
  type: multiple-choice
  options:
    - "She went the wrong way up or down."
    - "She swapped the two numbers."
    - "Nothing went wrong."
    - "She did not start at the origin."
  answer: 1
  explanation: "The first number, −4, tells right or left, so she should go 4 to the left, then 7 up. She did go up and she did start at the origin, so these are not the trouble."

- question: "Where is the point (0, −5)?"
  type: multiple-choice
  options:
    - "in quadrant 3"
    - "in quadrant 4"
    - "on the y-axis"
    - "on the x-axis"
  answer: 2
  explanation: "You take no step right or left, then go 5 down, so you stay on the y-axis. The quadrants begin beside the axes. A point on the x-axis has zero in second place, such as (−5, 0)."

- question: "The ordered pairs (3, 7) and (7, 3) name the same point."
  type: true-false
  answer: false
  explanation: "For (3, 7), you go 3 right and 7 up. For (7, 3), you go 7 right and 3 up. These are two different places. The x number always comes first."

- question: "In quadrant 2, the x number is always negative and the y number is always positive."
  type: true-false
  answer: true
  explanation: "Quadrant 2 is at the upper left. Left means that x is negative. Up means that y is positive. An example is (−3, 4)."

- question: "Why does the order in an ordered pair matter? What goes wrong if you swap the two numbers?"
  type: short-answer
  answer: "The first number, x, tells you how far to go right or left. The second number, y, tells you how far to go up or down. If you swap them, you land at another point, unless both numbers are equal. For example, (3, 7) is 3 right and 7 up, but (7, 3) is 7 right and 3 up."
  explanation: "The x number comes first, so that everybody finds the same place. Swapped numbers lead to another place, unless both are equal, as in (4, 4)."
```

## Explainer

A seat in a theater has a row and a number. One number alone is not enough to say where you sit.

A **coordinate plane** works the same way. Two number lines cross at zero. The level one is the **x-axis**, and the upright one is the **y-axis**. The point where they cross is the **origin**, (0, 0).

Each point has an **ordered pair** (x, y). The first number tells how far right or left to go. The second tells how far up or down. Right and up are positive. Left and down are negative. The order counts, so (3, 5) and (5, 3) are two different points.

The axes cut the plane into four **quadrants**. Many books write I, II, III and IV for them. The numbers start at the top right and go counterclockwise:
quadrant 1: (+, +)
quadrant 2: (−, +)
quadrant 3: (−, −)
quadrant 4: (+, −)

A point with a zero lies on an axis, in no quadrant. The point (4, 0) is on the x-axis, and (0, −3) is on the y-axis.

Here is a worked example. Three corners of a rectangle are (−4, 3), (2, 3) and (2, −1). Find the fourth corner and the area.

The fourth corner lies below (−4, 3) and level with (2, −1). So it is (−4, −1).

The top side runs from −4 to 2. That is 4 steps to zero and 2 beyond, so 6 units. The right side runs from 3 down to −1. That is 3 + 1 = 4 units.

The area is:
6 × 4 = 24 square units

Check the new corner. Both −4 and −1 are negative, so it must lie in quadrant 3, left and down. It does.

Later you will meet rules such as y = 2x + 1. Such a rule gives many pairs. Marked on the plane, they lie on a straight line.
