---
id: gear-ratios-and-calculations
title: Gear Ratios and Calculations
domain: engineering
course: engineering-principles
prerequisites:
- id: ratios
  type: hard
- id: mechanical-advantage-intro
  type: hard
- id: one-step-equations
  type: hard
builds-toward:
- mechanical-advantage-quantitative
- linkages-and-mechanisms
tags:
- gears
- gear-ratio
- torque
- speed
- mechanical-systems
stage: abstract-reasoning
status: validated
---
# Gear Ratios and Calculations

## Core Idea
Two gears that mesh pass on turning, tooth by tooth. The gear ratio is the teeth of the driven gear divided by the teeth of the driving gear. A ratio of 3 means a third of the speed and three times the turning force, called torque. A ratio below 1 gives more speed and less torque. Gears trade one for the other, and they make no power.

## How It's Best Learned
1. Draw a small circle with 10 marks on its rim and a large one with 30.

2. Write “drives” into the small one.

3. Work out the ratio: 30 ÷ 10 = 3.

4. The small gear turns 6 times, so 60 teeth have passed. How often did the large one turn? 60 ÷ 30 = 2.

5. Draw arrows: the two turn opposite ways.

6. Swap the roles, so the large one drives. What is the ratio now, and what happens to speed and torque?

7. Add a gear with 20 teeth between them and work it out again. It changes the way, not the ratio.

If you are stuck, count the teeth that pass. It is the same number on both gears. You can do this alone or with a partner.

## Common Misconceptions
- “The bigger gear turns faster.” It needs more teeth to pass for one round, so it turns slower.
- “Gears give extra power.” More torque is paid for with less speed.
- The idea that “a gear in between makes it slower still” is wrong. It changes only the direction.
- “Ratios of two pairs are added.” They multiply: 3 and then 4 make 12.
- “Every gear turns the same way.” Meshing gears turn opposite ways, but a chain keeps the way.

## Questions

```yaml
- question: "A motor gear with 12 teeth drives a wheel gear with 48 teeth. What does the wheel gear do?"
  type: multiple-choice
  options: ["It turns 4 times as fast, with 4 times the torque", "It turns 4 times as slowly, with a quarter of the torque", "It turns as fast as the motor gear, but the other way round", "It turns 4 times as slowly, with 4 times the torque"]
  answer: 3
  explanation: "The ratio is 48 ÷ 12 = 4. The speed falls to a quarter and the torque grows four times. Both cannot grow, because gears make no power. It does turn the other way round, but not as fast."

- question: "If a gear ratio increases torque, it must also increase speed."
  type: true-false
  answer: false
  explanation: "Gears trade speed for torque. A higher ratio gives more torque and less speed. Torque × speed stays the same, apart from a little lost to rubbing."

- question: "A bicycle has 44 teeth at the pedals and 11 at the rear wheel. How often does the wheel turn for one turn of the pedals, and what is the gear ratio, driven ÷ driving?"
  type: short-answer
  answer: "The wheel turns 4 times. The ratio is 11 ÷ 44 = 0.25."
  explanation: "For one turn of the pedals, 44 teeth of the chain pass. The rear gear has 11, so it makes 44 ÷ 11 = 4 turns. A ratio below 1 means more speed and less torque: fast on flat ground, hard on a hill."
```

## Explainer
Think of two gears as two circles with teeth. Each tooth of one pushes one tooth of the other. So the same number of teeth pass on both.

gear ratio = teeth of the driven gear ÷ teeth of the driving gear

The driving gear is the one turned from outside. Torque is a turning force, measured in newton meters.

Here is a worked example. A motor gear with 10 teeth drives a gear with 40. The motor turns 200 times a minute with a torque of 3 newton meters.

1. Ratio: 40 ÷ 10 = 4.
2. Speed: 200 ÷ 4 = 50 turns a minute.
3. Torque: 3 × 4 = 12 newton meters. Real gears give a little less, because they rub.
4. Check: torque × speed is 3 × 200 = 600 before, and 12 × 50 = 600 after.
5. Direction: if the motor turns clockwise, the large gear turns counterclockwise.

Swap them, so that 40 drive 10. The ratio is 0.25: four times the speed and a quarter of the torque.

On a bike the pedals drive, and a chain carries the teeth along. With 44 teeth in front and 11 behind, the ratio is 11 ÷ 44 = 0.25. So the wheel turns 4 times for each turn of the pedals. That is fast, but hard to push. For a hill, take a small gear in front and a large one behind. A chain keeps the direction. Cyclists often name the ratio the other way round, so always say which gear drives.

In a gear train, you can put a second pair on the same shaft, the rod the gear sits on. Then the ratios multiply: 4 and then 3 make 12.

A gear in between is called an idler. It changes the direction and nothing else.

Torque × speed is power, and gears do not add any.
