---
id: surface-area-of-pyramids-and-cones
title: Surface Area of Pyramids and Cones
domain: mathematics
course: geometry
prerequisites:
  - id: surface-area-of-prisms
    type: soft
  - id: pythagorean-theorem
    type: hard
  - id: area-of-regular-polygons
    type: soft
builds-toward:
  - volume-of-pyramids-and-cones
tags: [3d-geometry, surface-area, pyramids, cones, slant-height]
stage: abstract-reasoning
status: validated
---

# Surface Area of Pyramids and Cones

## Core Idea
A pyramid has one base and triangles that meet in a tip. A cone has a circle and one curved side. Surface area is the base plus the sides. A square pyramid with side s has s² + 4 × (s × l ÷ 2). A cone has πr² + πrl. Here l is the slant height. It runs down the outside and is longer than the height h inside.

## How It's Best Learned
1. Draw a net: a square with four triangles on its sides.
2. Mark the slant height l, from the tip to the middle of a side.
3. If you know only the height h, find l with a right triangle. For a cone, l² = h² + r². For a square base, use half a side in place of r.
4. Add base and sides: with s = 8 and l = 6, it is 64 + 4 × 24 = 160.
5. A cone with r = 3 and h = 4 has l = 5: 15π plus 9π is 24π, about 75.4 with π ≈ 3.14.
6. Ask what is really there. A party hat has no bottom.

If you are stuck, ask whether an ant could walk this line straight up a face to the tip. Then it is l.

## Common Misconceptions
- “A cone 4 high has the side π × 3 × 4.” The side needs the slant height, here 5.
- “The triangles are the whole surface.” Add the base, if it is there.
- “A triangle is side × slant height.” It is half of that.
- “For a side of 10, l² = 10² + 12².” From the middle to a side it is only 5, so l = 13.
- “A cone has 2 × πr², like a can.” A cone has one circle.

## Questions

```yaml
- question: "A cone has a radius of 3 cm and a height of 4 cm. How large is its curved side?"
  type: multiple-choice
  options:
    - "12π square cm"
    - "24π square cm"
    - "15π square cm"
    - "9π square cm"
  answer: 2
  explanation: "The slant height is √(9 + 16) = 5, so π × 3 × 5 = 15π. The number 12π uses the height, 24π adds the circle, and 9π is the circle alone."

- question: "The curved side of a cone is cut in a straight line up to the tip and laid flat. What do you see?"
  type: multiple-choice
  options:
    - "a triangle whose height is the height of the cone"
    - "a circle whose radius is that of the base"
    - "a rectangle as long as the way around the base"
    - "a sector whose radius is the slant height"
  answer: 3
  explanation: "Every point of the rim is one slant height away from the tip."

- question: "The slant height of a cone can be as long as its height."
  type: true-false
  answer: false
  explanation: "The slant height is the hypotenuse of a right triangle, and the radius is more than 0."

- question: "A pyramid on a square with side 8 cm and slant height 6 cm has a surface of 160 square cm."
  type: true-false
  answer: true
  explanation: "The base and four triangles give 64 + 4 × 24 = 160."

- question: "You know the radius and the height of a cone. Why must you find the slant height before the surface?"
  type: short-answer
  answer: "The curved side lies along the outside, and the slant height tells how long it is there. The height runs inside the cone. The rule l² = h² + r² gives the slant height."
  explanation: "With h in place of l, the side comes out too small."
```

## Explainer

How much paper is in a party hat? Cut it open and you will see.

A **pyramid** has one base and triangles that meet in a tip. A **cone** has a circle as its base and one curved side. The **surface area** is the base plus the sides. Each triangle of a pyramid is half of side × slant height.

The **slant height**, l, runs from the tip to the middle of a side, along the outside. The **height**, h, goes straight up inside. Together with half a side they make a right triangle.

**Worked example.** A pyramid stands on a square with side 10 cm and is 12 cm high.

- Half a side is 5.
- So l² = 5² + 12² = 169, and l = 13.
- One triangle has 10 × 13 ÷ 2 = 65.
- Four triangles have 260.
- The base has 100.
- The surface is 360 square cm.
- Check: with 12 in place of 13 you would get 340, which is too small.

Why is the side of a cone πrl?

- Roll the side flat. It becomes a **sector**, a slice of a circle, with radius l.
- Its arc was the rim of the cone, so it is 2πr long.
- A sector has half of arc × radius.
- So it has half of 2πr × l.
- That is πrl.

A whole cone has πr² + πrl. Take r = 3 and h = 4. Then l = 5, and the surface is 9π + 15π = 24π.

Always count what is there. A party hat has no bottom, so it has only πrl. A roof has no floor, so you add only its triangles. A post that stands on the ground has no face you can paint underneath.

The two heights answer two questions. The slant height tells how long a face is on the outside. The height tells how far the tip is above the base. For a surface you need the slant height. If you only know h, find l first with the right triangle inside.
