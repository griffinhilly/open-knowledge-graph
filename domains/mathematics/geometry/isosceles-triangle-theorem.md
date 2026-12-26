---
id: isosceles-triangle-theorem
title: Isosceles Triangle Theorem
domain: mathematics
course: geometry
prerequisites:
- id: triangle-congruence-sas
  type: hard
- id: cpctc
  type: hard
- id: triangle-congruence-asa-aas
  type: soft
builds-toward:
- perpendicular-bisectors
- coordinate-geometry-proofs
tags: [triangles, isosceles, congruence, base-angles]
stage: abstract-reasoning
status: validated
---

# Isosceles Triangle Theorem

## Core Idea
A triangle with two equal sides is called isosceles. The equal sides are its legs. The angles across from the legs are equal, and they are called base angles. It works the other way around too: two equal angles have equal sides across from them.

## How It's Best Learned
1. Fold a sheet, cut a slanted line from the fold and open it. You get two equal sides.
2. Fold it again. The two base angles cover each other.
3. Mark each equal side with a dash. Go straight across from each dash: there are the equal angles.
4. Take a vertex angle of 40°. Then 180 − 40 = 140, and each base angle is 140 / 2 = 70 degrees.
5. If a base angle is 40°, the vertex angle is 180 − 40 − 40 = 100 degrees.
6. Now start from equal angles. Draw 10 cm with 50° at both ends. Measure the two new sides: both are about 7.8 cm.

If you are stuck, ask: is the given angle between the equal sides, or one of the others?

## Common Misconceptions
- “The base angles are the two at the bottom.” They lie across from the equal sides, however the triangle lies.
- “The angle between the equal sides is one of the equal ones.” It is the vertex angle, and it stands apart.
- “The converse needs no proof, it is the same sentence.” It starts from equal angles, so it needs its own proof.
- “A triangle with three equal sides is not isosceles.” It has two equal sides too, so it is a special case.

## Questions

```yaml
- question: "In triangle PQR the sides PQ and PR are equal. Which angles are equal?"
  type: multiple-choice
  options:
    - "the angles at P and Q"
    - "the angles at Q and R"
    - "the angles at P and R"
    - "all three of the angles"
  answer: 1
  explanation: "The angle at Q lies across from PR, and the angle at R across from PQ. The angle at P lies between the equal sides."

- question: "In an isosceles triangle a line halves the angle between the equal sides. Which test shows that the two parts are congruent?"
  type: multiple-choice
  options:
    - "SSS"
    - "ASA"
    - "SAS"
    - "AAA"
  answer: 2
  explanation: "You have equal sides, the two halves of the angle and the shared line. The angle lies between the two sides. The halves of the base are not yet known to be equal."

- question: "The base angles are always the two angles at the bottom of the drawing."
  type: true-false
  answer: false
  explanation: "Base angles lie across from the equal sides. You may turn the paper as you like."

- question: "If two angles of a triangle are equal, the sides across from them are equal."
  type: true-false
  answer: true
  explanation: "This is the converse. The line that halves the third angle makes two triangles that are congruent by AAS."

- question: "In triangle ABC, AB = AC. Prove that the angles at B and C are equal."
  type: short-answer
  answer: "Let AD halve the angle at A, with D on BC. AB = AC, the angles BAD and CAD are equal, and AD = AD. So ABD and ACD are congruent by SAS. The angles at B and C are matching parts, so they are equal."
  explanation: "The proof uses only AB = AC, so it holds for every isosceles triangle."
```

## Explainer

Cut a paper triangle that has two equal sides. Fold it down the middle. The two halves cover each other exactly.

A triangle like this is called isosceles. The two equal sides are the legs. The angle between them is the vertex angle. The third side is the base, and the angles at its ends are the base angles. The base does not have to lie at the bottom.

The theorem says: if two sides are equal, the angles across from them are equal.

Here is the proof, line by line. Call the triangle ABC.

AB = AC is given.
Draw AD, which halves the angle at A, with D on BC.
The angles BAD and CAD are equal.
AD belongs to both small triangles.
So ABD and ACD are congruent by SAS.
B and C are matching corners.
So the angle at B equals the angle at C.

Turn the sentence around: if two angles are equal, the sides across from them are equal. This is the converse, and it needs its own proof. Start with equal angles at B and C. Halve the angle at A again. Now you have equal angles at B and C, equal halves at A and the shared line AD. The triangles are congruent by AAS, so AB = AC.

Now an example. The vertex angle is x, and each base angle is 2x. How large are they?

x + 2x + 2x = 180
5x = 180
x = 36
The angles are 36°, 72° and 72°.
Check: 36 + 72 + 72 = 180.

Sometimes there are two answers. An isosceles triangle has an angle of 50°, but you are not told where. If the 50° lies between the legs, the others are 65° and 65°. If it is a base angle, the others are 50° and 80°.

And if all three sides are equal? Then every pair of angles is equal, so each angle is 60°.
