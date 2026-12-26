---
id: free-body-diagrams-intro
title: Introduction to Free-Body Diagrams
domain: physics
course: conceptual-physics
prerequisites:
- id: newtons-second-law-conceptual
  type: hard
- id: newtons-third-law-conceptual
  type: soft
- id: balanced-and-unbalanced-forces
  type: hard
builds-toward:
- free-body-diagrams
tags:
- free-body-diagram
- forces
- analysis
stage: abstract-reasoning
status: validated
---
# Introduction to Free-Body Diagrams

## Core Idea
To see what a thing will do, draw it alone, as a dot. Give it an arrow for each force on it. Each arrow points the way its force acts, and a longer arrow means a stronger force. Only forces on this one thing count, not those it exerts on others. Add the arrows: what is left over is the net force. This drawing is called a free-body diagram.

## How It's Best Learned
1. Choose one thing and draw it as a dot.
2. Write a list: what touches it? Each may push or pull. Then add Earth’s pull.
3. Draw one arrow for each force, with its sender and its newtons.
4. Ask of each arrow: who does it, and on whom?
5. Add up left and right, then up and down.
6. Check with what the thing really does. At rest or at steady speed, all the arrows cancel.
7. Stuck? Leave the motion out. Look only for things that push or pull now.

## Common Misconceptions
- “It moves to the right, so an arrow must point right.” A force is needed to change a motion, not to keep it.
- “The push of the book on the table belongs in the drawing of the book.” It acts on the table.
- “The push of the floor always equals the weight.” Press on a box, and it is larger. Pull the box up a little, and it is smaller.
- “Heavy things have more arrows.” They have longer ones. The number depends on what pushes and pulls.
- “A thing at rest has no arrows.” It may have several that cancel.

## Questions

```yaml
- question: "A box rests on a level table and nobody touches it. Which arrows belong in its diagram?"
  type: multiple-choice
  options: ["Its weight, and nothing else", "Its weight and the push of the table", "Its weight, the table’s push and friction", "No arrows, since the box does not move"]
  answer: 1
  explanation: "Earth pulls it down and the table pushes it up. Nothing tries to slide it, so there is no friction. At rest the forces cancel, but they are there."

- question: "In a free-body diagram, the arrow for a stronger force should be drawn longer than the arrow for a weaker force."
  type: true-false
  answer: true
  explanation: "Arrow length in a free-body diagram represents the magnitude (strength) of the force. A longer arrow indicates a greater force."

- question: "Why should a free-body diagram only include forces acting on the object, not forces the object exerts?"
  type: short-answer
  answer: "Because Newton's Second Law (F = ma) uses the net force on the object to determine its acceleration. Forces the object exerts on other things affect those other objects, not this one."
  explanation: "A free-body diagram isolates one object so you can sum the forces on it and apply Newton's Second Law. Including forces it exerts on others would mix up the analysis."
```

## Explainer
Many forces can act at once, and words get tangled. A drawing sorts them. It is called a **free-body diagram**.

The rules are short:

- Draw one thing, as one dot.
- Every arrow starts at the dot.
- An arrow’s direction shows which way the force acts. Its length shows how strong it is.
- Every force has a sender, something that does the pushing or pulling.

The usual arrows are these:

- **Weight**: Earth pulls down.
- **Normal force**: the push of a surface, square to that surface.
- **Friction**: acts along the surface, against sliding.
- **Tension**: the pull of a rope.
- **Drag**: the push of the air against motion.

**A worked example.** A crate of 10 kg is pushed to the right with 60 N. Friction is 20 N. Take g = 10 N/kg.

1. Weight: 10 × 10 = 100 N, down.
2. The floor pushes up with 100 N. Up and down cancel.
3. To the right 60 N, to the left 20 N.
4. 60 − 20 = 40 N to the right. This is the **net force**, what is left over.
5. Acceleration: a = 40 ÷ 10 = 4 m/s².

**The test.** Ask of each arrow: who sends it, and on whom does it act? These two questions throw out nearly every wrong arrow.

**No arrow for motion.** A ball flying after a throw has only its weight and the drag of the air.

**The floor’s push changes.** Press down on the crate with 30 N more, and the floor pushes up with 130 N.

Engineers draw the same kind of diagram for bridges and cranes.
