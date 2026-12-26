---
id: volume-of-pyramids-and-cones
title: Volume of Pyramids and Cones
domain: mathematics
course: geometry
prerequisites:
  - id: volume-of-prisms-and-cylinders
    type: hard
  - id: surface-area-of-pyramids-and-cones
    type: soft
builds-toward:
  - volume-of-spheres
tags: [3d-geometry, volume, pyramids, cones, one-third]
stage: abstract-reasoning
status: validated
---

# Volume of Pyramids and Cones

## Core Idea
A pyramid and a cone run to a tip, so they hold less than a prism or a cylinder. With the same base and the same height, they hold exactly one third. So V = 1/3 × B × h, and for a cone V = 1/3 × πr²h. The height h goes straight up to the tip, not along the slanted side.

## How It's Best Learned
1. Name the base and find its area B.
2. Find the height straight up. With a slant height l, use the right triangle inside. For a cone, h² = l² − r². For a square base, take half a side in place of r.
3. Multiply B × h. That is the full prism or cylinder.
4. Take a third.
5. Try r = 3 and h = 7: 9π × 7 = 63π, and a third is 21π, about 65.9 with π ≈ 3.14.
6. Test it with a paper cone and a paper tube of the same base and height. Three cones of rice fill the tube.

If you are stuck, draw the full prism around the pyramid.

## Common Misconceptions
- “For r = 3 and h = 7 the cone has 63π.” That is the cylinder. The cone has 21π.
- “It is pointed, so it is half.” It narrows in two directions at once: one third.
- “I take the 5 cm along the face.” The height goes straight up: 4 cm for a base with side 6.
- “Half as high, half as full.” Water up to half the height of a cone on its tip is only 1/8.
- “The base is always a square.” It can be any shape. Find its area first.

## Questions

```yaml
- question: "A cone and a cylinder have the same base, radius 3 cm, and the same height, 7 cm. What is the volume of the cone?"
  type: multiple-choice
  options:
    - "63π cubic cm"
    - "21π cubic cm"
    - "31.5π cubic cm"
    - "7π cubic cm"
  answer: 1
  explanation: "The cylinder has 9π × 7 = 63π, and the cone a third of it. The number 31.5π would be a half, and 7π forgets to square the radius."

- question: "A pyramid has a square base with side 6 cm. Its slant height is 5 cm. What is its volume?"
  type: multiple-choice
  options:
    - "60 cubic cm"
    - "144 cubic cm"
    - "72 cubic cm"
    - "48 cubic cm"
  answer: 3
  explanation: "Half a side is 3, so h² = 25 − 9 = 16 and h = 4. A third of 36 × 4 is 48. The number 60 uses the slant height, 144 is the full prism, and 72 is half of it."

- question: "A cone holds half as much as a cylinder with the same base and height."
  type: true-false
  answer: false
  explanation: "It holds one third."

- question: "In a cone the slant height is longer than the height."
  type: true-false
  answer: true
  explanation: "The slant height is the hypotenuse of a right triangle, and the height is a leg."

- question: "Three equal pyramids can be put together to make a cube. What does this tell you about their volume?"
  type: short-answer
  answer: "Each has one third of the cube. Its base is a face of the cube, and its height is an edge. So V = 1/3 × base × height for this pyramid."
  explanation: "Equal parts share the whole equally. For other pyramids you also need the idea of equal cross-sections."
```

## Explainer

You have an ice cream cone and a cup, equally wide and equally high. How many cones fill the cup? Three.

The rule for a solid with a tip is V = 1/3 × B × h. Here B is the area of the base. The height h goes straight up to the tip.

Why a third? Here is a proof for one special pyramid.

- Take a cube with edge a.
- Choose one corner of the cube as the tip.
- Three faces of the cube do not touch this corner.
- Join the tip to each of these three faces. You get three pyramids.
- They fill the cube without gap or overlap.
- Turn the cube around the line from the tip to the opposite corner. A third of a turn carries each pyramid onto the next, so they are equal.
- So each has the volume a³ ÷ 3.
- Its base is a² and its height is a. So V = 1/3 × base × height.

The rule holds for all other pyramids and cones too. That needs **Cavalieri’s principle**: solids of the same height, with equal cross-sections at every level, have equal volumes. Pouring rice supports the rule, but does not prove it.

**Worked example.** A pyramid on a square with side 10 cm has a slant height of 13 cm.

- Half a side is 5 cm.
- So h² = 13² − 5² = 169 − 25 = 144, and h = 12 cm.
- The base has 100 square cm.
- The full prism would have 100 × 12 = 1,200.
- The pyramid has 1,200 ÷ 3 = 400 cubic cm.
- Check: with 13 in place of 12 the result would be too large.

One surprise: a cone stands on its tip, filled to half its height. The water is a cone with half the radius and half the height. So it is 1/2 × 1/2 × 1/2 = 1/8 of the full cone.
