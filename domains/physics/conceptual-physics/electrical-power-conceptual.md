---
id: electrical-power-conceptual
title: "Electrical Power: P = IV"
domain: physics
course: conceptual-physics
prerequisites:
- id: ohms-law-conceptual
  type: hard
- id: power-concept
  type: soft
- id: electrical-energy-intro
  type: hard
builds-toward:
- electric-power
tags:
- electrical-power
- watts
stage: abstract-reasoning
status: validated
---
# Electrical Power: P = IV

## Core Idea
Electric power tells how much energy a device takes from the line each second. You find it as current × voltage, and 1 ampere × 1 volt is 1 watt. The bill counts energy, which is kilowatts × hours. Watts tell what a device draws, not how well it does its job.

## How It's Best Learned
1. Take printed labels from a catalog, a store page or the table in this lesson.
2. Find the current: watts divided by volts.
3. Find the energy: kilowatts times hours. Then the cost: kilowatt-hours times the price.
4. Compare a strong device used briefly with a weak one that runs all day.
5. For lamps, compare lumens for the light and watts for the cost.
6. Stuck? 1,000 watts for 1 hour is 1 kilowatt-hour.

Work on paper only. Do not unplug, turn over, open or touch a device to read its label.

## Common Misconceptions
- “More watts, more light.” An LED of 9 watts can match an old bulb of about 60 watts. Light is told in lumens.
- “More volts, more power.” The current counts as well.
- “Watts are what we pay for.” We pay for kilowatt-hours, which are kilowatts × hours.
- “Twice the current, twice the heat.” In the same wire it is four times the heat.
- “Watts are only electric.” Every kind of power is counted in watts.

## Questions

```yaml
- question: "A toaster draws 10 A from a 120 V outlet. What is its power consumption?"
  type: multiple-choice
  options: ["12 W", "130 W", "1,200 W", "12,000 W"]
  answer: 2
  explanation: "P = IV = 10 A × 120 V = 1,200 W (or 1.2 kW)."

- question: "Doubling the current through a fixed resistor quadruples the power dissipated."
  type: true-false
  answer: true
  explanation: "Using P = I²R, if current doubles then power = (2I)²R = 4I²R, which is four times the original power."

- question: "A 60 W light bulb is on for 2 hours. How much energy does it use in kilowatt-hours?"
  type: short-answer
  answer: "0.12 kWh, because 60 W = 0.06 kW, and 0.06 kW × 2 hours = 0.12 kWh."
  explanation: "Convert watts to kilowatts (60/1000 = 0.06 kW), then multiply by time in hours: 0.06 × 2 = 0.12 kWh."
```

## Explainer
A hair dryer and a phone charger can use the same kind of outlet. Why does the dryer get so much more energy each second? It lets more current through.

**Volts** tell how much energy each bit of charge carries. **Amperes** tell how much charge passes each second. Multiply them, and you get the energy each second. That is **electric power**, measured in **watts**:

power = current × voltage

**A worked example.** A device draws 0.5 A at 120 V.

1. 0.5 × 120 = 60 W.
2. So it takes 60 joules of energy each second.

**Backward.** A heater of 1,500 W runs at 120 V. Its current is 1,500 ÷ 120 = 12.5 A.

**The bill** counts energy, not power. The unit is the **kilowatt-hour** (kWh), and 1 kW is 1,000 W. That heater, at 1.5 kW, runs for 4 hours: 1.5 × 4 = 6 kWh. At 20 cents each, that costs 120 cents, or 1 dollar 20. Prices differ from place to place.

**The square.** Take a resistor of 3 Ω. With 2 A it has 6 V across it and turns 12 W into heat. With 4 A it has 12 V and turns 48 W into heat. Twice the current gives four times the heat.

So too many devices on one line are dangerous. The wires can get hot enough to start a fire. A breaker opens the line before that. If it trips, tell a grown-up, and do not just switch it on again.

**Lamps.** Watts tell what a lamp draws. An old bulb turns most of it into heat. An LED gives the same light with far fewer watts.

**Power lines** use very high voltage, so the current and the heat in the wires stay small. Stay far away from them and from anything that hangs on them.
