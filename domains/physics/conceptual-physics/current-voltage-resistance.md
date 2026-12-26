---
id: current-voltage-resistance
title: "Current, Voltage, and Resistance"
domain: physics
course: conceptual-physics
prerequisites:
- id: simple-circuits
  type: hard
- id: electric-charge-conceptual
  type: hard
- id: ratios
  type: hard
builds-toward:
- electric-current-and-resistance
tags:
- current
- voltage
- resistance
stage: abstract-reasoning
status: validated
---
# Current, Voltage, and Resistance

## Core Idea
Current is how much charge flows past each second, and it is counted in amperes. Voltage is how strongly the battery pushes between two points, in volts. Resistance is how hard it is for charge to pass, in ohms. More voltage drives more current. More resistance lets less through.

## How It's Best Learned
Work alone or with any partner.

1. Learn the water picture. A difference in height is voltage, liters each second are current, and a narrow pipe is resistance.
2. Draw a loop on paper and cover the wires with paper bits. Move all of them one step at the same time.
3. Choose easy numbers, 12 volts and 4 ohms. The current is 12 / 4 = 3 amperes. Then double one of the two and say first what will happen.
4. Look at the same change in an online circuit simulator.
5. If you get stuck, ask: is this flow, push or hindrance?

A real circuit is only for a grown-up to build with you, as in the lesson on simple circuits. It uses a new plain zinc-carbon AA or AAA battery (1.5 volts) in a holder. The bulb is always in the loop, and the battery goes in last. Never use button, lithium, rechargeable, 9 volt or car batteries, and never an outlet. Never put a wire, foil or paper clip from one battery end to the other: it gets hot enough to burn. If a wire or battery gets warm, let go, step back and call the grown-up.

## Common Misconceptions
- “The lamp uses up current.” As much comes back as went in; the lamp takes energy.
- “Voltage flows.” Charge flows; voltage is the push between two points.
- “A thick wire has more resistance.” It has more room, so it has less.
- “A battery stores current.” It stores chemical energy; the charge is in the wires already.
- “Electrons race through the wire at the speed of light.” Each drifts less than a millimeter a second in an ordinary wire. The push spreads fast, and all start almost at once.

## Questions

```yaml
- question: "In the water pipe analogy for circuits, what does water pressure represent?"
  type: multiple-choice
  options: ["Current", "Resistance", "Voltage", "Power"]
  answer: 2
  explanation: "Voltage is the electrical 'pressure' that drives charge through the circuit, analogous to water pressure driving water through pipes."

- question: "Current is used up as it flows through a light bulb."
  type: true-false
  answer: false
  explanation: "Current entering a light bulb equals current leaving it. The bulb converts electrical energy to light and heat, but the flow of charge (current) is not consumed."

- question: "A lamp in a loop is swapped for one with twice the resistance. The battery stays. What happens to the current, and where in the loop?"
  type: short-answer
  answer: "It becomes half as large, everywhere in the loop."
  explanation: "Current = voltage / resistance, so twice the ohms gives half the amperes. There is only one path, so the flow is the same at every point."
```

## Explainer
You flip a switch, and a far lamp goes on at once. Did electrons race there from the switch? No.

A wire is already full of electrons that can move. The battery pushes them all at once, much like the links of a bicycle chain. Each electron drifts less than a millimeter a second in an ordinary wire. The push spreads very fast, so all start almost together.

Three words describe a circuit, which is a loop that charge can go around.

Current is the charge that passes a point each second. It is counted in amperes. One ampere is one coulomb (a fixed amount of charge) each second.

Voltage is the push, meaning the energy for each coulomb. It is counted in volts. It is there between the ends of a battery even when nothing flows.

Resistance is how hard it is for charge to pass, counted in ohms. A long or thin wire has more, and a short or thick one has less. Rubber has a huge resistance, and copper a tiny one.

The rule that links them is called Ohm’s law: current = voltage / resistance.

Try it. A battery gives 12 volts to a part with 4 ohms. The current is 12 / 4 = 3 amperes. Now add a second part of 4 ohms in the same loop. Together there are 8 ohms. So the current is 12 / 8 = 1.5 amperes. It is 1.5 amperes everywhere in the loop, also before the first part.

What do the parts take, then? They take energy. All the charge comes back to the battery, but each bit of it carries less energy.

The rule has a limit. It needs a resistance that stays steady. The thin thread of an old-style bulb gets very hot, and its resistance rises.

Too much current heats wires. That is why nobody joins the two ends of a battery with a bare wire.
