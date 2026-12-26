---
id: pascals-principle
title: "Pascal's Principle"
domain: physics
course: conceptual-physics
prerequisites:
- id: pressure-force-over-area
  type: hard
- id: ratios
  type: soft
tags:
- pascals-principle
- hydraulic
- pressure
stage: abstract-reasoning
status: validated
---
# Pascal's Principle

## Core Idea
Press on a liquid that is closed in, and the added pressure appears everywhere in it, in full. On a larger piston the same pressure gives a larger force. The price is that the larger piston moves a shorter way, so no energy is gained. This is Pascal’s principle, and machines that use it are called hydraulic.

## How It's Best Learned
1. Press gently on a closed, double zip bag full of cold water. It swells everywhere else.
2. Lay a light book on it and press one end. The book rises a little, and your thumb goes much farther.
3. For sums make two columns, small and large piston, and three rows: pressure, force and way.
4. The pressure row is equal on both sides. Force = pressure × area.
5. For the way: area × way is equal on both sides.
6. Stuck? Find the newtons on one square centimeter first.

Wipe up spills. No bag goes near a face.

## Common Misconceptions
- “The force is passed on.” The pressure is passed on. The force depends on the area.
- “It makes force from nothing.” The gain is paid for with way: ten times the force, a tenth of the rise.
- “The large piston has more pressure.” It has the same added pressure, on more area.
- “Pressure goes only downward.” It acts on every wall, up, down and sideways.
- “Air would do just as well.” Air is squeezed first, so the push arrives late and soft.

## Questions

```yaml
- question: "In a hydraulic lift, a 10 N force is applied to a piston with area 0.01 m². The other piston has an area of 0.1 m². What force does the large piston exert?"
  type: multiple-choice
  options: ["10 N", "100 N", "1 N", "1,000 N"]
  answer: 1
  explanation: "Pressure = F/A = 10/0.01 = 1,000 Pa. This pressure acts on the large piston: F = P × A = 1,000 × 0.1 = 100 N. The force is multiplied by the ratio of the areas (10:1)."

- question: "A hydraulic system can multiply force without multiplying energy."
  type: true-false
  answer: true
  explanation: "The system multiplies force but the small piston must travel a proportionally greater distance. Work in = work out (F₁ × d₁ = F₂ × d₂), so energy is conserved."

- question: "Why are liquids used instead of gases in most hydraulic systems?"
  type: short-answer
  answer: "Liquids are nearly incompressible, so when pressure is applied, the force is transmitted almost instantly and without loss. Gases compress under pressure, making the system spongy and less responsive."
  explanation: "If a gas were used, pressing the small piston would first compress the gas before transmitting force, wasting energy and making the system feel soft and imprecise."
```

## Explainer
How can a small pump raise a car? Not by magic, but with a closed liquid.

Squeeze a full tube of toothpaste at the end, and it comes out at the front. The pressure goes everywhere.

**Pascal’s principle:** pressure added to a closed liquid appears in full in the whole liquid, in every direction. **Pressure** is force for each unit of area.

A **hydraulic** lift has two pistons in one closed body of oil. A piston is a plug that slides in a tube. Both pistons feel the same added newtons on each square centimeter.

**A worked example.** The small piston has 2 cm², and you push it with 30 N.

1. Pressure: 30 ÷ 2 = 15 N/cm².
2. The large piston has 40 cm². Force: 15 × 40 = 600 N. That is twenty times your push.

**The price.** Push the small piston down 20 cm.

1. It moves 20 × 2 = 40 cm³ of oil across.
2. On 40 cm² that oil makes a rise of 40 ÷ 40 = 1 cm.
3. Check the work: 30 × 20 = 600, and 600 × 1 = 600. It is the same on both sides, if we leave friction aside.

To raise a car by a whole meter, the pump makes many strokes. Valves keep the oil from flowing back.

**Car brakes** use this too. The pedal presses on oil, and every wheel gets the full added pressure.

**Why oil and not air?** A liquid can hardly be squeezed. A bubble of air makes brakes soft. Only trained people work on brakes.

The principle is named after Blaise Pascal, a French thinker of the 1600s.
