---
id: arc-length-circles
title: Arc Length of Circles
domain: mathematics
course: geometry
prerequisites:
  - id: central-angles-and-arcs
    type: hard
  - id: proportions
    type: hard
builds-toward:
  - sector-area
  - radian-measure
tags: [circles, arc-length, circumference, proportionality]
stage: abstract-reasoning
status: validated
---

# Arc Length

## Core Idea
Arc length tells how far it is along a piece of a circle. The central angle tells which part of the circle it is: angle ÷ 360. So arc length = (angle/360) × 2πr. Degrees tell the part, and centimeters tell the length. That is why two arcs of 60° can have different lengths.

## How It's Best Learned
1. Ask first which part of the circle you have. An angle of 90° is a quarter, 60° a sixth, 45° an eighth.
2. Find the whole way around: 2πr. If you know the diameter, halve it first.
3. Take that part. With r = 12 and 60°, one sixth of 24π is 4π, about 12.6 with π ≈ 3.14.
4. Check that the arc is shorter than the whole way around.
5. Go backward too. An arc of 6π with radius 12 is 6π of 24π. That is a quarter, so the angle is 90°.
6. Lay a string along the arc of a plate and compare.

If you are stuck, draw the whole circle around the arc. Count how many such arcs fill it.

## Common Misconceptions
- “This arc is 60° long.” 60° is its measure. Its length is in cm.
- “Equal angles give equal arcs.” Only on equal circles.
- “For r = 6 and 90°, take a quarter of 36π.” 36π is the area. The way around is 12π.
- “The circle is 20 across, so the way around is 2 × π × 20.” 20 is the diameter, so it is 20π.
- “A 60° arc is as long as the radius.” Its chord is. The arc is a little longer.

## Questions

```yaml
- question: "One circle has a radius of 2 cm, another of 6 cm. Each has an arc of 90°. How do the lengths compare?"
  type: multiple-choice
  options:
    - "Both are equal, since both have 90°."
    - "The larger one is 9 times as long."
    - "The larger one is 3 times as long."
    - "The larger one is 4 cm longer."
  answer: 2
  explanation: "The arcs are π cm and 3π cm: the same part of a way around that is 3 times as long. The difference is 2π cm, not 4 cm."

- question: "A circle has a radius of 10 cm. How long is an arc of 72°?"
  type: multiple-choice
  options:
    - "4π cm"
    - "2π cm"
    - "20π cm"
    - "8π cm"
  answer: 0
  explanation: "An arc of 72° is a fifth, and a fifth of 20π is 4π. The number 2π is a fifth of 10π. The number 20π is the whole way around. The number 8π comes from using 20 as the radius."

- question: "Two arcs with the same central angle always have the same length."
  type: true-false
  answer: false
  explanation: "An arc of 60° is π cm long with radius 3 cm, but 3π cm with radius 9 cm."

- question: "If the radius doubles and the angle stays, the arc becomes twice as long."
  type: true-false
  answer: true
  explanation: "The way around doubles, and the arc is the same part of it."

- question: "An arc of 45° is 3 cm long. How far is it around the circle, and why?"
  type: short-answer
  answer: "24 cm. An angle of 45° is one eighth of 360°, so 8 such arcs fill the circle: 8 × 3 = 24."
  explanation: "Find the part first, then the whole."
```

## Explainer

Two runners take the same bend. The outer runner runs farther, although both turn through the same angle. Arc length explains it.

An **arc** is a piece of a circle. You can ask two different things about it. Which part of the circle is it? You answer in degrees. How far is it along the arc? You answer in centimeters or meters.

The way around a whole circle is 2πr, where r is the radius. The angle at the center tells the part: angle ÷ 360. Put them together:

arc length = (angle/360) × 2πr

**Worked example.** The radius is 9 cm and the angle is 80°.

- The part is 80/360 = 2/9.
- The whole way around is 2 × π × 9 = 18π cm.
- The arc is 2/9 × 18π = 4π cm.
- With π ≈ 3.14 that is about 12.6 cm.
- Check: 2/9 is a little less than a quarter. A quarter would be 4.5π, so 4π fits.

You can also go backward. An arc is 6π cm long, and the radius is 12 cm.

- The whole way around is 24π cm.
- The part is 6π ÷ 24π = 1/4.
- A quarter of 360° is 90°.

Why does the radius count? Keep the angle and double the radius.

- The old arc is (angle/360) × 2πr.
- The new radius is 2r.
- The new arc is (angle/360) × 2π × 2r.
- That is 2 × the old arc.
- So the arc doubles, for every angle and every circle.

This settles the runners. The outer one has a larger radius, so the same angle gives a longer arc.

One more arc is worth knowing. Join the ends of a 60° arc with a straight line, called a **chord**. The chord and two radii make a triangle with three equal sides. So the chord is as long as the radius. The arc goes around, so it is a little longer: about 1.05 radii. An arc of exactly one radius has about 57°. This is the idea behind radians, another unit for angles that you meet later.
