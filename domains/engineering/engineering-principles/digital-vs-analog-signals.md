---
id: digital-vs-analog-signals
title: Digital vs. Analog Signals
domain: engineering
course: engineering-principles
prerequisites:
- id: circuit-design-basics
  type: hard
- id: current-voltage-resistance
  type: soft
builds-toward:
- sensors-and-feedback
- control-systems-intro-engineering
- adc-dac-fundamentals
tags:
- digital
- analog
- signals
- binary
- electronics
stage: abstract-reasoning
status: validated
---
# Digital vs. Analog Signals

## Core Idea
A signal carries a message. An analog signal can take any value and changes smoothly, like the height of water. A digital signal has only certain steps, mostly two: high and low. Noise changes an analog message a little, but a digital one stays exact while high and low can be told apart. Still, digital has gaps between its steps and between its samples.

## How It's Best Learned
1. Draw a line of 70 mm on a slip of paper. This is an analog message.

2. Write 1 0 1 1 0 0 1 0 on another slip. This is a digital one.

3. Copy the line by eye. Turn the old slip over and copy the copy, eight times.

4. Do the same with the code, quickly.

5. Measure the last line and read the last code. What has changed?

6. Now be a converter on squared paper. Draw a hill. Take a sample at every fourth square and round it. Then draw the hill again from the numbers only.

7. Say what got lost.

If you are stuck, ask: could the value stand anywhere in between? Then it is analog. You can do this alone or with a partner.

## Common Misconceptions
- “Digital is always better.” It stands noise better, but it has steps and gaps in time.
- “Digital is exact.” 8 bits have 256 steps, and what lies between is rounded.
- The idea that “analog is out of date” is wrong. Light, sound and warmth change smoothly, so many sensors begin analog.
- “A dial is analog, a number is digital.” A phone can draw a dial from numbers, so the signal counts, not the look.
- “Noise cannot hurt digital.” Too much of it turns a 1 into a 0.

## Questions

```yaml
- question: "A sensor gives a smooth voltage from 0 to 5 V. A converter with 3 bits turns it into numbers. What gets lost?"
  type: multiple-choice
  options: ["Nothing, since a digital number is always exact", "Everything between two of its 3 steps is rounded", "Everything between two of its 8 steps is rounded", "The whole signal, since a voltage is no number"]
  answer: 2
  explanation: "3 bits give 2 × 2 × 2 = 8 steps, so one step is about 0.6 V. A change smaller than that may not show. More bits make the steps finer, but never remove them."

- question: "A digital signal can represent any value with perfect accuracy."
  type: true-false
  answer: false
  explanation: "A digital number has steps. A value between two steps is rounded to the nearer one, so a small error stays. More bits make the steps finer, but never zero."

- question: "Why are digital signals more resistant to noise than analog signals?"
  type: short-answer
  answer: "A digital signal only has to be read as high or low. A little noise does not change that, so the message stays the same. In an analog signal the exact voltage is the message. So each bit of noise changes it."
  explanation: "A station on the way can read each high or low and send it on fresh. So the copy can be exact, as long as the noise stays small. An analog signal picks up more noise on the way, and nobody can take it all out again."
```

## Explainer
Turn a knob slowly, and a lamp gets brighter without steps. That is analog. Press a switch, and the lamp is on or off. That is digital.

A signal is a way of carrying a message. An analog signal is like the height of water: any value counts. That is its strength and its weakness. Noise, an unwanted change, makes a small error, and nobody can take it out again.

A digital signal knows only certain steps, mostly two: high and low. A slightly weak high is still a high. So a message can be copied a thousand times without change. But if the noise is so large that a high looks like a low, it fails.

How does warmth become a number? A converter does it. It reads an analog value and writes a number. Here is a worked example. A sensor gives 0 to 5 V for 0 to 50 °C. The converter has 8 bits.

1. Each bit doubles the steps: 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 256.
2. One step is 5 ÷ 256, about 0.02 V. That is about 0.2 °C.
3. At 23 °C the sensor gives 2.3 V.
4. 2.3 ÷ 5 × 256 is about 118. This number is stored.
5. Going back: 118 × 0.195 is about 23.0 °C.
6. A change of 0.05 °C would not show, because it is smaller than one step.

With 10 bits there would be 1,024 steps.

The second limit is time. A converter looks only at certain moments. Each look is called a sample. A music CD takes 44,100 samples a second, because sound changes very fast. For the warmth of a lake, one an hour is enough.

Many devices use both kinds. The microphone is analog. The numbers in the phone are digital. The sound from the speaker is analog again.
