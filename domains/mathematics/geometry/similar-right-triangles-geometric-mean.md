---
id: similar-right-triangles-geometric-mean
title: Similar Right Triangles and the Geometric Mean
domain: mathematics
course: geometry
prerequisites:
  - id: similar-triangles-aa
    type: hard
  - id: proportions-in-similar-triangles
    type: hard
  - id: pythagorean-theorem
    type: soft
builds-toward:
  - right-triangle-trigonometry-intro
tags: [geometry, similarity, right-triangles, geometric-mean, altitude]
stage: abstract-reasoning
status: validated
---

# Similar Right Triangles and the Geometric Mean

## Core Idea
Draw the height from the right angle of a right triangle to its longest side, the hypotenuse. It cuts the triangle into two smaller ones, and all three have the same shape. So the height times itself equals the two parts of the hypotenuse multiplied: h² = p · q. The root of the product of two numbers is called their geometric mean.

## How It's Best Learned
1. Cut a right triangle from the corner of a sheet. Fold the height and cut along it.
2. Lay the pieces on each other, right angle on right angle. The angles fit.
3. Multiply: parts of 4 and 9 give 36, so the height is 6.
4. Compare the usual mean, 6.5. It is near, but not equal.
5. For a leg, take the whole hypotenuse and the part next to the leg. With 4 and 13 you get 52, so the leg is √52.
6. Check: the legs are √52 and √117, and 52 + 117 = 169 = 13².

If you are stuck, draw the three triangles apart. Write the letters in matching order.

## Common Misconceptions
- “The height hits the middle of the hypotenuse.” Only when both legs are equal.
- “The height is the usual mean of the parts.” For 4 and 9 it is 6, not 6.5.
- “h = p · q.” The rule is h² = p · q, so take the root.
- “Any line from the right angle will do.” It must meet the hypotenuse at a right angle.

## Questions

```yaml
- question: "ABC has its right angle at C. The height from C meets AB at D. AD = 4 and DB = 9. How long is CD?"
  type: multiple-choice
  options: ["5", "6.5", "6", "13"]
  answer: 2
  explanation: "CD² = 4 · 9 = 36, so CD = 6. The number 6.5 is the usual mean, and 13 is the whole hypotenuse."

- question: "The height from the right angle always cuts the hypotenuse in half."
  type: true-false
  answer: false
  explanation: "With parts of 4 and 9 it does not. It does so only when both legs are equal."

- question: "ABC has its right angle at C. The height from C meets AB at D. AD = 4 and DB = 9. How long is the leg AC?"
  type: short-answer
  answer: "√52, about 7.2"
  explanation: "AC² = AD · AB = 4 · 13 = 52. As a root in simplest form this is 2√13."

- question: "In a right triangle ABC the height from C meets AB at D. Why are the triangles ACD and ABC similar?"
  type: short-answer
  answer: "Both have a right angle, at D and at C, and they share the angle at A. Two pairs of equal angles are enough."
  explanation: "In the same way CBD shares the angle at B with ABC, so all three are similar."
```

## Explainer

One cut through a right triangle gives two new triangles that look like the old one.

Picture it. Take triangle ABC with its right angle at C. Let AB, the longest side, lie flat at the bottom, with C on top. From C, drop the height straight down to AB. It lands at D.

Look at triangle ACD. It has a right angle at D and shares the angle at A with ABC. So the two are similar by AA.
Now look at CBD. It has a right angle at D and shares the angle at B. It is similar to ABC too.
So all three triangles have the same shape.

Match the sides of ACD and CBD:
AD / CD = CD / DB
Multiply across:
CD² = AD · DB

Here is an example. AD = 9 and DB = 16. How long are the height and the legs?

CD² = 9 · 16 = 144, so CD = 12.
The hypotenuse is 9 + 16 = 25.
AC² = 9 · 25 = 225, so AC = 15.
BC² = 16 · 25 = 400, so BC = 20.
Check: 225 + 400 = 625 = 25².

The height is called the geometric mean of the two parts: the root of their product. For 9 and 16 it is 12. The usual mean is 12.5, so the two are not the same.

The leg rules give a famous result with a short proof.

AC² = AB · AD
BC² = AB · DB
Add them: AC² + BC² = AB · (AD + DB)
But AD + DB = AB.
So AC² + BC² = AB².

This is the Pythagorean theorem. All of it rests on two things: a right angle at C, and a height that meets AB at a right angle. If one of them is missing, you cannot count on the rules.
