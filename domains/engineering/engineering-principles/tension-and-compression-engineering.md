---
id: tension-and-compression-engineering
title: Tension and Compression in Structures
domain: engineering
course: engineering-principles
prerequisites:
- id: newtons-third-law-conceptual
  type: hard
- id: free-body-diagrams-intro
  type: hard
- id: formal-engineering-design-cycle
  type: soft
builds-toward:
- load-distribution-structures
- beam-strength-analysis
- truss-design-principles
- stress-and-strain-fundamentals
tags:
- tension
- compression
- structural-forces
- internal-forces
stage: abstract-reasoning
status: validated
---
# Tension and Compression in Structures

## Core Idea
Each part that carries a load is pulled, pressed or both. Pulling is called tension, and pressing is called compression. To find out, cut the part in your mind. If the ends would spring apart, it was in tension. A bent beam has both at once. Materials differ: rope only pulls, stone is good when pressed, and steel does both.

## How It's Best Learned
1. Lay a paper strip flat across two equal books and put a coin on it. It bends, with the top pressed and the bottom pulled.

2. Bend the strip into an arch between the books. Now it is pressed, and it pushes the books apart.

3. Let the strip hang in a sag, its ends under the books. Now it is pulled.

4. For each one ask: if I cut here, would the ends spring apart or push together?

5. Try to replace the strip with string. It works only for the hanging one.

6. Look at a table, a lamp and a shelf. Find one part of each kind, without touching or loading them.

If you are stuck, ask what would fall, and which way, if the part were gone. You can do this alone or with a partner.

Coins are a choking risk for a child under 3 or one who mouths things: count them before and after, then put them away. A swallowed coin, or maybe swallowed: call a doctor at once, also when nobody feels ill. Trouble breathing, cannot cough or talk: 911.

## Common Misconceptions
- “Tension is a kind of material.” It is a force inside. The same steel bar can be pulled today and pressed tomorrow.
- “It stands still, so there are no forces.” They balance, and they are there.
- The idea that “strong is strong” fails with concrete, which is far stronger when pressed than when pulled.
- “A pressed part fails only when it is crushed.” A long, thin one bends out sideways first.
- “A beam is only pressed, for the load lies on top.” Its lower face is pulled.

## Questions

```yaml
- question: "A concrete balcony sticks out from a wall, and people stand at its outer end. Where does the concrete need steel bars most?"
  type: multiple-choice
  options: ["Near the lower face, since a beam is always pulled below", "In the middle, since the steel is well protected there", "Nowhere, since concrete is strong under every load", "Near the upper face, since the balcony is pulled there"]
  answer: 3
  explanation: "The balcony is held at one end only and bends down at the other, so its upper face gets longer. A floor on two walls is the other case: it is pulled below. In the middle there is hardly any pull."

- question: "Concrete is equally strong in tension and compression."
  type: true-false
  answer: false
  explanation: "Concrete holds a lot when pressed, but it cracks easily when pulled. So steel bars are put where it is pulled."

- question: "Name one part that is pulled and one that is pressed in a simple arch bridge."
  type: short-answer
  answer: "The arch is pressed all along its curve by the bridge and the traffic. If a bar joins the two feet of the arch, it is pulled, because the feet want to slide apart."
  explanation: "An arch turns the load into pressing, which stone takes well. Its feet push outward. Heavy blocks at the ends or a pulled bar between the feet must hold them."
```

## Explainer
Pull a paper strip at both ends, and it is in tension. Push the ends together, and it is in compression, and it bows out at once. That bowing is called buckling. Long, thin parts do it easily.

Every part of a bridge or a house carries such forces, also when nothing moves.

Use the cut test. Cut the part in your mind. If the ends spring apart, it was tension. If they push together, it was compression.

What counts is not only the force but also the area it goes through. Stress is force divided by area.

Here is a worked example. A sign weighs 1,200 N and hangs on two steel rods.

1. Each rod carries 1,200 ÷ 2 = 600 N.
2. It is pulled.
3. The cut face of a rod is 0.5 cm².
4. Stress = 600 ÷ 0.5 = 1,200 N per cm².
5. Simple steel begins to stretch for good at about 25,000 N per cm², so the rods are far from that.
6. The same rod standing below the sign as a long, thin leg would buckle long before that.

A beam on two supports sags. Its top gets shorter and its bottom longer. So it is pressed above and pulled below.

Concrete is strong when pressed and much weaker when pulled. So steel bars go near the lower face of a floor, and near the upper face of a balcony.

An arch turns the load into pressing, which is good for stone. A hanging cable turns it into pulling, which is good for steel.
