---
id: 3d-coordinate-systems
title: 3D Cartesian Coordinate Systems
domain: mathematics
course: multivariable-calculus
prerequisites:
- id: coordinate-plane-all-four-quadrants
  type: hard
builds-toward:
- distance-and-distance-formula-3d
- vectors-in-3d
- equations-lines-planes
tags:
- geometry
- 3d-space
- coordinates
stage: formal-systems
status: validated
---

# 3D Cartesian Coordinate Systems

## Core Idea
The 3D Cartesian coordinate system extends 2D coordinates by adding a third perpendicular axis (z), allowing us to locate points in three-dimensional space using ordered triples (x, y, z). To reach (x, y, z), start at the origin and go x along the first axis, then y parallel to the second, then z parallel to the third. In space one equation usually describes a surface: x = 2 is a whole plane, because y and z are free.

## How It's Best Learned
Use the corner of a room or of a box. Call the floor z = 0 and the two walls x = 0 and y = 0. Name the axes so that they are right-handed: curl the fingers of your right hand from positive x to positive y, and your thumb shows positive z.

Give the coordinates of five things in the room, in meters. Then sketch (2, 3, 4) on paper: go 2, then 3, then 4, and draw the box whose corner is that point. Without the box, nobody can read a point from a flat picture.

Next ask which points of the room fit x = 2, then x² + y² = 1, then z = 0.

If you are stuck, write four points that fit, with different values of the letter that is missing.

## Common Misconceptions
- “x = 0 is the x-axis.” It is the yz-plane. The x-axis is y = 0 and z = 0 together.
- “x = 2 is a line.” In the plane it is. In space it is a plane.
- “The z-axis must point up.” That is a custom. You may turn the whole system.
- “Left or right does not matter.” Lengths stay the same, but the direction of a cross product and the sign of a rotation change.
- “A dot in a flat sketch shows where a point is.” Without help lines it cannot be read, because the same dot stands for many points of space.

## Questions

```yaml
- question: "Which object in space does z = x² + y² describe?"
  type: multiple-choice
  options:
    - "A line that passes through the origin"
    - "A circle that lies in the xy-plane"
    - "A bowl-shaped surface, open upward"
    - "A plane that rises at an angle of 45°"
  answer: 2
  explanation: "Each pair (x, y) gets one height z = x² + y². At the origin it is 0, and it grows in every direction: a bowl, called a paraboloid. A circle in the xy-plane would need z = 0. Along the x-axis the height is x², which is curved, so it is no plane."

- question: "One person draws x to the right, y up and z out of the page. Another draws x to the right, y up and z into the page. What follows?"
  type: multiple-choice
  options:
    - "Nothing: all formulas give the same arrows in both"
    - "Distances between points come out different"
    - "Only the first system is allowed, since y is up in it"
    - "The usual cross product points the other way there"
  answer: 3
  explanation: "Curl the right hand from right to up: the thumb points out of the page. So the first system is right-handed and the second left-handed. Mirroring keeps distances. In both systems y is up, so that cannot decide."

- question: "Which description fits all points of space with y = 0?"
  type: multiple-choice
  options:
    - "The y-axis"
    - "The xz-plane"
    - "A line in the xy-plane"
    - "The origin alone"
  answer: 1
  explanation: "y is fixed at 0, while x and z are free. Two free letters give a plane, the one with the x-axis and the z-axis in it. The y-axis is the opposite case: there y is free, and x and z are 0."

- question: "A function of two variables f(x, y) traces a surface in 3D space, in the same way that a function of one variable f(x) traces a curve in 2D space."
  type: true-false
  answer: true
  explanation: "Yes — this is the direct extension of the pattern. In 2D, f(x) assigns an output y to each input x, and the collection of all (x, f(x)) pairs traces a curve. In 3D, f(x, y) assigns an output z to each input pair (x, y), and the collection of all (x, y, f(x,y)) triples traces a surface floating above (or below) the xy-plane. This geometric interpretation — functions as surfaces — is the conceptual foundation for partial derivatives, gradients, and double integrals in multivariable calculus."

- question: "What is the right-hand rule for 3D Cartesian coordinate systems, and why is it a convention rather than a mathematical necessity?"
  type: short-answer
  answer: "The right-hand rule: curl the fingers of the right hand from the positive x-axis toward the positive y-axis; the thumb points in the direction of positive z. It is a convention because the mathematics of 3D space does not require any particular orientation — a left-handed system is equally consistent internally. The convention exists for consistency: cross products, determinants, and curl formulas are defined to give results matching the right-hand orientation. Mixing orientations would flip signs in these formulas, causing errors."
  explanation: "The right-hand rule resolves an ambiguity that arises as soon as you add a third axis: there are two perpendicular directions to choose from for z, and neither is mathematically privileged. By standardizing on right-handed orientation, mathematicians and engineers ensure that formulas derived in one context apply in another. When the right-hand rule isn't respected — for example, when a 3D coordinate axis is mirrored — all cross products and rotation matrices must be adjusted, which is a common source of bugs in 3D graphics and physics simulations."

- question: "A box has its edges parallel to the axes. Two opposite corners are (1, 0, 2) and (4, 4, 14). How long is the diagonal between them?"
  type: multiple-choice
  options:
    - "5"
    - "19"
    - "13"
    - "√297"
  answer: 2
  explanation: "The differences are 3, 4 and 12. On the floor √(9 + 16) = 5, then √(25 + 144) = 13. 19 adds the three edges. 5 forgets the height. √297 adds the coordinates in place of subtracting them."
```

## Explainer

The 2D Cartesian plane locates every point with two numbers (x, y): one measuring horizontal displacement, one measuring vertical. To describe a point in physical space — the position of a drone, the location of a molecule, the corner of a room — you need a third number. The **3D Cartesian coordinate system** extends the familiar plane by adding a third axis z, perpendicular to both x and y. Every point in space corresponds to a unique ordered triple (x, y, z), and every ordered triple corresponds to a unique point.

The three axes generate three **coordinate planes**: the xy-plane (where z = 0), the xz-plane (where y = 0), and the yz-plane (where x = 0). These three planes are mutually perpendicular and divide space into eight regions called **octants**, analogous to the four quadrants of the 2D plane. To plot a point (x, y, z), start at the origin, move x units along the x-axis, y units parallel to the y-axis, and z units parallel to the z-axis. It helps to think of building a corner of a room: x goes right, y goes forward, z goes up.

The standard orientation uses the **right-hand rule**: curl the fingers of your right hand from the positive x-axis toward the positive y-axis, and your thumb points in the direction of the positive z-axis. This is an agreement, not a law of nature. A “left-handed” system describes space just as well. But formulas such as the one for the cross product are made for right-handed axes. With left-handed axes they give an arrow that points the opposite way.

**A worked example.** Where are all points with x² + y² = 4 in space? Step 1: in the xy-plane, where z = 0, they form a circle with radius 2; (2, 0, 0) and (0, −2, 0) are on it. Step 2: z does not occur in the equation, so it is free. With (2, 0, 0) also (2, 0, 1), (2, 0, 7) and (2, 0, −3) fit. Step 3: so the circle is repeated at every height: a round tube along the z-axis, called a cylinder. Step 4: add a second equation, z = 5. Now only one circle is left, at height 5. One equation usually leaves a surface, two leave a curve.

The 3D coordinate system is the stage on which all of multivariable calculus takes place. In single-variable calculus, a function f(x) is a curve in the 2D plane. A function of two variables f(x, y) produces a **surface** in 3D space: every input pair (x, y) maps to a height z = f(x, y), and together these triples (x, y, f(x,y)) trace out a surface floating above the xy-plane. For example, z = x² + y² is a bowl, and x² + y² + z² = 1 is a sphere, which is not the graph of one function.

**Where customs differ.** Mathematics books mostly draw z upward. Many programs for games and films take y as up, and some of them use left-handed axes. Before you copy coordinates from one place to another, check which way each axis points.
