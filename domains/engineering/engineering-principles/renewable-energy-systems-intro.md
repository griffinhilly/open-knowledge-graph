---
id: renewable-energy-systems-intro
title: Introduction to Renewable Energy Systems
domain: engineering
course: engineering-principles
prerequisites:
- id: energy-efficiency-in-systems
  type: hard
- id: energy-conversion
  type: hard
- id: constraints-and-tradeoffs
  type: soft
- id: control-systems-intro-engineering
  type: soft
builds-toward:
- environmental-impact-engineering
tags:
- renewable-energy
- solar
- wind
- sustainability
- energy-systems
stage: abstract-reasoning
status: validated
---
# Introduction to Renewable Energy Systems

## Core Idea
Renewable sources are filled up again while we use them: sun, wind, flowing water and the warmth of the earth. They need no fuel, but they do not always give when people need it. So engineers plan two things: how much energy a plant really makes over a year, and how the gaps are closed. Every source has gains and costs. An honest plan writes down both.

## How It's Best Learned
1. A panel of 0.4 kW gives full power for about 5 hours: 0.4 × 5 = 2 kWh.

2. That day has 24 hours. At full power all the time it would be 0.4 × 24 = 9.6 kWh.

3. Capacity factor: 2 ÷ 9.6, about 21 percent.

4. Draw a day from 0 to 24 hours. Show the sun as a hill in the middle, and a family’s use with a peak in the evening.

5. Color where there is too much and where too little.

6. Write three ways to close the gap: store, shift the use, bring it from elsewhere.

7. List two gains and two costs of the panel.

If you are stuck, remember: kW says how fast, kWh how much. You can do this alone or with a partner.

## Common Misconceptions
- “Sun and wind are free, so the power is.” The plants, the lines and the stores cost money.
- “100 MW is 100 MW.” In the US, a solar plant gives about a quarter of its full power on average.
- The idea that “twice the wind gives twice the power” is far too low. It gives eight times.
- “Renewable means no harm.” Land, mining, birds and rivers pay a part.
- “Without sun and wind it goes dark.” Stores, lines, other plants and shifted use fill gaps, but they have to be planned and paid for.

## Questions

```yaml
- question: "A 4 MW wind turbine made 33.6 MWh in 24 hours. What was its capacity factor that day?"
  type: multiple-choice
  options: ["84 percent, since 33.6 ÷ 40 = 0.84", "12 percent, since 4 ÷ 33.6 = 0.12", "35 percent, since 33.6 ÷ 96 = 0.35", "71 percent, since 24 ÷ 33.6 = 0.71"]
  answer: 2
  explanation: "At full power all day it would make 4 × 24 = 96 MWh, and 33.6 ÷ 96 = 0.35. The factor compares energy really made with energy at full power. The other divisions mix power, hours and energy."

- question: "Renewable energy sources produce power continuously without interruption."
  type: true-false
  answer: false
  explanation: "Solar panels give nothing at night and less under clouds. Wind comes and goes with the weather. Even dams have less water in dry years. So engineers have to plan for the gaps."

- question: "Why might a region with excellent solar resources still choose to install wind turbines instead of (or in addition to) solar panels?"
  type: short-answer
  answer: "The wind often blows at night or in dark weather, when solar panels give little. So the two together give steadier power than one alone."
  explanation: "Two sources seldom fail at the same moment. Even so, there are calm nights. Storage or another plant is still needed."
```

## Explainer
A turbine with the label 3 MW stands on a hill. Does it give 3 MW? Only in strong wind. The label shows its rated power, which is the most it can give.

Energy is power × time. So 1 MW for 5 hours makes 5 MWh.

Here is a worked example.

1. At full power the whole day, the turbine would make 3 × 24 = 72 MWh.
2. The meter shows 24 MWh.
3. The capacity factor is 24 ÷ 72, about 33 percent. It compares energy really made with energy at full power.
4. The average power is 24 MWh ÷ 24 h = 1 MW.

In the US in 2025, the average was about 34 percent for wind, 24 percent for solar plants and 91 percent for nuclear plants. This number says how much is made, not whether it comes at the right time.

The place counts. The power in the wind grows with speed × speed × speed. Compare 8 m/s with 6 m/s: 1.33 × 1.33 × 1.33 is about 2.4 times. Twice the speed gives 8 times.

The sun is gone in the evening, when many people come home. There are four ways to close such a gap:

1. Store it, for example in batteries or a high lake, though a part is lost.
2. Shift the use, so that the washer waits for the sun.
3. Bring it over lines from another place.
4. Keep plants that can be switched on.

Every source has gains and costs. Sun and wind need no fuel and give off hardly any CO2 in use. But they need much money at the start and mining for materials. Turbines harm birds and bats, and dams change rivers. Other sources have their own two lists. An engineer writes down both and shows the numbers. What a town then chooses is for its people to decide.
