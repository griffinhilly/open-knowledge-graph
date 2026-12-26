---
id: corresponding-angles
title: Corresponding Angles
domain: mathematics
course: geometry
prerequisites:
- id: parallel-lines-and-transversals
  type: hard
builds-toward:
- triangle-angle-sum
tags: [parallel-lines, corresponding-angles, congruence]
stage: abstract-reasoning
status: validated
---

# Corresponding Angles

## Core Idea
A line that crosses two others makes two crossings. Angles in the same place at both crossings are called corresponding angles. If the two lines are parallel, corresponding angles are equal. The converse is true too: if corresponding angles are equal, the lines are parallel. The name alone tells only the place, not the size.

## How It's Best Learned
1. Draw a line across two lines of ruled paper.
2. Trace one crossing on thin paper. Slide it along the crossing line to the other crossing. Angles that cover each other correspond.
3. Name each place in words: above left, above right, below left, below right.
4. Are the lines parallel? Then carry the angle over: 65° stays 65°.
5. Are the angles equal? Then the lines are parallel. That is the converse.
6. With x, set the two equal: x + 25 = 3x − 15 gives x = 20, and each angle is 45°.

If you are stuck, look for the letter F. It may also be mirrored or upside down.

## Common Misconceptions
- “Corresponding angles are always equal.” Only on parallel lines.
- “They make 180°.” They are equal on parallel lines. Neighbors at one crossing make 180°.
- “Any two equal angles show that lines are parallel.” They must have the same place at two crossings.
- “The converse is the same sentence.” One goes from the lines to the angles, the other from the angles to the lines.

## Questions

```yaml
- question: "A line crosses two others. An angle lies above the upper line, left of the crossing line. Which angle corresponds to it?"
  type: multiple-choice
  options:
    - "below the lower line, right of the crossing line"
    - "above the lower line, right of the crossing line"
    - "below the upper line, right of the crossing line"
    - "above the lower line, left of the crossing line"
  answer: 3
  explanation: "Corresponding means the same place at the other crossing. Below right at the lower crossing gives alternate exterior angles. Below right at the upper crossing is the vertical angle."

- question: "Two lines are crossed by a third. Two corresponding angles are both 75°. What follows?"
  type: multiple-choice
  options:
    - "Nothing, the converse is not true here."
    - "Nothing, all eight angles must be measured."
    - "The lines are parallel, by the converse."
    - "The lines are parallel, but only if they cross at 90°."
  answer: 2
  explanation: "Equal corresponding angles force the lines to be parallel. One pair is enough."

- question: "On parallel lines corresponding angles make 180° together."
  type: true-false
  answer: false
  explanation: "They are equal. If one angle is 65°, two of the four pairs have 65° and two have 115°."

- question: "If corresponding angles are equal, the two lines are parallel."
  type: true-false
  answer: true
  explanation: "If the lines met, one angle would be an outside angle of a triangle, and larger than the other."

- question: "What is the converse good for? Say how it differs from the first sentence."
  type: short-answer
  answer: "The first sentence starts with parallel lines and gives equal angles. The converse starts with equal angles and gives parallel lines. So you can show that lines are parallel by measuring or working out one pair of angles."
  explanation: "A carpenter who draws two lines at the same angle to an edge uses the converse."
```

## Explainer

Push a set square along a ruler. Draw a line, slide it on, and draw another. The two lines never meet. Why?

A line that crosses two others is a **transversal**. It makes two crossings. Each crossing has four places: above left, above right, below left and below right. Two angles in the same place at the two crossings are **corresponding angles**.

The first sentence says: if the lines are parallel, corresponding angles are equal. Many school books take it as a starting point, a **postulate**, and build on it.

The **converse** turns it around: if corresponding angles are equal, the lines are parallel. That settles the set square. Both lines make the same angle with the ruler, in the same place.

Here is a proof of the converse.

- Suppose two corresponding angles are equal, but the lines meet at P.
- The two crossings A and B and the point P make a triangle.
- One of our angles is an outside angle of this triangle. The other is a far inside angle.
- An outside angle is always larger than a far inside angle.
- So the two angles cannot be equal.
- That goes against what we supposed.
- So the lines never meet: they are parallel.

**Worked example.** Lines l and m are parallel. Corresponding angles are x + 25° and 3x − 15°.

- They are equal: x + 25 = 3x − 15
- Then 40 = 2x
- So x = 20
- Both angles are 45°. Check: 60 − 15 = 45.

A question may ask instead for which x the lines are parallel. The numbers are the same, but the reason is now the converse.

What if the angles are 72° and 70°? They still correspond, because the name tells only the place. But the lines are not parallel. They meet, at an angle of 2°.
