---
id: triangle-congruence-hl
title: 'Triangle Congruence: HL (Hypotenuse-Leg)'
domain: mathematics
course: geometry
prerequisites:
  - id: triangle-congruence-sss
    type: hard
  - id: pythagorean-theorem
    type: hard
  - id: triangle-congruence-sas
    type: soft
builds-toward:
  - tangent-lines-to-circles
tags: [geometry, congruence, right-triangles, proof, hypotenuse-leg]
stage: abstract-reasoning
status: validated
---

# Triangle Congruence: HL (Hypotenuse-Leg)

## Core Idea
Two right triangles are congruent, the same shape and size, if their hypotenuses are equal and one pair of legs is equal. This is the HL test, hypotenuse and leg. The hypotenuse lies across from the right angle, and a leg is a side at the right angle. It works because a² + b² = c² fixes the third side. Without right angles, two sides and an angle not between them are no test.

## How It's Best Learned
1. Draw a right angle, a leg of 5 cm and a hypotenuse of 13 cm. Only one triangle fits, and its other leg is 12 cm.
2. Now draw an angle of 60°, a side of 8 cm next to it and 7 cm across from it. Two triangles fit, with a third side of 3 cm or 5 cm.
3. Before you use HL, tick three things: two right angles, equal hypotenuses, one pair of equal legs.
4. Look for a shared side, such as the height in an isosceles triangle or the line from a point to the center of a circle.
5. Two legs known? That is SAS.

If you are stuck, color the hypotenuse in both triangles first.

## Common Misconceptions
- “SSA is no test, so HL is none.” The right angle leaves only one third side.
- “Two sides are equal, so HL.” Both triangles need a right angle, and one of the sides must be the hypotenuse.
- “Two equal legs are HL.” The right angle lies between them, so it is SAS.
- “10 and 6 here, 10 and 6 there.” Not if 10 is a leg in one and the hypotenuse in the other.

## Questions

```yaml
- question: "Triangles ABC and DEF have right angles at C and F. AB = DE = 10 and AC = DF = 6. What follows?"
  type: multiple-choice
  options:
    - "They are congruent by SAS."
    - "Nothing follows, this is SSA."
    - "They are congruent by HL."
    - "They are similar, but may differ in size."
  answer: 2
  explanation: "AB and DE are across from the right angles, so they are the hypotenuses, and AC and DF are legs. The right angle is not between AB and AC, so it is not SAS."

- question: "SSA is no test in general. So HL is no test either."
  type: true-false
  answer: false
  explanation: "With a right angle the third side is fixed, so HL works."

- question: "A right triangle has a hypotenuse of 13 and a leg of 5. Why are all such triangles congruent?"
  type: short-answer
  answer: "The other leg must be √(169 − 25) = √144 = 12. So every such triangle has the sides 5, 12 and 13, and SSS makes them congruent."
  explanation: "Only one positive number has the square 144."

- question: "PA and PB touch a circle with center O at A and B. Why is PA = PB?"
  type: multiple-choice
  options:
    - "HL: OP is shared, OA = OB, right angles at A and B"
    - "AAA: the triangles OAP and OBP have equal angles"
    - "SAS: the angle at P is shared by both triangles"
    - "All ways from P to the circle have the same length"
  answer: 0
  explanation: "A tangent meets the radius at 90°. OP is the hypotenuse of both triangles, and OA and OB are radii, so the triangles are congruent. Equal angles (AAA) give only the same shape. The two angles at P are not known to be equal. And ways from P to the circle can differ: the nearest point of the circle is closer than A."
```

## Explainer

Two triangles are **congruent** when they have the same shape and the same size. You have met the tests SSS, SAS, ASA and AAS. You may also know that SSA is no test in general. SSA means two sides and an angle that is not between them. With an acute angle, the side across from it can often meet the other ray in two places. Then two different triangles fit.

There is one important exception. In a **right triangle**, the side across from the right angle is the **hypotenuse**. The two sides at the right angle are the **legs**. Suppose two right triangles have equal hypotenuses and one pair of equal legs. Then they are congruent. This is the **Hypotenuse-Leg Theorem**, or HL.

It is still the pattern SSA, because the right angle is not between the two sides. Here is why it works anyway.

- In a right triangle, a² + b² = c², where c is the hypotenuse.
- So if you know c and a, then b = √(c² − a²).
- A length is positive, so there is only one value.
- So all three sides of the two triangles match.
- SSS shows that they are congruent.

**Worked example.** A right triangle has a hypotenuse of 13 and a leg of 5.

- The other leg is √(169 − 25).
- That is √144 = 12.
- So every such triangle has the sides 5, 12 and 13.

Before you use HL, check three things:

- both triangles have a right angle
- the hypotenuses are equal
- one pair of legs is equal

Here is a use. From a point P, draw two lines that touch a circle at A and B. Draw the radii OA and OB. A radius meets such a line at 90°. The two triangles OAP and OBP share the hypotenuse OP. Also OA = OB, because both are radii. By HL the triangles are congruent. So PA = PB.

Keep one case apart. If you know two legs, the right angle lies between them. That is SAS, and you do not need HL.
