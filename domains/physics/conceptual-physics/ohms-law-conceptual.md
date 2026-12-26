---
id: ohms-law-conceptual
title: "Ohm's Law: V = IR"
domain: physics
course: conceptual-physics
prerequisites:
- id: current-voltage-resistance
  type: hard
- id: one-step-equations
  type: hard
builds-toward:
- ohms-law
tags:
- ohms-law
- voltage
- current
- resistance
stage: abstract-reasoning
status: validated
---
# Ohm's Law: V = IR

## Core Idea
In a circuit, the voltage drives, the resistance holds back, and the current is the result. Ohm’s law says: voltage = current × resistance, or V = I × R. Twice the voltage gives twice the current, and twice the resistance gives half. Many materials obey it, but not all.

## How It's Best Learned
1. Open a free circuit simulator on a screen, or make a table on paper.
2. Take one resistor and set 2, 4, 6 and 8 volts. Write down each current.
3. Divide voltage by current each time. It is always the same number, the resistance.
4. Draw the points. They make a straight line through zero.
5. Change the resistor and do it again. The line gets another steepness.
6. Stuck? Ask what was changed and what stayed.

Work on paper or a screen only. A real circuit is a job for a grown-up. Never join one end of a battery to the other with a wire.

## Common Misconceptions
- “A battery gives a fixed current.” It keeps its voltage. The current depends on what is in the loop.
- “More voltage means more resistance.” The current grows along with it, and volts ÷ amperes stays.
- “Everything obeys the law.” A glowing lamp wire and an LED do not.
- “Current causes voltage.” Voltage is the push, and current is the flow.
- “You need three formulas.” One is enough: V = I × R, turned round.

## Questions

```yaml
- question: "A 12 V battery is connected to a 4 Ω resistor. What current flows?"
  type: multiple-choice
  options: ["48 A", "3 A", "0.33 A", "16 A"]
  answer: 1
  explanation: "Using Ohm's Law: I = V/R = 12/4 = 3 A."

- question: "If the resistance in a circuit doubles while the voltage stays the same, the current is cut in half."
  type: true-false
  answer: true
  explanation: "From I = V/R, if R doubles and V stays constant, I becomes V/(2R) = half the original current."

- question: "A current of 2 A flows through a 10 Ω resistor. What is the voltage across it?"
  type: short-answer
  answer: "20 V, because V = IR = 2 × 10 = 20 V."
  explanation: "Applying Ohm's Law directly: voltage = current × resistance = 2 A × 10 Ω = 20 V."
```

## Explainer
Picture a loop of string that runs through your friend’s fingers. Pull harder, and it moves faster. A tighter grip slows it down. A circuit is a bit like that.

- **Voltage** is the push, measured in volts (V).
- **Current** is the flow, measured in amperes (A).
- **Resistance** is the obstacle, measured in ohms (Ω).

**Ohm’s law** ties them together: I = V ÷ R. It is the same rule as V = I × R and R = V ÷ I.

**A worked example, on paper.** A resistor of 24 Ω has 12 V across it.

1. The current is 12 ÷ 24 = 0.5 A.
2. With 6 V it is 6 ÷ 24 = 0.25 A. Half the push gives half the current.
3. With 12 V and 48 Ω it is 12 ÷ 48 = 0.25 A too. Twice the obstacle also gives half.

**On a graph,** put current to the right and voltage up. A resistor gives a straight line through zero. The steeper the line, the more ohms.

**Where the law ends.** A lamp wire gets hot, and hot metal has more resistance. So its line bends. An LED, a small light used in many devices, lets almost nothing through at first. Then it lets through very much. It has no single number of ohms.

**Never join one end of a battery to the other with a wire.** The wire has hardly any ohms, so a huge current runs. Wire and battery can get hot enough to burn you.
