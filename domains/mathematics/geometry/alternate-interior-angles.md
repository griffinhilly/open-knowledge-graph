---
id: alternate-interior-angles
title: Alternate Interior Angles
domain: mathematics
course: geometry
prerequisites:
  - id: parallel-lines-and-transversals
    type: hard
  - id: corresponding-angles
    type: soft
builds-toward:
  - triangle-angle-sum
  - parallelogram-properties
tags: [parallel-lines, alternate-interior-angles, congruence]
stage: abstract-reasoning
status: validated
---

# Alternate Interior Angles

## Core Idea
A line can cross two others. Alternate interior angles lie between those two lines, on opposite sides of the crossing line. If the two lines are parallel, these angles are equal. The converse is true too: if they are equal, the lines are parallel. Look for the letter Z.

## How It's Best Learned
1. Draw two parallel lines along both edges of a ruler. Then draw a line across them.
2. Trace the letter Z with a finger. Its two corners are alternate interior angles.
3. Check both words. “Interior” means between the lines. “Alternate” means on different sides of the crossing line.
4. Are the lines parallel? Then set the two angles equal. From 5x − 10 = 3x + 14 you get x = 12, and both angles are 50°.
5. Are both angles on the same side instead? Then together they make 180°.
6. Tell the proof in three lines: corresponding angles, vertical angles, so equal.

If you are stuck, turn the sheet until you see the Z. It can also look like an N.

## Common Misconceptions
- “Both are between the lines, so they are equal.” On the same side of the crossing line they make 180°.
- “They are always equal.” Only on parallel lines.
- “65° and 115° make 180°, so the lines are parallel.” That is the test for the same side. Alternate interior angles must be equal.
- “A diagonal proves that a parallelogram has parallel sides.” That is what the word means. The diagonal helps to prove that opposite sides are equal.

## Questions

```yaml
- question: "Two lines are crossed by a third. Two alternate interior angles are both 65°. What can you conclude?"
  type: multiple-choice
  options:
    - "The two lines are parallel."
    - "The two lines meet at 65°."
    - "Nothing, such angles are always equal."
    - "Nothing, unless all eight angles are known."
  answer: 0
  explanation: "This is the converse: equal alternate interior angles make the lines parallel. On lines that meet, the two angles differ."

- question: "A line is drawn through the top corner of a triangle, parallel to the base. How does this show that the angles make 180°?"
  type: multiple-choice
  options:
    - "The top angle is as large as both base angles together, 90° each."
    - "The line cuts the triangle into two right triangles of 180°."
    - "The three angles at the top corner are all equal, 60° each."
    - "Copies of the base angles lie beside the top angle and fill a line."
  answer: 3
  explanation: "Each base angle has an alternate interior angle at the top corner. The three angles there make a straight angle, 180°."

- question: "Alternate interior angles are equal, whether the two lines are parallel or not."
  type: true-false
  answer: false
  explanation: "The name tells only the place. The angles are equal only on parallel lines."

- question: "The proof that alternate interior angles are equal uses corresponding angles and vertical angles."
  type: true-false
  answer: true
  explanation: "One angle equals its vertical partner. That partner corresponds to the other angle."

- question: "Lines l and m are parallel. Prove that alternate interior angles are equal. Start with corresponding angles."
  type: short-answer
  answer: "Call the angle above l on the left 1, and the one above m on the left 5. Then 1 = 5, corresponding angles on parallel lines. The angle below l on the right is 4, and 1 = 4, vertical angles. So 4 = 5. These two lie between the lines on opposite sides."
  explanation: "Only the first step needs parallel lines."
```

## Explainer

You look down from a tower at a boat, 25° below level. At what angle above level does someone in the boat look up at you? The answer is 25°. Alternate interior angles show why.

A line that crosses two others is called a **transversal**. It makes one crossing on each line. **Alternate interior angles** lie between the two lines, on opposite sides of the transversal, one at each crossing. “Interior” means between. “Alternate” means on the other side. Together they sit in the corners of a letter Z.

If the two lines are **parallel** (they never meet), these angles are equal. At the tower, both level lines are parallel, and your line of sight crosses them.

Here is the proof. Lines l and m are parallel, and t crosses them.

- Call the angle above l on the left 1. Call the angle above m on the left 5.
- So 1 = 5, because they are corresponding angles: same place at each crossing.
- Call the angle below l on the right 4.
- So 1 = 4, because they are vertical angles: across from each other at one crossing.
- So 4 = 5.
- Angles 4 and 5 lie between l and m, on opposite sides of t. They are alternate interior angles.

The **converse** turns the sentence around: if alternate interior angles are equal, the lines are parallel. It needs its own reason. From 4 = 5 and 1 = 4 you get 1 = 5. Equal corresponding angles make lines parallel.

**Worked example.** Lines l and m are parallel. Two alternate interior angles are 5x − 10° and 3x + 14°.

- They are equal: 5x − 10 = 3x + 14
- Then 2x = 24
- So x = 12
- Both angles are 50°. Check: 36 + 14 = 50.

**Two uses.** Draw a line through the top corner of a triangle, parallel to the base. Copies of both base angles now lie beside the top angle. Together they fill a straight line, so the three angles make 180°.

In a parallelogram, one diagonal gives two pairs of equal angles and a shared side. So the two triangles are congruent by ASA (same shape and size). That shows that opposite sides are equally long.

Angles between the lines on the **same** side of the transversal are different. On parallel lines they make 180° together.
