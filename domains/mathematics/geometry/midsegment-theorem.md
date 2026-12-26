---
id: midsegment-theorem
title: Midsegment Theorem
domain: mathematics
course: geometry
prerequisites:
  - id: midpoint-formula
    type: hard
  - id: parallel-lines-and-transversals
    type: hard
  - id: similar-triangles-aa
    type: soft
builds-toward:
  - coordinate-geometry-proofs
  - trapezoid-properties
tags: [triangles, midsegment, parallel, proportionality]
stage: abstract-reasoning
status: validated
---

# Midsegment Theorem

## Core Idea
A midsegment joins the middles of two sides of a triangle. It is parallel to the third side and exactly half as long. A triangle has three midsegments. They cut it into four congruent triangles, which have the same shape and size. Both ends must be middles, or the theorem does not apply.

## How It's Best Learned
1. Cut out a paper triangle. Fold the top corner straight down to the base. The crease is a midsegment.
2. Measure the crease and the base. You find half and whole.
3. In each new drawing, mark the middles before you write anything.
4. Going to the midsegment, halve: BC = 18 gives 9.
5. Going to the third side, double: MN = 7 gives 14.
6. With x, remember that 2 × MN = BC. If MN = 2x and BC = x + 12, then 4x = x + 12, so x = 4.

If you are stuck, write “half” at the short side and “whole” at the long one.

## Common Misconceptions
- “It is parallel to the base, so it is half.” Only if it runs from middle to middle.
- “In the equation, MN = BC.” BC is twice MN.
- “Half as long, so half the area.” The small triangle has a quarter of the area.
- “A median is a midsegment.” A median begins at a corner.
- “MN = 7, so BC = 3.5.” The third side is the longer one: 14.

## Questions

```yaml
- question: "M and N are the middles of the sides AB and AC. MN = 7 cm. How long is BC?"
  type: multiple-choice
  options:
    - "3.5 cm"
    - "7 cm"
    - "14 cm"
    - "21 cm"
  answer: 2
  explanation: "The third side is twice as long as the midsegment. The answer 3.5 cm halves in the wrong direction."

- question: "M is the middle of AB, and N lies somewhere on AC. When is MN sure to be half of BC and parallel to it?"
  type: multiple-choice
  options:
    - "always, since M is a middle"
    - "when N is the middle of AC"
    - "when AB and AC are equal"
    - "never, only for right triangles"
  answer: 1
  explanation: "Both ends must be middles of sides."

- question: "The three midsegments cut a triangle into four congruent triangles."
  type: true-false
  answer: true
  explanation: "Each of the four has the halves of the three sides as its sides. That is the test SSS."

- question: "The small triangle above a midsegment has half the area of the whole triangle."
  type: true-false
  answer: false
  explanation: "It has half the base and half the height, so 1/2 × 1/2 = 1/4 of the area."

- question: "Why is a midsegment half as long as the third side? Use similar triangles."
  type: short-answer
  answer: "The small triangle and the large one share the angle at A. AM is half of AB, and AN is half of AC. So they are similar with the factor 1/2, and MN is half of BC."
  explanation: "The angles at M and B are equal too, so MN ∥ BC."
```

## Explainer

How wide is a pond that you cannot cross? Choose a point A on land. Picture the straight ways from A to the two ends of the pond. Walk to the middle of each way. Measure from one middle to the other and double it.

That way is a **midsegment**: it joins the middles of two sides of a triangle. Do not mix it up with a **median**, which runs from a corner to the middle of the opposite side.

The **Midsegment Theorem** says two things. A midsegment is parallel to the third side. It is also half as long.

Here is the proof.

- Take triangle ABC, with M the middle of AB and N the middle of AC.
- So AM = 1/2 × AB and AN = 1/2 × AC.
- The triangles AMN and ABC share the angle at A.
- Two sides are in the same ratio and the angle between them is equal. So the triangles are similar with factor 1/2 (same shape, half the size).
- So MN = 1/2 × BC.
- The angles at M and B are equal too.
- They are corresponding angles at the line AB, so MN ∥ BC.

This works however the triangle lies on the paper. No coordinates are needed.

**Worked example.** A midsegment is 2x long, and the third side is x + 12.

- Twice the midsegment is the third side.
- So 4x = x + 12.
- Then 3x = 12.
- So x = 4.
- The midsegment is 8, and the third side is 16. Check: 8 is half of 16.

A triangle has three midsegments. Together they cut it into four congruent triangles, so each has a quarter of the area. The inner triangle has half the perimeter of the large one.

Both ends must be middles. If only one end is a middle, or if a line is only parallel to the third side, you cannot be sure of the half.
