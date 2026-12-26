---
id: surface-area-intro
title: Introduction to Surface Area
domain: mathematics
course: prealgebra
prerequisites:
- id: area-of-rectangles
  type: hard
- id: area-of-triangles
  type: hard
- id: area-of-circles
  type: soft
- id: area-of-parallelograms
  type: soft
- id: area-of-trapezoids
  type: soft
- id: 3d-shape-properties-1st
  type: soft
builds-toward:
- surface-area-of-prisms
tags:
- surface-area
- 3d-shapes
- geometry
- nets
stage: abstract-reasoning
status: validated
---
# Introduction to Surface Area

## Core Idea
Surface area is the area of all outer faces of a solid, added up. It tells how much covers it, such as how much paint.

Unfold the solid in your mind, and the flat pattern you get is called a net. A box has three pairs of equal faces: a box 4 cm by 3 cm by 5 cm has 2 × (12 + 20 + 15) = 94 square cm. Area is counted in squares, and space inside in cubes.

## How It's Best Learned
1. Look at a closed box and name its faces: top and bottom, front and back, left and right.
2. Draw it unfolded on squared paper.
3. Write the length and width on each face.
4. Find the area of each face. For 4, 3 and 5 cm, the areas are 12, 20 and 15.
5. Add all six faces, and you get 94 square cm.
6. Ask which faces count. An open box has only five, and a label covers only the upright ones.
7. Try a prism with triangles. It has 2 triangles and 3 rectangles.

If you are stuck, number the faces 1 to 6 and check them off.

## Common Misconceptions
- “Length × width × height gives the surface.” That is the volume, the space inside.
- “Three faces are enough.” Each has a twin on the other side, so take them twice.
- “A solid is measured in cubic units.” Its faces are flat, so use square units.
- “More volume means more surface.” A box 1 by 1 by 10 has volume 10 and surface 42. A box 2 by 2 by 3 has volume 12 and surface 32.
- “Two cubes glued together have 12 faces outside.” Two are hidden, so there are 10.

## Questions

```yaml
- question: "A box is 8 cm long, 3 cm wide and 2 cm high. What is its surface area?"
  type: multiple-choice
  options:
    - "92 cubic cm"
    - "46 square cm"
    - "92 square cm"
    - "48 cubic cm"
  answer: 2
  explanation: "2 × (24 + 16 + 6) = 92, and faces are measured in square cm. The number 46 counts three faces, and 48 is the volume."

- question: "Somebody adds only the front, the top and the right side of a box. What is missing?"
  type: multiple-choice
  options:
    - "The space inside the box"
    - "The three opposite faces"
    - "The lengths of all edges"
    - "The height as one more factor"
  answer: 1
  explanation: "The faces come in three equal pairs, so the sum has to be doubled."

- question: "A net shows all faces of a solid laid out flat."
  type: true-false
  answer: true
  explanation: "Fold it up and you have the solid. The area does not change by folding."

- question: "Two solids with the same volume always have the same surface area."
  type: true-false
  answer: false
  explanation: "Take a flat slab 100 by 100 by 1 cm and a cube with edges of nearly 22 cm. Both hold 10,000 cubic cm. The slab has 20,400 square cm, the cube only about 2,800."

- question: "A fish tank has no lid. Which question asks for its surface area, which for its volume?"
  type: short-answer
  answer: "Surface area: how much glass is needed for the bottom and four walls. Volume: how much water fits in."
  explanation: "Covering is counted in squares, and filling in cubes."
```

## Explainer

Picture a cereal box taken apart and laid flat. You see one piece of cardboard. Apart from the glued flaps, its area is the surface area of the box. The flat pattern is called a net.

A box has six faces in three pairs: top and bottom, front and back, left and right.

Here is one example from start to end. A box is 6 cm long, 2 cm wide and 3 cm high. The top is 6 × 2 = 12. The front is 6 × 3 = 18. One side is 2 × 3 = 6. These three add up to 36. Each has a partner, so double it: 72 square cm.

As a formula it is 2 × l × w + 2 × l × h + 2 × w × h, with length l, width w and height h.

A cube is easier, since its 6 faces are equal. Other solids have other nets. A prism with triangle ends has 2 triangles and 3 rectangles. A pyramid on a square has 1 square and 4 triangles.

Always ask which faces count. An open box has no lid. A label covers only some faces. When you paint the walls of a room, you leave out the floor and the ceiling.

Surface and volume are different things. Take 8 small cubes. In one row, they show 34 squares on the outside. Built as one big cube, they show only 24. The space they fill is the same. Double all edges, and each face has 4 times the area. So the surface is 4 times as large, and the volume 8 times.

So count surface in squares and volume in cubes.
