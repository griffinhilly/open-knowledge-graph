---
id: triangle-angle-sum
title: Triangle Angle Sum Theorem
domain: mathematics
course: geometry
prerequisites:
- id: angle-basics-and-classification
  type: hard
- id: parallel-lines-and-transversals
  type: hard
- id: alternate-interior-angles
  type: hard
- id: angle-pairs
  type: soft
- id: corresponding-angles
  type: soft
builds-toward:
- exterior-angle-theorem
- polygon-angle-sums
- triangle-congruence-asa-aas
tags: [triangles, angle-sum, 180-degrees]
stage: abstract-reasoning
status: validated
---

# Triangle Angle Sum Theorem

## Core Idea
The three angles inside every triangle on flat paper add up to 180°. So when you know two of them, you can find the third: take both away from 180°. The reason is a line through one corner, parallel to the opposite side. It puts all three angles side by side on a straight line.

## How It's Best Learned
1. Draw a triangle, tear off its three corners and lay them side by side. They make a straight line. That is one example, not yet a proof.
2. Draw another triangle ABC. Draw a line through A parallel to BC.
3. Mark the angle at B. Mark its equal at A, the alternate interior angle. Do the same for the angle at C.
4. Say why the three angles now at A make 180° together.
5. Practice: if two angles are 50° and 60°, the third is 180 − 50 − 60 = 70 degrees.
6. Try letters: if the angles are x, 2x and 3x, then 6x = 180, so x = 30.

If you are stuck, first add the angles you know. Then subtract from 180.

## Common Misconceptions
- “I measured ten triangles, so it is proved.” Measuring shows examples. The argument with the parallel line covers all triangles.
- “Larger triangles have larger angles.” The sum is 180° in every size.
- “Four-sided shapes have 180° too.” They are made of two triangles, so they have 360°.
- “A triangle can have two right angles.” Then nothing would be left for the third angle.
- “47 + 85 = 132, so the third angle is 132°.” That is the sum of two angles. The third is 180 − 132 = 48 degrees.

## Questions

```yaml
- question: "Two angles of a triangle are 47° and 85°. How large is the third?"
  type: multiple-choice
  options: ["132°", "48°", "38°", "58°"]
  answer: 1
  explanation: "The two known angles make 47 + 85 = 132 degrees together. The third is what is left: 180 − 132 = 48 degrees. The sum 132° is only the two known angles."

- question: "The sum of 180° holds on every surface, also on a globe."
  type: true-false
  answer: false
  explanation: "On a globe, go from the North Pole to the equator, a quarter of the way along it, and back. This triangle has three right angles, 270° in all. The rule of 180° is for flat surfaces."

- question: "Why do the angles of a triangle add up to 180°?"
  type: short-answer
  answer: "Draw a line through one corner, parallel to the opposite side. The other two angles appear again at that corner, as alternate interior angles. Together the three make a straight line, 180°."
  explanation: "The argument uses no special side or angle. So it holds for every triangle on flat paper."
```

## Explainer

You can tear off the three corners of a paper triangle and lay them side by side. They seem to make a straight line, which is 180°. But that is only one triangle, and paper is never exact. How can you know it for every triangle?

Here is the argument, line by line.

Take any triangle ABC.
Draw a line through A that is parallel to BC.
The side AB crosses both parallel lines. So the angle between the new line and AB equals the angle at B. These two are called alternate interior angles.
The side AC crosses both lines too. So the angle between the new line and AC equals the angle at C.
Now look at corner A. Side by side lie the copy of angle B, angle A itself and the copy of angle C.
Together they fill one side of a straight line, which is 180°.
So A + B + C = 180°.

Nothing special about the triangle was used. It could be thin, wide, tiny or huge. That is why the rule holds for every triangle on flat paper.

Now use it. A triangle has angles of x, 40° and 2x + 20 degrees. What are they?

All three make 180:
x + 40 + 2x + 20 = 180
Collect the letters and the numbers:
3x + 60 = 180
Take 60 from both sides:
3x = 120
Divide by 3:
x = 40
The angles are 40°, 40° and 100°, since 2 × 40 + 20 = 100.
Check: 40 + 40 + 100 = 180.

The sum tells you more. At most one angle can be 90° or more. Two such angles would use up the whole sum. The largest angle is at least 60°. If all three were smaller, they could not reach 180°.

Three angles fix the shape, but not the size. A small triangle and a huge one can both have angles of 50°, 60° and 70°.

One limit is worth knowing. The rule belongs to flat surfaces. On a globe there is a triangle with three right angles, so its angles make 270°.
