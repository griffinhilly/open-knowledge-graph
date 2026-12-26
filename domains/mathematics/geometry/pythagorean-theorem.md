---
id: pythagorean-theorem
title: Pythagorean Theorem
domain: mathematics
course: geometry
prerequisites:
  - id: segment-and-distance
    type: hard
  - id: triangle-angle-sum
    type: soft
  - id: square-roots-intro
    type: hard
builds-toward:
  - pythagorean-theorem-converse
  - right-triangle-trigonometry-intro
  - special-right-triangles-30-60-90
  - special-right-triangles-45-45-90
tags: [pythagorean-theorem, right-triangles, distance]
stage: abstract-reasoning
status: validated
---

# Pythagorean Theorem

## Core Idea
A right triangle has two legs at the right angle and a hypotenuse across from it. The squares of the legs add up to the square of the hypotenuse: a² + b² = c². So two sides give you the third. Without a right angle the rule does not hold.

## How It's Best Learned
1. Find the right angle. The side that does not touch it is the hypotenuse, c.
2. Looking for c? Square both legs, add, and take the root. With 9 and 12, 81 + 144 = 225, so c = 15.
3. Looking for a leg? Subtract. From 26² − 10² = 676 − 100 = 576 you get a leg of 24.
4. If the root does not come out even, leave it: √41.
5. Check: the hypotenuse is longer than each leg but shorter than both together.
6. Lay out the proof with four paper triangles.

If you are stuck, draw the triangle and write the numbers at its sides.

## Common Misconceptions
- “a² + b² = c² works for any triangle.” Only with a right angle.
- “c = a + b.” The squares add, not the sides: legs 3 and 4 give 5, not 7.
- “6² = 12.” It is 6 × 6 = 36.
- “c = 225.” That is c². The side is 15.
- “For a leg I add too.” For a leg, subtract: c² − a².

## Questions

```yaml
- question: "A right triangle has legs of 5 and 12. How long is the hypotenuse?"
  type: multiple-choice
  options:
    - "17"
    - "13"
    - "169"
    - "√119"
  answer: 1
  explanation: "Here 25 + 144 = 169 = 13². The number 17 adds the sides, 169 is the square, and √119 subtracts."

- question: "In every triangle a² + b² = c², if c is the longest side."
  type: true-false
  answer: false
  explanation: "Only in a right triangle. For 4, 5, 6 you get 16 + 25 = 41, but 6² = 36."

- question: "How does the theorem give the distance between the points (1, 2) and (7, 10)?"
  type: short-answer
  answer: "Go 6 across and 8 up. These are the legs of a right triangle, and the straight way is its hypotenuse. √(36 + 64) = 10."
  explanation: "Grid lines meet at right angles, so the theorem can be used."
```

## Explainer

A field is 80 m long and 60 m wide. How long is the short cut from one corner to the opposite one?

In a **right triangle**, one angle is 90°. The two sides at that angle are the **legs**, a and b. The side across from it is the **hypotenuse**, c. It is the longest side. The **Pythagorean theorem** says:

a² + b² = c²

**Worked example.** The field gives legs of 80 and 60.

- The squares are 80² = 6,400 and 60² = 3,600.
- Together they make 10,000.
- So c = √10,000 = 100 m.
- Along the two sides it is 140 m, so the short cut saves 40 m.

For a missing leg, subtract. Say the hypotenuse is 13 and one leg is 5. Then 169 − 25 = 144, so the other leg is 12.

Why is the rule true? Here is a proof.

- Take a square with side a + b.
- Lay four equal right triangles with legs a and b into its corners.
- The free middle has four equal sides, each c.
- At each point where the middle touches the outer square, two triangle angles and one middle angle make 180°.
- The two smaller angles of a triangle make 90°, so the middle angle is 90°.
- So the middle is a square with area c².
- Now move the triangles together into two rectangles, a by b.
- Two squares are free: a² and b².
- Both times the same four triangles were taken from the same square.
- So a² + b² = c².

Nothing here depends on special numbers. So the proof covers all right triangles. Twenty measured triangles would only be examples.

Some whole-number sides are worth knowing: 3, 4, 5 and 5, 12, 13 and 8, 15, 17. Their multiples work too, such as 6, 8, 10.

One warning: without a right angle the rule does not hold. So find the right angle before you calculate. If a root does not come out even, keep it as a root, such as √41.
