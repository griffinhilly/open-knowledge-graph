---
id: area-of-regular-polygons
title: Area of Regular Polygons
domain: mathematics
course: geometry
prerequisites:
  - id: regular-polygons
    type: hard
  - id: sine-cosine-tangent-ratios
    type: soft
  - id: area-of-triangles
    type: hard
builds-toward:
  - surface-area-of-prisms
tags: [area, regular-polygons, apothem]
stage: abstract-reasoning
status: validated
---

# Area of Regular Polygons

## Core Idea
A regular polygon has equal sides and equal angles. You can cut it from its center into equal triangles, one for each side. The height of each triangle is the apothem, the line from the center to the middle of a side. So the area is apothem times perimeter, divided by 2.

## How It's Best Learned
1. Draw a regular hexagon with a compass. The radius fits around the circle six times.
2. Draw the lines from the center to the corners. You get six equal triangles.
3. Mark the apothem, from the center to the middle of a side, at a right angle.
4. One triangle has side · apothem / 2. Six of them have 6 · side · apothem / 2.
5. Try it: side 6, apothem about 5.2. Then 36 · 5.2 / 2 is about 94.
6. Test the rule with a square of side 6: 24 · 3 / 2 = 36.

If you are stuck, find the area of one triangle. Then count the triangles.

## Common Misconceptions
- “The line to the corner is the apothem.” That is the radius, and it is longer.
- “Apothem times perimeter.” Take half of it, since each triangle is half of a rectangle.
- “One triangle is the area.” Count them: there is one for each side.
- “The rule works for every shape.” It needs one point equally far from all sides.

## Questions

```yaml
- question: "A regular hexagon has sides of 6 cm. From the center to a corner it is 6 cm too. How long is the apothem?"
  type: multiple-choice
  options:
    - "about 6 cm"
    - "about 12 cm"
    - "about 5.2 cm"
    - "about 3 cm"
  answer: 2
  explanation: "The apothem is a leg of a right triangle with hypotenuse 6 and other leg 3. So its square is 36 − 9 = 27, and √27 is about 5.2."

- question: "Someone uses the radius in place of the apothem. What happens to the area?"
  type: multiple-choice
  options:
    - "It comes out too small."
    - "It comes out too large."
    - "It comes out right."
    - "It comes out as the perimeter."
  answer: 1
  explanation: "The radius goes to a corner. It is longer than the height of the triangles."

- question: "The rule apothem · perimeter / 2 has nothing to do with triangles."
  type: true-false
  answer: false
  explanation: "It is the area of all the triangles together: n · side · apothem / 2. Here n · side is the perimeter."

- question: "With more and more sides the area comes close to πr², the area of the circle through the corners."
  type: true-false
  answer: true
  explanation: "The apothem comes close to r, and the perimeter comes close to 2πr. Then r · 2πr / 2 = πr²."

- question: "Why does the apothem stand in the rule, and not the radius?"
  type: short-answer
  answer: "The shape is cut into triangles with a side as the base. Their height goes from the center to that side at a right angle, and that is the apothem."
  explanation: "The radius is a slanted side of these triangles, so it is too long."
```

## Explainer

How much cloth covers the top of a table with six equal sides? The table top is a regular polygon, a shape with equal sides and equal angles.

Cut it, on paper, from the center to every corner. You get as many equal triangles as there are sides. Each triangle stands on one side, and its tip is the center. Its height goes from the center to the middle of the side, at a right angle. This height is called the apothem.

Why does the rule hold? Take it line by line.

One triangle has the area side · apothem / 2.
There are n triangles, so the whole is n · side · apothem / 2.
n · side is the way around, the perimeter.
So the area is perimeter · apothem / 2.

Nothing special about n was used, so it works for every regular shape.

Here is an example: a hexagon with sides of 6 cm. Each of its six triangles has three equal sides of 6 cm. The apothem cuts one of them into two right triangles. So it is a leg:

6² − 3² = 27, and √27 is about 5.2.
The perimeter is 6 · 6 = 36.
The area is 36 · 5.2 / 2, about 94 square cm.
Check: one triangle has 6 · 5.2 / 2 = 15.6, and 6 · 15.6 is about 94 too.

Do not mix up two lines. The apothem goes to the middle of a side. The radius goes to a corner, and it is longer.

What happens with more and more sides? The shape looks more like a circle. The apothem comes close to r, and the perimeter to 2πr. So the area comes close to r · 2πr / 2 = πr².

For most other shapes, you get the apothem from a drawing or a table. Later you can use the tangent.
