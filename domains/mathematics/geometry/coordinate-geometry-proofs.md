---
id: coordinate-geometry-proofs
title: Coordinate Geometry Proofs
domain: mathematics
course: geometry
prerequisites:
- id: midpoint-formula
  type: hard
- id: pythagorean-theorem
  type: hard
- id: parallelogram-properties
  type: hard
- id: slope-concept
  type: hard
- id: angle-bisectors
  type: soft
- id: dilations
  type: soft
- id: geometric-transformations-translations
  type: soft
- id: inscribed-angles
  type: soft
- id: isosceles-triangle-theorem
  type: soft
- id: medians-and-centroids
  type: soft
- id: midsegment-theorem
  type: soft
- id: perpendicular-bisectors
  type: soft
- id: proportions-in-similar-triangles
  type: soft
- id: pythagorean-theorem-converse
  type: soft
- id: rectangle-properties
  type: soft
- id: reflections
  type: soft
- id: rhombus-properties
  type: soft
- id: rotations
  type: soft
- id: tangent-lines-to-circles
  type: soft
- id: trapezoid-properties
  type: soft
- id: parallel-and-perpendicular-slopes
  type: hard
builds-toward:
- conic-sections-circles
- conic-sections-parabolas
tags:
- coordinate-geometry
- proofs
- slope
- distance
- midpoint
stage: abstract-reasoning
status: validated
---
# Coordinate Geometry Proofs

## Core Idea
You can prove facts about figures with numbers: put the corners on a grid and calculate. Slope tells you about direction, distance about length and midpoint about the middle. With numbers you prove a claim for one figure. With letters you prove it for all figures of that kind.

## How It's Best Learned
1. Write down what you want to show: parallel, right angle, equal length or a shared middle.
2. Choose the tool: slope, slope, distance or midpoint.
3. Lay the figure in an easy place, with one corner on (0, 0) and one side along the x-axis.
4. Calculate. Try A(0, 0), B(3, 4), C(8, 4), D(5, 0). All sides are 5, so it is a rhombus.
5. End with a sentence, such as: “So AB is parallel to CD, because the slopes are equal.”
6. If the claim is about all figures of a kind, do it again with letters.

If you are stuck, underline the word in the claim that speaks of direction, length or middle.

## Common Misconceptions
- “Same slope, so same length.” Slope tells only the direction.
- “3 and 1/3 make a right angle.” The product must be −1, as with 3 and −1/3.
- “It works for my numbers, so for all.” That is one example. Use letters.
- “An upright line has slope 0.” A flat line has slope 0. An upright one has no slope.
- “The drawing shows it.” A slope of 1/6 can look flat.

## Questions

```yaml
- question: "Two sides of a figure have the slopes 3/4 and −4/3. What does this show?"
  type: multiple-choice
  options: ["They are parallel to each other.", "They meet at a right angle.", "They are as long as each other.", "They cut each other in half."]
  answer: 1
  explanation: "The product 3/4 · (−4/3) is −1, which means a right angle. Slope says nothing about length or middle."

- question: "Two sides with equal slopes are equally long."
  type: true-false
  answer: false
  explanation: "From (0, 0) to (2, 1) the slope is 1/2, and to (8, 4) too. But the lengths differ. For length, use the distance."

- question: "Why may you put one corner of a figure on (0, 0) and one side along the x-axis?"
  type: short-answer
  answer: "You only choose where the axes go. Lengths and angles of the figure stay the same, and several numbers become 0."
  explanation: "Take care that the figure stays general: use letters for the other numbers."
```

## Explainer

A claim about figures can be proved with a grid and some arithmetic. You give each corner its numbers, then you calculate.

You have three tools.

The slope is the change up divided by the change across. It tells direction.
The distance is √(across² + up²). It tells length.
The midpoint takes the mean of the x-values and the mean of the y-values. It tells where the middle is.

Equal slopes show that lines are parallel, or on one line. Two slopes with a product of −1 show a right angle. Equal distances show equal lengths. If both diagonals have the same midpoint, they halve each other. Diagonals that halve each other make a parallelogram. If they are also equal, it is a rectangle. If they also meet at right angles, it is a rhombus.

Here is an example. Is the shape with corners A(0, 0), B(2, 4), C(6, 2) and D(4, −2) a square?

Slope of AB: 4/2 = 2
Slope of BC: −2/4 = −1/2
Slope of CD: −4/−2 = 2
Slope of DA: 2/(−4) = −1/2

Each pair of neighbors multiplies to −1, so all four corners are right angles.
Each side goes 2 steps one way and 4 the other, so each is √(4 + 16) = √20 long.
So ABCD is a square.

That proves it for this one figure. For all rectangles you need letters. Use the corners (0, 0), (b, 0), (b, c) and (0, c). Each diagonal goes b across and c up, or down. So both are √(b² + c²) long. So the diagonals of every rectangle are equal.

You may lay a figure wherever the numbers are easy. Put one corner on (0, 0) and one side along the x-axis. Moving or turning a figure keeps its lengths and angles. So choose places where numbers are 0, but keep the figure general. The triangle (0, 0), (4, 0), (0, 3) is only one special right triangle.

Always end with a sentence that says what your numbers mean.
