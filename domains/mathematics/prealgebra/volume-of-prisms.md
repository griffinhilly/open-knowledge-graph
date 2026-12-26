---
id: volume-of-prisms
title: Volume of Prisms
domain: mathematics
course: prealgebra
prerequisites:
- id: area-of-rectangles
  type: hard
- id: area-of-triangles
  type: soft
- id: multiplying-integers
  type: hard
- id: surface-area-intro
  type: soft
builds-toward:
- volume-of-prisms-and-cylinders
tags:
- volume
- prisms
- 3d-shapes
- geometry
stage: abstract-reasoning
status: validated
---
# Volume of Prisms

## Core Idea
A **prism** has two equal, parallel ends, its **bases**, and the same shape all the way between them.
Its **volume** is the area of the base times the height: V = B × h.
A box 5 by 3 by 4 has a base of 15 and a volume of 60.
The height is the distance between the two bases.

## How It's Best Learned
1. Build or draw one layer of cubes on a 5 by 3 rectangle. It takes 15 cubes.
2. Stack 4 layers. That is 15 × 4 = 60 cubes.
3. Take a triangle as the base, 6 wide and 4 high. Its area is 12, so 5 layers hold 60.
4. Lay the prism on its side. The base is still the triangle.
5. Find two boxes at home. Guess which holds more, then measure.
6. Write the unit, cubic centimeters.

If you are stuck, ask where you would cut to get equal slices. The slice is the base.

## Common Misconceptions
- “The base is what it stands on.” The base is the shape that repeats. A tent stands on a rectangle, but its base is the triangle.
- “Length × width × height always works.” It works for boxes only. For a triangle base it is twice too large.
- “The height of the triangle is the height of the prism.” There are two heights, one in the base and one between the bases.
- “The volume is 60 square centimeters.” Volume counts cubes, so write cubic centimeters.
- “Twice as long, wide and high gives twice the volume.” It gives 8 times.

## Questions

```yaml
- question: "A tent has a triangular front 4 m wide and 3 m high. It is 5 m long. What is its volume?"
  type: multiple-choice
  options:
    - "60 cubic meters"
    - "30 cubic meters"
    - "12 cubic meters"
    - "17 cubic meters"
  answer: 1
  explanation: "The front is 4 × 3 ÷ 2 = 6 square meters, and 6 × 5 = 30. The number 60 forgets the half, and 12 comes from adding."

- question: "A box is 3 cm by 4 cm by 10 cm. What has the value 120 cubic centimeters?"
  type: multiple-choice
  options:
    - "the area of its largest side"
    - "the area of all its sides"
    - "its volume"
    - "the length of all its edges"
  answer: 2
  explanation: "3 × 4 × 10 = 120. The largest side is 40 square cm, all sides together 164 square cm, and all edges 68 cm."

- question: "V = B × h works only when the base is a rectangle."
  type: true-false
  answer: false
  explanation: "One layer has as many cubes as the base has squares, for any shape."

- question: "When a triangular prism lies on one of its rectangles, its base is still the triangle."
  type: true-false
  answer: true
  explanation: "The base is the shape that repeats. Turning the prism does not change it."

- question: "Why is the volume of a prism the area of the base times the height?"
  type: short-answer
  answer: "A layer 1 unit thick has as many cubic units as the base has square units. There are h such layers on top of each other."
  explanation: "All layers are equal in a prism, so one layer times their number gives everything."
```

## Explainer

Picture a box filled with small cubes. The cubes lie in rows, the rows make a layer, and the layers stack up. To count them, find one layer and multiply.

A **prism** is any solid with two equal, parallel ends and the same shape all the way between. The ends are its **bases**. Cut across anywhere, and you get that shape again.

One layer 1 unit thick holds as many cubes as the base has squares. Some cubes may be cut, and then you count the parts. With h layers, the **volume** is V = B × h.

Here is a worked example. A tent has a front triangle 2 m wide and 1.5 m high. It is 3 m long.

The base is the triangle:
2 × 1.5 ÷ 2 = 1.5 square meters
The height of the prism is the length of the tent:
1.5 × 3 = 4.5 cubic meters
A box around the tent would hold 9 cubic meters. The tent is half of it.

To find the base, look for the two equal faces that lie opposite each other. It does not matter which side the prism stands on.

A stack of paper shows one more thing. Push it so that it leans. The same sheets are still there, so the volume is the same. What counts is the height straight up, not the slanted edge.

You can also work backward. A prism with volume 84 and height 7 has a base of 84 ÷ 7 = 12.

Watch the units. One cubic meter is 100 × 100 × 100 = 1,000,000 cubic centimeters. One liter is 1,000 cubic centimeters.

A base can have any shape. An L-shaped base can be cut into two rectangles. Add their areas, then multiply by the height. For parts of 8 and 6 and a height of 5, that is 14 × 5 = 70.
