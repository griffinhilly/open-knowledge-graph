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
An LED (Light-Emitting Diode) is a small, efficient light that is used in nearly every electronic device — from phone screens to traffic lights to holiday decorations. Unlike a regular light bulb, an LED only allows current to flow in one direction: the longer leg (anode) must connect to the positive side of the battery and the shorter leg (cathode) to the negative side. If connected backward, the LED will not light up and may be damaged. LEDs also need a resistor in the circuit to limit current, or the LED will burn out quickly. Building LED circuits teaches directional current flow and the engineering concept of protecting components from excessive current.

## How It's Best Learned
A grown-up is beside the child and stays; the grown-up builds the circuit and puts the batteries in last. Use two new plain zinc-carbon AA batteries, 1.5 volts each, in a holder for two (3 volts together), a 100 ohm resistor and a red LED, all in one loop. The resistor and the LED are always in the loop; never a wire from end to end. No button or coin battery, no lithium, rechargeable or 9 volt battery. A swallowed button battery burns the throat within hours: emergency room at once, do not wait for signs; National Battery Ingestion Hotline 1-800-498-8666. Wire or battery warm: the child lets go and steps back; the grown-up opens the loop at a cool, coated part and leaves a hot battery alone until it is cold.

The child sees that the LED lights, the grown-up turns the LED round, and the child says what changed: this shows polarity. The child draws the loop and marks the long leg (+) and the short leg. Compare series and parallel in drawings, not with more batteries. For design, the child draws a card or badge on paper with a colored spot where the light would be; no battery goes into a card.

## Common Misconceptions
- LEDs work the same way as regular light bulbs. (LEDs are diodes — they only allow current in one direction. Regular bulbs work with current flowing in either direction. LEDs also use much less energy and last much longer.)
- If an LED does not light up, it is broken. (The most common reason is reversed polarity — the LED is connected backward. The grown-up takes the battery out and turns the LED round before anybody says it is broken.)
- LEDs do not need resistors because they are low-power. (Without a resistor, too much current flows through the LED, and it burns out quickly — sometimes within seconds. The resistor is a critical protection component.)

## Questions

```yaml
- question: "A battery, a resistor and an LED are in one loop. The LED does not light up, but the battery is good. What is the most likely problem?"
  type: multiple-choice
  options: ["The LED is burned out", "The wires are too thin", "The LED is connected backward — the positive and negative legs are reversed", "LEDs do not work with batteries"]
  answer: 2
  explanation: "LEDs are diodes, which means they only allow current to flow in one direction. If the longer leg (positive, anode) is connected to the negative terminal and vice versa, no current flows and the LED stays dark. Turning the LED round should fix it: the grown-up takes the battery out first, turns the LED, then puts the battery back."

- question: "An LED does not need a resistor because LEDs use very little power."
  type: true-false
  answer: false
  explanation: "Even though LEDs use less power than traditional bulbs, they are very sensitive to excess current. Without a resistor to limit the current, an LED connected directly to a battery will draw too much current and burn out — sometimes in seconds. The resistor protects the LED by reducing current to a safe level."

- question: "What makes an LED different from a regular light bulb?"
  type: short-answer
  answer: "An LED only allows current to flow in one direction (it has polarity — a positive and negative leg), uses much less energy, produces less heat, and lasts much longer than a regular light bulb. Regular bulbs work with current in either direction and convert most of their energy to heat rather than light."
  explanation: "LEDs are fundamentally different components from incandescent bulbs. A bulb heats a wire filament until it glows — most energy becomes heat, not light. An LED produces light directly from electrical energy, wasting very little as heat. This efficiency is why LEDs have replaced bulbs in almost every application — from flashlights to stadium lights."
```

## Explainer
You have built circuits with light bulbs. Now let's work with **LEDs** — the tiny, efficient lights that power almost every modern electronic device. The small colored lights on a computer, the bright white lights in a flashlight, the red-yellow-green of a traffic signal — all LEDs.

LED stands for **Light-Emitting Diode**, and the "diode" part is the key difference from a regular bulb. A diode is a one-way gate for electricity: current can only flow through it in one direction. An LED has two legs of different lengths. The **longer leg** is the positive side (called the **anode**) and the **shorter leg** is the negative side (called the **cathode**). Connect the anode to the battery's positive terminal and the cathode to the negative terminal, and the LED lights up. Reverse them, and nothing happens — the diode blocks the current.

This polarity — the fact that direction matters — is the first new concept LEDs teach you. With a regular light bulb, you can connect the wires either way and it works fine. With an LED, the circuit only works one way. This is not a flaw; it is a feature that engineers use in many electronic designs to control the direction of current flow.

The second important lesson is **protecting components**. If you connect an LED directly to a battery without anything limiting the current, too much current flows and the LED **burns out** — sometimes within seconds. To prevent this, engineers add a **resistor** to the circuit. A resistor is a component that limits how much current can flow, like a narrow section of pipe that restricts water flow. With the right resistor, the LED gets enough current to glow brightly but not so much that it is damaged. This is a fundamental engineering principle: designing circuits that protect their own components.

Once you understand polarity and resistors, you can understand how impressive LED projects work. Shop-bought light-up cards and badges hide a tiny coin battery. It stays shut in: do not open one. If the battery comes out, give it to a grown-up at once. If anybody may have swallowed one: emergency room at once, National Battery Ingestion Hotline 1-800-498-8666. Look at such things and find the LED; do not build one. Multiple LEDs can be connected in series (one after another in a single loop — they share the current and may be dimmer) or in parallel (each with its own loop back to the battery — each gets full brightness, but the battery drains faster). Each arrangement has trade-offs, and choosing the right one is an engineering decision.
