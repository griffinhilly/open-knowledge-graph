---
id: rotations
title: "Geometric Transformations: Rotations"
domain: mathematics
course: geometry
prerequisites:
  - id: reflections
    type: soft
  - id: angle-basics-and-classification
    type: hard
  - id: coordinate-plane-intro
    type: hard
builds-toward:
  - coordinate-geometry-proofs
tags: [transformations, rotations, rigid-motions]
stage: abstract-reasoning
status: validated
---

# Geometric Transformations: Rotations

## Core Idea
A **rotation** turns all points around one center by the same angle, in the same direction.
Lengths and angles stay the same, and only the center stays in place.
Counterclockwise is the positive direction.
Around (0, 0), a turn of 90° sends (x, y) to (−y, x).
A turn of 180° gives (−x, −y), and 270° gives (y, −x).

## How It's Best Learned
1. Trace a triangle and the axes on thin paper. Hold it with a pencil at (0, 0) and turn it a quarter.
2. Read the new corners. The corner (5, 2) goes to (−2, 5).
3. Say why. The 5 across became 5 up, and the 2 up became 2 to the left.
4. Turn on. At 180° it is (−5, −2), and at 270° it is (2, −5).
5. Note that 90° clockwise is the same as 270° counterclockwise.
6. For another center, count the steps from it, turn the steps, and count again from the center.

If you are stuck, first name the quarter where the point must land.

## Common Misconceptions
- “A quarter turn just swaps the numbers.” One sign changes too: (5, 2) goes to (−2, 5).
- “90° means clockwise.” With no direction named, it is counterclockwise.
- “(3, −5) goes to (−5, 3).” −y is −(−5) = 5, so the point is (5, 3).
- “Always turn around (0, 0).” Look for the center that is given.
- “The figure gets smaller when it is turned.” It only moves.

## Questions

```yaml
- question: "(3, −2) is turned 90° counterclockwise around (0, 0). Where does it land?"
  type: multiple-choice
  options:
    - "(−2, 3)"
    - "(2, 3)"
    - "(−2, −3)"
    - "(−3, 2)"
  answer: 1
  explanation: "(x, y) goes to (−y, x), and −(−2) = 2. The point (−2, 3) forgets the sign, (−2, −3) is clockwise and (−3, 2) is the half turn."

- question: "Which turn is the same as 270° counterclockwise?"
  type: multiple-choice
  options:
    - "90° counterclockwise"
    - "180° clockwise"
    - "90° clockwise"
    - "270° clockwise"
  answer: 2
  explanation: "360 − 270 = 90, the other way around."

- question: "A rotation keeps all lengths and angles."
  type: true-false
  answer: true
  explanation: "It only moves the figure. A copy on thin paper still fits."

- question: "To turn a point 90° counterclockwise around (0, 0), you only swap its two numbers."
  type: true-false
  answer: false
  explanation: "(5, 2) goes to (−2, 5). Swapping alone gives (2, 5), a reflection in the line y = x."

- question: "Why does a quarter turn counterclockwise send (x, y) to (−y, x)?"
  type: short-answer
  answer: "The step across (x) becomes a step up. The step up (y) becomes a step to the left, which gives −y."
  explanation: "Test it with (5, 2): 5 right and 2 up become 5 up and 2 left, which is (−2, 5)."
```

## Explainer

A cabin on a Ferris wheel goes around, but it always stays the same distance from the middle. That is a **rotation**: every point turns around one center.

To describe a turn you need three things: the center, the angle and the direction. **Counterclockwise**, against the hands of a clock, counts as positive. Each point keeps its distance from the center, so lengths and angles stay the same. The turned figure is congruent to the first.

Why does a quarter turn send (x, y) to (−y, x)? Picture the steps from (0, 0). A step to the right becomes a step up. A step up becomes a step to the left. So x goes into the second place, and y goes into the first place with a minus.

The other rules follow. Turn twice and you get (−x, −y). Turn three times and you get (y, −x), which is the same as a quarter turn clockwise.

Here is a worked example. Turn (5, 4) by 90° counterclockwise around the center (2, 1).

Count the steps from the center:
3 right and 3 up
Turn the steps:
3 up and 3 left
Count again from the center:
(2 − 3, 1 + 3) = (−1, 4)
Check it. Both points are √18 from the center.

A turn is not a flip. After a turn, the corners A, B, C still go around in the same direction. After a reflection, the direction is reversed.

Some figures look the same after a turn around their middle. A square does after 90°. A regular six-sided figure does after 60°.
