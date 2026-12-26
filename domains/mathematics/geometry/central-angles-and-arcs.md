---
id: central-angles-and-arcs
title: Central Angles and Arcs
domain: mathematics
course: geometry
prerequisites:
  - id: circle-basics
    type: hard
  - id: angle-basics-and-classification
    type: hard
builds-toward:
  - inscribed-angles
  - arc-length
  - sector-area
tags: [circles, central-angles, arcs, arc-measure]
stage: abstract-reasoning
status: validated
---

# Central Angles and Arcs

## Core Idea
A **central angle** has its corner at the center of a circle.
The piece of the circle between its sides is its **arc**, with the same number of degrees. The whole circle has 360°.
Under 180° is a minor arc, 180° a semicircle, over 180° a major arc.
The length of an arc depends on the radius too: angle/360 × 2πr.

## How It's Best Learned
1. Draw a circle. Draw two radii with 60° between them. The arc between them has 60°.
2. Find the other arc: 360 − 60 = 300°.
3. Ask which part the small arc is: 60/360 = 1/6.
4. Find a length. With radius 9, the arc is 1/6 of 18π, which is 3π, about 9.4.
5. Draw a larger circle around the same center. The degrees stay the same, but the arc is longer.
6. Use a clock. One hour mark is 30°, and one minute is 6°.

If you are stuck, write the arc as a fraction of the whole circle.

## Common Misconceptions
- “An arc of 60° is 60 cm long.” Degrees tell the part of the circle, not the length.
- “The larger circle has more degrees.” Every circle has 360°.
- “The rest is 180 − 110.” Both arcs make 360°, so the rest is 250°.
- “Arc length is a part of πr².” It is a part of 2πr. The area is πr².
- “Arc AB is always the short one.” People often mean that, but make it clear: name a point on the arc.

## Questions

```yaml
- question: "A circle has a radius of 9 cm. How long is an arc of 40°?"
  type: multiple-choice
  options:
    - "9π cm"
    - "2π cm"
    - "40 cm"
    - "18π cm"
  answer: 1
  explanation: "40/360 is 1/9, and 1/9 of 18π is 2π. The number 9π is a ninth of the area, 18π is the whole way around, and 40 counts degrees."

- question: "The minor arc AB has 110°. How many degrees does the major arc have?"
  type: multiple-choice
  options:
    - "70°"
    - "110°"
    - "250°"
    - "290°"
  answer: 2
  explanation: "Both arcs make the whole circle, so 360 − 110 = 250."

- question: "Two arcs of 60° always have the same length."
  type: true-false
  answer: false
  explanation: "They are the same part of their circles, but on a larger circle the arc is longer."

- question: "The degrees of an arc are the same as the degrees of its central angle."
  type: true-false
  answer: true
  explanation: "That is how the measure of an arc is defined."

- question: "A pizza is cut into 8 equal slices and has a radius of 16 cm. How large is the angle of a slice, and how long is its crust?"
  type: short-answer
  answer: "The angle is 360 ÷ 8 = 45°. The crust is 1/8 of 32π = 4π, about 12.6 cm."
  explanation: "The angle and the crust are the same part, one eighth, of the full turn and of the way around."
```

## Explainer

Cut a round pizza into slices. Each slice has an angle at the tip, a curved crust and an area. This page is about how the three belong together.

A **central angle** has its corner at the center of a circle. Its two sides cut off a piece of the circle, called an **arc**. The arc has the same number of degrees as the angle. That is useful, because it does not depend on the size of the circle.

A full circle has 360°. An arc under 180° is a **minor arc**. An arc of exactly 180° is a **semicircle**, or half circle. An arc over 180° is a **major arc**.

Degrees do not tell how long an arc is. For length, take the same part of the way around, which is 2πr.

Here is a worked example. A circle has a radius of 9 cm, and a central angle is 40°. How long is the arc?

First find the part of the circle:
40/360 = 1/9
Then find the whole way around:
2 × π × 9 = 18π cm
So the arc is 1/9 of 18π, which is 2π cm, about 6.3 cm.
Check it with the other arc. It has 320° and is 16π cm long. Together the two make 18π, so they fit.

The slice with its two straight edges is called a **sector**. Its area is the same part of the whole area: 1/9 of 81π is 9π square centimeters.

Now take two circles with radius 2 and radius 10, and give each an angle of 60°. Both arcs have 60°. But the arc on the larger circle is 5 times as long.

You meet this on a clock and in a circle graph. If 35% of a class chose soccer, the angle for soccer is 0.35 × 360 = 126°.
