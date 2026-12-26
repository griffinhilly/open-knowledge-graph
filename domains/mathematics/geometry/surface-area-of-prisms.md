---
id: surface-area-of-prisms
title: Surface Area of Prisms
domain: mathematics
course: geometry
prerequisites:
  - id: area-of-regular-polygons
    type: soft
  - id: polygon-angle-sums
    type: soft
  - id: surface-area-intro
    type: hard
builds-toward:
  - volume-of-prisms-and-cylinders
tags: [3d-geometry, surface-area, prisms, nets]
stage: abstract-reasoning
status: validated
---

# Surface Area of Prisms

## Core Idea
A prism has two equal, parallel bases, and the other faces join them. On an upright prism the side faces are rectangles. Laid flat, they make one large rectangle: the perimeter of the base long, the height of the prism high. So the surface area is SA = 2B + P × h. Here B is the area of one base, P its perimeter and h the distance between the bases.

## How It's Best Learned
1. Take a small empty carton. Cut it along its edges and lay it flat. This is its net.
2. Find the two bases, then the strip of side faces.
3. Measure the strip. It is as long as the way around the base.
4. Calculate a prism on a right triangle with sides 3, 4 and 5 and height 10. B = 6, P = 12, and SA = 12 + 120 = 132.
5. Ask what is really there. A box without a lid has one base only.
6. Write square units.

If you are stuck, list the faces one by one and tick them off.

## Common Misconceptions
- “One base is enough.” There are two. A box without a lid has one.
- “h is the height of the triangle.” h goes from base to base. The height of the triangle is only for B.
- “The perimeter of a 6, 8, 10 triangle is 14.” The longest side counts too: 24.
- “It holds 64, so it needs 64 square cm of paper.” Covering and filling are two different questions.
- “SA = 2B + P × h fits every prism.” It fits upright ones. A leaning prism has slanted side faces.

## Questions

```yaml
- question: "An upright prism has a base of 24 square cm with a perimeter of 20 cm. It is 5 cm high. How large is its surface?"
  type: multiple-choice
  options:
    - "124 square cm"
    - "100 square cm"
    - "148 square cm"
    - "120 square cm"
  answer: 2
  explanation: "Two bases and the sides make 2 × 24 + 20 × 5. The number 124 counts one base, 100 none, and 120 is only 24 × 5, the volume number."

- question: "The side faces of an upright prism are laid flat in one strip. What is the strip?"
  type: multiple-choice
  options:
    - "a rectangle, P long and h high"
    - "a rectangle, B long and h high"
    - "a triangle with the height h"
    - "a rectangle, 2 × P long and h high"
  answer: 0
  explanation: "Each side of the base gives a piece of the length. Together the pieces make the perimeter P."

- question: "SA = 2B + P × h holds for every upright prism, whatever shape its base has."
  type: true-false
  answer: true
  explanation: "There are always two bases, and the side faces always make a strip P long and h high."

- question: "In SA = 2B + P × h, the letter h is the height of the triangle in the base."
  type: true-false
  answer: false
  explanation: "h is the distance between the two bases. The height of the triangle is used to find B."

- question: "Why is the area of all side faces of an upright prism P × h?"
  type: short-answer
  answer: "Each side of the base carries a rectangle of height h. Side by side they make one rectangle. Its length is all sides of the base together, the perimeter P."
  explanation: "Side 1 × h + side 2 × h + side 3 × h = (side 1 + side 2 + side 3) × h."
```

## Explainer

How much cloth does a tent need? Unfold it, and you can see.

A **prism** has two equal, parallel **bases**. In an **upright** prism the other faces are rectangles. A **net** shows all faces laid flat. The **surface area** is the area of the whole net.

**Worked example.** The base is a right triangle with sides 3, 4 and 5 cm. The prism is 10 cm high.

- One base has 3 × 4 ÷ 2 = 6 square cm.
- Both bases have 12 square cm.
- The side faces are 3 × 10, 4 × 10 and 5 × 10.
- Side by side they make a strip 3 + 4 + 5 = 12 cm long and 10 cm high.
- That strip has 120 square cm.
- Together: 132 square cm.

Here is the rule for any base, with its reason.

- The sides of the base are a, b, c and so on.
- The side faces are a × h, b × h, c × h and so on.
- Their sum is (a + b + c + …) × h.
- The sum a + b + c + … is the perimeter P, the way around the base.
- So the side faces have P × h.
- With the two bases, SA = 2B + P × h.

Nothing here depends on the number of sides.

There are two different heights. One lies inside the triangle and helps you find B. The other goes from base to base and belongs in P × h.

On a leaning prism the side faces are slanted parallelograms. This formula does not fit them.

Real things need care. An open box has only one base. Two boxes glued together hide two faces. A box of 2 by 2 by 16 and a box of 4 by 4 by 4 hold the same. But they need 136 and 96 square units.

So count only the faces that are there, or the faces that the question asks you to cover.
