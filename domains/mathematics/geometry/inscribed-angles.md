---
id: inscribed-angles
title: Inscribed Angles
domain: mathematics
course: geometry
prerequisites:
- id: central-angles-and-arcs
  type: hard
- id: circle-basics
  type: hard
builds-toward:
- coordinate-geometry-proofs
tags: [circles, inscribed-angles, arcs, half-the-arc]
stage: abstract-reasoning
status: validated
---

# Inscribed Angles

## Core Idea
An inscribed angle has its corner on the circle, and its sides are chords. It is half as large as the arc it cuts out. An arc of 80° gives an angle of 40°. So all inscribed angles over the same arc are equal. Over a half circle the angle is always 90°. In a four-sided figure with all corners on a circle, opposite angles make 180°.

## How It's Best Learned
1. Draw a circle. Mark the center O and two points A and B. Draw the angle AOB and measure it.
2. Choose C on the long arc. Draw CA and CB and measure: the angle is half as large.
3. Choose D, another point on the long arc. You get the same size again.
4. Draw a diameter and join its ends to a point on the circle: 90°.
5. Calculate both ways. An arc of 124° gives 62°. An angle of 35° gives an arc of 70°.
6. Read the proof line by line. Measured cases show that the rule may be true. The proof shows that it must be.

If you are stuck, ask where the corner is. At the center the angle equals the arc. On the circle it is half.

## Common Misconceptions
- “The angle is as large as its arc.” That is the angle at the center. On the circle it is half.
- “The angle changes when its corner moves along the arc.” It cuts out the same arc, so it stays. On the other arc it differs, and the two make 180°.
- “Opposite angles on a circle are equal.” They make 180°.
- “The theorem holds for any corner inside the circle.” The corner must lie on the circle.
- “I measured five, so it is proved.” Five cases are only examples.

## Questions

```yaml
- question: "An inscribed angle cuts out an arc of 110°. How large is the angle?"
  type: multiple-choice
  options:
    - "110°"
    - "55°"
    - "220°"
    - "70°"
  answer: 1
  explanation: "The corner lies on the circle, so the angle is half of the arc. An angle of 110° would be the central angle. The number 220 doubles, and 70 subtracts from 180."

- question: "AB is a diameter, and C is any other point on the circle. What do you know about the angle at C?"
  type: multiple-choice
  options:
    - "It is 90°, wherever C lies."
    - "It is 60°, as in every such triangle."
    - "It is 90° only halfway between A and B."
    - "It gets smaller when C moves close to A."
  answer: 0
  explanation: "The arc is always the same half circle, 180°. Half of that is 90°."

- question: "Two inscribed angles that cut out the same arc of a circle are equal."
  type: true-false
  answer: true
  explanation: "Each is half of the same arc."

- question: "All corners of ABCD lie on a circle. The angles at A and C are always equal."
  type: true-false
  answer: false
  explanation: "Together they make 180°. They are equal only when both are 90°."

- question: "Why is an inscribed angle over a half circle always 90°?"
  type: short-answer
  answer: "A half circle has an arc of 180°. An inscribed angle is half of its arc, and half of 180° is 90°. The arc stays the same when the corner moves."
  explanation: "The arc decides, not the place of the corner."
```

## Explainer

A round plate has no mark at its center. A corner of a sheet of paper can find it. The reason is a rule about angles on a circle.

A **central angle** has its corner at the center, and it has as many degrees as its arc. An **inscribed angle** has its corner on the circle. Its sides are **chords**, straight lines from one point of the circle to another.

The rule is the **Inscribed Angle Theorem**: an inscribed angle is half of its arc.

Here is the proof for one case, where one side goes through the center O.

- P, A and B lie on the circle, and PB goes through O.
- OP = OA, because both are radii.
- So in triangle OPA the angles at P and at A are equal. Call each x.
- The angle AOB is the outside angle of this triangle at O. So it is x + x = 2x.
- The arc AB has as many degrees as angle AOB, so 2x.
- The angle at P is x: half of the arc.

In the other cases, draw the diameter from P. It cuts the angle into two parts, or it lies outside the angle. Use the first case twice and add or subtract. So the rule holds for every inscribed angle.

**Worked example.** AB is a diameter, C lies on the circle, and the angle at A is 28°.

- The arc AB is a half circle, 180°.
- The angle at C is 180 ÷ 2 = 90°.
- The angle at B is 180 − 90 − 28 = 62°.
- Check: the arc BC is 2 × 28 = 56°, and the arc AC is 2 × 62 = 124°. Together they make 180°.

The **converse** is true too: a right angle with its corner on the circle cuts out a diameter. That is why the sheet corner works. Two such lines cross at the center.

Now put four corners on one circle. The arcs of two opposite angles make the whole circle, 360°. So the two angles make 180° together.
