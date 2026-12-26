---
id: special-right-triangles-45-45-90
title: 'Special Right Triangles: 45-45-90'
domain: mathematics
course: geometry
prerequisites:
- id: pythagorean-theorem
  type: hard
- id: isosceles-triangle-theorem
  type: soft
- id: sine-cosine-tangent-ratios
  type: soft
builds-toward:
- trigonometric-ratios-review
- unit-circle
tags:
- special-right-triangles
- 45-45-90
- exact-values
stage: abstract-reasoning
status: validated
---
# Special Right Triangles: 45-45-90

## Core Idea
Cut a square along its diagonal. Each half has the angles 45°, 45° and 90°. Its legs are equal, and the hypotenuse is √2 times as long as a leg. So the sides are as 1 : 1 : √2, and √2 is about 1.414. To get back from the hypotenuse to a leg, divide by √2.

## How It's Best Learned
1. Draw a square with a side of 10 cm and its diagonal. Measure it: about 14.1 cm.
2. Calculate it: 100 + 100 = 200, and √200 = 10√2.
3. To get the hypotenuse, multiply by √2. A leg of 7 gives 7√2.
4. To get a leg, divide by √2. Here 10 ÷ √2 = 10√2 ÷ 2 = 5√2, about 7.1.
5. Check that the hypotenuse is longer than a leg but shorter than two legs.
6. Fold the corners of a square to its middle. You get half the area, and the side is divided by √2.

If you are stuck, square the leg, double it and take the root.

## Common Misconceptions
- “Two legs of 7 make 14.” That is the way around the corner. Straight across it is 7√2, about 9.9.
- “Half of the hypotenuse is the leg.” Two halves would lie flat on it. Divide by √2.
- “The hypotenuse is 7√3.” The number √3 belongs to 30°, 60° and 90°.
- “√2 is 1.414.” That is rounded: 1.414² is a little less than 2.
- “Twice the area needs twice the side.” It needs √2 times the side.

## Questions

```yaml
- question: "The legs of a 45-45-90 triangle are 7 cm each. How long is the hypotenuse?"
  type: multiple-choice
  options:
    - "14 cm"
    - "7√3 cm"
    - "7√2 cm"
    - "3.5√2 cm"
  answer: 2
  explanation: "Since 49 + 49 = 98 and √98 = 7√2, it is about 9.9 cm. The number 14 adds the legs, √3 belongs to 30° and 60°, and 3.5√2 is shorter than a leg."

- question: "The hypotenuse of a 45-45-90 triangle is 10 cm. How long is each leg?"
  type: multiple-choice
  options:
    - "5 cm"
    - "5√2 cm"
    - "10√2 cm"
    - "2.5√2 cm"
  answer: 1
  explanation: "A leg is 10 ÷ √2 = 5√2, about 7.1. Two legs of 5 would lie flat on the hypotenuse. A leg of 10√2 is longer than the hypotenuse, and 2.5√2 halves once too often."

- question: "In a 45-45-90 triangle the hypotenuse is twice as long as a leg."
  type: true-false
  answer: false
  explanation: "It is √2 times as long, about 1.414. The square on it is twice as large."

- question: "The diagonal of a square cuts it into two 45-45-90 triangles."
  type: true-false
  answer: true
  explanation: "The legs are sides of the square, so they are equal, and their corner is 90°. The other two angles share the remaining 90°."

- question: "Where does the √2 come from?"
  type: short-answer
  answer: "Take legs of 1. Then c² = 1² + 1² = 2, so c = √2. With legs of s it is c² = 2s², so c = s√2."
  explanation: "Two equal squares are added, so the square on the hypotenuse is double."
```

## Explainer

Which square has twice the area of a square with side 10 cm? Not the one with side 20 cm. That has four times the area.

Cut a square along its **diagonal**, the line from one corner to the opposite one. Each half has two equal legs and a right angle. Equal legs have equal angles across from them. Those two angles make 90° together, so each has 45°.

Here is the ratio of the sides.

- Both legs have the length s.
- By the Pythagorean theorem, c² = s² + s².
- So c² = 2 × s².
- So c = √2 × s.
- This holds for every s. The sides are as 1 : 1 : √2.

**Worked example.** A square has a side of 10 cm.

- The diagonal squared is 100 + 100 = 200.
- So the diagonal is 10√2 cm, about 14.1 cm.
- A square with this side has 200 square cm.
- That is twice the area, which answers the first question.
- Check: 14.1 is more than 10 and less than 20.

Now go back from the hypotenuse. A leg is c ÷ √2.

- Take c = 12.
- The leg is 12 ÷ √2 = 12√2 ÷ 2 = 6√2, about 8.5.
- Check: 72 + 72 = 144, which is 12².

The angles work backward too. A right triangle with one angle of 45° has two equal legs. But a triangle with two equal sides need not have a right angle. Check for the right angle first.

The number √2 is about 1.414. Its decimals never end or repeat. So keep 10√2 when the exact value is asked, and write 14.1 only when a rounded one will do.
