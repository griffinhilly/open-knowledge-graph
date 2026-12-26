---
id: parallel-and-perpendicular-slopes
title: Parallel and Perpendicular Line Slopes
domain: mathematics
course: algebra-1
prerequisites:
- id: slope-concept
  type: hard
- id: writing-linear-equations
  type: hard
- id: point-slope-form
  type: soft
- id: slope-intercept-form
  type: soft
builds-toward:
- coordinate-geometry-proofs
tags:
- parallel
- perpendicular
- slope
- linear-equations
stage: abstract-reasoning
status: validated
---
# Parallel and Perpendicular Line Slopes

## Core Idea
Parallel lines run in the same direction and never meet: they have the same slope but are not one line. Perpendicular lines meet at a right angle: flip the slope and change its sign. For a line with slope 2/3, parallel lines have 2/3 and perpendicular lines have −3/2. The test is that the two slopes multiply to −1. Level (horizontal) and upright (vertical) lines are perpendicular too, although an upright line has no slope: its slope is undefined.

## How It's Best Learned
1. Draw y = 2x and y = 2x + 3. Compare rise and run.
2. Draw a line with slope 2/3 on thin paper and turn it a quarter turn. Read the new slope: −3/2.
3. Multiply: 2/3 · (−3/2) = −1.
4. For a given line, solve for y first. 3x + 2y = 8 has the slope −3/2.
5. Write the parallel to y = 3x + 2 through (2, 10). The slope is 3, and 10 = 3 · 2 + b, so y = 3x + 4.
6. Write the perpendicular to y = −2x + 9 through (4, 5). The slope is 1/2, and 5 = 2 + b, so y = (1/2)x + 3.
7. Look at the lines x = 5 and y = −1.

If you are stuck, draw both lines roughly.

## Common Misconceptions
- “Slopes 3/4 and 4/3 are perpendicular.” Both lines rise. The second slope must be −4/3.
- “Slopes 4 and −4 are perpendicular.” The product is −16, not −1.
- “y = 2x + 5 and y = −(1/2)x + 5 are parallel, because both have 5.” Compare the numbers at x. These two are perpendicular.
- “3x + 2y = 8 has slope 3.” Solve for y first: the slope is −3/2.
- “Same slope always means parallel.” It may be one line written in two forms.
- “x = 5 and y = −1 are not perpendicular, since −1 does not come out.” An upright line has no slope, but the right angle is there.

## Questions

```yaml
- question: "What is the slope of a line perpendicular to y = (2/3)x + 5?"
  type: multiple-choice
  options: ["3/2", "−2/3", "−3/2", "2/3"]
  answer: 2
  explanation: "Flip the slope and change its sign. Test it: 2/3 · (−3/2) = −1."

- question: "Somebody says that y = −4x + 3 is parallel to y = 4x − 1. What is right?"
  type: multiple-choice
  options: ["Yes, parallel lines have slopes with opposite signs.", "No, parallel lines need equal slopes, such as y = 4x + 3.", "No, parallel lines need slopes such as 4 and 1/4.", "No, parallel lines must cross the y-axis at the same place."]
  answer: 1
  explanation: "The slopes 4 and −4 lead in different directions, so the lines cross. Equal slopes with different crossings make parallel lines."

- question: "Lines with the slopes 3/4 and 4/3 are perpendicular."
  type: true-false
  answer: false
  explanation: "The product is 1, not −1, and both lines rise. The slope −4/3 would be right."

- question: "An upright line and a level line are perpendicular, although you cannot multiply their slopes."
  type: true-false
  answer: true
  explanation: "The upright line has no slope, so there is no product. You can see the right angle."

- question: "Why must you flip the slope and change its sign for a perpendicular line?"
  type: short-answer
  answer: "A quarter turn makes the step across a step up and the step up a step across, which flips the fraction. One step now goes the other way, which changes the sign."
  explanation: "Take 3 right and 2 up. It becomes 3 up and 2 left, so 2/3 turns into −3/2."
```

## Explainer

Think of two ramps side by side. If both go up by the same rise for the same run, the distance between them stays the same. Such lines are parallel. So parallel lines have the same slope.

There is one catch. Two equations may have the same slope and the same crossing with the y-axis. Then they describe one line, not two.

Perpendicular lines meet at a right angle. To see their slopes, picture a quarter turn. A step of 3 right and 2 up turns into 3 up and 2 left. So the slope 2/3 becomes −3/2. You flip the fraction and change the sign. School calls this the negative reciprocal.

You can test this: the two slopes multiply to −1.

Here is a full example. Find the line through (4, 5) that is perpendicular to 2x + y = 9.

First solve for y: y = −2x + 9. The slope is −2.
The perpendicular slope is 1/2.
Now put the point in: 5 = (1/2) · 4 + b.
So b = 3.
The line is y = (1/2)x + 3.

Check both things. (1/2) · 4 + 3 = 5, so the point fits. And −2 · 1/2 = −1, so the right angle fits.

The lines x = 5 and y = −1 meet at a right angle. An upright line has no slope, so you cannot multiply here. The lines x = 5 and x = −1 are parallel.

You can use this on shapes. Draw a shape on squared paper and work out the slopes of its sides. They tell you whether a corner is a right angle and whether two sides are parallel.
