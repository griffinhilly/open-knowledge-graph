---
id: proportions-in-similar-triangles
title: Proportions in Similar Triangles
domain: mathematics
course: geometry
prerequisites:
  - id: similar-triangles-aa
    type: hard
  - id: similar-triangles-sss-sas
    type: soft
  - id: proportions
    type: hard
builds-toward:
  - right-triangle-trigonometry-intro
  - coordinate-geometry-proofs
tags: [similarity, proportions, scale-factor, applications]
stage: abstract-reasoning
status: validated
---

# Proportions in Similar Triangles

## Core Idea
Similar triangles have the same shape. Every side of one is multiplied by the same number to give the other. This number is the scale factor. So one pair of matching sides gives you all the others. A line parallel to one side of a triangle cuts the other two sides in the same ratio.

## How It's Best Learned
1. Write the triangles in matching order, such as ABC and PQR.
2. Write the pairs under each other: AB and PQ, BC and QR, CA and RP.
3. Find the number from a pair you know. AB = 6 and PQ = 9 give 9 / 6 = 1.5. Use it for the others: BC = 8 gives QR = 8 · 1.5 = 12.
4. For a parallel line, draw the small and the large triangle apart. Write AD on one and AB on the other.
5. Test yourself: must the answer be larger or smaller?
6. A line that halves the angle at A meets BC at D, so that BD/DC = AB/AC.

If you are stuck, color the small triangle. Only its own sides belong in the top of the fraction.

## Common Misconceptions
- “AD/DB = DE/BC.” BC belongs to the whole triangle, so write AD/AB = DE/BC.
- “3 more here, so 3 more there.” Multiply by the same number instead.
- “The line that halves the angle halves the side.” It does so only when AB = AC.
- “The side at the left matches the side at the left.” Match by equal angles or by the order of the letters.

## Questions

```yaml
- question: "ABC and PQR are similar, in this order. AB = 6, BC = 8 and PQ = 9. Someone writes 6/9 = 8/QR. What do you say?"
  type: multiple-choice
  options:
    - "Wrong, BC matches PR."
    - "Wrong, it must be 9/6 = 8/QR."
    - "Right, and QR = 12."
    - "Right, and QR = 11."
  answer: 2
  explanation: "AB matches PQ, and BC matches QR. So QR = 8 · 9 / 6 = 12."

- question: "DE is parallel to BC, with D on AB and E on AC. AD = 4, DB = 6 and AE = 5. How long is EC?"
  type: multiple-choice
  options:
    - "7"
    - "7.5"
    - "3.3"
    - "5"
  answer: 1
  explanation: "The parts have the same ratio on both sides: 4/6 = 5/EC. So EC = 5 · 6 / 4 = 7.5."

- question: "ABC and DEF are similar, in this order. AB/DE and BC/EF are 2, but AC/DF may be 3."
  type: true-false
  answer: false
  explanation: "In similar triangles all sides have the same factor, so AC/DF is 2 as well."

- question: "To match sides, the order of the letters is safer than the place in the drawing."
  type: true-false
  answer: true
  explanation: "A triangle may be turned or flipped. ABC and DEF in this order say that A goes with D, B with E and C with F."

- question: "DE is parallel to BC, with D on AB and E on AC. Why is AD/AB = AE/AC?"
  type: short-answer
  answer: "ADE and ABC share the angle at A. The angles at D and B are equal at the parallel lines. So the triangles are similar by AA, and matching sides have the same ratio."
  explanation: "AD matches AB, and AE matches AC."
```

## Explainer

A tree is too tall to measure, but its shadow is not. Similar triangles turn a short measurement into a long one, because one number multiplies every side.

Here is an example. A stick of 1 m stands upright and has a shadow of 1.5 m. At the same time, a tree has a shadow of 12 m. How tall is the tree?

Stick and tree both stand upright, and the light comes down at the same angle. So the two triangles are similar by AA.
The factor between the shadows is 12 / 1.5 = 8.
The tree is 1 · 8 = 8 m tall.
Never look into the sun when you work with shadows.

The same idea works inside one triangle. Draw DE parallel to BC, with D on AB and E on AC. Why are the sides cut in the same ratio?

The angle at A is shared by ADE and ABC.
The angles at D and B are corresponding angles at parallel lines, so they are equal.
So ADE and ABC are similar by AA.
So AD/AB = AE/AC.

From this follows a rule for the parts: AD/DB = AE/EC. If AD = 4, DB = 6 and AE = 5, then EC = 7.5.

Take care with one trap. DE belongs to the small triangle and BC to the large one. With AD = 4 and DB = 6, the whole side AB is 10. The factor from small to large is 10 / 4 = 2.5, not 6 / 4.

The sentence turned around is true too. If a line cuts two sides in the same ratio, it is parallel to the third side.

One more rule is about angles. A line from A halves the angle there and meets BC at D. Then BD/DC = AB/AC. So D lies nearer to the end of the shorter side.
