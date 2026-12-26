---
id: regular-polygons
title: Regular Polygons
domain: mathematics
course: geometry
prerequisites:
  - id: polygon-angle-sums
    type: hard
builds-toward:
  - area-of-regular-polygons
tags: [polygons, regular-polygons, symmetry, interior-angles]
stage: abstract-reasoning
status: validated
---

# Regular Polygons

## Core Idea
A polygon is a closed shape with straight sides. It is regular when all sides are equal and all angles are equal: both. Walking around it, each turn is 360° divided by the number of sides. Each inside angle is 180° minus this turn. Only regular shapes with three, four or six sides can cover a floor alone.

## How It's Best Learned
1. For 5 sides, each turn is 360 / 5 = 72. Each inside angle is 180 − 72 = 108.
2. Make a list for 3 to 10 sides. What happens to the inside angle?
3. Check with the sum: (5 − 2) · 180 = 540 and 540 / 5 = 108.
4. Draw one by going and turning. Does it close?
5. Look for shapes with equal sides but unequal angles. Then look for the opposite kind.
6. Fold to find mirror lines. A regular shape with 5 sides has 5, one with 6 sides has 6.

If you are stuck, find the turn first. It is just 360 divided by n.

## Common Misconceptions
- “All sides are equal, so it is regular.” A slanted rhombus has equal sides but is not.
- “All angles are equal, so it is regular.” A long rectangle is not.
- “(n − 2) · 180° is one angle.” It is the sum of all of them, so divide by n.
- “Every regular shape can tile a floor.” With five sides, 108° does not fit into 360° evenly.
- “Mirror lines always pass two corners.” With an odd number of sides, each passes a corner and a side’s middle.

## Questions

```yaml
- question: "A rhombus has four equal sides and angles of 70° and 110°. Is it regular?"
  type: multiple-choice
  options:
    - "Yes, its sides are equal."
    - "No, its angles differ."
    - "Yes, it has four sides."
    - "No, it has too few sides."
  answer: 1
  explanation: "Regular needs both equal sides and equal angles. This rhombus has only equal sides."

- question: "Why can regular hexagons cover a floor alone, but regular pentagons cannot?"
  type: multiple-choice
  options:
    - "They have more mirror lines."
    - "They have an even number of sides."
    - "Their angle fits into 360° evenly."
    - "Their sides are longer."
  answer: 2
  explanation: "For hexagons 360 / 120 = 3, but 360 / 108 is about 3.33. An even number is not the reason: octagons have angles of 135° and leave a gap."

- question: "In a regular polygon each exterior angle is 360° divided by the number of sides."
  type: true-false
  answer: true
  explanation: "All turns together make one full turn, and here they are all equal."

- question: "Every polygon with equal sides is regular."
  type: true-false
  answer: false
  explanation: "A slanted rhombus has equal sides but unequal angles. The sentence is true only for triangles."

- question: "Which regular polygons can cover a floor alone, and how do you know that there are no others?"
  type: short-answer
  answer: "Those with 3, 4 and 6 sides, since 60°, 90° and 120° fit into 360° six, four and three times. The 108° of five sides does not fit. With more than 6 sides the angle is over 120°, so three are too many. Two would need 180° each."
  explanation: "Around a point at least three corners must meet."
```

## Explainer

A stop sign, a honeycomb cell, a coin with corners: many of them have equal sides and equal angles. A closed shape with straight sides is called a polygon. When all its sides and all its angles are equal, it is regular.

You need both. A slanted rhombus has only equal sides. A long rectangle has only equal angles. Triangles are the exception: there, equal sides give equal angles, and equal angles give equal sides.

How large is each angle? Walk once around the shape. Your turns add up to 360°. With n equal turns, each is 360° / n. The inside angle is 180° minus the turn. This gives the same as (n − 2) · 180° / n.

Here is an example. A regular shape has 8 sides.

Each turn is 360 / 8 = 45.
Each inside angle is 180 − 45 = 135.
Check with the sum: (8 − 2) · 180 = 1080, and 1080 / 8 = 135.

You can go backward too. An inside angle of 140° means turns of 40°, and 360 / 40 = 9 sides. An inside angle of 100° means turns of 80°, and 360 / 80 = 4.5. No such shape exists.

A regular shape has as many mirror lines as it has sides. With an odd number of sides, each mirror line passes a corner and the middle of the opposite side. With an even number, half of them pass two corners and half pass two middles of sides.

Now cover a floor with one kind of shape. Around each point the angles must make exactly 360°.

6 · 60 = 360
4 · 90 = 360
3 · 120 = 360

Three pentagons give 3 · 108 = 324, which leaves a gap. Above 6 sides, three angles are more than 360°. So only triangles, squares and hexagons work.
