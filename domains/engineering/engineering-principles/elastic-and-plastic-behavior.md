---
id: elastic-and-plastic-behavior
title: Elastic and Plastic Behavior of Materials
domain: engineering
course: engineering-principles
prerequisites:
- id: tension-and-compression-engineering
  type: hard
- id: newtons-second-law-conceptual
  type: soft
- id: proportions
  type: soft
builds-toward:
- factor-of-safety
- elastic-deformation-moduli
- stress-and-strain-fundamentals
tags:
- elasticity
- plasticity
- deformation
- yield-point
- material-behavior
stage: abstract-reasoning
status: validated
---
# Elastic and Plastic Behavior of Materials

## Core Idea
When you load a thing, it changes its shape a little. If it goes back when the load is gone, it was elastic, however small the change. If part of the change stays, it was plastic: bent, but not broken. The load where this begins is called the yield point. Engineers keep bridges far below it, and use what lies beyond it to shape metal.

## How It's Best Learned
1. Cut a strip of thin card, 3 cm by 20 cm.

2. Let 14 cm stick out over the edge of a table. Put a heavy book on the other end, well back from the edge.

3. Measure the height of the free end.

4. Tape one coin on the end and measure. Take it off and measure again.

5. Go on with 2, 4 and 6 coins, and write three columns.

6. Find the load after which the strip no longer goes back. That is the yield point of your strip.

7. Draw load against sag. Where does the straight line end?

If you are stuck, ask only one question for “elastic”: does it go back? Do not bend wire to and fro until it breaks.

You can do this alone or with a partner. Coins are a choking risk for a child under 3 or one who mouths things: count them before and after, then put them away. A swallowed coin, or maybe swallowed: call a doctor at once, also when nobody feels ill. Trouble breathing, cannot cough or talk: 911.

## Common Misconceptions
- “Elastic means stretchy.” Steel hardly moves and is very elastic, because it goes back.
- “Bent for good means broken.” A bent spoon is still one piece.
- The idea that “below the limit nothing can happen” is wrong. Many thousands of small loads can make a crack grow.
- “Twice the load, twice the stretch, always.” This holds only up to the limit.
- “A bent wire stays exactly as you bent it.” It springs back a little.

## Questions

```yaml
- question: "Which of these is the best example of elastic behavior?"
  type: multiple-choice
  options: ["Chewing gum that you can pull to a long thread", "A copper wire that keeps the bend you gave it", "A glass that breaks as soon as it falls", "A steel beam that sags 2 mm and is level again"]
  answer: 3
  explanation: "Elastic means that the old shape returns, however small the change. Gum stretches far, but it stays long. The copper wire is plastic, and the falling glass is brittle."

- question: "If you bend a metal wire past its yield point and release it, the wire will spring back to its original straight shape."
  type: true-false
  answer: false
  explanation: "Beyond the yield point the wire springs back a little, but a bend stays for good. This is called plastic."

- question: "Why do engineers keep structures in the elastic range, and why do they inspect them all the same?"
  type: short-answer
  answer: "Below the yield point a beam goes back to its shape after each load, so it does not sag more and more. But many thousands of small loads can make a crack grow (fatigue), and rust can weaken it. So it has to be inspected."
  explanation: "Elastic means that the shape returns. It does not mean that nothing can ever happen inside the metal."
```

## Explainer
Bend a paper clip a little, and it springs back. Bend it far, and it stays. Both happen in the same wire.

Inside the metal, atoms sit in rows. Atoms are the tiny pieces that everything is made of. A small pull moves them a tiny bit apart, and they return. A large pull makes rows slide past each other, and they stay in the new place.

If a thing goes back to its old shape, it is elastic. If part of the change stays, it is plastic. The load where the sliding begins is the yield point.

Here is a worked example with a steel wire. N stands for newton, the unit of force. A load of 100 N makes the wire 0.5 mm longer. With 200 N it is 1.0 mm, and with 300 N it is 1.5 mm.

1. Each 100 N gives 0.5 mm. That is the simple rule: twice the force, twice the stretch.
2. At 400 N the rule would say 2.0 mm. But the stretch is 3.5 mm. The wire has yielded.
3. Now the load is taken off. The wire gets shorter by 2.0 mm. That is the elastic part.
4. So 3.5 − 2.0 = 1.5 mm stay for good.

The wire is not broken. It is just longer than before.

Glass does not yield. It is elastic up to the moment when it cracks. Such things are called brittle.

Engineers keep floors and bridges below the yield point, so that they are level again after every load. They still inspect them. Many thousands of loads can make a small crack grow, and this is called fatigue.

Beyond the yield point, useful things happen too. A press forms a car door. The front of a car folds in a crash and takes up energy.
