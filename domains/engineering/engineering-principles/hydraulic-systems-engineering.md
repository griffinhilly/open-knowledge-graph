---
id: hydraulic-systems-engineering
title: Hydraulic Systems in Engineering
domain: engineering
course: engineering-principles
prerequisites:
- id: pascals-principle
  type: hard
- id: pressure-force-over-area
  type: hard
- id: mechanical-advantage-quantitative
  type: hard
builds-toward:
- pneumatic-systems-engineering
- control-systems-intro-engineering
tags:
- hydraulics
- pascal
- pressure
- fluid-power
- force-multiplication
stage: abstract-reasoning
status: validated
---
# Hydraulic Systems in Engineering

## Core Idea
Push on a liquid that is shut in, and the pressure is the same everywhere in it, in every direction, at the same height. Pressure is force divided by area. So a large piston gets a larger force than a small one. Machines that use this are called hydraulic. The price is the way: the small piston has to go farther.

## How It's Best Learned
1. On squared paper, draw a narrow tube 1 square wide and a wide one 4 squares wide.

2. Push the narrow piston down by 8 squares. 8 bits of oil go over.

3. Fill them into the wide tube. They make 2 rows, so it rises 2 squares.

4. You push with 10 N on 1 square. The pressure is the same, so 4 squares give 40 N.

5. Check: 10 × 8 = 80 and 40 × 2 = 80.

6. Now think of the real thing, where pistons are round. Draw circles 2 cm and 4 cm wide and count the squares inside. The large one has about four times as many.

If you are stuck, find the pressure first, then the force.

Stay with paper: no jack, no pump and no hose under pressure. You can do this alone or with a partner.

## Common Misconceptions
- “Oil makes force out of nothing.” More force is paid for with less way.
- “The force is the same everywhere in the oil.” The pressure is the same, but the force depends on the area.
- “Twice as wide, twice the force.” Twice as wide is four times the area, so four times the force.
- The idea that “air would do as well” is wrong. Air can be squeezed together, so the piston gives way like a spring.
- “Corners in the hose use up the push.” They do not, in oil at rest.

## Questions

```yaml
- question: "A small piston has 10 cm², a large one 200 cm². You push the small one down 40 cm with 50 N. What does the large one do, without friction?"
  type: multiple-choice
  options: ["It rises 40 cm with 1,000 N", "It rises 40 cm with 50 N", "It rises 2 cm with 1,000 N", "It rises 800 cm with 2.5 N"]
  answer: 2
  explanation: "The pressure is 50 ÷ 10 = 5 N per cm², so the large piston gives 5 × 200 = 1,000 N. The 400 cm³ of oil fill the large tube only 2 cm high. More force with the same way would be work from nothing."

- question: "In a hydraulic system, the small piston moves farther than the large piston."
  type: true-false
  answer: true
  explanation: "The oil that leaves the small tube has to fit into the large one. The small piston has less area, so it must go farther to move the same oil. More force is paid for with more way."

- question: "Why do car brakes use hydraulic fluid instead of cables to transmit braking force?"
  type: short-answer
  answer: "Oil in a tube presses just as hard at every wheel, however the tube bends. A small piston at the pedal and larger ones at the wheels make the force larger. A cable would rub at each bend and pull unevenly."
  explanation: "This is Pascal’s rule: the pressure is the same everywhere in the oil. So the left and the right wheel brake alike, and the car stays straight."
```

## Explainer
A grown-up can lift one side of a car with one hand and a small lever. Between the hand and the car there is oil.

A liquid that is shut in hardly lets itself be squeezed. Push on it at one place, and it pushes everywhere, in every direction, with the same pressure. Blaise Pascal found this in the 1600s. A piston is a plug that slides in a tube.

pressure = force ÷ area

Here is a worked example, a jack. The small piston has 5 cm², the large one 100 cm². The push on the small one is 50 N, where N stands for newton, the unit of force.

1. Pressure: 50 ÷ 5 = 10 N on each cm².
2. Force on the large piston: 10 × 100 = 1,000 N.
3. Mechanical advantage, how many times the force grows: 100 ÷ 5 = 20.
4. The price: to raise the load 1 cm, 100 cm³ of oil have to come over. The small piston has 5 cm², so it goes 20 cm, in many short strokes.
5. Check: 50 N × 20 cm = 1,000 N × 1 cm.

In real machines rubbing takes a little.

With round pistons, twice as wide means four times the area and four times the force.

Hoses may run round corners. So a digger has its pump at the engine and its pistons out on the arm. Valves let more or less oil through and set the speed.

Oil is used instead of water because it greases and does not rust the metal. Air is not used here, because it gives way. A bubble in a brake line makes the pedal soft.

Take care around these machines. The pressure is very high. A jet from a tiny hole can go through skin, even if the hole looks small. It may hardly hurt, but the oil inside does great harm. Whoever is hit goes to the hospital emergency room at once. So trained people shut the machine off before they look for a leak, and nobody stands or lies under a raised load or a car on a jack.
