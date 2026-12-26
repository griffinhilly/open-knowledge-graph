---
id: series-vs-parallel-design-choices
title: Series vs. Parallel Design Choices
domain: engineering
course: engineering-principles
prerequisites:
- id: circuit-design-basics
  type: hard
- id: series-circuits
  type: hard
- id: parallel-circuits
  type: hard
- id: constraints-and-tradeoffs
  type: soft
builds-toward:
- electrical-safety-engineering
- circuit-element-types-and-definitions
tags:
- series
- parallel
- circuit-topology
- design-decisions
stage: abstract-reasoning
status: validated
---
# Series vs. Parallel Design Choices

## Core Idea
In series all parts sit in one loop. The same current runs through each, they share the voltage, and one gap stops all. In parallel each part has its own branch. Each gets the full voltage, the currents add up, and the others go on when one stops. Neither is better in itself, so ask what should happen when a part fails. Many designs mix the two.

## How It's Best Learned
1. Draw three lamps in one loop with a battery of 4.5 V. Follow the line with your finger: there is no fork.

2. Write the volts: 1.5 V for each equal lamp.

3. Draw the same lamps on three branches, with 4.5 V for each.

4. Rub out one lamp in each drawing. What is still closed?

5. Draw a line past one lamp instead, which is a short. What happens in each drawing?

6. Write down one job for each layout, such as an alarm wire or a hall with lamps.

If you are stuck, follow the current from one end of the battery to the other, and count the ways. You can do this alone or with a partner.

Use paper only: no battery, no outlet and no appliance. Never join the two ends of a battery with a wire, foil or a coin.

## Common Misconceptions
- “Branches are always better.” An alarm wire works because one gap stops all.
- “In a loop the last lamp gets less current.” The current is the same everywhere.
- The idea that “more lamps on branches share the voltage” is wrong. Each has the full voltage, and the currents add up.
- “More resistors mean more resistance.” In a loop, yes. Side by side, each new way makes it smaller.
- “Broken is broken.” A gap stops the current, but a short lets far too much pass.

## Questions

```yaml
- question: "Why are the outlets of a home wired in parallel and not in series?"
  type: multiple-choice
  options: ["So that all devices together share the 120 V between them", "So that one breaker can never be loaded by two devices", "So that the same current runs through every device", "So that each device gets its full voltage and works alone"]
  answer: 3
  explanation: "In parallel each device lies between the same two ends. In series they would share the voltage and the same current, and unplugging one would stop all. The currents of all devices still add up on the line, so a breaker can be overloaded."

- question: "Three 1.5 V batteries in series produce 4.5 V. Three 1.5 V batteries in parallel also produce 4.5 V."
  type: true-false
  answer: false
  explanation: "In a row the volts add up: 1.5 + 1.5 + 1.5 = 4.5 V. Side by side they still give only 1.5 V. But they share the work, so they last longer. This is for paper only."

- question: "On paper: 12 LEDs of 3 V each, supply 12 V. If one LED fails open, at least 9 must stay on. Which layout do you draw?"
  type: short-answer
  answer: "Four strings side by side, each with 3 LEDs in a row and a resistor. If one LED breaks open, only its string of 3 goes dark, and 9 stay on."
  explanation: "Three LEDs need 9 V, and the resistor takes the last 3 V and holds the current down. All 12 in one row would need 36 V. This is for paper only: nobody cuts or rewires lights that plug in, because bare wires can kill."
```

## Explainer
In an old string of lights one lamp dies, and all go dark. In a kitchen the lamp dies, and the refrigerator goes on. These are two layouts with two ways to fail.

Series means one loop. The same current runs in all parts, they share the voltage, and one gap stops all. It is simple and needs little wire.

Parallel means branches. Each part lies between the same two ends and gets the full voltage. The supply gives the sum of the currents, and one part can stop alone.

Here is a worked example with a supply of 6 V and two lamps of 30 Ω. The sign Ω stands for ohm, the unit of resistance.

1. In one loop: 30 + 30 = 60 Ω. The current is 6 ÷ 60 = 0.1 A, and each lamp gets 3 V.
2. On branches: each lamp gets 6 V. The current in each is 6 ÷ 30 = 0.2 A, and the supply gives 0.4 A.
3. So on branches both shine brighter, and the battery is empty sooner.
4. Now one lamp breaks open. In the loop both are dark. On branches the other one still has 6 V and 0.2 A.

A part can also fail the other way, so that current passes it freely. This is a short. In a loop the other parts then get more voltage. On branches the short joins the two ends of the supply. The current becomes dangerously large, and a fuse or breaker has to cut it off.

Cells can be placed both ways too. Three of 1.5 V in a row give 4.5 V. Side by side they give 1.5 V and last longer.

Many designs mix. Take 12 LEDs on 12 V: four strings side by side, each with three LEDs in a row and a resistor. If one LED breaks open, three go dark and nine stay on.

An engineer asks: what must go on when something fails?

All this is for paper. Lights that plug in are never cut or rewired.
