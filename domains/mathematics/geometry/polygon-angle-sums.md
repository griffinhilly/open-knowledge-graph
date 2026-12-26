---
id: polygon-angle-sums
title: Polygon Angle Sums
domain: mathematics
course: geometry
prerequisites:
  - id: triangle-angle-sum
    type: hard
  - id: exterior-angle-theorem
    type: soft
  - id: 2d-shape-properties-1st
    type: soft
builds-toward:
  - regular-polygons
tags: [polygons, angle-sum, interior-angles, exterior-angles]
stage: abstract-reasoning
status: validated
---

# Polygon Angle Sums

## Core Idea
A polygon is a closed shape with straight sides. If it has no dent, lines from one corner cut it into triangles, two fewer than it has sides. Each triangle has 180°, so with n sides the inside angles add up to (n − 2) · 180°. When you walk around the shape, all your turns together make 360°, however many sides there are.

## How It's Best Learned
1. Draw a shape with five corners and no dent. Draw all the lines from one corner. You get 3 triangles, so 3 · 180 = 540 degrees.
2. Do the same with four and six corners. Make a list: 360, 540, 720.
3. Say why there are two triangles fewer than sides. From a corner, no line goes to its two neighbors.
4. Walk around the shape with a pencil. At each corner it turns by 180° minus the inside angle.
5. All turns together make 360°. So eight equal turns are 360 / 8 = 45 degrees each.
6. Go backward. An inside angle of 150° means a turn of 30°, and 360 / 30 = 12 corners.

If you are stuck, draw the shape and count the triangles.

## Common Misconceptions
- “Six sides, so 6 · 180.” There are only 4 triangles: 4 · 180 = 720.
- “More corners, more turning.” The turns always make 360°.
- “Every shape has 360° inside.” Only shapes with four sides do.
- “A shape with a dent has another sum.” The inside sum is the same. One turn just goes the other way.
- “150° inside, so 360 / 150.” Use the turn: 180 − 150 = 30.

## Questions

```yaml
- question: "Every inside angle of a polygon is 150°. How many sides does it have?"
  type: multiple-choice
  options:
    - "10"
    - "8"
    - "12"
    - "15"
  answer: 2
  explanation: "Each turn is 180 − 150 = 30 degrees. The turns make 360°, and 360 / 30 = 12."

- question: "A polygon gets one side more. What happens to the sum of its inside angles?"
  type: multiple-choice
  options:
    - "It stays the same."
    - "It grows by 180°."
    - "It is twice as large."
    - "It grows by 360°."
  answer: 1
  explanation: "One more side makes one more triangle. From five sides to six, for example, the sum goes from 540° to 720°."

- question: "Take one exterior angle at each corner. A regular hexagon’s add up to more than an equilateral triangle’s."
  type: true-false
  answer: false
  explanation: "For the hexagon 6 · 60 = 360, and for the triangle 3 · 120 = 360. Both sums are a full turn."

- question: "A polygon has n equal sides and angles. Each inside angle is (n − 2) · 180° / n."
  type: true-false
  answer: true
  explanation: "The sum is shared equally by n angles. For six sides, each angle is 720 / 6 = 120 degrees."

- question: "A polygon has no dent. Why do the turns on a walk around it add up to 360°, however many sides it has?"
  type: short-answer
  answer: "After one round you look in the same direction as at the start. So you have made one full turn."
  explanation: "With more corners, each turn is smaller. A triangle can turn 3 · 120 degrees, a regular ten-sided shape 10 · 36."
```

## Explainer

A triangle has angles that add up to 180°. What about shapes with four, five or fifty straight sides? Such shapes are called polygons, and you can cut every one of them into triangles.

Take a shape without a dent. Pick one corner. Draw a line to every corner that is not its neighbor. With four sides you get 2 triangles, with five sides 3, with six sides 4. There are always two fewer triangles than sides. The first and the last triangle each use two sides of the shape. Each one between uses one.

So a polygon with n sides has an inside angle sum of
(n − 2) · 180°

Now go around the outside. Push a pencil along the sides. At each corner it turns by 180° minus the inside angle. When you are back at the start, it points the same way again. It has made one full turn, 360°.

The two facts fit together. At each corner, the inside angle and the turn make 180°. With n corners they make n · 180° in all. Take away the 360° of turns:
n · 180° − 360° = (n − 2) · 180°

Now an example. A shape has five corners. Four of its angles are 95°, 120°, 100° and 115°. How large is the fifth?

The sum for five sides is
(5 − 2) · 180 = 540
The four known angles make
95 + 120 + 100 + 115 = 430
The fifth is
540 − 430 = 110 degrees

Check it with the turns. Take each inside angle away from 180:
85 + 60 + 80 + 65 + 70 = 360
The turns make a full circle, so the answer fits.

What if the shape has a dent, like an arrowhead? The inside sum stays the same, because it can still be cut into just as many triangles. But on your walk, one turn goes the other way. You subtract it instead of adding it.
