---
id: reflections
title: "Geometric Transformations: Reflections"
domain: mathematics
course: geometry
prerequisites:
  - id: geometric-transformations-translations
    type: soft
  - id: coordinate-plane-intro
    type: hard
builds-toward:
  - rotations
  - coordinate-geometry-proofs
tags: [transformations, reflections, rigid-motions, symmetry]
stage: abstract-reasoning
status: validated
---

# Geometric Transformations: Reflections

## Core Idea
A “reflection” flips a shape across a line, called the mirror line. Each point goes straight across and lands just as far on the other side. A point on the line stays. Across the x-axis, (x, y) lands on (x, −y), and across the y-axis on (−x, y). Across the line y = x, it lands on (y, x). Lengths and angles stay, but the image is a mirror image: clockwise becomes counterclockwise.

## How It's Best Learned
1. Draw a letter F and a line beside it. Fold the paper along the line and trace the F through.
2. Open it and join a corner to its image. The fold crosses this line in the middle, at a right angle.
3. On a grid, reflect (3, 2):
across the x-axis: (3, −2)
across the y-axis: (−3, 2)
across y = x: (2, 3)
4. Use another line. Across the upright line x = 3, the point (1, 4) lands on (5, 4): 2 steps to the line and 2 beyond.
5. Go backward. Given A and its image A′, find the mirror line in the middle.

If you are stuck, point at the mirror line first. Then count the steps from the point to the line.

## Common Misconceptions
- “Across the x-axis the x changes.” The x-axis is the mirror, so the height changes: (2, 3) goes to (2, −3).
- “Across the y-axis −4 stays −4, since it has a minus already.” The opposite of −4 is 4.
- “The image is somewhere on the other side.” It is exactly as far from the line, straight across.
- “Every point has to move.” Points on the mirror line stay.
- “A mirror line is upright or level.” It can be any line.
- “You can slide a shape onto its mirror image.” Only if the shape has a mirror line of its own. Otherwise you have to turn it over.

## Questions

```yaml
- question: "The corner A(2, 3) of a triangle is reflected across the y-axis. Where is its image A′?"
  type: multiple-choice
  options:
    - "(2, −3)"
    - "(−2, 3)"
    - "(−2, −3)"
    - "(3, 2)"
  answer: 1
  explanation: "Left and right change, and the height stays, so A′ is (−2, 3). (2, −3) is the mirror image across the x-axis. (−2, −3) is a half turn around (0, 0). (3, 2) belongs to the line y = x."

- question: "A triangle has the corners P, Q and R, named clockwise. It is reflected across the line y = x. How do the corners of the image run?"
  type: multiple-choice
  options:
    - "Clockwise, since a reflection keeps the direction"
    - "Counterclockwise, since a reflection reverses it"
    - "Clockwise, since the line y = x is a special case"
    - "It depends on where P, Q and R lie on the grid"
  answer: 1
  explanation: "Every reflection turns the direction around a shape: clockwise becomes counterclockwise. A slide or a turn keeps the direction. The line y = x is no exception."

- question: "A reflection keeps the distances between all points and the sizes of all angles in a shape."
  type: true-false
  answer: true
  explanation: "The image is congruent to the first shape, with the same size and form. Distances and angles stay. What changes is the direction: clockwise becomes counterclockwise. A move that changes size is different, because it changes distances."

- question: "The mirror line of a reflection must be an axis or the line y = x."
  type: true-false
  answer: false
  explanation: "Any line will do, because you can fold a sheet along any line. The axes and y = x come first because their rules are short. For example, across the line x = 3 the point (1, 4) lands on (5, 4)."

- question: "The mirror line is the “perpendicular bisector” of the line from a point to its image. What does that mean, and why does it fix where the image is?"
  type: short-answer
  answer: "Perpendicular means that the joining line crosses the mirror at a right angle. Bisector means that the mirror runs through its middle. So you go straight from the point to the mirror and on by the same distance, and there is only one such place. A point on the mirror is its own image."
  explanation: "Take (x, y) and (x, −y). The joining line is upright and the x-axis is level. Its middle is (x, 0), which is on the axis."
```

## Explainer

Fold a sheet over a spot of wet paint, or look into a mirror. Each point gets a partner on the other side, just as far away. This flip is called a “reflection.”

Here is the exact rule. Go from the point to the mirror line at a right angle. Then go on by the same distance. So the mirror line is the “perpendicular bisector” of the line from a point to its image. It crosses that line at a right angle, through the middle. A point on the mirror line stays where it is.

On a grid three mirrors come up often. The x-axis keeps x and flips the height. The y-axis keeps the height and flips left and right. The line y = x trades the two numbers. You need not learn these by heart. Picture where the point (3, 1) goes.

Worked example. A triangle has the corners A(1, 1), B(4, 1) and C(1, 3). The mirror is the upright line x = 5. Where does the triangle land?

A is 4 steps left of the line, so it lands 4 steps right:

A′(9, 1)

B is 1 step left, so it lands 1 step right:

B′(6, 1)

C is 4 steps left, so it lands 4 steps right:

C′(9, 3)

The heights have not changed, because the mirror is upright. Check one side: AB is 3 long. A′B′ goes from 6 to 9, which is 3 long too.

Now go around the corners in order. From A to B to C you turn counterclockwise. From A′ to B′ to C′ you turn clockwise.

So lengths, angles and area stay, but the direction around the shape changes. That is why you cannot slide the image back onto the triangle. You have to turn the paper over.

Some shapes have a mirror line of their own, running through them. A letter H looks the same after a reflection across that line. You see no change at all.

Two reflections across the same line bring you back to the start. A reflection across the x-axis followed by one across the y-axis makes a half turn.
