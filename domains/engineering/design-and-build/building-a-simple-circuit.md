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
Building a circuit is an engineering skill that turns physics knowledge into working devices. This topic focuses on the hands-on practice of assembling circuits: connecting a battery to a load (like a light bulb or buzzer) using wires, troubleshooting when the circuit does not work, and understanding why the physical layout matters. Common assembly mistakes include loose connections, reversed battery orientation, and incomplete loops. The engineering mindset here is systematic: when a circuit does not work, check each connection one by one rather than starting over.

## How It's Best Learned
Only a new plain zinc-carbon AA or AAA battery, 1.5 volts, in a holder. Never button, lithium, rechargeable, 9 volt or car batteries. The bulb is always in the loop; never a wire or foil from end to end. A grown-up is beside the child and stays; the grown-up builds it and puts the battery in last. Wire or battery warm: the child lets go, steps back and calls. The grown-up takes the battery out once it is cool and does not use it again. Smoke: everyone out, 911 from outside. Nothing goes near an outlet.

First make the loop with a string on a table: battery, wire, bulb, wire, battery. Then the grown-up builds the same loop. The learner says what to check when it stays dark: Is the loop complete? Is each clip tight? The grown-up takes the battery out before anything is moved. For a second bulb in the same loop, predict first, then look: dimmer.

## Common Misconceptions
- If a circuit does not work, the parts must be broken. (Loose connections, incomplete loops, and reversed batteries are far more common problems than broken parts. Check connections first.)
- Wire length does not matter. (Very long wires add resistance, which can dim a light or weaken a motor. For classroom projects this effect is small, but it introduces the concept.)
- You need special equipment to build a circuit. (A simple circuit needs few parts: one AA battery in a holder, two coated wires with clips, one small bulb in a holder. But not just anything will do: foil from end to end of a battery gets hot enough to burn.)
- The electricity flows out of the battery and stops at the light bulb. (Electricity flows in a complete loop — out of one terminal, through the circuit, and back into the other terminal. The bulb converts some electrical energy into light and heat as the current passes through.)

## Questions

```yaml
- question: "You connect a battery to a light bulb with two wires, but the bulb does not light up. What should you check first?"
  type: multiple-choice
  options: ["Replace the battery — it must be dead", "Check that all connections are tight and the circuit forms a complete loop", "Use thicker wires", "Try a bigger light bulb"]
  answer: 1
  explanation: "Loose connections and incomplete loops are the most common reasons a circuit does not work. Before replacing any parts, the grown-up takes the battery out; then check every connection point: is the wire firmly touching the battery terminal? Is the bulb screwed tightly into its holder? Is there an unbroken path from one battery terminal, through the bulb, and back to the other terminal?"

- question: "Electricity flows from the battery to the light bulb and stops there — it does not need to return to the battery."
  type: true-false
  answer: false
  explanation: "Electricity must flow in a complete loop. Current flows out of one battery terminal, through the wire, through the light bulb (where electrical energy is converted to light and heat), through another wire, and back into the other battery terminal. If this loop is broken anywhere, no current flows and the bulb does not light."

- question: "Your circuit has a battery and two light bulbs connected in a loop, but both bulbs are dim. Explain one possible reason."
  type: short-answer
  answer: "In a series circuit (one loop), the battery's energy is shared between the two bulbs, so each bulb gets less energy and glows dimmer than it would with only one bulb. Each bulb adds resistance to the circuit, reducing the current flowing through both."
  explanation: "This is a key hands-on discovery. Adding more bulbs in series makes each one dimmer because the same current flows through both, and each bulb uses some of the battery's voltage. This often surprises students who expect each bulb to glow at full brightness. It introduces the idea that energy is limited and must be distributed."
```

## Explainer
You have learned what a circuit is — a complete loop that electricity flows through. Now it is time to **build** one. Building circuits is an engineering skill: it is hands-on, it requires troubleshooting, and it teaches you things about electricity that no diagram can.

Start with the basics: one new plain AA **battery** (1.5 volts) in a holder, two coated **wires** with clips, and a small **light bulb** in a holder. A grown-up is beside you and builds it while you look on. Rule: the bulb is always in the loop. A wire from one battery end straight to the other gets hot and can burn. Never an outlet. The battery has two terminals — positive (+) and negative (-). The grown-up puts the battery in last. The grown-up connects one wire from the positive terminal to one side of the bulb holder. The grown-up connects another wire from the other side of the bulb holder to the negative terminal. If all connections are tight and the loop is complete, the bulb lights up. Electricity flows out of one terminal, through the wire, through the bulb's filament (where electrical energy becomes light and heat), through the other wire, and back into the battery. A complete loop.

But here is what actually happens in practice: the bulb does not light up on your first try. Maybe a wire is not touching the battery terminal firmly. Maybe the bulb is not screwed tightly into its holder. Maybe one wire is touching the wrong part of the bulb. This is where the engineering mindset comes in: **troubleshoot systematically**. Do not throw everything away and start over. The grown-up takes the battery out first. Then check each connection, one at a time. Is the wire touching metal? Is the connection tight? Is the loop truly complete with no gaps? Nine times out of ten, the problem is a loose connection, not a broken part.

Once your basic circuit works, the grown-up takes the battery out, adds a **second light bulb** in the same loop (in series) and puts the battery back. You will notice something interesting: both bulbs light up, but they are **dimmer** than the single bulb was. Why? The battery provides a fixed amount of energy, and now two bulbs are sharing it. Each bulb gets less energy, so each glows less brightly. This is not a malfunction — it is how series circuits work, and discovering it by building is far more memorable than reading about it.

Bulbs can also be connected in **parallel** (look at a drawing): each bulb has its own separate loop back to the battery. Now each bulb glows at full brightness because each has its own complete path to the battery. But the battery drains faster because it is powering two separate circuits. Every circuit design involves trade-offs like these, and a good way to understand them is to predict, look at what the grown-up has built, and draw it.
