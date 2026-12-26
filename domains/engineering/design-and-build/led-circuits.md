---
id: led-circuits
title: LED Circuits
domain: engineering
course: design-and-build
prerequisites:
- id: building-a-simple-circuit
  type: hard
- id: switches-and-control
  type: soft
builds-toward:
- sensors-basics
- charge-and-current-flow
tags:
- LED
- circuits
- electricity
- engineering
stage: concrete-operations
status: validated
---
# LED Circuits

## Core Idea
An **LED** is a small light that lets current through one way only. Its long leg goes toward the plus end of the battery, and its short leg toward minus. The wrong way round it stays dark. A **resistor** in the loop holds the current down, and without it the LED can burn out in a moment. An LED needs much less energy than an old bulb for the same light.

## How It's Best Learned
You need no battery for this. You build the loop of paper.

1. Make slips: a battery pack with plus and minus, a resistor, an LED with a big arrow from long leg to short leg.
2. Lay the loop with string: plus, resistor, LED, minus.
3. Walk your finger from plus. Go through the LED only along the arrow. Do you get home?
4. Turn the LED slip round. The gate is shut and the LED stays dark.
5. Take the resistor out: the LED would burn out. Say: never build it.
6. A resistor after the LED is fine too.
7. From where you stand, which lights are LEDs?

Stuck? Is the loop whole? Which way does the LED sit?

Light-up cards, badges and toys often hold a button or coin battery: do not open them. If a battery comes out, a grown-up takes it at once. Swallowed, or maybe swallowed: emergency room at once, do not wait for signs. National Battery Ingestion Hotline 1-800-498-8666. Never put string around a neck, wrist or finger, and put it away after. Small slips are a choking risk for a child under 3 or one who mouths things.

## Common Misconceptions
- The wrong idea: an LED is a tiny bulb. Right: an old bulb has a thin wire that glows, and it works both ways round. An LED has no such wire, works one way only and needs much less energy.
- If an LED does not light up, it is broken. (The most common reason is reversed polarity — the LED is connected backward. In a real one, a grown-up takes the battery out first. On your paper loop, turn the slip round.)
- LEDs do not need resistors because they are low-power. (Without a resistor, too much current flows through the LED, and it burns out quickly — sometimes within seconds. The resistor is a critical protection component.)

## Questions

```yaml
- question: "A drawing shows a whole loop with a battery, a resistor and an LED. The LED stays dark, though every part is good. What is the likeliest reason?"
  type: multiple-choice
  options: ["The wires are too short for an LED", "The resistor sits on the wrong side", "The LED is turned the wrong way", "LEDs do not work with a battery"]
  answer: 2
  explanation: "An LED lets current in only at its long leg. The resistor may sit before or after it."

- question: "An LED does not need a resistor because LEDs use very little power."
  type: true-false
  answer: false
  explanation: "Even though LEDs use less power than traditional bulbs, they are very sensitive to excess current. Without a resistor to limit the current, too much current can flow through an LED, and it can burn out — sometimes in seconds. The resistor protects the LED by reducing current to a safe level."

- question: "Name one way in which an LED differs from an old bulb with a glowing wire."
  type: short-answer
  answer: "It works only one way round (also right: it needs much less energy for the same light; it stays cooler; it lasts longer; it needs something that holds the current down)."
  explanation: "An old bulb turns most of its energy into warmth. An LED turns a much larger part into light."
```

## Explainer
The small red light on a TV, the lamps in a traffic light, the bright spot of a flashlight: most are **LEDs**. LED is short for light-emitting diode. A **diode** is a one-way gate for current.

An LED has two legs. The long one goes toward plus and the short one toward minus. The right way round, it lights. The wrong way round, the gate is shut and it stays dark. An old bulb does not mind: its thin wire glows both ways.

An LED cannot hold back the current by itself. With too much current it burns out. So a **resistor** sits in the same loop, like a narrow piece in a water pipe. It works before or after the LED.

With two LEDs in one loop, both must sit the right way round, or both stay dark. With two loops, each works by itself, and each has its own resistor.

LEDs are everywhere because they need much less energy for the same light, are small and last long.

Light-up cards, badges and toys often hold a button or coin battery: do not open them. If a battery comes out, a grown-up takes it at once. Swallowed, or maybe swallowed: emergency room at once, do not wait for signs. National Battery Ingestion Hotline 1-800-498-8666.
