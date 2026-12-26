---
id: heat-transfer-calculations
title: "Heat Transfer Calculations: Q = mcΔT"
domain: physics
course: conceptual-physics
prerequisites:
- id: specific-heat-capacity-conceptual
  type: hard
- id: two-step-equations
  type: hard
builds-toward:
- specific-heat-capacity
- calorimetry
tags:
- heat-transfer
- calculation
stage: abstract-reasoning
status: validated
---
# Heat Transfer Calculations: Q = mcΔT

## Core Idea
The energy that warms or cools a thing is Q = m × c × ΔT. Here m is the mass in kilograms, and c comes from a table. ΔT is the change of temperature: end minus start. Q is in joules, and a minus means that energy goes out. In a mixture the warm part gives off what the cool part takes in.

## How It's Best Learned
1. Mix cool water from the refrigerator with water from the room. Predict the temperature first.
2. With equal amounts, take the middle. With unequal ones: milliliters × degrees for each, add, divide by all milliliters.
3. Measure with a thermometer without mercury.
4. For sums, write four lines: m, c, start and end. Then find ΔT.
5. Ask at the end: does the answer lie between the two temperatures?
6. Stuck? 1 kilogram of water, 1 degree, 4,200 joules.

Use cool water only. Boiling water stays a sum on paper.

## Common Misconceptions
- “ΔT is the end temperature.” It is the end minus the start.
- “A negative Q is a mistake.” It means that the thing gave off energy.
- “A mixture is always in the middle.” Only with equal amounts of the same stuff.
- “More mass gets warmer.” With the same energy, more mass warms less.
- “The rule always works.” It does not work while something melts or boils.

## Questions

```yaml
- question: "How much heat is needed to raise the temperature of 2 kg of water from 20°C to 70°C? (c_water = 4,186 J/kg·°C)"
  type: multiple-choice
  options: ["418,600 J", "8,372 J", "293,020 J", "585,040 J"]
  answer: 0
  explanation: "Q = mcΔT = 2 × 4,186 × (70 - 20) = 2 × 4,186 × 50 = 418,600 J."

- question: "If Q is negative in the equation Q = mcΔT, it means the object is losing heat energy."
  type: true-false
  answer: true
  explanation: "A negative Q indicates the object's temperature decreased (negative ΔT), meaning it released heat energy to its surroundings."

- question: "0.5 kg of iron (c = 450 J/kg·°C) absorbs 9,000 J of heat. What is its temperature change?"
  type: short-answer
  answer: "40°C, because ΔT = Q/(mc) = 9,000/(0.5 × 450) = 9,000/225 = 40°C."
  explanation: "Rearranging Q = mcΔT gives ΔT = Q/(mc) = 9,000/(0.5 × 450) = 40°C."
```

## Explainer
Why does a full bathtub take much longer to warm than a cup, for the same number of degrees? It holds more kilograms.

The energy to change a temperature is:

Q = m × c × ΔT

- **Q** is the energy in joules.
- **m** is the mass in kilograms. Twice the mass needs twice the energy.
- **c** is the **specific heat**: the joules needed to warm 1 kg by 1 °C. Each material has its own.
- **ΔT** is the change of temperature, end minus start. Twice the degrees need twice the energy.

The c of water is 4,186 J for each kilogram and degree. Here we round it to 4,200.

**A worked example.** You warm 1.5 kg of water from 20 °C to 30 °C.

1. ΔT = 30 − 20 = 10 °C.
2. Q = 1.5 × 4,200 × 10 = 63,000 J.

**Backward.** 9,000 J go into 0.5 kg of iron, with c = 450. First, 0.5 × 450 = 225 J warm it by one degree. So it gets 9,000 ÷ 225 = 40 °C warmer.

**Cooling.** Water goes from 40 °C to 25 °C. Then ΔT = 25 − 40 = −15 °C. So Q is negative: energy goes out.

**Mixtures.** Mix 1 liter at 10 °C with 3 liters at 30 °C. No heat leaks out. The mix is (1 × 10 + 3 × 30) ÷ 4 = 25 °C.

Check it. The cool liter takes in 1 × 4,200 × 15 = 63,000 J. The three warm liters give off 3 × 4,200 × 5 = 63,000 J.

In a real bowl, some energy also passes to the bowl and the air.
