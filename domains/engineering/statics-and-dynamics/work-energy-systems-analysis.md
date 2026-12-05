---
id: work-energy-systems-analysis
title: Work-Energy Methods for Systems
domain: engineering
course: statics-and-dynamics
prerequisites:
- id: particle-dynamics-accelerated-motion
  type: hard
- id: work-energy-particles
  type: soft
tags:
- work
- energy
- kinetic energy
- potential energy
- conservation
- theorem
stage: formal-systems
status: validated
---

# Work-Energy Methods for Systems

## Core Idea
The work-energy theorem states that the total work done on a system equals its change in kinetic energy: W_net = ΔKE. For conservative systems with potential energy, mechanical energy is conserved: KE + PE = constant. Work-energy methods are powerful for finding velocities and displacements without directly integrating forces, particularly useful for systems with constraints and energy dissipation.

## How It's Best Learned
Write one energy equation for a connected system. A 4 kg block on a table (μ_k = 0.25) is tied over a light pulley to a 2 kg block that drops 1 m from rest. Gravity does 19.62 J and friction −9.81 J, so ½(6)v² = 9.81 J and v ≈ 1.81 m/s. Newton's law gives the same speed but needs the tension, 16.35 N, which the energy equation never uses.

## Common Misconceptions
- Gravity goes in the equation both as work and as a change in potential energy. (Count it once: either as work done by gravity or as ΔPE. Using both counts it twice.)
- Friction from the floor can be dropped along with the floor's normal force. (The normal force from a fixed floor does no work, but sliding friction does negative work over the sliding distance and must appear. Static friction on a wheel rolling without slipping on fixed ground does no work, because the contact point is momentarily at rest.)
- A work-energy equation tells you how long the motion takes. (It relates speeds to positions. Time needs kinematics or impulse and momentum.)

## Questions

```yaml
- question: "A block slides down a ramp and is connected by a cable, running parallel to the ramp over a light frictionless pulley, to a hanging mass. You want to find the speed of both objects when the block has traveled 2 meters. Using Newton's second law would require finding the tension in the cable. What does work-energy analysis require you to do with the cable tension?"
  type: multiple-choice
  options:
    - "Calculate the tension separately using a free-body diagram, then include its work in the energy equation"
    - "Nothing — the tension does work on each object, but its work on the block and its work on the hanging mass are equal and opposite, so they cancel in one energy equation for the whole system"
    - "Add the tension work twice: once for the block and once for the hanging mass"
    - "Replace the tension with an equivalent potential energy term"
  answer: 1
  explanation: "This is the central advantage of work-energy analysis for constrained systems. The cable tension acts along the cable — which lies along each object's line of motion — so it DOES do work on each individual object. However, the work it does on the block is equal and opposite to the work it does on the hanging mass (what one side gains, the other loses), so they cancel when you write one energy equation for the entire system. Constraint forces that are truly perpendicular to motion (the fixed ramp's normal force) or that act at a point that does not move (the reaction at the pulley's axle) do zero work and vanish directly. Either way, you never need to solve for the tension to find the final speed."

- question: "A system consists of two blocks connected by a rope over a pulley. Block A (5 kg) descends 3 meters while block B (3 kg) rises 3 meters. Friction is negligible. Using work-energy, which of the following correctly identifies what contributes to the change in total kinetic energy?"
  type: multiple-choice
  options:
    - "Only the work done by the rope tension, since it is the only force doing work on the system"
    - "The net work by gravity on both blocks: gravity does positive work on A (descending) and negative work on B (ascending)"
    - "The work done by the normal force on the pulley support structure"
    - "The change in potential energy of block A only, since B rises and therefore gains energy rather than losing it"
  answer: 1
  explanation: "Work-energy for the system: W_net = ΔKE_total. For conservative forces like gravity, you track net work across all bodies. Gravity does +mgh on descending block A and -mgh on ascending block B. The rope tension is internal to the system and cancels (equal and opposite on each block). Normal forces at the pulley support are perpendicular to motion — no work. The net result: W_net = (5)(9.81)(3) − (3)(9.81)(3) = (5-3)(9.81)(3) = 58.9 J = ΔKE of both blocks. This is why the scalar energy approach lets you handle multi-body systems in one equation."

- question: "Work is a scalar quantity, which means contributions from multiple forces can be added algebraically without tracking the direction of each force at every instant along the path."
  type: true-false
  answer: true
  explanation: "This is one of the key advantages of the work-energy approach over Newton's second law. Work W = ∫F·ds involves a dot product that produces a scalar. When computing the total work on a system, you simply sum the scalar work contributions from each force: W_total = W_gravity + W_spring + W_friction + ... No vector addition is required at each point along the path. This simplification is especially powerful for curved paths or variable forces, where Newton's law would require tracking force direction continuously."

- question: "For a system where only conservative forces act (no friction, no applied forces), the work-energy theorem is not useful because energy is simply conserved."
  type: true-false
  answer: false
  explanation: "Conservation of mechanical energy IS the work-energy theorem applied to conservative systems — it is the most useful form of it, not a reason to abandon it. When KE + PE = constant, you can find the velocity at any position using only the initial and final heights and speeds, with no integration and no force tracking. This is extremely useful: a problem like 'find the speed of a ball at the bottom of a hill' is solved in one line using energy conservation. The work-energy approach is if anything MORE powerful in purely conservative systems, since it reduces to a simple algebraic equation."

- question: "What is the key reason that constraint forces — such as the normal force from a surface or tension in a cable connecting two objects — can be ignored when applying the work-energy theorem to an entire system?"
  type: short-answer
  answer: "Constraint forces either do zero work (because they act perpendicular to the motion of the object they act on, as with the normal force from a fixed surface) or they appear as internal action-reaction pairs within the system whose works cancel (as with cable tension: what the cable takes from one end it gives to the other). In either case, they contribute nothing to the change in total kinetic energy of the system. This means you never need to calculate them to find velocities or displacements — which is precisely what makes work-energy so much more efficient than Newton's law for constrained multi-body systems."
  explanation: "The normal force from a fixed surface is perpendicular to the velocity of a body sliding on it (it prevents penetration, not motion), so F·ds = 0 for every increment ds. Cable tension is parallel to motion for each object it acts on, but the cable is inextensible — one object moves as much as the other. The work done on object A is +T·d and on object B is −T·d (opposite directions), summing to zero for the pair. Knowing these forces cancel is what allows a single scalar energy equation to replace multiple free-body diagrams and vector equations in system dynamics."
```

## Explainer

From your study of particle dynamics, you've solved problems using Newton's second law: apply forces, find accelerations, integrate to get velocities. That approach works, but it requires knowing the force at every instant along the path. Work-energy methods offer a different entry point: instead of tracking forces moment-by-moment, you track energy at the *beginning and end* of a motion. If you want to know how fast a block is moving at the bottom of a ramp, you don't need to integrate the acceleration along the slope — you need to account for how much energy entered and left the system.

The central equation is W_net = ΔKE: net work done on a system equals the change in kinetic energy. Work is force times displacement in the direction of motion — W = ∫F·ds. For a constant force this is simply F·d·cosθ. For variable forces (springs, for instance), you integrate. The insight is that work is a *scalar* — you can add contributions from multiple forces algebraically, without tracking their vector directions at each instant. This is a massive computational simplification for complex paths. From your particle dynamics prerequisite, you know how to compute kinetic energy as KE = ½mv² for translation. For systems involving rotation (rigid bodies), the total kinetic energy extends to KE = ½mv_G² + ½I_G·ω².

**Conservative forces** are a special class: gravity, elastic springs, and other forces whose work depends only on start and end positions, not the path taken. For these, it's convenient to define a **potential energy** PE such that the work done equals −ΔPE. Then the work-energy theorem becomes: ΔKE + ΔPE = W_nonconservative — where W_nonconservative includes friction, applied forces, and other path-dependent contributions. For a closed system with only conservative forces, W_nonconservative = 0, and total mechanical energy KE + PE is conserved. This is the powerful result: you can find velocities at any position using only the energy accounting at two states, with no integration of forces needed.

The real strength of work-energy methods appears when constraints are present. Recall from your earlier study that the normal force from a fixed surface is perpendicular to the motion and does no work. A taut, inextensible cable does work on each body it connects, but its works on the two bodies are equal and opposite, so they cancel in one equation for the system. Either way, these constraint forces drop out of the work-energy equation entirely. You never need to find them to determine velocities or displacements. For a system of interconnected bodies with cables, pulleys, and rolling contacts, work-energy analysis gives you the speed of the system from the energy input alone, bypassing all the internal constraint forces. Contrast this with Newton's second law, which would require free-body diagrams of every component and solving for every constraint force.

When energy dissipation is present (friction, damping), work-energy methods still apply — friction work appears as a negative term W_friction = −µ_k·N·d on the left side, reducing the kinetic energy gain. The method generalizes cleanly to multi-body systems by writing one energy equation for the entire system, with each body contributing its translational and rotational kinetic energy and each conservative force contributing to potential energy. The scalar nature of energy makes this aggregation straightforward in a way that vector Newton's law analysis never is.
