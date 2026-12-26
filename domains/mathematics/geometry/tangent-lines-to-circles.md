---
id: tangent-lines-to-circles
title: Tangent Lines to Circles
domain: mathematics
course: geometry
prerequisites:
- id: circle-basics
  type: hard
- id: pythagorean-theorem
  type: hard
- id: triangle-congruence-hl
  type: soft
builds-toward:
- coordinate-geometry-proofs
tags: [circles, tangent-lines, perpendicularity, theorems]
stage: abstract-reasoning
status: validated
---

# Tangent Lines to Circles

## Core Idea
A tangent touches a circle at exactly one point. The radius to this point makes a right angle with it. The converse is true too. A line at 90° to a radius, at its end on the circle, is a tangent. From a point outside, the two tangent segments are equally long.

## How It's Best Learned
1. Lay a ruler against a plate. It touches at one point. Mark that point.
2. Draw the radius to the point and test the angle with a sheet corner.
3. Compare the distance from the center with the radius. Smaller means two points, equal one, larger none.
4. Draw O, A and an outside point P. You get a right triangle with the right angle at A and the hypotenuse OP.
5. With OP = 13 and r = 5, PA = √(169 − 25) = 12.
6. Each time, say what you know: a tangent (then 90°) or 90° (then a tangent).

If you are stuck, draw the radius to the touching point first.

## Common Misconceptions
- “A tangent goes through the center.” A line through the center cuts the circle twice.
- “From P to the circle it is 13 − 5 = 8, so the tangent segment is 8.” 8 is the shortest way to the circle. The tangent segment is 12.
- “OP is a leg.” OP is across from the right angle at A, so it is the hypotenuse.
- “It touches nearly, so it is a tangent.” At 89° the line already cuts the circle a second time.

## Questions

```yaml
- question: "P is 13 cm from the center of a circle with a radius of 5 cm. How long is a tangent segment from P?"
  type: multiple-choice
  options:
    - "8 cm"
    - "18 cm"
    - "13 cm"
    - "12 cm"
  answer: 3
  explanation: "There is a right angle at the touching point, so 169 − 25 = 144. The 8 cm is the way to the nearest point, 18 cm to the farthest and 13 cm to the center."

- question: "A is a point on a circle with center O. Which fact about a line through A shows that it is a tangent?"
  type: multiple-choice
  options:
    - "It is longer than the diameter."
    - "It makes a right angle with OA."
    - "It meets another tangent outside."
    - "It has a point outside the circle."
  answer: 1
  explanation: "All other points of such a line are farther from O than A. The other three facts can be true for a line that cuts the circle too."

- question: "The two tangent segments from one outside point to a circle are equally long."
  type: true-false
  answer: true
  explanation: "OAP and OBP are right triangles with the shared hypotenuse OP and OA = OB, so HL applies."

- question: "A tangent goes through the center of its circle."
  type: true-false
  answer: false
  explanation: "A line through the center cuts the circle at both ends of a diameter."

- question: "Why does a tangent make a right angle with the radius to the touching point A?"
  type: short-answer
  answer: "All other points of the tangent lie outside the circle, so they are farther from the center O than A. So OA is the shortest way from O to the line. The shortest way to a line meets it at a right angle."
  explanation: "The same thought run backward gives the converse."
```

## Explainer

Hold a ruler against a plate. It should touch the rim, not cut across it. A line that touches a circle at exactly one point is a **tangent**.

How far a line is from the center decides what happens. Call the radius r.

- A distance smaller than r: the line cuts the circle in two points.
- A distance equal to r: it touches at one point.
- A distance larger than r: it misses.

The first theorem says: if a line is a tangent at A, then the radius OA stands at 90° to it.

- A is on the circle, so OA = r.
- Every other point of the tangent is outside, farther from O than r.
- So A is the point of the line nearest to O.
- The shortest way from a point to a line meets it at 90°.
- So OA makes 90° with the tangent.

The **converse** turns it around: a line that makes 90° with OA at A is a tangent.

- A is then the point of the line nearest to O.
- All other points are farther than r, so outside.
- The line touches only at A.

Theorem and converse are two sentences. Ask which part is given.

**Worked example.** P is 13 cm from the center, and r = 5 cm.

- There is a right angle at the touching point A.
- So OP is the hypotenuse.
- PA² = 169 − 25 = 144.
- So PA = 12 cm.
- Check: the nearest point of the circle is 8 cm away and the farthest 18 cm. 12 lies between.

From P you can draw two tangents, touching at A and B. The triangles OAP and OBP have right angles, share OP, and OA = OB. So they are congruent by HL, which means same shape and size. Therefore PA = PB.
