---
id: pythagorean-theorem-converse
title: Pythagorean Theorem Converse
domain: mathematics
course: geometry
prerequisites:
  - id: pythagorean-theorem
    type: hard
builds-toward:
  - coordinate-geometry-proofs
tags: [pythagorean-theorem, converse, triangle-classification]
stage: abstract-reasoning
status: validated
---

# Pythagorean Theorem Converse

## Core Idea
You know three sides of a triangle and want to know whether it has a right angle. Square them. If the two smaller squares add up to the largest, there is a right angle across from the longest side. If they add up to more, the triangle is acute. If less, it is obtuse. This is the converse of the Pythagorean theorem: from the sides to the angle.

## How It's Best Learned
1. Put the three lengths in order. Are the two shorter ones together longer than the longest? If not, there is no triangle.
2. Square all three.
3. Compare the sum of the two smaller squares with the largest one.
4. Equal means right, more means acute, and less means obtuse.
5. Try 9, 12, 15: 81 + 144 = 225, right. Try 4, 5, 6: 41 and 36, acute. Try 4, 5, 7: 41 and 49, obtuse.
6. Lay a string triangle of 30, 40 and 50 cm. Test the corner with a sheet of paper.

If you are stuck, put the longest side alone on one side of the comparison.

## Common Misconceptions
- “3² + 5² is not 4², so no right angle.” The longest side must stand alone.
- “221 is nearly 225, so it is right.” Exact numbers must be equal.
- “a² + b² < c² means acute.” The longest side is too long for 90°, so the angle is wider: obtuse.
- “4, 4, 9 is obtuse.” It is no triangle at all.
- “I used the theorem.” Going from the sides to the angle uses the converse.

## Questions

```yaml
- question: "A triangle has sides 9, 12 and 15. What is true?"
  type: multiple-choice
  options:
    - "It has a right angle across from 9."
    - "It has a right angle across from 15."
    - "It is obtuse, since 9 + 12 is over 15."
    - "It is acute, since 15 is under 9 + 12."
  answer: 1
  explanation: "Here 81 + 144 = 225 = 15², and the right angle is across from the longest side. That 9 + 12 is more than 15 only says it is a triangle."

- question: "A triangle has sides 4, 5 and 6. What kind of triangle is it?"
  type: multiple-choice
  options:
    - "a right triangle"
    - "an obtuse triangle"
    - "It cannot be known."
    - "an acute triangle"
  answer: 3
  explanation: "The smaller squares give 16 + 25 = 41, more than 36."

- question: "For the test, the longest side must be c."
  type: true-false
  answer: true
  explanation: "The largest angle is across from the longest side. With a shorter side as c, the sum is always more than c², and a right angle would be missed."

- question: "The converse of a true sentence is always true."
  type: true-false
  answer: false
  explanation: "“If it rains, the street is wet” has a false converse. Each converse needs its own proof."

- question: "What is the difference between the Pythagorean theorem and its converse?"
  type: short-answer
  answer: "The theorem starts with a right angle and says that a² + b² = c². The converse starts with a² + b² = c² and says that there is a right angle."
  explanation: "One is for finding a side, the other for testing an angle."
```

## Explainer

Is the corner of a garden bed square? You have only a tape measure. Three lengths can tell you.

The **Pythagorean theorem** says: if a triangle has a right angle, then a² + b² = c², where c is the longest side. The **converse** swaps the two parts: if a² + b² = c², then the triangle has a right angle. A converse is a new sentence and needs its own proof.

**Worked example.** The sides are 60, 80 and 100 cm.

- First, 60 + 80 is more than 100, so there is a triangle.
- The smaller squares are 3,600 + 6,400 = 10,000.
- The largest square is 100² = 10,000.
- They are equal, so there is a right angle, across from the side of 100 cm.

Here is the proof of the converse.

- Triangle T has sides a, b and c with a² + b² = c².
- Draw a right angle and give it legs of length a and b.
- By the theorem, the longest side of this new triangle has the square a² + b².
- That is c², so this side is c.
- T and the new triangle have the same three sides.
- So they are congruent by SSS (same shape and size).
- The new one has a right angle, so T has one too.

What if the sum is not equal? Keep a and b and open the angle between them. The third side gets longer. So if c² is larger than a² + b², the angle is wider than 90°, and the triangle is **obtuse**. If c² is smaller, the angle is narrower than 90°. When c is the longest side, the triangle is then **acute**.

- For 4, 5, 6: 41 against 36, acute.
- For 4, 5, 7: 41 against 49, obtuse.
- For 4, 5, 10: no triangle, since 4 + 5 is less than 10.

Measured lengths are never exact. If your numbers are nearly equal, you have nearly a right angle.
