---
id: heat-exchanger-basics-engineering
title: Heat Exchanger Basics
domain: engineering
course: engineering-principles
prerequisites:
- id: thermal-insulation-design
  type: soft
- id: thermal-energy-transfer-mechanisms
  type: hard
- id: specific-heat-capacity-conceptual
  type: hard
- id: ratios
  type: soft
builds-toward:
- energy-efficiency-in-systems
- heat-exchanger-effectiveness-ntu
tags:
- heat-exchanger
- thermal-engineering
- counterflow
- heat-transfer
stage: abstract-reasoning
status: validated
---
# Heat Exchanger Basics

## Core Idea
A heat exchanger lets heat pass from one stream to another, while a wall keeps the two apart. Heat always goes from the warmer one to the colder one. More passes with a larger difference in temperature, more surface and a thin wall that conducts well. If the streams run opposite ways, called counterflow, the same size brings over more heat.

## How It's Best Learned
1. Draw a long line. That is the wall.

2. The hot stream is 80 °C at the left. It cools by 25 degrees to the right end.

3. Parallel flow: the cold stream starts at the left too, with 20 °C, and warms by 25 degrees. Write the difference at both ends: 60 and 10.

4. Counterflow: the cold stream comes in at the right. Now the differences are 35 and 35.

5. Ask which drawing keeps pushing heat to the very end.

6. Look for exchangers at the back of a refrigerator, as far as you can see it without moving it. Cars have one at the front too. Nobody looks into or touches the front of a car. Look, but do not touch.

If you are stuck, subtract cold from hot at one place. That number drives the heat. You can do this alone or with a partner.

## Common Misconceptions
- “The two liquids mix.” Only heat goes through the wall.
- “Cold flows over to the hot side.” Heat goes from warm to cold.
- The idea that “which way they run does not matter” is wrong. Counterflow brings over more heat, as long as both streams change temperature.
- “A big one is always best.” It costs money, space and pushing power.
- “The cold stream can end up hotter than the hot one was.” It can come close, but never above.

## Questions

```yaml
- question: "Two equal streams of water come in at 80 °C and 20 °C. The cold one leaves at 60 °C. What must be true?"
  type: multiple-choice
  options: ["They were mixed, for 60 °C lies between the two", "They run opposite ways, so it is counterflow", "They run the same way, so it is parallel flow", "It cannot be: the cold stream never gets above 50 °C"]
  answer: 1
  explanation: "In parallel flow both come close to 50 °C, so the cold stream cannot leave with 60 °C. In counterflow it leaves where the hot stream comes in, so it can. The streams never mix."

- question: "A car radiator is an example of a heat exchanger."
  type: true-false
  answer: true
  explanation: "The hot cooling liquid runs through thin tubes, and air blows past them. Heat passes through the tube walls into the air. The liquid and the air never mix."

- question: "Why is a counterflow heat exchanger more effective than a parallel flow one of the same size?"
  type: short-answer
  answer: "In counterflow there is a difference in temperature along the whole wall, so heat passes everywhere. In parallel flow the difference is large at the start and soon almost gone. Then hardly any heat passes."
  explanation: "The difference in temperature drives the heat. Twice the difference brings twice the heat through the same wall in the same time."
```

## Explainer
Insulation holds heat back. A heat exchanger does the opposite: it lets heat pass quickly, but keeps two streams apart.

A car needs one. Its cooling liquid gets hot in the engine. At the front it runs through thin tubes, and air blows past. The heat goes into the air, and the liquid stays in.

Three things make an exchanger work well: a large difference in temperature, much surface and a thin wall that conducts well. To conduct means to pass heat through. That is why radiators have fins, thin plates that add surface.

Here is a worked example with two equal streams of water, at 80 °C and 20 °C.

Parallel flow means that both start at the same end, say the left.

1. At the start the difference is 80 − 20 = 60 degrees.
2. Further on, the hot stream falls and the cold one rises.
3. Both come close to (80 + 20) ÷ 2 = 50 °C. Then almost nothing passes.
4. So the cold water leaves with less than 50 °C, however long the tube is.

Counterflow means that the cold water comes in at the other end.

1. Say the hot stream falls to 40 °C. It has given 40 degrees.
2. The cold one leaves with 20 + 40 = 60 °C.
3. At one end the difference is 80 − 60 = 20 degrees. At the other it is 40 − 20 = 20.
4. The difference is still there along the whole wall.

So the cold water left warmer than the hot water left. That works only in counterflow. But it can never get above 80 °C.

Some birds use this. Warm blood going down the leg heats the cold blood coming up, so less heat is lost to the ice.

Engineers do not simply build the largest one. More surface costs money and space. It also takes power to push the streams through.
