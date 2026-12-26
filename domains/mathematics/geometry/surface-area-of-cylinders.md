---
id: surface-area-of-cylinders
title: Surface Area of Cylinders
domain: mathematics
course: geometry
prerequisites:
  - id: circle-basics
    type: hard
  - id: arc-length-circles
    type: soft
builds-toward:
  - volume-of-prisms-and-cylinders
tags: [3d-geometry, surface-area, cylinders]
stage: abstract-reasoning
status: validated
---

# Surface Area of Cylinders

## Core Idea
The surface of a closed cylinder is two circles and a side.
Unrolled, the side is a rectangle: 2πr long and h high.
So the **surface area** is SA = 2πr² + 2πrh.
Look at the real thing: without a lid it has only one circle, and a pipe has none.

## How It's Best Learned
1. Wrap a sheet of paper once around a can. Cut it and lay it flat. It is a rectangle.
2. Measure it. Its length is the way around, 2πr.
3. Trace the circle twice.
4. Calculate for r = 3 and h = 10. The circles are 2 × 9π = 18π, and the side is 6π × 10 = 60π. Together that is 78π, about 245 square units.
5. Decide what is there: lid, bottom, both or none.
6. Write square units.

If you are stuck, say in words what you would cut out of paper to cover it.

## Common Misconceptions
- “The label is as long as the can is wide.” It goes around, 2πr, which is a little over 3 times as long.
- “The side is the whole surface.” Add the circles that are there.
- “There are always two circles.” A mug has one, and a pipe has none.
- “The diameter is 8, so the circles are 2 × π × 64.” Halve first: 2 × π × 16.
- “The surface is 78π cubic cm.” A surface has square units.

## Questions

```yaml
- question: "A closed can has a radius of 3 cm and a height of 10 cm. How large is its surface?"
  type: multiple-choice
  options:
    - "60π square cm"
    - "78π square cm"
    - "90π square cm"
    - "69π square cm"
  answer: 1
  explanation: "The circles are 2 × 9π = 18π, and the side is 6π × 10 = 60π. The number 60π leaves out the circles, 69π leaves out one circle, and 90π is the volume number."

- question: "The label of a can is laid flat. Which shape is it?"
  type: multiple-choice
  options:
    - "a rectangle as long as the can is wide"
    - "a circle as large as the lid"
    - "a rectangle as long as the way around"
    - "a rectangle twice as high as the can"
  answer: 2
  explanation: "The label goes around, so it is 2πr long. Its height stays h."

- question: "A pipe that is open at both ends has the surface 2πrh on its outside."
  type: true-false
  answer: true
  explanation: "It has no circles, only the side."

- question: "A closed can with r = 4, h = 6 has the same surface as one with r = 6, h = 4."
  type: true-false
  answer: false
  explanation: "The surfaces are 80π and 120π. The labels are equal, but the circles are larger on the second can."

- question: "Explain where the parts of 2πr² + 2πrh come from."
  type: short-answer
  answer: "2πr² is the two circles. 2πrh is the side, a rectangle 2πr long and h high."
  explanation: "Unroll the side and you see the rectangle. Its length is the way around the circle."
```

## Explainer

How much paper covers a can? To find out, take the can apart in your mind. You get a circle for the top, a circle for the bottom and one more piece, the side.

Unroll the side and lay it flat. It is a rectangle, because the side goes straight up everywhere. Its height is the height of the can, h. Its length is the way around the circle, 2πr.

Here is a worked example. A closed can is 8 cm across and 5 cm high.

Halve the way across:
r = 4
Find the two circles:
2 × π × 16 = 32π
Find the side. The way around is 8π, and the height is 5:
8π × 5 = 40π
Add them:
32π + 40π = 72π, about 226 square cm
Check it with a box around the can, 8 by 8 by 5. Its surface is 288 square cm, a bit more, as it should be.

In one formula, the **surface area** is SA = 2πr² + 2πrh. The first part is the two circles. The second part is the side.

Count only what is there. A mug with no lid has one circle. For r = 4 and h = 9 that is 72π + 16π. A pipe has only its side.

Radius and height do not count the same. With r = 4 and h = 6 the surface is 80π. With r = 6 and h = 4 it is 120π. The radius is in the circles and in the side, but the height is only in the side.

Ask what the question wants. To cover the outside, you need the surface area. To fill the inside, you need the volume.

You can also go backward. A label is 24π square cm and 6 cm high. So the way around is 24π ÷ 6 = 4π, and the radius is 2 cm. Then you can find the circles too.
