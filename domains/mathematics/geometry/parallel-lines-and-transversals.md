---
id: parallel-lines-and-transversals
title: Parallel Lines and Transversals
domain: mathematics
course: geometry
prerequisites:
- id: angle-pairs
  type: hard
- id: points-lines-planes
  type: hard
- id: angle-relationships
  type: hard
- id: angle-basics-and-classification
  type: hard
builds-toward:
- corresponding-angles
- alternate-interior-angles
- triangle-angle-sum
tags: [parallel-lines, transversals, angle-relationships]
stage: abstract-reasoning
status: validated
---

# Parallel Lines and Transversals

## Core Idea
A transversal is a line that crosses two others. It makes eight angles, four at each crossing. Their places have names: corresponding, alternate interior, same-side interior and alternate exterior. If the two lines are parallel, corresponding, alternate interior and alternate exterior angles are equal. Same-side interior angles then make 180° together. If the lines are not parallel, none of this holds.

## How It's Best Learned
1. Draw along both long edges of a ruler to get two parallel lines. Cross them with a third line.
2. Number the angles 1 to 8.
3. Find the pairs. Look for an F for corresponding, a Z for alternate interior, and a C for same-side interior.
4. Measure one angle and work out the other seven. Then measure them.
5. With x, ask first: equal, or together 180°? For 3x and 2x + 40° on the same side, 5x + 40 = 180, so x = 28.
6. Before each step ask: do I know that the lines are parallel?

If you are stuck, use only corresponding angles, vertical angles and neighbors. They are enough.

## Common Misconceptions
- “Same-side interior angles are equal.” Together they make 180°.
- “The names mean equal.” The names tell only the place. Equal needs parallel lines.
- “They look parallel.” It must be given or shown.
- “Vertical angles are equal, so the lines are parallel.” Vertical angles are equal at every crossing.

## Questions

```yaml
- question: "Two parallel lines are crossed by a third line. Two alternate interior angles are 2x + 10° and 80°. What is x?"
  type: multiple-choice
  options:
    - "45"
    - "35"
    - "40"
    - "70"
  answer: 1
  explanation: "The angles are equal, so 2x = 70. The number 45 comes from a sum of 180, 40 leaves out the 10, and 70 is not halved."

- question: "Two parallel lines are crossed. One of the eight angles is 65°. What about the other seven?"
  type: multiple-choice
  options:
    - "three have 65° and four have 115°"
    - "all seven of them have 65° each"
    - "three have 65° and four have 25°"
    - "one has 65°, the rest are unknown"
  answer: 0
  explanation: "Each crossing has two angles of 65° and two of 180 − 65 = 115°."

- question: "Same-side interior angles on parallel lines are always equal."
  type: true-false
  answer: false
  explanation: "Together they make 180°. They are equal only when both are 90°."

- question: "If same-side interior angles are 72° and 108°, the two lines are parallel."
  type: true-false
  answer: true
  explanation: "The sum is 180°. This is the converse, from the angles to the lines."

- question: "Two lines are crossed by a third. Why must you know that they are parallel before you carry an angle from one crossing to the other?"
  type: short-answer
  answer: "At one crossing the angles depend on each other. The other crossing has its own slant. Only on parallel lines is the slant the same, so only then are the angles the same."
  explanation: "An angle of 70° at one crossing says nothing about the other one unless the lines are parallel."
```

## Explainer

A street crosses two parallel streets. The second corner looks just like the first. You can prove why.

The crossing line is called a **transversal**. It makes eight angles, four at each crossing. Number the upper ones 1 to 4: above left, above right, below left, below right. Number the lower ones 5 to 8 in the same order. Four names tell how two angles are placed.

- **Corresponding**: the same place at each crossing, as in a letter F.
- **Alternate interior**: between the two lines, on opposite sides of the transversal, as in a Z.
- **Same-side interior**: between the lines, on the same side, as in a C.
- **Alternate exterior**: outside the lines, on opposite sides.

On parallel lines, corresponding and both alternate pairs are equal. Same-side interior angles make 180° together.

One angle gives all eight. Take as known that corresponding angles on parallel lines are equal.

- The angle above left at the upper crossing is 65°.
- So the angle above left at the lower crossing is 65° too.
- At each crossing, the angle across from it is equal: 65°.
- The neighbors are 180 − 65 = 115°.
- So four angles have 65° and four have 115°.

Same-side interior angles make 180° because one of them equals the neighbor of the other.

**Worked example.** Two lines are parallel. Same-side interior angles are 3x and 2x + 40°.

- Together they make 180°.
- So 5x + 40 = 180.
- Then 5x = 140.
- So x = 28.
- The angles are 84° and 96°. Check: 84 + 96 = 180.

Setting the two equal would give x = 40, and 120 + 120 is not 180.

The rules also run the other way. Equal corresponding or alternate interior angles show that the lines are parallel. So does a sum of 180° on the same side. That is the **converse**, a sentence of its own.

What if the lines are not parallel? Say two angles in the same place are 70° and 74°. Then none of the rules hold, and the lines meet somewhere.
