---
id: volume-of-prisms-and-cylinders
title: Volume of Prisms and Cylinders
domain: mathematics
course: geometry
prerequisites:
  - id: surface-area-of-prisms
    type: soft
  - id: surface-area-of-cylinders
    type: soft
  - id: area-of-circles
    type: hard
  - id: volume-of-prisms
    type: hard
builds-toward:
  - volume-of-pyramids-and-cones
  - volume-of-spheres
tags: [3d-geometry, volume, prisms, cylinders]
stage: abstract-reasoning
status: validated
---

# Volume of Prisms and Cylinders

## Core Idea
Volume tells how much space a solid fills. A prism or a cylinder has the same cross-section at every level. So volume = area of the base × height, V = B × h. For a cylinder the base is a circle, so V = πr²h. Measure the height straight up, also when the solid leans.

## How It's Best Learned
1. Stack ten equal coins or cards. Push the stack so that it leans: the same coins, the same volume.
2. Name the base first. A prism may lie on its side. The base is the face that is there twice, in parallel.
3. Find the area of the base: a circle πr², a triangle half of base × height.
4. Multiply by the distance between the two bases.
5. Try r = 3 and h = 5: 9π × 5 = 45π, about 141 cubic units with π ≈ 3.14.
6. Go backward: a volume of 90π with r = 3 means a height of 10.

If you are stuck, say what one layer is, then how many layers high.

## Common Misconceptions
- “V = π × r × h.” Square the radius first: the base is πr².
- “A leaning prism is longer along its edge, so it holds more.” Only the height straight up counts.
- “Twice the radius, twice the volume.” Four times, since r is squared.
- “The can is 8 across, so V = 64π × h.” Halve first: V = 16π × h.
- “Equal sheets make tubes that hold the same.” The wide tube holds more.

## Questions

```yaml
- question: "A box and a leaning prism both have a base of 24 square cm and a height of 10 cm, straight up. Which has the larger volume?"
  type: multiple-choice
  options:
    - "the box, since nothing of it leans"
    - "the prism, since its edges are longer"
    - "neither, both have 240 cubic cm"
    - "no one can tell without the slant"
  answer: 2
  explanation: "Equal slices at every level and the same height give equal volumes. The slanted edge does not count."

- question: "A cylinder has a radius of 3 cm and a height of 5 cm. What is its volume?"
  type: multiple-choice
  options:
    - "45π cubic cm"
    - "15π cubic cm"
    - "30π cubic cm"
    - "75π cubic cm"
  answer: 0
  explanation: "The base is 9π, and 9π × 5 = 45π. The number 15π forgets to square the radius, 30π is the side area, and 75π squares the height instead."

- question: "For a leaning prism you multiply the base by the length of the slanted edge."
  type: true-false
  answer: false
  explanation: "You multiply by the height straight up. The edge is longer than that."

- question: "When the radius of a cylinder doubles and the height stays, the volume becomes 4 times as large."
  type: true-false
  answer: true
  explanation: "The radius is squared: 2 × 2 = 4."

- question: "Why does the volume of a stack of cards not change when you push it so that it leans?"
  type: short-answer
  answer: "Every card keeps its size, and the stack stays as high as before. The slices are the same at every level, so the volume is the same."
  explanation: "This is Cavalieri’s principle: same height and equal cross-sections at every level give equal volumes."
```

## Explainer

How much soup fits in a can? Think in layers.

**Volume** is the space a solid fills. Picture one layer that covers the base. The height tells how many layers high the solid is. So:

V = B × h, where B is the area of the base.

Take a base of 12 square cm. One layer 1 cm thick has 12 cubic cm. Five layers have 60 cubic cm.

The base of a **cylinder** is a circle, so B = πr², and V = πr²h.

**Worked example.** A can is 8 cm across and 10 cm high.

- The radius is 8 ÷ 2 = 4.
- The base is π × 4² = 16π.
- The volume is 16π × 10 = 160π cubic cm.
- With π ≈ 3.14 that is about 502 cubic cm, half a liter.
- Check: a box of 8 by 8 by 10 has 640 and holds the can. So a bit less is right.

What if a solid leans? Push a stack of cards. At every level the card is as large as before. **Cavalieri’s principle** says it: two solids of the same height, with equal cross-sections at every level, have equal volumes. So V = B × h also holds for a leaning prism, with the height straight up.

Radius and height do not count the same. With r = 5 and h = 8 you get 200π. With r = 4 and h = 12 you get 192π. So the lower can holds more.

Here is why the radius counts twice.

- The old volume is πr²h.
- The new radius is 2r.
- Its square is (2r)² = 4r².
- The new volume is π × 4r² × h = 4 × πr²h.
- So twice the radius gives 4 times the volume, for every can.

Volume has cubic units, because three lengths are multiplied. A surface has square units. Check your unit each time.
