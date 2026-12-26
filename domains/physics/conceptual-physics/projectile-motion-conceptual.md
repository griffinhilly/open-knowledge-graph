---
id: projectile-motion-conceptual
title: Projectile Motion
domain: physics
course: conceptual-physics
prerequisites:
- id: acceleration-and-velocity
  type: hard
- id: what-is-gravity
  type: hard
builds-toward:
- projectile-motion
- kinematics-2d
tags:
- projectile
- trajectory
- gravity
stage: abstract-reasoning
status: validated
---
# Projectile Motion

## Core Idea
Throw a ball, and two motions go on at once: sideways and up-and-down. Sideways nothing pushes after the throw, so that speed stays the same, if we leave air drag out. Up and down, gravity changes the speed by about 10 m/s in each second. Together they bend the path into an arc. This is projectile motion.

## How It's Best Learned
1. Push one coin off a table edge sideways while another drops straight down beside it. Listen: you hear one click.
2. Make a table with three columns: time, way sideways, way down.
3. Sideways it is speed × time. Down from rest it is 5 × seconds × seconds, in meters.
4. Draw the points on squared paper and join them.
5. In every problem ask first: which column does the question belong to?
6. Stuck? Work out the time from the up-and-down column first.

Push the coins gently, and keep everyone away from where they land.

## Common Misconceptions
- “The dropped ball lands first.” Both start downward from zero, so they land together.
- “It flies straight until the throw runs out, then it falls.” The path bends from the first moment.
- “The force of the throw carries it on.” No force of the hand is left after it lets go. The ball keeps its sideways speed.
- “At the top there is no gravity.” It pulls there just as hard. Only the upward speed is zero.
- “Sideways it gets slower.” Only the air can do that, and here it is left out.

## Questions

```yaml
- question: "Coin A is pushed sideways off a table. At the same moment coin B drops straight down from the same edge. No drag. Which hits the floor first?"
  type: multiple-choice
  options: ["Coin A, since it was pushed", "Coin B, since its way is shorter", "Neither, they land together", "The one with the larger mass"]
  answer: 2
  explanation: "Both start downward from zero and gain 10 m/s each second. A has a longer way but is also faster along it. Without drag, mass does not matter."

- question: "During projectile motion (ignoring air resistance), the horizontal speed of the object remains constant."
  type: true-false
  answer: true
  explanation: "With no horizontal forces acting (air resistance ignored), there is nothing to change the horizontal velocity. Only the vertical velocity changes, due to gravity."

- question: "Why does a projectile follow a curved path instead of a straight line?"
  type: short-answer
  answer: "Because the constant horizontal velocity combines with a continuously increasing downward velocity from gravity, creating a curved (parabolic) trajectory."
  explanation: "The horizontal and vertical components of motion combine. The vertical speed keeps increasing due to gravity while the horizontal speed stays the same, bending the path into a curve."
```

## Explainer
A ball rolls off a table while another drops from the same edge. Which lands first? Most people say the dropped one. In fact they land together.

Gravity pulls both down in the same way. The sideways motion does not hold the rolling ball up or pull it down.

So keep two columns, one for each motion:

- **Sideways:** the same speed all the time.
- **Down:** after 0, 1, 2 and 3 seconds the speed is 0, 10, 20 and 30 m/s. Gravity changes it by 9.8 m/s each second, here rounded to 10.

**A worked example.** A ball leaves a ledge level at 4 m/s and lands after 0.5 s. We leave air drag out.

1. Sideways: 4 × 0.5 = 2 m from the ledge.
2. Down: 5 × 0.5 × 0.5 = 1.25 m, the height of the ledge.
3. Downward speed at the end: 10 × 0.5 = 5 m/s.
4. Sideways speed at the end: still 4 m/s.

**Twice as fast sideways**, at 8 m/s, it lands 8 × 0.5 = 4 m away. It still takes 0.5 s.

**A throw upward at an angle.** The upward speed shrinks by 10 m/s each second. At the top it is zero. Then the ball gains downward speed. If it lands at the height where it began, up and down take equal times.

The arc is called a **parabola**.

**Real air** pushes back. A paper ball drops short of the arc. A small, heavy ball keeps close to it.
