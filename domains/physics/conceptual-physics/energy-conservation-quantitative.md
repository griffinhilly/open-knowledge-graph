---
id: energy-conservation-quantitative
title: Conservation of Energy with Numbers
domain: physics
course: conceptual-physics
prerequisites:
- id: energy-conservation-intro
  type: hard
- id: kinetic-energy-formula
  type: hard
- id: gravitational-potential-energy
  type: hard
- id: two-step-equations
  type: soft
builds-toward:
- conservation-of-energy
- total-mechanical-energy-conservation
tags:
- conservation
- energy
- calculation
stage: abstract-reasoning
status: validated
---
# Conservation of Energy with Numbers

## Core Idea
Energy is never made and never lost; it only changes its form or its place. So you can add it up before and after, and both totals must be equal. Without friction, height energy plus motion energy stays the same. With friction, count the heat too. This is called the law of conservation of energy.

## How It's Best Learned
1. Bend a sheet of card into a wide U. Let a ball roll down one side and up the other.
2. It never gets above the start. The missing height tells how much went into heat.
3. For every problem, make a table. The rows are start and end. The columns are height, motion and heat.
4. Fill in what you know. Both rows must have the same total.
5. For a fall from rest: speed × speed = 2 × 10 × height.
6. Stuck? Choose the lowest point as height zero.

Keep marbles away from small children.

## Common Misconceptions
- “Friction destroys energy.” It turns motion into heat. Count the heat, and the total is right.
- “The heavier one is faster at the foot.” Without friction and drag, the mass drops out.
- “You need every force on the way.” Without friction, heights and speeds at two points are enough.
- “Conserved means it stays in one form.” The form changes, but the total stays.
- “A rolling ball turns all its height into forward motion.” Some goes into the spin.

## Questions

```yaml
- question: "A 2 kg ball is dropped from 5 m. Using energy conservation, what is its speed just before hitting the ground? (Use g = 10 m/s²)"
  type: multiple-choice
  options: ["5 m/s", "10 m/s", "20 m/s", "50 m/s"]
  answer: 1
  explanation: "PE at top = KE at bottom: mgh = ½mv². The mass cancels: gh = ½v². So v² = 2gh = 2 × 10 × 5 = 100. v = 10 m/s."

- question: "If a roller coaster has 50,000 J of potential energy at the top of a hill and no kinetic energy, it will have 50,000 J of kinetic energy at the bottom (ignoring friction)."
  type: true-false
  answer: true
  explanation: "By conservation of energy, all the PE at the top converts to KE at the bottom when friction is ignored. Total energy stays at 50,000 J."

- question: "A sled starts from rest and slides down an icy hill 3.2 m high. How fast is it at the foot? (No friction, g = 10 m/s².)"
  type: short-answer
  answer: "8 m/s: speed² = 2 × 10 × 3.2 = 64, and 8 × 8 = 64."
  explanation: "Height energy becomes energy of motion. The mass stands on both sides and drops out."
```

## Explainer
A roller coaster car is pulled up the first hill. After that, no motor touches it. Why can no later hill be higher?

Because the books must balance. Energy is never made and never lost. This is the **law of conservation of energy**.

Two forms matter here:

- **Height energy**: m × g × h (mass × g × height)
- **Energy of motion**: ½ × m × v² (half of mass × speed × speed)

The total at the start equals the total at the end.

**A worked example.** A sled of 20 kg starts from rest, 5 m high. Take g = 10 N/kg.

1. Height energy at the start: 20 × 10 × 5 = 1,000 J. Motion: 0.
2. At the foot, with no friction: height 0, so motion is 1,000 J.
3. ½ × 20 × v² = 1,000. So v² = 100, and v = 10 m/s.

The mass drops out. A sled of 10 kg or 40 kg reaches 10 m/s too.

**With friction**, suppose there is only 640 J of motion at the foot. Then 1,000 − 640 = 360 J became heat. Now v² = 640 ÷ 10 = 64, and v = 8 m/s.

**Halfway down**, at 2.5 m and without friction, the sled has 500 J of height and 500 J of motion.

**The path does not matter** without friction. Steep or gentle, the speed at the foot is the same.

**Rolling is different.** Part of the energy goes into turning. So a rolling ball is slower at the foot than a sled on perfect ice.
