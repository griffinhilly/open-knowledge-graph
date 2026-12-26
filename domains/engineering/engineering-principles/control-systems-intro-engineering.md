---
id: control-systems-intro-engineering
title: Introduction to Control Systems
domain: engineering
course: engineering-principles
prerequisites:
- id: sensors-and-feedback
  type: hard
- id: digital-vs-analog-signals
  type: hard
- id: proportions
  type: soft
builds-toward:
- feedback-control-fundamentals
- open-loop-vs-closed-loop-fundamentals
tags:
- control-systems
- PID
- automation
- regulation
- set-point
stage: abstract-reasoning
status: validated
---
# Introduction to Control Systems

## Core Idea
A control loop keeps something where you want it: warmth, speed or a level. The set point says what you want, and a sensor says what is. A controller compares the two and decides, and an actuator acts. The difference, set point minus actual value, is called the error. Then the loop starts again, many times.

## How It's Best Learned
1. On paper, draw a tank with the set point 20 cm. It starts at 10 cm, and each minute 4 cm run out.

2. Rule A, on-off: below 20, 8 cm go in. Otherwise nothing goes in.

3. Go minute by minute. You get 10, 14, 18, 22, 18, 22.

4. Rule B, proportional: as many cm go in as the error is large. You get 10, 16, 16, 16.

5. Draw both as dots over time.

6. Rule C: twice the error goes in. You get 10, 26, 22, 18, 18.

7. Compare: which rule swings, which stays too low, and which overshoots?

If you are stuck, do this each minute: read the level, subtract it from 20, let water in, take off 4. You can do this alone or with a partner.

## Common Misconceptions
- “Control needs a computer.” A float in a tank does it, and steam engines had swinging balls.
- “Proportional control ends exactly at the target.” It mostly ends a little off, because without an error it would do nothing.
- The idea that “more gain is better” goes wrong. The loop gets quicker, but then it overshoots and swings.
- “A strong heater reaches the target best.” Full power up to the last moment shoots past it.
- “If something fails, the loop will notice.” It believes its sensor, so the safe side has to be planned.

## Questions

```yaml
- question: "A tank has the set point 20 cm. A float shows 16. A chip works out “4 too low”, and a valve opens. Which part is which?"
  type: multiple-choice
  options: ["Float: controller; chip: sensor; valve: actuator", "Float: sensor; chip: controller; valve: actuator", "Float: sensor; chip: actuator; valve: controller", "Float: actuator; chip: controller; valve: sensor"]
  answer: 1
  explanation: "The float finds out how things are, so it is the sensor. The chip compares 16 with 20 and decides, so it is the controller. The valve lets water in, so it is the actuator. Ask of each part: does it measure, decide or act?"

- question: "On-off control produces the same result as proportional control -- it just uses simpler hardware."
  type: true-false
  answer: false
  explanation: "On-off control knows only full power and none, so the value swings up and down around the set point. Proportional control does more for a large error and less for a small one. So it comes to the set point more smoothly."

- question: "What would happen to a room temperature control system if the temperature sensor broke and always reported 18°C regardless of actual temperature?"
  type: short-answer
  answer: "If the set point is above 18 °C, the controller always sees a room that is too cold. The heater never stops, and the room gets far too hot. If the set point is below 18 °C, the heater never starts and the room gets cold."
  explanation: "A loop trusts its sensor. With a wrong reading it corrects in the wrong way. So important machines have two sensors, or they check whether a reading can be true."
```

## Explainer
You ride a bike along a line. Your eyes see where you are. A bit too far left, so you steer a bit to the right. That is a control loop.

A loop has four parts. The set point is what you want: the line. The sensor finds out what is: your eyes. The controller compares and decides: your brain. The actuator acts: your arms.

The difference is called the error:

error = set point − actual value

Too cold means a positive error, so more heat is needed.

The simplest rule is on-off: below the target full power, above it nothing. It is cheap, but the value swings. A small gap between “on” and “off” is called the dead band. It keeps the machine from switching all the time.

A finer rule is proportional control. The larger the error, the stronger the action:

output = gain × error

The gain says how strongly the loop reacts.

Here is a worked example. A tank has the set point 20 cm. It starts at 10 cm, and each minute 4 cm run out.

1. With gain 1, the error is 20 − 10 = 10. So 10 cm go in and 4 run out. Now the level is 16.
2. The error is 4. So 4 cm go in and 4 run out. It is 16 again.
3. It stays at 16. That is smooth, but 4 too low. An error of 4 is needed to make up the loss.
4. With gain 2 the levels are 10, 26, 22, 18, 18. It overshoots once, then stays only 2 too low.
5. With gain 3 they are 10, 36, 32, 28, 24, 20, 16, 24, 20, 16. It swings and does not settle.

So a designer looks for a gain that is quick enough and does not swing. This is called tuning. To remove the lasting gap, many controllers also add up the error over time.

A loop also fights disturbances, such as a hill or an open window.

It must have a safe side too. If the sensor breaks, the heater should go off.
