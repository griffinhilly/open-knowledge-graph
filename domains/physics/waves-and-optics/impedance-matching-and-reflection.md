---
id: impedance-matching-and-reflection
title: Impedance Matching and Wave Reflection at Boundaries
domain: physics
course: waves-and-optics
prerequisites:
- id: acoustic-impedance-mechanical
  type: hard
builds-toward: []
tags:
- reflection
- impedance-mismatch
- boundary-conditions
stage: advanced
status: validated
---

# Impedance Matching and Wave Reflection at Boundaries

## Core Idea
When a wave encounters a boundary between two media with different impedances, part of the wave reflects and part transmits. The reflection coefficient depends on impedance ratio: R = (Z₂ - Z₁)/(Z₂ + Z₁). Impedance matching (Z₁ = Z₂) eliminates reflection.

## How It's Best Learned
Make a table of R = (r − 1)/(r + 1) and the reflected power fraction R² for impedance ratios r = Z₂/Z₁ of 1, 2, 10 and 3750. The power fractions come out 0, 11%, 67% and about 99.9%, the last being air to tissue. Then add r = 1/2 and 1/10 and notice that the reflected power matches the values for 2 and 10, with R changing sign.

## Common Misconceptions
- A wave reflects only when it meets a harder or denser medium. (Any change in impedance reflects part of the wave, including a step down; going from Z to Z/3 reflects the same fraction of power as going from Z to 3Z.)
- A transmitted amplitude larger than the incident amplitude means energy was created. (The power a wave carries depends on the medium's impedance as well as its amplitude, and the power fractions R² and 1 − R² still add to one.)
- Matching means the two media must be the same material. (Only the impedance has to be equal; two materials with different densities and wave speeds but the same Z = ρv pass a sound wave at normal incidence without reflection.)
- Ultrasound gel works by absorbing stray sound. (The gel fills the air gap, so the sound enters the skin from a material whose impedance is close to tissue instead of meeting the huge air-tissue mismatch.)

## Questions

```yaml
- question: "A wave travels from a medium with impedance Z₁ = 4 into a medium with impedance Z₂ = 12. What is the reflection coefficient R?"
  type: multiple-choice
  options:
    - "R = 0.5"
    - "R = -0.5"
    - "R = 1/3"
    - "R = -1/3"
  answer: 0
  explanation: "R = (Z₂ - Z₁)/(Z₂ + Z₁) = (12 - 4)/(12 + 4) = 8/16 = 0.5. Since Z₂ > Z₁, R is positive — no phase inversion. The reflected wave has the same phase as the incident wave. Option C inverts the formula; option B confuses the sign convention."

- question: "An engineer measures that the amplitude of a transmitted wave is larger than the amplitude of the incident wave at an impedance boundary. What does this tell us about energy conservation?"
  type: multiple-choice
  options:
    - "Energy conservation is violated because the transmitted wave has more amplitude"
    - "The transmitted wave carries more power since power scales with amplitude"
    - "Energy is conserved because the transmitted medium has lower impedance, so higher amplitude can carry less power"
    - "This situation is impossible — transmitted amplitude can never exceed incident amplitude"
  answer: 2
  explanation: "For velocity (or displacement) amplitude, power is proportional to amplitude² × impedance. A wave entering a low-impedance medium can have larger amplitude while carrying less power, because the lower impedance factor compensates. The velocity-amplitude transmission coefficient t = 2Z₁/(Z₁+Z₂) exceeds 1 when Z₂ < Z₁, while the power transmission coefficient T = 1 − R² is always ≤ 1. Energy is fully conserved."

- question: "A wave reflecting from a boundary where Z₂ < Z₁ undergoes a phase inversion."
  type: true-false
  answer: true
  explanation: "When Z₂ < Z₁, the reflection coefficient R = (Z₂ − Z₁)/(Z₂ + Z₁) is negative. A negative R means the reflected wave is inverted in phase relative to the incident wave. Here R describes the force (or pressure) wave. For a string's displacement the sign is reversed: at a fixed wall (Z₂ → ∞, R = +1) the displacement reflects inverted, and at a free end (Z₂ = 0, R = −1) it reflects upright."

- question: "Perfect impedance matching (Z₁ = Z₂) is very difficult to achieve in practice, so reflection can mainly be minimized but rarely eliminated."
  type: true-false
  answer: false
  explanation: "Impedance matching can be exact. Two cable sections with identical characteristic impedance have zero reflection at their junction. Optical coatings and electrical matching networks can also achieve near-zero reflection. The formula R = (Z₂ − Z₁)/(Z₂ + Z₁) shows R = 0 exactly when Z₁ = Z₂, which is an achievable condition."

- question: "Why does an acoustic impedance mismatch between air and biological tissue cause nearly total reflection of sound waves at the skin surface, and how does ultrasound gel solve this problem?"
  type: short-answer
  answer: "Air has acoustic impedance ~400 Pa·s/m while tissue has ~1.5 × 10⁶ Pa·s/m — a ratio of ~3,750:1. Plugging into R = (Z₂ − Z₁)/(Z₂ + Z₁) gives R ≈ 1, so nearly all acoustic energy reflects. Ultrasound gel has impedance close to tissue, replacing the air-tissue boundary with a gel-tissue boundary where the impedance difference is small, dramatically reducing reflection and allowing sound to enter the body."
  explanation: "The reflection coefficient is determined by the ratio of impedances, not their absolute values. A large ratio produces near-total reflection regardless of actual impedance values. The gel acts as an impedance-matching intermediate layer — the same principle as a quarter-wave transformer in electronics or an anti-reflection coating on a lens."
```

## Explainer

From your study of acoustic impedance, you know that **impedance** Z characterizes how strongly a medium resists wave-driven motion — it combines the medium's density and elasticity (Z = ρv for acoustic waves, or more generally the ratio of a driving quantity to a flow quantity). The central insight of impedance matching is that what happens at a boundary depends entirely on the ratio of impedances on either side, not on the properties of each medium in isolation.

Think of a wave as a chain of coupled oscillators transmitting energy. When the chain suddenly encounters a region where each oscillator is much harder or easier to move (a different impedance), the incoming energy has a problem: the new medium "expects" a different ratio of force to velocity. Part of the wave reflects backward because it cannot be absorbed at the original ratio; part transmits forward at an adjusted amplitude. The **reflection coefficient** R = (Z₂ − Z₁)/(Z₂ + Z₁) captures this mismatch. Notice that R = 0 when Z₂ = Z₁ — perfect impedance matching means perfect transmission and zero reflection. Notice also that R is negative when Z₂ < Z₁, which means the reflected wave undergoes a **phase inversion** (a compression reflects as a rarefaction). For a string, R in this form describes the force wave, and the displacement takes the opposite sign: a fixed wall (infinite impedance, R = +1) reflects the displacement inverted, while a free end (zero impedance, R = −1) reflects it upright.

Impedance matching has enormous practical consequences. Ultrasound gel exists precisely because the acoustic impedance mismatch between air and tissue is so severe (Z_air ≈ 400 Pa·s/m, Z_tissue ≈ 1.5 × 10⁶ Pa·s/m) that essentially all sound energy would reflect at the skin surface without the gel acting as an intermediate layer. Electrical engineers use **quarter-wave transformers** and **matching networks** to prevent signal reflections in transmission lines — a mismatch at the end of a cable reflects energy back toward the source, causing standing waves and power loss. Optical lens coatings are thin films chosen to have an intermediate refractive index, matching impedance between air and glass to reduce reflection from about 4% per surface to less than 0.5%.

The power transmitted across a boundary is given by the **transmission coefficient** T = 1 − R², but the amplitude transmission coefficient has a different form: t = 2Z₂/(Z₁ + Z₂). It is possible for t > 1 (the transmitted wave has larger amplitude than the incident wave) while T < 1 (the transmitted wave carries less power) — this is not a contradiction. With this pressure form of t, t > 1 happens when Z₂ > Z₁, and the larger pressure amplitude carries less power because intensity goes as p²/Z. In terms of velocity amplitude the roles reverse: intensity goes as Z·u², so a large-amplitude wave in a low-impedance medium can carry less power than a small-amplitude wave in a high-impedance medium. This subtlety is why amplitude and power must be tracked separately when analyzing wave transmission across impedance boundaries.
