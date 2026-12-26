---
id: sensors-and-feedback
title: Sensors and Feedback in Engineering Systems
domain: engineering
course: engineering-principles
prerequisites:
- id: circuit-design-basics
  type: hard
- id: digital-vs-analog-signals
  type: hard
- id: one-step-equations
  type: soft
builds-toward:
- control-systems-intro-engineering
- feedback-control-fundamentals
tags:
- sensors
- feedback
- measurement
- closed-loop
- transducers
stage: abstract-reasoning
status: validated
---
# Sensors and Feedback in Engineering Systems

## Core Idea
A sensor turns something real, such as warmth, into a signal. With feedback, a system measures its own result, compares it with the target and corrects itself, again and again. That is a closed loop. A timer that never looks at the result is an open loop. A loop is only as good as its sensor, so engineers ask how right, how alike and how quick it is.

## How It's Best Learned
1. Measure the edge of a table once, carefully, with a ruler.

2. Now measure it five times with your span, thumb to little finger, taken as 18 cm.

3. Write all five numbers, and do not peek.

4. Work out the average and the gap between largest and smallest.

5. Are they alike? Are they right? Those are two questions.

6. Measure your real span and correct the numbers.

7. Play a loop with a target of 20. A reading of 17 gives an error of 20 − 17 = 3, so correct upward. A reading of 22 gives an error of −2, so correct downward.

If you are stuck, remember: always target minus reading. You can do this alone or with a partner.

## Common Misconceptions
- “The sensor says so, so it is so.” It has a range, steps, a delay and a place.
- “Five equal readings must be right.” Alike is not right, since all can be off by the same amount.
- The idea that “feedback always helps” fails with a wrong or late reading. The loop then works toward the wrong target.
- “More sensors are better.” Each one costs and can fail, though safety may need two.
- “Feedback needs electronics.” A float in a toilet tank does it, and so does your body when it sweats.

## Questions

```yaml
- question: "A thermostat’s sensor always shows 2 °C too little. The target is 20 °C. Where will the room end up?"
  type: multiple-choice
  options: ["At 22 °C, since the loop follows the reading", "At 20 °C, since feedback corrects every error", "At 18 °C, since the sensor shows 2 °C too little", "Nowhere, since the heater never switches off"]
  answer: 0
  explanation: "The heater stops when the reading is 20, and then it is really 22 °C. Feedback brings the reading to the target, not the truth. It would end at 18 °C if the sensor showed 2 °C too much."

- question: "An open-loop system (no feedback) always performs worse than a closed-loop system."
  type: true-false
  answer: false
  explanation: "A timer is enough where little changes, as in a toaster. It is simple and cheap. Feedback pays where things change or where the result must be exact."

- question: "A greenhouse heating system uses a temperature sensor but the heater runs at full power whenever the temperature is below the set point. What problem might this cause?"
  type: short-answer
  answer: "The room gets too warm. The heater gives full power until the target is reached, and its warmth still spreads after that. Then the room cools until the heater starts again. So the warmth swings up and down around the target."
  explanation: "It is better to heat less as the error gets smaller. Then the room comes to the target gently."
```

## Explainer
Fill a glass at the tap. You watch the water, compare it with the rim and close the tap in time. Your eyes, head and hand make a loop.

A closed loop has four steps: measure, compare, correct and measure again. An open loop acts without looking, like a toaster with a timer. It is simple and cheap, and good enough if nothing much changes.

Here is a worked example of a room with a target of 20 °C.

1. The reading is 17. The error is target − reading = 20 − 17 = +3, so heat more.
2. Later the reading is 21. The error is −1, so heat less.
3. Now the sensor has a fault. It always shows 2 degrees too little.
4. The loop stops at a reading of 20, and then the room is really at 22.
5. The loop has done its work well, but with a wrong sensor.
6. The cure is to compare with a good thermometer and correct by 2.

So engineers know the limits of a sensor:

- Range: a fever thermometer does not work in an oven.
- Steps: a scale with steps of 5 g does not notice 3 g.
- Accuracy: how close the reading is to the truth.
- Repeatability: how alike the readings are.
- Speed: a thick probe lags behind.

An error that is always the same can be corrected. One that jumps about gets smaller if you average.

The place counts. A thermostat above a lamp feels the lamp.

And what if the sensor breaks? A good machine notices impossible numbers and goes to the safe side: heater off, door open.
