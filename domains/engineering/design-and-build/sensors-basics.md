---
id: sensors-basics
title: Sensors Basics
domain: engineering
course: design-and-build
prerequisites:
- id: switches-and-control
  type: hard
- id: building-a-simple-circuit
  type: hard
- id: led-circuits
  type: soft
builds-toward:
- technology-in-everyday-life
- adc-dac-fundamentals
tags:
- sensors
- circuits
- input
- engineering
- technology
stage: concrete-operations
status: validated
---
# Sensors Basics

## Core Idea
A **sensor** notices one thing, such as light, warmth, sound, a push or movement, and turns it into an electrical signal. The sensor does not decide: a circuit or a computer compares the signal with a rule. Then something acts: a lamp comes on, a motor turns or a beeper beeps. Sense, decide, act: so a night lamp comes on in the dark without anybody touching it.

## How It's Best Learned
You need no wires for this.

1. Write a rule: if the voice is louder than a whisper, a flag goes up.
2. Share three jobs. The sensor listens and shows 1 to 5 fingers. The decider has the rule and compares. The doer lifts the flag.
3. Play it with whispering, talking and singing.
4. Try to fool the sensor. Then change the rule, not the sensor.
5. Practice with numbers. A heater is on below 65. It reads 64? On. It reads 65? Not yet.
6. Look for sensors at home. What does each notice, and what acts?

Stuck? Ask: what is different just before it acts?

Smoke and carbon monoxide alarms are not for play: never cover or test them yourself. If one sounds, everybody goes outside at once and calls 911 (or the local number) from there. Nobody goes back in until the responders say so.

## Common Misconceptions
- The wrong idea: a sensor is a complicated computer part. Right: some are very simple, such as a float that rises with the water, or a small piece that lets current through more easily in the light.
- Sensors make decisions. (Sensors only detect and report. The circuit or computer connected to the sensor makes the decision about what to do with the information.)
- The wrong idea: nothing works without a computer. Right: the lamp in a refrigerator needs only a small switch at the door. Many simple devices have no computer.

## Questions

```yaml
- question: "What is the job of a sensor?"
  type: multiple-choice
  options: ["To store energy as a battery does", "To notice one thing and pass it on", "To decide what the machine should do next", "To do the work, such as opening a door"]
  answer: 1
  explanation: "Deciding is done by a circuit or a computer, and the work by a motor, lamp or beeper."

- question: "A sensor detects something in the environment AND decides what to do about it."
  type: true-false
  answer: false
  explanation: "A sensor only detects — it is an input device. It reports what it senses as an electrical signal. The decision about what to do with that information is made by the rest of the circuit (or a computer). A temperature sensor reports that it is cold; the thermostat circuit decides to turn on the heater."

- question: "Name something in daily life with a sensor. What does the sensor notice, and what acts?"
  type: short-answer
  answer: "A store door: the sensor notices that somebody comes near, and a motor opens the door (also right: a heater that starts when it is cold; a street lamp that comes on at dusk; a phone screen that gets brighter in the sun)."
  explanation: "Look for three parts: one notices, one decides, one acts."
```

## Explainer
With a switch, you decide. But a street lamp comes on at dusk with nobody there. How? It has a **sensor**.

A sensor notices one thing and turns it into an electrical signal: light, warmth, sound, a push, a tilt, movement or distance. One simple kind is a small piece that lets more current through in the light and less in the dark.

The sensor does not decide. A circuit compares the signal with a rule: darker than the limit? Then lamp on. Then something acts: a lamp, a motor, a beeper. So there are always three jobs: **sense, decide, act**. It is like you: your eyes see a ball, your brain decides and your hands catch it.

A sensor can be fooled. Cover the light sensor at noon, and the lamp comes on. It does not know that it is day. It feels only one thing: dark.

A phone has many sensors. One notices light, so that in the sun the screen gets brighter. One notices tilt, so that the picture turns. It also has a microphone and a camera. A self-driving car has dozens, and a computer that puts all the signals together.

Good builders ask: what should it notice, where must it sit, and what could fool it?
