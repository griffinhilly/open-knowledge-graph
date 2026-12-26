---
id: triangle-congruence-asa-aas
title: "Triangle Congruence: ASA and AAS"
domain: mathematics
course: geometry
prerequisites:
  - id: triangle-congruence-sas
    type: soft
  - id: triangle-angle-sum
    type: hard
builds-toward:
  - cpctc
  - isosceles-triangle-theorem
tags: [congruence, triangles, ASA, AAS, proof]
stage: abstract-reasoning
status: validated
---

# Triangle Congruence: ASA and AAS

## Core Idea
Two triangles are congruent, the same in shape and size, when two angles and a matching side are equal. If the side lies between the two angles, the test is called ASA. If not, it is called AAS. AAS works because two angles give you the third: 180° minus both. Three angles without any side leave the size open.

## How It's Best Learned
1. Draw AB = 10 cm with 50° at A and 60° at B. Make both rays longer until they meet. There is one point C.
2. Measure AC and BC: about 9.2 cm and 8.2 cm. A partner gets the same.
3. Now keep 50° and 60°, but let BC be 10 cm. Work out the angle at C: 180 − 50 − 60 = 70. Draw BC with 60° and 70° at its ends.
4. Compare. The 10 cm sits in another place, so it is a different triangle.
5. In a drawing, go around and name the marked parts in order: A, S, A or A, A, S.
6. Try 100° and 80°. The rays never meet.

If you are stuck, work out the third angle. Then the side lies between two known angles.

## Common Misconceptions
- “AAS and ASA are the same.” Both work, but the side lies in another place. Check which angle lies across from it.
- “Three equal angles are enough.” The shape is the same, but the size is open.
- “Two angles of 50° and 60° and a side of 7 fix it.” Only when you know which side is 7.
- “Any two angles at the ends of a side make a triangle.” Not if they are 180° or more together.

## Questions

```yaml
- question: "Two triangles both have angles of 45° and 70°. The side across from the 45° is 5 cm in both. Which test shows that they are congruent?"
  type: multiple-choice
  options:
    - "ASA"
    - "AAA"
    - "AAS"
    - "SSA"
  answer: 2
  explanation: "The side lies across from the 45° angle, so it is not between the two known angles. That is AAS."

- question: "Why is AAS enough, although the side does not lie between the two angles?"
  type: multiple-choice
  options:
    - "The side is always the longest one."
    - "The third angle can be worked out."
    - "Two angles alone fix the size."
    - "The triangle must have a right angle."
  answer: 1
  explanation: "The third angle is 180° minus both. Then the side lies between two known angles, which is ASA."

- question: "Two triangles with three pairs of equal angles are always congruent."
  type: true-false
  answer: false
  explanation: "A small and a large triangle can both have three angles of 60°. The size is open."

- question: "Every AAS case can be turned into an ASA case."
  type: true-false
  answer: true
  explanation: "Work out the third angle. The known side then lies between two known angles."

- question: "Why does one matching side turn “same shape” into “same size”?"
  type: short-answer
  answer: "Two angles fix the third, so the shape is fixed. Similar triangles differ only by one number that multiplies all sides. When one matching side is equal, this number is 1."
  explanation: "So all sides are equal."
```

## Explainer

How far away is a tree on the other bank of a river? You can find out without crossing. Two angles and one side are enough.

Start with ASA. Draw the side. At each end, the angle fixes a ray. The two rays meet in one point, so there is just one triangle. They meet only if the two angles are less than 180° together.

Now AAS, where the side is not between the two angles. Why does it work too? Take triangles ABC and DEF, with A = D, B = E and BC = EF.

C = 180° − A − B
F = 180° − D − E
The same numbers are taken away, so C = F.
BC lies between B and C, and EF lies between E and F.
Two angles and the side between them match.
So the triangles are congruent by ASA.

Here is an example. ABC has A = 40°, B = 60° and BC = 8. DEF has D = 40°, F = 80° and EF = 8. Are they congruent?

Work out the third angles.
C = 180 − 40 − 60 = 80
E = 180 − 40 − 80 = 60
So A = D, B = E and C = F.
BC and EF both lie across from 40°.
The triangles are congruent by AAS.

The place of the side matters. Take angles of 50° and 60° and a side of 7. Let the 7 lie across from 50° in one triangle, and across from 60° in the other. Then the two have the same shape but not the same size.

Some facts are never enough. Three angles, AAA, leave the size open. Two sides with an angle that is not between them, SSA, can fit two different triangles.

So before you name a test, go around the triangle. Note the order of the sides and angles that you know. The order tells you the name.
