---
id: cpctc
title: CPCTC (Corresponding Parts of Congruent Triangles are Congruent)
domain: mathematics
course: geometry
prerequisites:
  - id: triangle-congruence-sss
    type: hard
  - id: triangle-congruence-sas
    type: hard
  - id: triangle-congruence-asa-aas
    type: hard
builds-toward:
  - isosceles-triangle-theorem
  - perpendicular-bisectors
  - parallelogram-properties
tags: [congruence, CPCTC, proof]
stage: abstract-reasoning
status: validated
---

# CPCTC (Corresponding Parts of Congruent Triangles are Congruent)

## Core Idea
When two triangles are congruent, they have the same shape and size. Then all their matching sides and angles are equal. This rule is called CPCTC: corresponding parts of congruent triangles are congruent. First show with SSS, SAS, ASA or AAS that the triangles are congruent. Only then may you use the matching parts.

## How It's Best Learned
1. Write down what you want to show, for example that two angles are equal.
2. Find two triangles that hold these angles. Draw a helping line if you need one.
3. Write three equal parts and the test they make: SSS, SAS, ASA or AAS.
4. Name the triangles with their corners in matching order, such as ABC and DEF.
5. Now read off the part you want: BC matches EF, and the angle at B matches the angle at E.
6. Give the reason: matching parts of congruent triangles, or CPCTC.

If you are stuck, cover the last line. Ask yourself: do I know already that the triangles are congruent?

## Common Misconceptions
- “The triangles are congruent by CPCTC.” That goes in a circle. Use SSS, SAS, ASA or AAS.
- “ABC and PQR are congruent, so the angle at B equals the angle at R.” Second goes with second: B matches Q.
- “I must check all six parts.” Three are enough for a test, and the others follow.
- “The angles are equal, so the sides are too.” Three equal angles are not a test.

## Questions

```yaml
- question: "You want to show that two angles are equal by CPCTC. What must stand in the proof before?"
  type: multiple-choice
  options:
    - "that all six parts are equal"
    - "that their triangles are similar"
    - "that their triangles are congruent"
    - "that the two angles look equal"
  answer: 2
  explanation: "CPCTC speaks about congruent triangles. So you show this first, by SSS, SAS, ASA or AAS."

- question: "ABC and PQR are congruent, in this order. Someone writes: “The angle at B equals the angle at R.” What do you say?"
  type: multiple-choice
  options:
    - "Yes, both are angles."
    - "No, B matches Q."
    - "No, B matches P."
    - "Yes, any two match."
  answer: 1
  explanation: "First goes with first, second with second, third with third. B and Q are both second."

- question: "CPCTC can be the reason why two triangles are congruent."
  type: true-false
  answer: false
  explanation: "CPCTC starts from triangles that are congruent. As the reason for that, it would go in a circle."

- question: "The order of the letters tells which parts match."
  type: true-false
  answer: true
  explanation: "With ABC and DEF in this order, A goes with D, B with E and C with F. So side BC goes with side EF."

- question: "In a kite AB = AD and CB = CD. Why are the angles at B and D equal?"
  type: short-answer
  answer: "Draw AC. Then AB = AD, CB = CD and AC = AC, so ABC and ADC are congruent by SSS. B and D are matching corners, so their angles are equal."
  explanation: "First comes the test for the triangles, then the matching parts."
```

## Explainer

Cut two cookies with the same cutter. If one is just like the other, every edge and every corner agrees. Triangles work the same way. When two triangles are congruent, each side and each angle of one has an equal partner in the other.

This is called CPCTC: corresponding parts of congruent triangles are congruent. It is not a new test. It is what “congruent” means.

Why is it useful? Often you want to know that two lengths or two angles are equal. Look for two triangles that hold them. Then work in this order. Find three equal parts. Use a test, such as SSS or SAS, to show that the triangles are congruent. Now the other three parts come free.

Here is an example. The segments AC and BD cross at M, and each cuts the other in half. Draw AB and CD. Why is AB = CD?

MA = MC, because M halves AC.
The angles AMB and CMD are equal, since they lie opposite each other at a crossing.
MB = MD, because M halves BD.
The angle lies between the two sides. So triangles MAB and MCD are congruent by SAS.
AB and CD are matching sides.
So AB = CD.

The same triangles give more. The angle at A in the first matches the angle at C in the second, so they are equal. They are alternate interior angles for the line AC. So AB and CD are parallel.

There is one trap to avoid. Someone writes: “The angles are equal by CPCTC, so the triangles are congruent.” That uses the end as a start. CPCTC can only speak after the triangles are known to be congruent.

One habit helps a lot. Write the letters in matching order. With MAB and MCD, M goes with M, A with C and B with D. Then you can read off the matching parts without looking at the drawing again.
