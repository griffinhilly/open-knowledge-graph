---
id: parallel-circuits
title: Parallel Circuits
domain: physics
course: conceptual-physics
prerequisites:
- id: ohms-law-conceptual
  type: hard
- id: series-circuits
  type: hard
builds-toward:
- dc-circuits-series-parallel
tags:
- parallel
- circuit
- branches
stage: abstract-reasoning
status: validated
---
# Parallel Circuits

## Core Idea
In a parallel circuit the parts lie side by side, each with its own way between the same two points. Each branch gets the full voltage and draws its own current. The battery delivers the sum of them all. More branches mean less total resistance. A break in one branch leaves the others alone.

## How It's Best Learned
1. Draw a battery and two branches on paper, or build them in a free simulator on a screen.
2. For each branch alone: amperes = volts ÷ its ohms.
3. Add the amperes. That is what the battery delivers.
4. Total ohms = volts ÷ all the amperes. It is smaller than the smallest branch.
5. Play it with counters. They divide at the fork and all come home.
6. Stuck? Ask of each branch which two points it joins.

Work on paper or a screen. A real circuit is built by a grown-up, as in the lesson on simple circuits.

## Common Misconceptions
- “More resistors mean more resistance.” Side by side they are more ways, so there is less resistance.
- “The voltage is shared.” Each branch gets all of it, and the current divides.
- “Current takes only the easiest way.” It takes all the ways, more of it through the easier one.
- “Each branch gets an equal part.” Only with equal ohms.
- “If one lamp fails, all fail.” Only in one loop.

## Questions

```yaml
- question: "Two 6 Ω resistors are connected in parallel. What is the total resistance?"
  type: multiple-choice
  options: ["12 Ω", "6 Ω", "3 Ω", "0.33 Ω"]
  answer: 2
  explanation: "1/R_total = 1/6 + 1/6 = 2/6 = 1/3, so R_total = 3 Ω. Two equal resistors in parallel give half the resistance of one."

- question: "In a parallel circuit, each branch receives the full battery voltage."
  type: true-false
  answer: true
  explanation: "All branches in a parallel circuit are connected directly across the same two points (the battery terminals), so each branch experiences the full voltage."

- question: "A 12 V battery is connected to two resistors in parallel: 4 Ω and 12 Ω. How much total current leaves the battery?"
  type: short-answer
  answer: "4 A. The 4 Ω branch draws 12/4 = 3 A, the 12 Ω branch draws 12/12 = 1 A, so total current = 3 + 1 = 4 A."
  explanation: "Each branch gets the full 12 V. Use I = V/R for each branch separately: 3 A + 1 A = 4 A total. (You can verify: R_total = 3 Ω, so I_total = 12/3 = 4 A.)"
```

## Explainer
A store opens a second checkout. More people get through each minute, though the first line works as before. Branches in a circuit act like that.

In a **parallel circuit** the parts lie side by side. Each one has its own way, called a **branch**, between the same two points.

**Rule 1:** each branch gets the full voltage.

**Rule 2:** the currents of the branches add up.

**A worked example, on paper.** A 12 V battery feeds two branches, of 4 Ω and 12 Ω.

1. First branch: 12 ÷ 4 = 3 A.
2. Second branch: 12 ÷ 12 = 1 A.
3. The battery delivers 3 + 1 = 4 A.
4. Total resistance: 12 ÷ 4 = 3 Ω, which is less than 4 Ω.

A formula gives the same result: 1 ÷ total = 1/4 + 1/12. That is 4/12, or 1/3. So the total is 3 Ω.

**Equal branches** are easy: divide the ohms of one by their number. Two branches of 100 Ω give 50 Ω together.

**At home** the wiring is parallel. In the United States each lamp and outlet gets the full 120 volts. One can be off while another is on.

**The danger.** Every device you add draws more current through the same wires and the same power strip. Too much makes them hot. So a heater goes straight into a wall outlet. Never plug one strip into another. If a breaker trips, a grown-up looks after it. A breaker is a switch that cuts off the power when too much current runs.
