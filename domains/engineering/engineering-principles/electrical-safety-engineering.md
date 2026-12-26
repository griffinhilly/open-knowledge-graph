---
id: electrical-safety-engineering
title: Electrical Safety in Engineering
domain: engineering
course: engineering-principles
prerequisites:
- id: series-vs-parallel-design-choices
  type: hard
- id: ohms-law-conceptual
  type: hard
- id: electrical-power-conceptual
  type: soft
builds-toward:
- circuit-element-types-and-definitions
tags:
- electrical-safety
- grounding
- fuses
- circuit-breakers
- shock-hazard
stage: abstract-reasoning
status: validated
---
# Electrical Safety in Engineering

## Core Idea
Electricity can hurt because current can flow through a body. Very little is enough. About a hundredth of an ampere can keep a person from letting go, and a tenth can stop the heart. A breaker guards the wires from fire, not people, while a ground wire and a GFCI guard people. Good engineering uses several layers, since each can fail. Do not touch a person who is touching electricity. Stay back, shout for a grown-up and call 911. A grown-up cuts the power.

## How It's Best Learned
Use paper only: no outlet, plug, cord, breaker or appliance is touched, opened or tested.

1. Work out a body current: 120 V ÷ 100,000 Ω for dry skin is about 1 mA.

2. Wet: 120 ÷ 1,000 = 0.12 A = 120 mA.

3. Look in the table on this page. What does each current do?

4. Draw a washing machine with a metal case. Add a red wire out, a blue one back and a green one for the ground.

5. Let the red one touch the case, and draw the way of the current.

6. Ask: breaker, GFCI, both or neither?

7. Rub out the green wire and say what changes.

If you are stuck, ask how many amperes go astray, and whether they come back. You can do this alone or with a partner.

Do not touch a person who is touching electricity. Stay back, shout for a grown-up and call 911. A grown-up cuts the power.

## Common Misconceptions
- “The breaker protects me.” It waits for 15 A or more, but a tenth of one ampere can kill.
- “A GFCI stops every shock.” It sees only current that does not come back. Somebody who touches both wires is not protected.
- “The third prong gives more power.” It is the way back for a stray current, and in normal use it carries none.
- The idea that “rubber soles protect” is risky. Nobody can rely on ordinary shoes.
- “Low voltage can do no harm.” A car battery can push hundreds of amperes through a wrench and burn badly.

## Questions

```yaml
- question: "Somebody stands on wet grass and touches a damaged cord. 0.05 A flow through the body into the soil. Which protection acts?"
  type: multiple-choice
  options: ["The 15 A breaker, since it stops every kind of fault", "The ground wire, since it makes the grass safe", "None, since 0.05 A is too little to do harm", "The GFCI, since 50 mA do not come back to it"]
  answer: 3
  explanation: "A GFCI acts when about 5 mA are missing. A 15 A breaker sees nothing unusual in 0.05 A, yet this can stop the breath. Do not touch a person who is touching electricity. Stay back, shout for a grown-up and call 911. A grown-up cuts the power."

- question: "A car battery has only 12 volts, so it is safe to touch its two ends with a metal tool."
  type: true-false
  answer: false
  explanation: "The tool would join the two ends, and hundreds of amperes could flow. It gets red-hot and burns badly, and the battery can burst. Only trained people work on a car battery. Everybody else keeps hands and metal away."

- question: "What does 'grounding' a circuit mean and why does it improve safety?"
  type: short-answer
  answer: "Grounding joins the metal case of a device to the ground wire. A loose hot wire may touch the case. Then a large current flows back through the ground wire, and the breaker trips. Without the ground wire the case would stay live, and anyone who touched it would get a shock."
  explanation: "Current takes every path at once, and most of it takes the easiest one. Until the breaker trips, a person who touches the case can still get a shock. So nobody touches a broken appliance. A grown-up switches off the breaker first and then pulls the plug. It is not used again. The third prong of a plug is the ground connection."
```

## Explainer
Why can a bird sit on a power line unharmed, while a person at a broken lamp can die? Current needs a way through and out again.

Current is measured in amperes (A). A milliampere (mA) is a thousandth of an ampere. How much flows is voltage ÷ resistance. Voltage is the push, and resistance, measured in ohms, holds the current back.

A table from a US safety office shows what one second from hand to foot can do:

- about 1 mA: a slight tingle
- 6 to 16 mA: painful, and a person may not be able to let go
- 17 to 99 mA: breathing may stop, and death is possible
- 100 mA and more: the heart is upset, and death is likely

Here is a worked example, on paper only.

1. Dry skin has about 100,000 ohms: 120 ÷ 100,000 = 0.0012 A, about 1 mA.
2. Wet skin has about 1,000 ohms: 120 ÷ 1,000 = 0.12 A = 120 mA. That is deadly.
3. A breaker is a switch for a whole line. One made for 15 A waits for 125 times as much. It does nothing.
4. A GFCI compares the current that goes out with the current that comes back. Say 8.000 A go out and 7.880 A come back. 120 mA are missing. It cuts off within a fraction of a second, because its limit is about 5 mA.

Good design has layers. Covers and insulation keep you from touching a live part. A ground wire gives a very easy way back from a metal case, so a large current flows and the breaker trips. Until then the case can still shock. A GFCI guards near water and outdoors. Double insulation, two layers, takes the place of a ground.

No layer is perfect. A GFCI does not help somebody who touches both wires.

Do not touch a person who is touching electricity. Stay back, shout for a grown-up and call 911. A grown-up cuts the power. Whoever touches gets the shock too.

After any electric shock, tell a grown-up at once, also if the person feels fine. A grown-up asks a doctor or nurse, because harm inside the body may not show. Call 911 for fainting, trouble breathing, confusion, a seizure, a racing heart or a burn from electricity.

If you find a broken cord, a tingling case or water near an outlet, touch nothing and tell a grown-up. Smoke, sparks or a burning smell that stays: everyone out, 911 from outside. A wire on the ground outdoors: stay at least 35 feet (11 m) away and call 911.

Testing a GFCI with its buttons is for a grown-up.
