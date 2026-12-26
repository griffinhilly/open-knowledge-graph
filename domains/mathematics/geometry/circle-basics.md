---
id: circle-basics
title: "Circle Basics: Radius, Diameter, and Chord"
domain: mathematics
course: geometry
prerequisites:
  - id: segment-and-distance
    type: hard
builds-toward:
  - central-angles-and-arcs
  - inscribed-angles
  - tangent-lines-to-circles
  - conic-sections-circles
tags: [circles, radius, diameter, chord, definitions]
stage: abstract-reasoning
status: validated
---

# Circle Basics: Radius, Diameter, and Chord

## Core Idea
A circle is all the points at one fixed distance, the **radius**, from the **center**.
The **diameter** goes across through the center and is twice the radius.
A **chord** joins two points of the circle, and an **arc** is a piece of its line.
A **tangent** touches it in one point.
The distance around is C = 2πr, and the area inside is A = πr².

## How It's Best Learned
1. Draw a circle with a string or a strip of cardboard. Measure from the center to five points on it.
2. Draw a radius, a diameter and another chord. Measure them. The chord through the center is the longest.
3. Lay a string around three round things. Divide the distance around by the distance across. It is always a little over 3.
4. Use it. With radius 5, the way around is 10π, about 31.4. The area is 25π, about 78.5.
5. Is a point 6 away from the center inside a circle with diameter 10? The radius is 5, so no.
6. Take center (1, 2), radius 5 and point (5, 5). It is 4 across and 3 up. 4² + 3² = 25 = 5², so it lies on the circle. Under 25 is inside, over 25 is outside.

If you are stuck, write down the radius first, whatever you are given.

## Common Misconceptions
- “The diameter is 10, so the area is 100π.” Halve first: the radius is 5, and the area is 25π.
- “Every line across is a diameter.” Only a chord through the center is one.
- “The circle is the whole round area.” The circle is the line. The inside is called the disk.
- “π is larger for large circles.” Around divided by across is the same for all circles.
- “C = πr².” That is the area. The distance around is a length, 2πr.

## Questions

```yaml
- question: "A chord goes through the center of a circle. What else is it called?"
  type: multiple-choice
  options:
    - "a semicircle"
    - "a tangent"
    - "a diameter"
    - "an arc"
  answer: 2
  explanation: "A diameter is a chord through the center, and it is the longest of all chords. A semicircle is half of the line of the circle."

- question: "A circle has a diameter of 10 cm. What is its area?"
  type: multiple-choice
  options:
    - "100π square cm"
    - "25π square cm"
    - "10π square cm"
    - "20π square cm"
  answer: 1
  explanation: "The radius is 5, and π × 5 × 5 = 25π. The number 100π squares the diameter, and 10π is the distance around."

- question: "The center of a circle is at (0, 0) and its radius is 5. Which point lies on the circle?"
  type: multiple-choice
  options:
    - "(3, 4)"
    - "(5, 5)"
    - "(2, 3)"
    - "(4, 4)"
  answer: 0
  explanation: "On the circle means exactly 5 away. For (3, 4), 9 + 16 = 25 = 5 × 5. The points (5, 5) and (4, 4) are farther, and (2, 3) is nearer."

- question: "Around ÷ across gives a larger number for a larger circle."
  type: true-false
  answer: false
  explanation: "It is π, about 3.14, for every circle."

- question: "What is the difference between a chord and a diameter?"
  type: short-answer
  answer: "A chord joins any two points of the circle. A diameter is a chord that passes through the center, so it is the longest one, twice the radius."
  explanation: "Every diameter is a chord, but not every chord is a diameter."
```

## Explainer

Why is a wheel round? Every point of the rim is equally far from the axle, so the axle rides at one height.

That is the whole idea of a circle. A **circle** is all the points at one fixed distance, the **radius**, from the **center**. A point closer than the radius is inside. A point farther away is outside. The circle itself is only the line, and the space inside is called the disk.

The parts have names. A radius is a straight piece from the center to the line. A **chord** joins two points of the line. A **diameter** is a chord through the center. An **arc** is a curved piece of the line. A **sector** is a slice between two radii. A **tangent** is a straight line that touches the circle in one point only.

The diameter is the longest chord. It is two radii in one straight line. For any other chord, two radii reach its ends and make a bend. The straight chord is shorter than that bent way.

Divide the distance around by the distance across. You get the same number for every circle: **pi**, written π. The value 3.14 is only rounded. So the distance around is C = 2πr. The area of the disk is A = πr².

Here is a worked example. A round pool is 8 m across.

The radius is half of that:
8 ÷ 2 = 4 m
The distance around is:
2 × π × 4 = 8π, about 25.1 m
The area is:
π × 4 × 4 = 16π, about 50.3 square meters
Check the units. The way around is a length, in meters. The area is in square meters.

What if the radius were twice as long? The distance around would double. The area would be four times as large, since both directions grow.

The radius is half the diameter, so you can write the way around in two ways: π × d or 2 × π × r.
