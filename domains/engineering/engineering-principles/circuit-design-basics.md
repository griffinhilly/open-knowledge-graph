---
id: circuit-design-basics
title: Circuit Design Basics
domain: engineering
course: engineering-principles
prerequisites:
- id: ohms-law-conceptual
  type: hard
- id: series-circuits
  type: hard
- id: parallel-circuits
  type: hard
- id: formal-engineering-design-cycle
  type: soft
builds-toward:
- series-vs-parallel-design-choices
- sensors-and-feedback
- circuit-element-types-and-definitions
tags:
- circuit-design
- schematic
- components
- electrical-engineering
stage: abstract-reasoning
status: validated
---
# Circuit Design Basics

## Core Idea
A circuit starts with a need: what must it do, for whom, and for how long? Then you draw a schematic, with symbols that show what is joined with what. From it you work out the parts. A resistor must have the right ohms and must stand the heat. Only then is the circuit built and tested, and the test is compared with the plan.

## How It's Best Learned
1. Write the need: one red LED that shines for 10 hours.

2. Draw battery, switch, resistor and LED as symbols in one loop.

3. The supply is 3 V and the LED keeps 2 V. So 1 V is left for the resistor.

4. The current is 10 mA = 0.010 A. Work out 1 ÷ 0.010 = 100 Ω.

5. Heat: 1 × 0.010 = 0.01 W. A small resistor is enough.

6. Battery: 2,000 mAh ÷ 10 mA = 200 hours, more than you need.

7. Change one need, such as two LEDs with a switch each, and plan again.

If you are stuck, write volts, amperes and ohms beside each part. You can do this alone or with a partner.

Use paper only: no battery, no outlet and no appliance. Never join the two ends of a battery with a wire, foil or a coin.

## Common Misconceptions
- “Design means joining parts until it works.” First come the need, the drawing and the sums.
- The idea “the ohms are right, so the resistor is right” misses something. It must also stand the heat.
- “A schematic shows where the parts lie.” It shows only what is joined.
- “More parts make it better.” Each extra part can fail.
- “An LED takes what it needs.” Without a resistor, far too much current flows.

## Questions

```yaml
- question: "A plan has 5 V, a red LED (2 V) and a current of 10 mA. Which resistor belongs in the loop?"
  type: multiple-choice
  options: ["500 Ω", "0.3 Ω", "300 Ω", "200 Ω"]
  answer: 2
  explanation: "The LED keeps 2 V, so 3 V are left, and 3 ÷ 0.010 = 300 Ω. With 500 Ω the LED’s voltage was forgotten. With 0.3 Ω milliamperes were taken for amperes. With 200 Ω the LED’s own 2 V were used instead of the rest."

- question: "In a schematic the lamp stands left of the battery. So the real lamp has to lie left of the battery, too."
  type: true-false
  answer: false
  explanation: "A schematic shows what is joined with what, not where the parts lie. Its symbols are agreed on, though some differ by country. A resistor is a zigzag line in the US and a small box in many other places."

- question: "Why must an engineer check the power rating of a resistor, not just its resistance value?"
  type: short-answer
  answer: "A resistor turns electrical energy into heat. The ohms say how much current flows. The power rating says how much heat the resistor can stand. With too much heat it can burn, even if its ohms are right."
  explanation: "Take 100 Ω and 0.05 A. The voltage is 0.05 × 100 = 5 V, and the heat is 5 × 0.05 = 0.25 W. With 0.1 A it is 10 V × 0.1 A = 1 W, four times as much. A resistor made for 0.25 W would then be far too hot."
```

## Explainer
Somebody wants a small light for a dark closet. Before touching a part, an engineer writes down the needs: one red LED, 3 V from two AA cells, and at least 50 hours of light. An LED is a small light that lets current through one way.

Next comes the schematic. It is a drawing made of symbols. It shows what is joined with what, not where the things lie.

Now the sums. Current is measured in amperes (A), and one milliampere (mA) is a thousandth of an ampere. Voltage, the push, is measured in volts (V). A resistor holds the current down, and its resistance is measured in ohms (Ω).

Here is a worked example.

1. The LED keeps 2 V at a current of 10 mA.
2. The resistor gets what is left: 3 − 2 = 1 V.
3. In amperes, 10 mA = 0.010 A.
4. Resistance = 1 ÷ 0.010 = 100 Ω.
5. The resistor turns power into heat, measured in watts (W): 1 × 0.010 = 0.01 W. That is far below the 0.25 W that a small one stands.
6. Battery: 2,000 mAh ÷ 10 mA = 200 hours. The need is met.

What if the resistor were left out? Nothing would hold the current down, and the LED could burn out.

The heat check matters more with larger currents. With 100 mA through 100 Ω the heat is 0.1 × 0.1 × 100 = 1 W. A resistor made for 0.25 W would burn.

Good designers check the worst case too. A new cell can give a little more than 1.5 V, and a part can be a little off.

After building, the current is measured and compared with the plan. You expect 10 mA. If you find 9.6 mA, that is fine. If you find 3 mA, you look for the reason.

A mistake on paper costs an eraser. A mistake in a finished circuit costs parts, and sometimes starts a fire. This page stays on paper.
