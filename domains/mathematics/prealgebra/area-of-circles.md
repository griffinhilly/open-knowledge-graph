---
id: area-of-circles
title: Area of Circles
domain: mathematics
course: prealgebra
prerequisites:
- id: circumference
  type: hard
- id: exponents-intro
  type: soft
builds-toward:
- surface-area-intro
- volume-of-prisms-and-cylinders
tags:
- area
- circles
- pi
- geometry
stage: abstract-reasoning
status: validated
---
# Area of Circles

## Core Idea
The area of a circle is how much flat surface it covers.
You find it as pi times the radius times the radius: A = πr².
The radius goes from the center to the edge, half of the way across.
Pi is a little more than 3, and 3.14 is close to it but not exact.
A circle with twice the radius has four times the area.

## How It's Best Learned
1. Draw around a mug on squared paper. Mark the center and the radius.
2. Draw a square with the radius as its side. How often would it fit into the circle? A little more than 3 times.
3. Find an area. With a radius of 3 cm, 3 × 3 = 9, so the area is 9π. With 3.14 that is about 28.26 square centimeters.
4. Now start with the way across, 10 cm. Halve it first: 5. The area is 25π.
5. Go backward from 49π. Which number times itself is 49? The radius is 7.
6. Each time, say what is asked: the surface (the area) or the way around (the circumference).

If you are stuck, draw the radius and write its length on it before you use a rule.

## Common Misconceptions
- “A circle 10 cm across has the area 100π.” The radius is 5 cm, so the area is 25π.
- “5² is 10.” It means 5 × 5 = 25.
- “πr² is the way around.” That is the area, in square units. The way around is 2πr.
- “Twice the radius, twice the area.” The area becomes four times as large.
- “The area is exactly 78.5.” With 3.14 for pi, it is only about 78.5.

## Questions

```yaml
- question: "Circle A has a radius of 3 cm and circle B a radius of 6 cm. The area of B is how many times the area of A?"
  type: multiple-choice
  options:
    - "2 times"
    - "3 times"
    - "4 times"
    - "6 times"
  answer: 2
  explanation: "The areas are 9π and 36π, and 36 ÷ 9 = 4. Circle B is twice as long and twice as wide. The factor 2 is true only for the way around."

- question: "A circle has a diameter of 10 cm. Which calculation gives its area?"
  type: multiple-choice
  options:
    - "π × 10² = 100π square cm"
    - "π × 5² = 25π square cm"
    - "2π × 10 = 20π square cm"
    - "π × 5 = 5π square cm"
  answer: 1
  explanation: "The diameter is 10 cm, so the radius is 5 cm. The area is π × 5² = 25π, about 78.5 square cm. With 10 in place of 5, the answer is four times too large. The answer 5π forgets to square the radius, and 20π mixes up two rules."

- question: "Doubling the radius of a circle doubles its area."
  type: true-false
  answer: false
  explanation: "Take radius 3. The area is 9π. Now take radius 6. The area is 36π, which is four times as much. The distance around does double, from 6π to 12π."

- question: "Cut a circle into many thin wedges and lay them side by side, points up and down in turn. The shape is nearly a rectangle with height r and length πr."
  type: true-false
  answer: true
  explanation: "The more wedges you cut, the closer the shape comes to a rectangle. Its height is the radius r. Its length is half of the way around the circle, which is πr. So the area is r × πr = πr²."

- question: "Why does a circle with twice the radius have four times the area, and not twice?"
  type: short-answer
  answer: "The radius is multiplied by itself: 2r × 2r = 4 × r × r."
  explanation: "The circle grows in two directions. The way around has the radius only once, so it only doubles. In the same way, a picture printed twice as wide and twice as high needs four times the ink."
```

## Explainer

You can measure a circle in two ways. The way around it, called the **circumference**, tells how long the edge is. The **area** tells how much flat surface is inside.

The **radius** goes from the center of the circle to its edge. Pi, written π, is a little more than 3. The number 3.14 is close to it, but it is only an approximation. The rule for the area is pi times the radius times the radius. You write it A = πr².

Here is why it works. Picture a circle cut into many thin wedges, like slices of pie. Lay them side by side, one point up, the next point down. Together they make nearly a rectangle. Its height is the radius r. Half of the circle’s edge lies along the top and half along the bottom. So its length is half the way around, which is πr. The area is r × πr = πr². The thinner the wedges, the closer the shape comes to a rectangle.

Always use the radius, not the way across. If you know the way across, halve it first.

Here is a worked example. A round table is 80 cm across. How large is its top?

Halve the distance across to get the radius:
80 ÷ 2 = 40 cm
Multiply the radius by itself:
40 × 40 = 1,600
So the area is exactly 1,600π square centimeters. With 3.14 for pi, it is about 5,024 square centimeters. Check it with a square around the table. That square has 80 × 80 = 6,400 square centimeters. The circle must be smaller, and it is.

You can go backward too. If the area is 49π, then r × r = 49, so r = 7.

Circles grow fast. A radius of 3 cm gives 9π, and a radius of 6 cm gives 36π. That is four times as much. The way around only doubles, from 6π to 12π.

Watch the units. Area is in square centimeters, and the circumference is in centimeters.
