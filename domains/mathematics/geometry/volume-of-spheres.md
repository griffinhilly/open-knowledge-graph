---
id: volume-of-spheres
title: Volume of Spheres
domain: mathematics
course: geometry
prerequisites:
- id: volume-of-pyramids-and-cones
  type: soft
- id: circle-basics
  type: hard
- id: volume-of-prisms-and-cylinders
  type: soft
builds-toward: []
tags:
- 3d-geometry
- volume
- spheres
stage: abstract-reasoning
status: validated
---
# Volume of Spheres

## Core Idea
The **volume** of a ball with radius r is V = 4/3 · π · r³.
A ball with radius 3 cm holds 4/3 · π · 27 = 36π, about 113 cubic cm.
It fills two thirds of the cylinder that just holds it.
Twice the radius gives 8 times the volume.

## How It's Best Learned
1. Write the radius. If you have the diameter, halve it first.
2. Find r³ = r · r · r. For 3 it is 27, not 9.
3. Multiply by 4 and divide by 3 to get 36. Keep π to get 36π, then round to about 113.
4. Compare with the cylinder around it. It holds π · 9 · 6 = 54π, and 36 is two thirds of 54.
5. Double the radius. You get 288π, which is 8 times as much.
6. For half a ball, take half of the result.

If you are stuck, ask if the question is about filling or covering. Filling needs r³.

## Common Misconceptions
- “V = 4πr².” That is the surface. A volume needs r³.
- “Twice as wide gives twice the volume.” It gives 2 × 2 × 2 = 8 times.
- “d = 6, so work out 6³.” Halve first, so r = 3.
- “3³ = 9.” It is 3 · 3 · 3 = 27.
- “V = πr³.” The 4/3 belongs in front.

## Questions

```yaml
- question: "A ball has a diameter of 6 cm. What is its volume?"
  type: multiple-choice
  options:
    - "288π cubic cm"
    - "27π cubic cm"
    - "36π cubic cm"
    - "12π cubic cm"
  answer: 2
  explanation: "r = 3 and r³ = 27, so 4/3 · 27 = 36. The number 288π uses the diameter, 27π forgets the 4/3, and 12π only squares."

- question: "The radius of a ball is doubled. How does its volume change?"
  type: multiple-choice
  options:
    - "It is 2 times as large."
    - "It is 8 times as large."
    - "It is 4 times as large."
    - "It is 6 times as large."
  answer: 1
  explanation: "All three directions double, so 2 × 2 × 2 = 8. The surface is what becomes 4 times as large."

- question: "A ball fills two thirds of the cylinder that just holds it."
  type: true-false
  answer: true
  explanation: "4/3 · πr³ is two thirds of 2πr³."

- question: "4πr² gives the volume of a ball."
  type: true-false
  answer: false
  explanation: "It gives the surface. A volume has r³ and cubic units."

- question: "A bowl is half a ball with a radius of 6 cm. How much does it hold? Give the answer with π and rounded."
  type: short-answer
  answer: "The whole ball is 4/3 · π · 216 = 288π. Half is 144π, about 452 cubic cm."
  explanation: "Take half at the end. Halving the radius would leave only one eighth."
```

## Explainer

How much ice cream is in one round scoop? A scoop is about a ball, and a ball has its own rule.

Think of the cylinder that just holds the ball. It has the radius r and the height 2r. Its volume is πr² · 2r = 2πr³. The ball fills two thirds of it, which is 4/3 · πr³. Archimedes proved this long ago. You can test it yourself with rice.

So the **volume** of a ball is V = 4/3 · π · r³. The radius appears three times because space has three directions.

Here is a worked example. A ball is 10 cm across.

Halve it:
r = 5
Cube it:
r³ = 125
Multiply by 4/3:
4/3 · 125 = 500/3
So V = 500/3 · π, about 523.6 cubic cm.
Check it with the cube around the ball. The cube holds 1,000, so the ball is a little over half.

Now compare sizes. A scoop 6 cm across is twice as wide as one 3 cm across. It is also twice as deep and twice as high. So 8 small scoops make one large one.

For half a ball, take half of the volume. A dome 6 m across has r = 3, so it holds half of 36π, which is 18π cubic meters.

Keep surface and volume apart. The surface is 4πr², in square units, and it covers. The volume is 4/3 · πr³, in cubic units, and it fills. For r = 3 both numbers are 36π, but they do not mean the same thing.

You can go backward too. A ball has the volume 36π cubic cm. Then 4/3 · r³ = 36, so r³ = 36 · 3/4 = 27. Since 3 · 3 · 3 = 27, the radius is 3 cm.

A round estimate helps you catch slips. π is a bit more than 3, so 4/3 · π is a bit more than 4. A ball holds a bit more than 4 · r³.
