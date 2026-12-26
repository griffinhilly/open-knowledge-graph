---
id: building-a-simple-circuit
title: Building a Simple Circuit
domain: engineering
course: design-and-build
prerequisites:
- id: simple-circuits
  type: hard
- id: conductors-and-insulators
  type: soft
- id: what-is-engineering
  type: soft
builds-toward:
- switches-and-control
- led-circuits
- motors-and-movement
tags:
- circuits
- electricity
- building
- engineering
stage: concrete-operations
status: validated
---
# Building a Simple Circuit

## Core Idea
A circuit is a loop: battery, wire, lamp, wire, and back to the battery. You plan it, predict what a change will do and check it, all on paper. A real circuit is built by a grown-up, who puts the battery in last. When a real lamp stays dark, a loose joint or a gap is the most common fault, so the grown-up takes the battery out and checks the joints one after the other. A small bulb with a thin wire inside shines whichever way round the battery is, but a buzzer or an LED works one way only.

## How It's Best Learned
1. Draw the plan: battery, wire, lamp, wire, and back to the battery.
2. Lay the loop on a table with string and paper slips. Walk a finger all the way round.
3. Somebody hides a gap. You find it.
4. Draw a second lamp in the same loop. Bet first: brighter, dimmer or the same? Both are dimmer.
5. Draw two lamps, each with its own loop. Each is about as bright as one lamp alone.
6. Say what a grown-up checks when a real lamp stays dark: the battery comes out first, then each joint in turn.

No real battery is needed. A grown-up who wants to build a real circuit finds the steps in Simple Circuits. Never join the ends of a battery with wire, foil or a coin, because it gets hot and can burn. String never goes round a neck, and it is put away after. Nothing goes near an outlet.

If you are stuck, trace the loop with your finger.

## Common Misconceptions
- If a circuit does not work, the parts must be broken. (A loose joint or a gap is far more common than a broken part. On your drawing, look for the gap first. In a real circuit a grown-up takes the battery out and then checks each joint.)
- Wire length does not matter. (Very long wires add resistance, which can dim a light or weaken a motor. For classroom projects this effect is small, but it introduces the concept.)
- You need real parts to learn about circuits. (Paper, a pencil and string are enough to plan a loop, find a gap and predict a change. A real circuit is built by a grown-up.)
- The electricity flows out of the battery and stops at the light bulb. (Electricity flows in a complete loop — out of one terminal, through the circuit, and back into the other terminal. The bulb converts some electrical energy into light and heat as the current passes through.)

## Questions

```yaml
- question: "A battery, two wires and a bulb are joined, but the bulb stays dark. The grown-up has taken the battery out. What do you check first?"
  type: multiple-choice
  options: ["Whether a stronger battery would light it", "Whether each joint is tight and the loop is whole", "Whether the bulb is large enough for the room it stands in", "Whether thicker wires would look better"]
  answer: 1
  explanation: "Loose joints and gaps are the most common faults. Go round the loop: battery, wire, bulb, wire, battery. Only when all joints are good does a grown-up try another bulb or battery."

- question: "Electricity flows from the battery to the light bulb and stops there — it does not need to return to the battery."
  type: true-false
  answer: false
  explanation: "Electricity must flow in a complete loop. Current flows out of one battery terminal, through the wire, through the light bulb (where electrical energy is converted to light and heat), through another wire, and back into the other battery terminal. If this loop is broken anywhere, no current flows and the bulb does not light."

- question: "A grown-up puts a second bulb into the same loop. Both bulbs are dimmer than the one was. Why?"
  type: short-answer
  answer: "The current must now go through both bulbs, one after the other. That is harder, so less current flows, and each bulb glows less."
  explanation: "Both bulbs are equally dim: the first does not eat the current before the second. Two bulbs with a loop each would both be bright."
```

## Explainer
You have learned that a circuit is a complete loop that electricity flows through. Now you learn to **plan** one, to predict what it will do and to say what to check when it fails. You do all of this on paper.

This is how a grown-up builds a real one. It has a **battery**, two coated **wires** and a small **light bulb**, and the grown-up puts the battery in last. When the loop is complete, the bulb lights: electricity flows out of one end of the battery, through a wire, through the thin wire in the bulb (where it becomes light and heat), through the other wire and back into the battery. The steps for building are on the Simple Circuits page.

A new circuit often stays dark on the first try. This is where an engineer **troubleshoots step by step** instead of starting all over. The grown-up takes the battery out first, and then checks each joint, one at a time. Is the wire touching metal? Is the joint tight? Is the loop whole, with no gap? Most often the problem is a loose connection, not a broken part.

Now draw a **second lamp** in the same loop, which is called in series. Both lamps are **dimmer** than the one was. The current has to pass both lamps, one after the other. That is harder, so less current flows. Both are equally dim, and in a bright room real bulbs may even look dark. This is how a series circuit works.

Lamps can also be joined in **parallel**: each lamp has its own loop back to the battery. Each one then shines at full brightness, but the battery runs down sooner, since it feeds two loops at once. Lamps in a house each have their own loop, so one can be off while others shine. Every circuit design has trade-offs like these, and a good way to understand them is to draw it, predict and trace it with a finger.
