---
id: area-of-triangles
title: Area of Triangles
domain: mathematics
course: prealgebra
prerequisites:
- id: area-of-rectangles
  type: hard
- id: multiplying-integers
  type: hard
- id: area-and-perimeter-problems
  type: soft
- id: area-rectilinear-shapes
  type: soft
- id: area-of-parallelograms
  type: soft
builds-toward:
- area-of-trapezoids
- surface-area-intro
- area-of-regular-polygons
tags:
- area
- triangles
- geometry
- measurement
stage: abstract-reasoning
status: validated
---
# Area of Triangles

## Core Idea
The area of a triangle is base × height ÷ 2.
The reason is that two equal copies make a parallelogram with the same base and height.
The **height** goes from the opposite corner to the base line and meets it at a right angle.
It is usually not one of the sides.
Any side can be the base, if you take its own height.

## How It's Best Learned
1. Cut two equal triangles from paper. Turn one half around and make a parallelogram.
2. The area of that shape is base × height. So one triangle is half of that.
3. Do it again with a triangle that leans far to one side. It works too.
4. Calculate one. With base 10 and height 6, the area is 30 square units.
5. Choose another base in the same triangle. Find its height and compare the two results.
6. In a slanted figure, mark the right angle first. It shows which length is the height.

If you are stuck, find the corner across from the base. Go from there straight to the base line.

## Common Misconceptions
- “Base times height.” That is the parallelogram. The triangle is half of it.
- “The slanted side is the height.” A height meets the base at a right angle. With sides 6, 8 and 10, it can be 6 or 8, never 10.
- “This triangle has no height, since it would fall outside.” Make the base line longer.
- “If it leans more, it is larger.” The same base and height give the same area.
- “Take half the base and half the height.” Halve only once.

## Questions

```yaml
- question: "A right triangle has sides of 6, 8 and 10 cm. What is its area?"
  type: multiple-choice
  options:
    - "48 square centimeters"
    - "30 square centimeters"
    - "24 square centimeters"
    - "40 square centimeters"
  answer: 2
  explanation: "The sides 6 and 8 meet at the right angle, so 6 × 8 ÷ 2 = 24. The number 48 leaves out the half. The numbers 30 and 40 use the slanted side 10 as a height."

- question: "A triangle has sides of 13, 14 and 15. Lena takes 14 as base with the height 12. Omar takes 15 as base with the height 11.2. What do they find, and why?"
  type: short-answer
  answer: "Both find 84 square units: 14 × 12 ÷ 2 and 15 × 11.2 ÷ 2."
  explanation: "Each side can be the base if you take its own height. The triangle is the same, so its area is too."

- question: "The slanted side of a right triangle can be used as the height on one of the short sides."
  type: true-false
  answer: false
  explanation: "A height must meet the base at a right angle. On the side 6 the height is 8, not 10."

- question: "In some triangles a height lies outside the triangle."
  type: true-false
  answer: true
  explanation: "When one angle is over 90 degrees, two heights meet the lines of the shorter sides outside. The area is still base × height ÷ 2."

- question: "Why is there “÷ 2” in the area of a triangle?"
  type: short-answer
  answer: "Two equal copies make a parallelogram with the same base and height. Its area is base × height, and one triangle is half of it."
  explanation: "This works for every triangle, not only for right ones."
```

## Explainer

You already know how to find the area of a parallelogram: base × height. A triangle needs just one more idea.

Cut out two equal copies of any triangle. Turn one copy half around and lay it beside the other. Together they make a parallelogram with the same base and height. So one triangle is half of it, and its area is base × height ÷ 2.

The **height** is the shortest way from the opposite corner to the base line. It meets that line at a right angle. It can lie inside the triangle. In a right triangle it can be one of the sides. It can even fall outside, and then you make the base line longer to reach it.

Here is a worked example. A triangle has sides of 13, 14 and 15. What is its area?

Choose the side 14 as base. The height on that side is 12:
14 × 12 ÷ 2 = 84
The area is 84 square units. Now check with the side 15. Its own height is 11.2:
15 × 11.2 ÷ 2 = 84
The area is the same, as it must be, because the triangle did not change. Just never pair a base with the height of another side.

A right triangle is quick. With sides 6, 8 and 10, the two sides at the right angle are base and height. The area is 6 × 8 ÷ 2 = 24. The side 10 is not used.

Leaning does not matter. On a grid, put corners at (1, 1), (5, 1) and (9, 4). The base is 4. The top is far to the right, so the height falls outside. It is 3, and the area is 4 × 3 ÷ 2 = 6.

You can also go backward. A triangle has area 24 and base 8. Its height is 24 × 2 ÷ 8 = 6.

Area is always in square units, such as square centimeters.
