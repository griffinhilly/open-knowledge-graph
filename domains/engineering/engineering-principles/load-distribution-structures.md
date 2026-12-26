---
id: load-distribution-structures
title: Load Distribution in Structures
domain: engineering
course: engineering-principles
prerequisites:
- id: tension-and-compression-engineering
  type: hard
- id: newtons-second-law-conceptual
  type: hard
- id: ratios
  type: soft
builds-toward:
- beam-strength-analysis
- truss-design-principles
- factor-of-safety
tags:
- load-distribution
- structural-analysis
- force-paths
stage: abstract-reasoning
status: validated
---
# Load Distribution in Structures

## Core Idea
A load does not stay where it is put. It goes along a path through the parts down to the ground. Of two supports, the nearer one carries the larger share, and a load in the middle is shared half and half. Together the supports always carry all of it. Spreading a load over more area does not make it lighter, but it lowers the pressure on each spot.

## How It's Best Learned
1. Draw a plank of 20 cm on two supports.

2. Draw 8 coins 5 cm from the left one.

3. Work it out: left = 8 × 15 ÷ 20 = 6 coins, and right = 8 × 5 ÷ 20 = 2.

4. Check: 6 + 2 = 8.

5. Move the coins to the middle and to the far end, and work it out again.

6. Feel it. Lay a ruler with its ends on your two forefingers, just above the table. Put a few coins near one finger.

7. Now follow a load at home with your eyes, from a book on a shelf down to the soil.

If you are stuck, put the load right above one support in your mind. Who carries it now? You can do this alone or with a partner.

Coins are a choking risk for a child under 3 or one who mouths things: count them before and after, then put them away. A swallowed coin, or maybe swallowed: call a doctor at once, also when nobody feels ill. Trouble breathing, cannot cough or talk: 911.

## Common Misconceptions
- “Each support carries half.” Only when the load sits in the middle or is spread evenly.
- “If I spread it, it weighs less.” A scale shows the same, and only the pressure gets smaller.
- The idea that “the load ends at the floor” stops too soon. The floor is held up by beams, posts, foundation and soil.
- “An even load bends a beam evenly.” It bends most in the middle.
- “Only weight counts.” Wind and earthquakes push sideways and need a path too.

## Questions

```yaml
- question: "A 100 kg load sits on a beam, 1 meter from the left support and 3 meters from the right one. How do the two share it?"
  type: multiple-choice
  options: ["Left 75 kg, right 25 kg", "Left 50 kg, right 50 kg", "Left 25 kg, right 75 kg", "Left 100 kg, right nothing"]
  answer: 0
  explanation: "The nearer support carries more: 100 × 3 ÷ 4 = 75 kg. The other one carries 100 × 1 ÷ 4 = 25 kg. Half and half holds only for a load in the middle. “Nothing” would hold only if the load stood right above the left support."

- question: "A uniformly distributed load on a beam creates the same stress everywhere in the beam."
  type: true-false
  answer: false
  explanation: "The beam bends most in the middle, so the stress from bending is largest there. Near the supports it is small. An even load outside does not make an even stress inside."

- question: "Why do snowshoes prevent a person from sinking into deep snow?"
  type: short-answer
  answer: "Snowshoes spread the weight of a person over a much larger area. The weight is the same, but the pressure on each spot of snow is smaller. So the person sinks in less."
  explanation: "Pressure is force ÷ area. A boot puts the weight on a small area and breaks through. With ten times the area, the pressure is a tenth."
```

## Explainer
A librarian pushes a full cart over a floor. Where does its weight go? Into the boards, the beams, the posts, the foundation and the soil. This is called the load path. If one link is missing or weak, that is where it fails.

How do two supports share a load? The nearer one gets more.

Here is a worked example. A beam of 4 m holds a load of 1,000 N, 1 m from the left support. N stands for newton, the unit of force. The span is the distance between the supports.

1. Distance to the right support: 4 − 1 = 3 m.
2. Left support: 1,000 × 3 ÷ 4 = 750 N.
3. Right support: 1,000 × 1 ÷ 4 = 250 N.
4. Check: 750 + 250 = 1,000.
5. The beam itself weighs 200 N, spread evenly. That is 100 N more for each. So the left carries 850 N and the right 350 N.

A load in the middle would give both the same.

Now the pressure, which is force ÷ area. A box of 600 N on four small feet, together 20 cm², presses with 30 N on each cm². On a board of 1,200 cm² it is 0.5 N on each cm². The box is as heavy as before, but it no longer dents the floor. Snowshoes and wide tractor tires work like that.

An evenly spread load is shared half and half. It bends the beam less than the same load at the middle. Still, the bend is largest in the middle.

Loads also come from the side, such as wind or the shaking of an earthquake. Walls and slanted braces take them down to the ground.

So a designer asks of each load: where does it go next?
