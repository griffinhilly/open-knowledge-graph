---
id: sine-cosine-tangent-ratios
title: Sine, Cosine, and Tangent Ratios
domain: mathematics
course: geometry
prerequisites:
- id: right-triangle-trigonometry-intro
  type: hard
builds-toward:
- special-right-triangles-30-60-90
- special-right-triangles-45-45-90
- trigonometric-ratios-review
tags:
- trigonometry
- sine
- cosine
- tangent
- SOHCAHTOA
stage: abstract-reasoning
status: validated
---
# Sine, Cosine, and Tangent Ratios

## Core Idea
Three ratios tie an acute angle of a right triangle to its sides. Sine = opposite/hypotenuse, cosine = adjacent/hypotenuse and tangent = opposite/adjacent. With an angle and one side you find the other sides, and with two sides you find the angle. Opposite is the side across from the angle. Adjacent is the side that joins it to the right angle, and the hypotenuse is the longest side.

## How It's Best Learned
1. Mark the right angle and your angle A. Write opposite, adjacent and hypotenuse.
2. Underline the side you know and the side you want.
3. Choose the ratio that has both: SOH, CAH, TOA.
4. Write it as a fraction: sin 35° = x/10. So x = 10 · sin 35°, about 10 · 0.57 = 5.7.
5. Test: a leg must be shorter than the hypotenuse.
6. For an angle, go backward. Opposite 5 and hypotenuse 10 give 0.5, and sin⁻¹(0.5) = 30°.
7. On the calculator, sin 30 must show 0.5. If not, set it to degrees.

If you are stuck, find the side that is neither known nor asked for. Take the ratio without it.

## Common Misconceptions
- “The longest side at the angle is the adjacent side.” No, that one is the hypotenuse.
- “sin⁻¹(0.5) is 1 divided by sin 0.5.” It is the angle whose sine is 0.5: 30°.
- “tan A = 0.75, so A = 0.75°.” Go backward: A is about 37°.
- “I always multiply.” For the hypotenuse you divide, as in 7 / cos 35°.

## Questions

```yaml
- question: "In a right triangle angle A = 40° and the hypotenuse is 15 cm. How do you find the side adjacent to A?"
  type: multiple-choice
  options:
    - "15 · sin 40°"
    - "15 · tan 40°"
    - "15 · cos 40°"
    - "15 / cos 40°"
  answer: 2
  explanation: "Cosine is adjacent/hypotenuse, so adjacent = 15 · cos 40°. Dividing would give a side longer than the hypotenuse."

- question: "A and B are the acute angles of a right triangle. The side opposite A is what, seen from B?"
  type: multiple-choice
  options:
    - "the opposite side"
    - "the adjacent side"
    - "the hypotenuse"
    - "it has no name"
  answer: 1
  explanation: "That side lies across from A and touches B. Only the hypotenuse keeps its name from both angles."

- question: "Sine and cosine both have the hypotenuse as the lower number."
  type: true-false
  answer: true
  explanation: "Sine is opposite/hypotenuse and cosine is adjacent/hypotenuse. Only the tangent does without it."

- question: "sin⁻¹(0.6) means the same as 1 divided by sin 0.6°."
  type: true-false
  answer: false
  explanation: "sin⁻¹(0.6) is the angle whose sine is 0.6, about 37°. The small −1 means “backward”, not a fraction."

- question: "You know two sides of a right triangle. How do you find an acute angle?"
  type: short-answer
  answer: "Name the two sides, seen from the angle. Choose the ratio that has both, divide, and go backward with sin⁻¹, cos⁻¹ or tan⁻¹."
  explanation: "For example, opposite 5 and hypotenuse 10 give 5/10 = 0.5, and sin⁻¹(0.5) = 30°."
```

## Explainer

A ladder of 5 m leans at 70° to the floor. How high does it reach? Nobody has to climb to find out.

In a right triangle, seen from an acute angle A, the side across is the opposite side. The side that joins A to the right angle is the adjacent side. The longest side is the hypotenuse.

Three ratios tie these sides to the angle. Take a triangle with sides 3, 4 and 5, with A where the sides 4 and 5 meet.

sin A = opposite/hypotenuse = 3/5 = 0.6
cos A = adjacent/hypotenuse = 4/5 = 0.8
tan A = opposite/adjacent = 3/4 = 0.75

To choose a ratio, ask two questions. Which side do you know? Which side do you want?

Back to the ladder. The ladder itself is the hypotenuse, 5 m. The height lies across from the 70°, so it is the opposite side. Sine has both.

sin 70° = h/5
h = 5 · sin 70°, about 5 · 0.94 = 4.7 m

Test it: the height is less than 5 m, which is good. Here ratios are rounded to two places and lengths to one.

How far is the foot of the ladder from the wall? That is the adjacent side, so use cosine: 5 · cos 70°, about 5 · 0.34 = 1.7 m.

You can go the other way too. The opposite side is 3 and the hypotenuse 5, so the sine is 0.6. Which angle has this sine? sin⁻¹(0.6) is about 37°. Read sin⁻¹ as “the angle whose sine is”. It is not a fraction.

From the other acute angle, opposite and adjacent change places. So sin A = cos B.

For an acute angle, sine and cosine are less than 1. The tangent is more than 1 when the angle is over 45°.

You can use this for ramps, roofs and trees. When you look up at a top, add the height of your eyes.
