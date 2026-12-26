---
id: special-right-triangles-30-60-90
title: 'Special Right Triangles: 30-60-90'
domain: mathematics
course: geometry
prerequisites:
- id: pythagorean-theorem
  type: hard
- id: sine-cosine-tangent-ratios
  type: soft
builds-toward:
- trigonometric-ratios-review
- unit-circle
tags:
- special-right-triangles
- 30-60-90
- exact-values
stage: abstract-reasoning
status: validated
---
# Special Right Triangles: 30-60-90

## Core Idea
Cut a triangle with three equal sides in half, and you get angles of 30°, 60° and 90°. The short leg is half of the hypotenuse. The long leg is √3 times the short leg. So the sides are as 1 : √3 : 2. The short leg is across from 30°, and the long leg is across from 60°.

## How It's Best Learned
1. Fold a triangle with three equal sides in half. Write the angles into one half.
2. Say why the short leg is half of the hypotenuse.
3. Find the long leg with a² + b² = c². Since 2² − 1² = 3, it is √3.
4. With any side given, find the short leg first: hypotenuse ÷ 2, or long leg ÷ √3.
5. Try a hypotenuse of 14. The short leg is 7, and the long leg is 7√3, about 12.1.
6. Leave the root in the answer unless a rounded number is asked.

If you are stuck, order the sides from shortest to longest: 1, √3 (about 1.73), 2.

## Common Misconceptions
- “The √3 goes with the longest side.” The hypotenuse is 2, and √3 is less than 2.
- “Double the angle, double the side.” 60° is twice 30°, but the long leg is √3 times the short one.
- “The sides are 1, √3 and 2.” They are in this ratio, as in 5, 5√3, 10 too.
- “The long leg is 7√2.” The number √2 belongs to the triangle with 45°, 45° and 90°.
- “8.66 is the exact value.” The exact value is 5√3. Both 8.66 (two decimals) and 8.7 (one decimal) are rounded.

## Questions

```yaml
- question: "A 30-60-90 triangle has a hypotenuse of 14. How long is the longer leg?"
  type: multiple-choice
  options:
    - "7"
    - "7√3"
    - "14√3"
    - "7√2"
  answer: 1
  explanation: "Half of 14 is the short leg, 7. Times √3 that gives 7√3, about 12.1. The number 14√3 is longer than the hypotenuse, and √2 belongs to 45°."

- question: "The short leg of a 30-60-90 triangle is 5. Someone writes 5√2 for the side across from 60°. What is right?"
  type: multiple-choice
  options:
    - "The side is 5√3."
    - "The side is 10."
    - "5√2 is right."
    - "The side is 2.5."
  answer: 0
  explanation: "The side across from 60° is √3 times the short leg. The number √2 comes from the triangle with two angles of 45°."

- question: "In a 30-60-90 triangle the hypotenuse is exactly twice as long as the shortest side."
  type: true-false
  answer: true
  explanation: "The shortest side is half a side of a triangle with three equal sides."

- question: "The sides of a 30-60-90 triangle always measure 1, √3 and 2."
  type: true-false
  answer: false
  explanation: "These numbers are a ratio. Sides of 5, 5√3 and 10 fit too."

- question: "How do you find the ratio 1 : √3 : 2 without knowing it by heart?"
  type: short-answer
  answer: "Halve a triangle with three equal sides of 2. One half has the hypotenuse 2 and the short leg 1. The third side is √(4 − 1) = √3."
  explanation: "The height halves both the base and the top angle: 60° becomes 30°."
```

## Explainer

How high is a triangle with three equal sides of 10 cm? It is less than 10 cm, but by how much?

Such a triangle holds two special right triangles, with angles of 30°, 60° and 90°. Their sides are always in the same ratio. Here is why.

- Take a triangle with three equal sides of 2. All its angles are 60°.
- Draw the height from the top corner.
- Two right triangles share the height and have equal hypotenuses. So by HL they are congruent (same shape and size).
- So the base is halved into 1 and 1. The top angle is halved too, into 30° and 30°.
- In one half the hypotenuse is 2 and one leg is 1.
- Then height² = 2² − 1² = 3.
- So the height is √3.

The sides are 1, √3 and 2. Every triangle with these angles has the same shape, so the ratio stays.

Which side goes where? The shortest side, 1, is across from 30°. The side √3 is across from 60°. The hypotenuse, 2, is across from 90°.

**Worked example.** A triangle has three equal sides of 10 cm.

- Half of the base is 5 cm, the short leg.
- The height is 5√3 cm, about 8.7 cm.
- Check: 5² + (5√3)² = 25 + 75 = 100 = 10².
- The area is 10 × 5√3 ÷ 2 = 25√3, about 43.3 square cm.

You can go the other way too. Say the long leg is 12.

- The short leg is 12 ÷ √3 = 4√3, about 6.9.
- The hypotenuse is 8√3, about 13.9.

The ratio also runs backward. Suppose a right triangle has a hypotenuse twice as long as one leg. Then the angle across from that leg is 30°.

A rounded number such as 8.7 is fine for measuring. The exact value keeps the root, 5√3.

Find the short leg first, whatever side you are given. Then the other two follow at once.
