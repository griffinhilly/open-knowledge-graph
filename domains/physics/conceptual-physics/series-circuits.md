---
id: series-circuits
title: Series Circuits
domain: physics
course: conceptual-physics
prerequisites:
- id: ohms-law-conceptual
  type: hard
- id: simple-circuits
  type: hard
builds-toward:
- dc-circuits-series-parallel
tags:
- series
- circuit
- resistance
stage: abstract-reasoning
status: validated
---
# Series Circuits

## Core Idea
In a series circuit all parts lie one after the other in a single loop. The current is the same everywhere in it. The resistances add up. The voltage of the battery is shared out, and the larger resistance gets the larger share. One gap anywhere stops everything.

## How It's Best Learned
1. Draw a loop with a battery and two resistors, or build it in a free simulator on a screen.
2. Add the ohms. Then current = voltage ÷ total.
3. Each share is current × ohms. Check: do the shares add up to the battery?
4. Draw the voltage as stairs that end at zero.
5. Open the loop at any place: everything stops.
6. Stuck? Think of a bicycle chain, where every link moves equally fast.

Work on paper or a screen. A real loop with small bulbs is built by a grown-up, as in the lesson on simple circuits.

## Common Misconceptions
- “The first lamp uses up the current.” The same current runs through all. Energy is handed over, but charge is not lost.
- “More lamps give more light.” More ohms mean less current, so all are dimmer.
- “The voltage is shared equally.” Only among equal resistances.
- “The others stay on when one burns out.” The only path is broken.
- “The order of the parts matters.” It does not: one loop has one current.

## Questions

```yaml
- question: "Three resistors of 2 Ω, 3 Ω, and 5 Ω are connected in series. What is the total resistance?"
  type: multiple-choice
  options: ["10 Ω", "0.97 Ω", "3.33 Ω", "30 Ω"]
  answer: 0
  explanation: "In series, total resistance is the sum: R_total = 2 + 3 + 5 = 10 Ω."

- question: "In a series circuit, the current through every component is the same."
  type: true-false
  answer: true
  explanation: "There is only one path for current in a series circuit, so all charge must flow through every component. The current is identical everywhere in the loop."

- question: "A 12 V battery is connected to two resistors in series: 3 Ω and 6 Ω. What is the voltage across the 6 Ω resistor?"
  type: short-answer
  answer: "8 V. Total resistance = 9 Ω, current = 12/9 = 4/3 A, voltage across 6 Ω = IR = (4/3)(6) = 8 V."
  explanation: "Find total R (3 + 6 = 9 Ω), then total I = V/R = 12/9 A. The voltage across the 6 Ω resistor is V = IR = (12/9)(6) = 8 V. The remaining 4 V is across the 3 Ω resistor."
```

## Explainer
Think of a bicycle chain. Hold one link, and all of them stop. When it runs, every link moves equally fast. The current in one loop is like that.

In a **series circuit** all parts lie one after the other in a single loop. Three rules hold:

1. The **current** is the same everywhere.
2. The **total resistance** is the sum: R₁ + R₂ + …
3. The shares of the **voltage** add up to the voltage of the battery.

Current is the flow, in amperes (A). Resistance is the obstacle, in ohms (Ω). Voltage is the push, in volts (V).

**A worked example, on paper.** A 12 V battery feeds 2 Ω and 4 Ω in one loop.

1. Total resistance: 2 + 4 = 6 Ω.
2. Current: 12 ÷ 6 = 2 A.
3. Share of the first part: 2 × 2 = 4 V.
4. Share of the second part: 2 × 4 = 8 V.
5. Check: 4 + 8 = 12 V.

**One more part** of 6 Ω makes the total 12 Ω. Then only 1 A runs. Lamps would be dimmer.

**A break** stops all of it. Old light strings had all their lamps in one loop. One burnt-out lamp, and all were dark.

**Breaks can be useful.** A switch lies in the loop and makes a gap on purpose. A fuse lies in the loop too. It melts when the current gets too large, and that opens the loop. Only a grown-up deals with fuses.
