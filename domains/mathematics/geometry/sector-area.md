---
id: sector-area
title: Sector Area
domain: mathematics
course: geometry
prerequisites:
  - id: arc-length-circles
    type: hard
  - id: central-angles-and-arcs
    type: hard
builds-toward:
  - radian-measure
tags: [circles, sector-area, proportionality]
stage: abstract-reasoning
status: validated
---

# Sector Area

## Core Idea
A sector is a slice of a circle, made of two radii and the arc between them. It is the same part of the circle as its angle is of 360°. So area = (angle/360) × πr². The crust is a length and uses 2πr. The slice is an area and uses πr².

## How It's Best Learned
1. Fold a paper circle twice. Each of the four sectors has 90° and a quarter of the area.
2. Ask which part you have: angle ÷ 360.
3. Find the whole area, πr². If you know the diameter, halve it first.
4. Take that part. With r = 6 and 120°, a third of 36π is 12π, about 37.7 with π ≈ 3.14.
5. Write square units.
6. Go backward too. An area of 10π out of 100π is a tenth, so the angle is 36°.

If you are stuck, say aloud “crust or slice?”, and then “which part?”

## Common Misconceptions
- “(60/360) × 2πr is the slice.” That is the crust. The slice uses πr².
- “Twice the radius, twice the slice.” Four times, for the same angle.
- “6² is 12.” It is 6 × 6 = 36.
- “With the arc I know the area.” You need the radius too: area = arc × radius ÷ 2.
- “The circle is 12 across, so its area is 144π.” The radius is 6, so it is 36π.

## Questions

```yaml
- question: "A sector has a radius of 4 cm and an angle of 90°. How large is it?"
  type: multiple-choice
  options:
    - "2π square cm"
    - "4π square cm"
    - "16π square cm"
    - "8π square cm"
  answer: 1
  explanation: "It is a quarter of 16π. The number 2π belongs to the arc, 16π is the whole circle, and 8π is half of it."

- question: "Two sectors have an angle of 120°. One radius is 6 cm, the other 12 cm. How do the areas compare?"
  type: multiple-choice
  options:
    - "The larger one has twice the area."
    - "Both have the same area, a third."
    - "The larger one has 6 times the area."
    - "The larger one has 4 times the area."
  answer: 3
  explanation: "The areas are 12π and 48π square cm. The radius doubles, so r² becomes 4 times as large."

- question: "If the angle of a sector doubles and the radius stays, its area and its arc both double."
  type: true-false
  answer: true
  explanation: "Both are the same part, angle/360, of the whole. Twice the angle means twice the part of the same circle."

- question: "The length of its arc alone tells you the area of a sector."
  type: true-false
  answer: false
  explanation: "You need the radius too: area = arc × radius ÷ 2. An arc of 10 cm fits a long thin slice and a short wide one."

- question: "Why does the area of a sector use r², but its arc only r?"
  type: short-answer
  answer: "The arc is a length: a part of the way around, 2πr. The sector is an area: a part of the whole area, πr². For an area two lengths are multiplied."
  explanation: "Twice the radius makes the arc twice as long and the area four times as large."
```

## Explainer

Which is more, a quarter of a small pizza or a twelfth of a large one? You can calculate it.

A **sector** is a slice of a circle: two radii and the arc between them. The arc is its crust. The slice itself is an area. A whole circle has the area πr², where r is the radius. A sector is the part angle ÷ 360 of it:

sector area = (angle/360) × πr²

**Worked example.** The small pizza has a radius of 10 cm, and its slice has 90°.

- The part is 90/360 = 1/4.
- The area is 1/4 × 100π = 25π, about 78.5 square cm with π ≈ 3.14.

The large pizza has a radius of 20 cm, and its slice has 30°.

- The part is 30/360 = 1/12.
- The area is 1/12 × 400π = 100/3 π, about 104.7 square cm.

The slice of the large pizza is larger, although its angle is only a third of 90°.

Keep slice and crust apart. Take r = 6 and 60°.

- The arc is 1/6 × 12π = 2π cm.
- The area is 1/6 × 36π = 6π square cm.

There is a second way to the area.

- The sector is (angle/360) × π × r × r.
- The arc is (angle/360) × 2 × π × r.
- So half of the arc is (angle/360) × π × r.
- Times r, that gives the sector.
- So sector area = arc × radius ÷ 2, for every angle and radius.

It also looks right. Cut a slice into very thin slices. Lay them side by side, tip up, tip down. You get nearly a rectangle, half the arc long and one radius high.

One more piece has its own name. A straight line joins the two ends of the arc, the **chord**. The part between chord and arc is a **segment**. Find it as sector minus triangle. With r = 4 and 90°, that is 4π − 8, about 4.6.
