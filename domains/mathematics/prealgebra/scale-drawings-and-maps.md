---
id: scale-drawings-and-maps
title: Scale Drawings and Maps
domain: mathematics
course: prealgebra
prerequisites:
- id: proportions
  type: hard
- id: solving-proportions
  type: hard
builds-toward:
- similar-triangles-aa
tags:
- scale
- proportions
- geometry
- measurement
- applications
stage: abstract-reasoning
status: validated
---
# Scale Drawings and Maps

## Core Idea
A **scale drawing** shows something in the right shape but at another size.
The **scale** tells how lengths go together: 1 inch for 50 miles, or 1 : 50,000 with equal units.
From drawing to real you multiply, and from real to drawing you divide.
Areas grow by the factor times itself: lengths 3 times larger give an area 9 times larger.

## How It's Best Learned
1. Take a map with 1 inch for 20 miles. 3 inches are 60 miles.
2. Go back. 50 miles are 50 ÷ 20 = 2.5 inches.
3. Read 1 : 50,000. 1 cm is 50,000 cm. Take two zeros off for meters: 500 m.
4. Draw a square of 2 cm and one of 6 cm. How many small ones fit in the big one? 9.
5. Draw a plan of your desk with 1 cm for 10 cm.
6. Before each step, ask if the answer should be larger or smaller.

If you are stuck, write down what 1 cm stands for.

## Common Misconceptions
- “Lengths are 4 times, so the area is 4 times.” It is 4 × 4 = 16 times.
- “1 : 100,000 shows more than 1 : 1,000.” It shows more land but less detail, since everything is drawn smaller.
- “1 : 50,000 means 1 cm for 50,000 m.” Both units are equal: 50,000 cm, which is 500 m.
- “From real to map I multiply.” Then the map would be larger than the land. Divide.
- “The angles grow too.” Shapes stay the same, so angles stay the same.

## Questions

```yaml
- question: "A map has 1 inch for 50 miles. Two cities are 3.5 inches apart. How far is that?"
  type: multiple-choice
  options:
    - "53.5 miles"
    - "175 miles"
    - "14.3 miles"
    - "350 miles"
  answer: 1
  explanation: "3.5 × 50 = 175. The number 53.5 adds the two, and 14.3 divides 50 by 3.5."

- question: "A drawing is enlarged so that all lengths are 4 times as long. How does its area change?"
  type: multiple-choice
  options:
    - "It is 4 times as large."
    - "It is 8 times as large."
    - "It is 16 times as large."
    - "It is 64 times as large."
  answer: 2
  explanation: "Length and width both grow 4 times, and 4 × 4 = 16."

- question: "To go from a real length to a length on the map, you multiply by the scale factor."
  type: true-false
  answer: false
  explanation: "You divide. At 1 : 100, a wall of 500 cm becomes 5 cm."

- question: "When a plan is enlarged, its angles stay the same."
  type: true-false
  answer: true
  explanation: "The shape stays and only the lengths change. A square corner is still 90 degrees."

- question: "A map says 1 : 50,000. How far is 6 cm on this map in reality? Give the answer in kilometers."
  type: short-answer
  answer: "6 × 50,000 cm = 300,000 cm = 3,000 m = 3 km."
  explanation: "Both sides of the ratio have the same unit, so 1 cm is 500 m."
```

## Explainer

A map is much smaller than the land, but it has the same shape. The **scale** is a ratio that links the two, and you use it again and again.

You will see it written in two ways. One names two units, such as 1 inch for 50 miles. The other is a bare ratio, such as 1 : 25,000. It means that 1 unit on the map is 25,000 of the same unit in reality. So 1 cm is 25,000 cm, which is 250 m.

Here is a worked example. A map has the scale 1 : 25,000. Two huts are 8 cm apart on it.

Find what 1 cm stands for:
25,000 cm = 250 m
Multiply by the length on the map:
8 × 250 = 2,000 m = 2 km

Now go back. A path is 3 km long. How long is it on the map?
3,000 ÷ 250 = 12 cm
From drawing to real you multiply. From real to drawing you divide.

A **proportion**, two equal ratios, does the same job: 1/250 = 8/x, with x in meters.

Areas behave differently. On a plan with scale 1 : 100, a room is 4 cm by 3 cm. The real room is 4 m by 3 m. The 12 square centimeters stand for 12 square meters. That is 100 × 100 times as much.

Angles do not change at all, and neither does the shape. A square corner on the plan is a square corner in the room.

When you compare maps, look at the second number. The smaller it is, the less things are shrunk. So 1 : 10,000 shows more detail than 1 : 1,000,000.
