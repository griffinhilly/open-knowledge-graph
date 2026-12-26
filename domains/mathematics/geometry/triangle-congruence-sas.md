---
id: triangle-congruence-sas
title: "Triangle Congruence: SAS"
domain: mathematics
course: geometry
prerequisites:
  - id: triangle-congruence-sss
    type: soft
  - id: angle-basics-and-classification
    type: hard
builds-toward:
  - cpctc
  - isosceles-triangle-theorem
  - parallelogram-properties
tags: [congruence, triangles, SAS, proof]
stage: abstract-reasoning
status: validated
---

# Triangle Congruence: SAS

## Core Idea
When two sides and the angle between them match, two triangles are **congruent**: same shape and same size. This is the **SAS** test.
“Between” means the angle is at the corner where the two sides meet.
The angle fixes how far the sides open, so the third side is fixed too.
Two sides and another angle (SSA) can fit two different triangles.

## How It's Best Learned
1. Draw sides of 7 cm and 10 cm with 60° between them, and join the ends. Let a partner do the same, or draw it twice. The triangles match.
2. Now try SSA. Draw a ray from A at 40°, with AB = 8 cm. From B, a side of 6 cm must reach the ray. It does so at two places, which gives two triangles.
3. Take 9 cm instead of 6 cm. There is only one place, since the side across from the angle is now the longer one.
4. In a drawing, mark the two sides first, then the corner they share.
5. List the tests. SSS, SAS, ASA and AAS work. AAA and SSA do not in general.

If you are stuck, find the letter both sides share. The angle is there.

## Common Misconceptions
- “Two sides and any angle will do.” The angle must be between them.
- “SSA never works.” With a right angle, or when the side across from the angle is longer, only one triangle fits.
- “AAA is enough.” It gives the same shape, but the size is open.
- “The triangles are congruent, so angle C equals angle E.” Match by order: in ABC and DEF, C goes with F.

## Questions

```yaml
- question: "In two triangles AB = 8, BC = 6 and the angle at A is 40°. Must they be congruent?"
  type: multiple-choice
  options:
    - "yes, two sides and an angle are SAS"
    - "no, BC can reach the ray at two places"
    - "yes, all SSA cases give one triangle"
    - "no, two sides never tell anything"
  answer: 1
  explanation: "The angle at A is not between AB and BC. The side of 6 is less than 8, but long enough to reach the ray twice."

- question: "You know PQ and QR. Which angle completes SAS?"
  type: multiple-choice
  options:
    - "the angle at P"
    - "the angle at R"
    - "the angle at Q"
    - "any of the three"
  answer: 2
  explanation: "Both sides meet at Q."

- question: "Two sides and the angle between them fix the third side."
  type: true-false
  answer: true
  explanation: "The angle fixes how far the two sides open, so the distance between their ends is fixed."

- question: "Two sides and an angle that is not between them always fix the triangle."
  type: true-false
  answer: false
  explanation: "AB = 8, BC = 6 and 40° at A fit two triangles. When the side across from the angle is the longer one, such as BC = 9, there is just one."

- question: "AC and BD cross at M, with MA = MC and MB = MD. Why is AB as long as CD?"
  type: short-answer
  answer: "The angles at M are equal because they lie opposite at a crossing. They lie between the equal sides, so MAB and MCD are congruent by SAS. Matching sides are equal."
  explanation: "This is how you can measure across a pond."
```

## Explainer

Open a book a little, then wide. The covers stay the same size, but the angle between them changes. So the distance between their outer edges changes too.

Now fix the angle as well. Then the outer edges stay at one distance, and the whole triangle is fixed. This is the **SAS** test: side, angle, side. If two sides and the angle between them match, two triangles are **congruent**, with the same shape and the same size.

Here is a worked example. The lines AC and BD cross at M. MA = MC = 5, MB = MD = 7 and AB = 9. How long is CD?

Name the equal sides:
MA = MC and MB = MD
The angles at M are equal, since they lie opposite each other at a crossing. Each one is between the named sides. So the triangles MAB and MCD are congruent by SAS. Matching sides are equal:
CD = 9

Why must the angle be between? Draw a 30° angle at A and mark AB = 8. Now BC should be 5. From B, a side of 5 reaches the other ray at two places. So there are two different triangles. With BC = 9 there is only one.

Here are the tests in short. SSS, SAS, ASA and AAS show that triangles are congruent. AAA does not, since it leaves the size open. SSA, two sides and an angle not between them, works only in special cases.

You can use this to measure across something that you cannot cross. Build a matching triangle on dry ground and measure its side instead.

Two other tests use angles. ASA has two angles and the side between them. AAS has two angles and another side, and it works because the angles of a triangle add to 180°.

When you write that two triangles are congruent, put the corners in matching order.
