---
id: pneumatic-systems-engineering
title: Pneumatic Systems in Engineering
domain: engineering
course: engineering-principles
prerequisites:
- id: hydraulic-systems-engineering
  type: hard
- id: atmospheric-pressure
  type: soft
- id: control-systems-intro-engineering
  type: soft
builds-toward:
- control-systems-intro-engineering
tags:
- pneumatics
- compressed-air
- gas-pressure
- automation
stage: abstract-reasoning
status: validated
---
# Pneumatic Systems in Engineering

## Core Idea
Pneumatic machines push with air under pressure. The force is pressure times area, just as with oil. But air can be squeezed together, so it gives way like a spring. That is good for quick, light and gentle moves, and bad for great loads that must stay in place. Squeezing air takes much energy. Compressed air is no toy, and it never goes near a body.

## How It's Best Learned
1. Lay a dry sponge and a book of the same height side by side. The sponge plays the air and the book plays the oil.

2. Put a card on the sponge and measure its height.

3. Add 5 coins at a time, and measure.

4. Do the same on the book.

5. Draw both lines on one sheet: coins across, height upward.

6. Ask which one you want under an egg, and which under a load that must not sink.

7. Work one sum: 600 cm³ of air at 1 bar, squeezed to 200 cm³, gives 3 bar. Count the bar from empty space.

If you are stuck, remember: half the space, twice the pressure. Use no pump, no syringe and no can of air. You can do this alone or with a partner.

Coins are a choking risk for a child under 3 or one who mouths things: count them before and after, then put them away. A swallowed coin, or maybe swallowed: call a doctor at once, also when nobody feels ill. Trouble breathing, cannot cough or talk: 911.

## Common Misconceptions
- “Air and oil do the same job.” Air gives way, and oil hardly does.
- “Air is everywhere, so it costs nothing.” Squeezing it takes much electricity. By US government figures, only 10 to 15 percent may arrive as work.
- The idea that “a leak does no harm” is wrong. It costs money day and night.
- “It is only air.” Compressed air can enter the body, hurt ears and eyes, and throw bits. Never point it at anybody.
- “With air nothing can be exact.” With sensors it can come close, but that takes more parts.

## Questions

```yaml
- question: "A machine lifts boxes with air under a piston. More and more boxes are put on it. What happens?"
  type: multiple-choice
  options: ["It stays where it is, since air is as stiff as oil", "It rises a little each time, since the pressure grows", "It falls at once, since air can carry no load at all", "It sinks a little each time, since air can be squeezed"]
  answer: 3
  explanation: "Air gives way until its pressure is high enough for the new load, so the lift sinks. The pressure does grow, but only because the air has less space. Oil would hardly give way."

- question: "A pneumatic cylinder can hold a heavy load in a fixed position as precisely as a hydraulic cylinder."
  type: true-false
  answer: false
  explanation: "Air can be squeezed, so a piston on air gives way a little like a spring. Oil hardly gives way. So oil is better for heavy lifting and for stopping at an exact place."

- question: "Why do food factories like machines that work with air, and which rule goes with it?"
  type: short-answer
  answer: "Used air leaves no oil on the food, and light, quick moves are enough there. The rule: compressed air is never pointed at anybody and never used to clean skin or clothes, and leaks are repaired."
  explanation: "An oil leak could spoil the food. An air leak does not spoil it, but it wastes much electricity. A jet of compressed air can hurt eyes, ears and skin."
```

## Explainer
The doors of a bus open with a hiss. Compressed air has pushed a piston.

First a compressor squeezes air into a tank, and a dryer takes the water out. A valve lets the air into a cylinder, and the piston moves. Then the used air goes out into the room. That is the hiss.

The force is pressure × area.

Here is a worked example. A piston of 20 cm² gets air with 60 N on each cm².

1. 60 × 20 = 1,200 N.
2. Now a load presses the air in the closed cylinder from 400 cm³ down to 200 cm³.
3. Half the space means twice the pressure, at the same temperature, counted from empty space.
4. So the piston has sunk halfway in before it holds. Air is a spring.
5. Oil in the same cylinder would hardly have moved.

So air is good where things are quick, light and may give way: packing, gripping fruit, bus doors. Oil is good where great loads must stay in place, as in diggers and presses.

Air has a price. A compressor gets hot. By US government figures, only about 10 to 15 percent of the electricity may arrive as work at the tool. Leaks can waste 20 to 30 percent. So engineers ask whether a motor would do.

Compressed air is a danger. It can go through skin or into ears and eyes, and it throws bits. Never point an air hose at anybody, not even for fun. Whoever is hit and hurt by the jet goes to the emergency room at once, however small the mark is. Do not wait and see, and do not press on the place. Tools that shoot nails are for trained grown-ups only.
