---
id: energy-efficiency-in-systems
title: Energy Efficiency in Engineering Systems
domain: engineering
course: engineering-principles
prerequisites:
- id: efficiency
  type: hard
- id: mechanical-advantage-quantitative
  type: hard
- id: percent-concept
  type: hard
- id: thermal-insulation-design
  type: soft
- id: pneumatic-systems-engineering
  type: soft
builds-toward:
- renewable-energy-systems-intro
- environmental-impact-engineering
tags:
- energy-efficiency
- systems-engineering
- losses
- optimization
stage: abstract-reasoning
status: validated
---
# Energy Efficiency in Engineering Systems

## Core Idea
Efficiency is the useful energy that comes out, divided by the energy that goes in. In a chain, each step works only on what the last one passed on. So the efficiencies multiply. The whole is never better than its weakest step. The rest does not vanish: nearly all of it ends as spread-out warmth.

## How It's Best Learned
1. Draw an arrow 10 cm wide. It stands for 100 units of energy in fuel.

2. The power plant has 40 percent. Draw the useful arrow 4 cm wide and bend 6 cm away as warmth.

3. The lines have 95 percent, so 3.8 cm are left.

4. The lamp has 40 percent, so you get about 1.5 cm of light.

5. Multiply: 0.40 × 0.95 × 0.40 = 0.152, about 15 percent. It is the same.

6. Improve one step by 10 points and work out the whole again. Try each step in turn.

7. Ask whether the lamp has to be on at all.

If you are stuck, start with 100 units and write what is left after each step. You can do this alone or with a partner.

## Common Misconceptions
- “90 and 90 percent make 180, or 90.” They make 81, because each step works on what is left.
- “Lost energy is gone.” It is warmth in air, water and metal.
- The advice “improve the best part first” misleads. The same number of points helps most where the step is weakest.
- “A heat pump is 300 percent efficient, so it makes energy.” It moves heat from outside, and the number is called COP.
- “A plug heater is 100 percent, so it is best.” Count from the fuel, and the power plant takes its part.

## Questions

```yaml
- question: "A system has three steps with 80, 50 and 90 percent. How efficient is the whole?"
  type: multiple-choice
  options: ["About 73 percent, the average of the three", "36 percent, less than any single step", "50 percent, the same as the weakest step", "90 percent, once the last step has worked"]
  answer: 1
  explanation: "Each step works on what is left: 0.80 × 0.50 × 0.90 = 0.36. An average would only fit steps that work side by side. The weakest step sets the upper limit, but the others still take their part."

- question: "A chain has steps of 80, 50 and 90 percent. Raising the 90 to 95 helps the whole more than raising the 50 to 55."
  type: true-false
  answer: false
  explanation: "With 55 in the middle: 0.80 × 0.55 × 0.90 is 39.6 percent. With 95 at the end: 0.80 × 0.50 × 0.95 is 38 percent. The same five points help more at the weak step."

- question: "Where does the 'lost' energy go in a gasoline car that is only 20-25% efficient?"
  type: short-answer
  answer: "About three quarters or more becomes heat before it reaches the wheels, mostly in the exhaust and the radiator. The rest moves the car. Air and tires turn that into warmth too. So in the end nearly all of it becomes warmth."
  explanation: "No energy is lost for good. The amounts add up to the energy in the fuel. The engine loses most, so a better engine helps most."
```

## Explainer
A lamp shines. Before that, coal was burned, steam turned a wheel, a generator made electricity and wires carried it. Each step passes on only a part.

Efficiency is the share that does the job:

efficiency = useful energy out ÷ energy in

In a chain the efficiencies multiply, because each step gets only what the step before has left over.

Here is a worked example, a coal plant.

1. The boiler has 88 percent. Of 100 units, 88 are left.
2. The turbine, a wheel turned by steam, has 42 percent: 88 × 0.42 is about 37.
3. The generator has 97 percent: 37 × 0.97 is about 36 units of electricity.
4. The other 64 units are warmth in steam, water and air.

Where should an engineer improve? Five points more for the boiler give 0.93 × 0.42 × 0.97, which is 37.9 percent. Five points more for the turbine give 0.88 × 0.47 × 0.97, which is 40.1 percent. The same number of points helps more at the weak step. But nature sets limits there, and each point has its price. So engineers work out all the changes.

A drawing with arrows, called a Sankey diagram, shows a chain. The width of each arrow is its share of the energy.

By US government figures, a gasoline car uses about 30 percent of its fuel or less for moving. An electric car uses around 90 percent of what it takes from the plug, helped by braking that charges the battery. For a fair comparison, the power plant has to be counted too.

A heat pump may bring in 3 units of heat for 1 unit of electricity. It makes nothing: it carries heat from outside to inside. That number is called COP, and it is not an efficiency.

Often the best step is the one you leave out. A lamp that is off needs no energy at all.
