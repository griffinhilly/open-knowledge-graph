---
id: angles-formed-by-chords-secants-tangents
title: Angles Formed by Chords, Secants, and Tangents
domain: mathematics
course: geometry
prerequisites:
  - id: inscribed-angles
    type: hard
  - id: central-angles-and-arcs
    type: hard
  - id: exterior-angle-theorem
    type: hard
  - id: tangent-lines-to-circles
    type: soft
builds-toward: []
tags: [geometry, circles, arcs, chords, secants, tangents, angle-measure]
stage: abstract-reasoning
status: validated
---

# Angles Formed by Chords, Secants, and Tangents

## Core Idea
When two lines meet a circle, the angle between them depends on two things. These are the arcs they cut out and where the corner lies. With the corner on the circle, take half of the arc. Inside the circle, take half of the two arcs together. Outside, take half of the far arc minus the near arc.

## How It's Best Learned
1. Learn three words. A chord joins two points of the circle. A secant is a line through two points of it. A tangent touches it at one point.
2. Draw a circle with 12 dots like a clock, 30° apart. Now you can read every arc.
3. Ask first: is the corner on the circle, inside it or outside?
4. Mark the arcs that the two lines cut out.
5. Calculate. The chords 12–6 and 3–8 cut out 90° and 60°, so the angle is (90 + 60)/2 = 75 degrees.
6. Check that all the arcs together make 360°.

If you are stuck, picture the corner on the circle. If it moves in, an arc is added. If it moves out, one is taken away.

## Common Misconceptions
- “Every angle at a circle is half of its arc.” Only with the corner on the circle.
- “For crossing chords one arc is enough.” The arc across counts too.
- “Outside I may subtract either way.” Take the far arc minus the near arc.
- “At the center it is half of the arc.” There the angle is as large as the arc.

## Questions

```yaml
- question: "Two chords cross inside a circle. An angle faces an arc of 70°, and the arc across is 110°. How large is the angle?"
  type: multiple-choice
  options: ["20°", "35°", "90°", "180°"]
  answer: 2
  explanation: "Inside the circle you add both arcs and halve: (70 + 110)/2 = 90. Half of the difference is the rule for a corner outside."

- question: "Two secants, lines through two points of the circle, meet outside. The far arc is 130° and the near arc 50°. How large is the angle?"
  type: short-answer
  answer: "40°"
  explanation: "Take half of the difference: (130 − 50)/2 = 40."

- question: "An angle with its corner inside a circle is always half of the arc between its sides."
  type: true-false
  answer: false
  explanation: "That holds on the circle. Inside, add the arc across before you halve. At the center the angle is as large as its arc."

- question: "A tangent and a chord meet at the point where the tangent touches. The chord cuts off an arc of 140° on the side of the angle. How large is the angle?"
  type: multiple-choice
  options: ["140°", "40°", "70°", "110°"]
  answer: 2
  explanation: "The corner is on the circle, so take half of the arc: 140/2 = 70."
```

## Explainer

Three words come first. A chord joins two points of a circle. A secant is a line through two points of it. A tangent touches it at just one point. A piece of the circle is called an arc, and it is measured in degrees.

With its corner on the circle, an angle is half of the arc it faces. The same holds for a tangent and a chord.

What if the corner is inside? Let the chords AC and BD cross at P, and draw BC.

A, P and C lie on one line.
So angle APB is an exterior angle of triangle BPC.
It equals the angles at B and C of this triangle together.
The angle at B faces the arc CD, so it is half of CD.
The angle at C faces the arc AB, so it is half of AB.
So APB = (arc AB + arc CD)/2.

Here is an example that you can measure. Draw a clock circle with dots 30° apart. Draw the chords 1–6 and 3–10. Look at the angle that faces the arc from 1 to 3. That arc is 60°, and the arc across, from 6 to 10, is 120°. So (60 + 120)/2 = 90. The chords cross at a right angle.

Now put P outside. One line meets the circle at A and then B, the other at C and then D. Draw AD. Angle BAD faces the far arc BD. It is an exterior angle of triangle PAD. So it equals angle P plus the angle at D, which is half of the near arc AC. So angle P is half of BD minus half of AC. With arcs of 130° and 50°, that gives 40°.

For two tangents, call the smaller arc m. The other arc is 360° − m. Half of the difference is 180° − m.

Picture the corner moving from the center outward. Inside, a second arc is added. On the circle, that arc is 0. Outside, it is taken away.
