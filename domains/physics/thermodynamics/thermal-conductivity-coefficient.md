---
id: thermal-conductivity-coefficient
title: Thermal Conductivity and Material Properties
domain: physics
course: thermodynamics
prerequisites:
- id: heat-transfer-conduction-fourier
  type: hard
tags:
- thermal-properties
- materials
- conductivity
stage: formal-systems
status: validated
---

# Thermal Conductivity and Material Properties

## Core Idea
Thermal conductivity (k) is a material property that quantifies how readily heat diffuses through a substance. Metals conduct well (high k), while gases and insulators conduct poorly (low k). Conductivity changes with temperature: in pure metals and crystalline insulators near and above room temperature it usually falls as temperature rises.

## How It's Best Learned
Rank copper, steel, glass, water, wood, air and aerogel by k, and name the main heat carrier in each. Then test the Wiedemann-Franz law on copper: with σ ≈ 5.96 × 10⁷ S/m, L₀ ≈ 2.44 × 10⁻⁸ W·Ω/K² and T = 293 K, k = L₀σT ≈ 426 W/(m·K), within about 10% of the measured value near 400.

## Common Misconceptions
- A material with a high heat capacity must also conduct heat well. (k depends on heat capacity, carrier speed and mean free path together. Water stores a lot of heat per kilogram but has k of only about 0.6 W/(m·K).)
- Thermal conductivity is a fixed constant for each material. (k changes with temperature, sometimes strongly, because the scattering of heat carriers changes with T.)
- Thermal conductivity tells you how fast a temperature change spreads through a material. (That is the thermal diffusivity α = k/(ρc_p). A material with high k but also high ρc_p can still warm slowly.)

## Questions

```yaml
- question: "Why do metals have far higher thermal conductivity than insulators like aerogel or wood?"
  type: multiple-choice
  options:
    - "Metals have higher specific heat capacity, allowing them to store and release more thermal energy"
    - "Metals contain free electrons that move at Fermi velocities (~10⁶ m/s) with long mean free paths, carrying heat far more efficiently than phonons"
    - "Metal atoms are more tightly packed, letting phonon vibrations propagate without gaps"
    - "Metals have lower density, so thermal energy waves encounter less resistance"
  answer: 1
  explanation: "The key is the microscopic heat carrier. In metals, free electrons carry heat; they move at Fermi velocities (~10⁶ m/s) with mean free paths of tens of nanometers at room temperature. In insulators, only phonons (lattice vibrations) carry heat; phonons are slower (~10³ m/s) and scatter more frequently. This difference in carrier speed and mean free path — captured by k = (1/3)C_v·v_avg·λ — explains the ~20,000× difference in k between copper and aerogel."

- question: "A material has very high electrical conductivity. What does the Wiedemann-Franz law predict about its thermal conductivity?"
  type: multiple-choice
  options:
    - "Low thermal conductivity — good electrical conductors store charge rather than transmitting heat"
    - "High thermal conductivity — the same free electrons carry both charge and heat, so k and σ scale together"
    - "Moderate thermal conductivity regardless of electrical properties, because heat is carried by phonons not electrons"
    - "The relationship depends on density, not on the type of electrical carrier"
  answer: 1
  explanation: "The Wiedemann-Franz law (k/σ = L₀T) states that for metals, the ratio of thermal to electrical conductivity is proportional to temperature via the Lorenz number. This holds because the same free electrons carry both. Measuring one gives you information about the other. This law does NOT apply to insulators, where phonons carry heat but electrons carry no charge — so the connection between k and σ breaks down for non-metals."

- question: "Increasing the temperature of a pure metal usually increases its thermal conductivity."
  type: true-false
  answer: false
  explanation: "In metals at room temperature, rising temperature increases phonon population, which intensifies electron-phonon scattering. More scattering shortens the electron mean free path (λ), which decreases k. So for metals, k typically decreases with increasing temperature at room temperature and above. The relationship reverses near absolute zero, where phonon scattering is minimal and mean free paths become very long — this non-monotonic behavior is characteristic of phonon and electron conductors alike."

- question: "A material's thermal conductivity depends on both how much energy its heat carriers can store (heat capacity) and how far they travel before being scattered (mean free path)."
  type: true-false
  answer: true
  explanation: "This is exactly what the kinetic expression k = (1/3)·C_v·v_avg·λ encodes. C_v is the heat capacity per unit volume (energy stored per degree), v_avg is the carrier speed, and λ is the mean free path (distance before scattering). Large k requires all three to be high. Aerogel has low k not just because it has few carriers, but because its structure creates extremely short mean free paths for whatever phonons exist."

- question: "Explain why aerogel (k ≈ 0.02 W/m·K) has roughly 20,000 times lower thermal conductivity than copper (k ≈ 400 W/m·K), even though both are solid materials."
  type: short-answer
  answer: "Copper has free electrons as heat carriers — they move at ~10⁶ m/s with mean free paths of tens of nanometers, making electron-mediated heat transport extremely efficient. Aerogel has no free electrons; heat is carried only by phonons through its sparse silica network. Aerogel's nanoporous structure creates extremely short mean free paths (phonons scatter constantly at the silica-air interfaces), and the material has very low heat capacity per unit volume due to its mostly-air composition. All three factors in k = (1/3)C_v·v_avg·λ favor copper and disfavor aerogel simultaneously."
  explanation: "The comparison illustrates that the right question is not 'what is this material?' but 'what carries heat through it, and how far can each carrier travel?' The carrier type (electron vs phonon), carrier speed, and mean free path together determine k. Aerogel's engineered nanostructure is specifically designed to minimize all three, making it one of the best thermal insulators known."
```

## Explainer

From Fourier's law of heat conduction, you know that the heat flux (power per unit area) through a material is q = −k ∇T: heat flows down the temperature gradient, and k is the proportionality constant. Now the question is: what is k actually measuring, and why does it vary so widely across materials — from ~400 W/m·K for copper to ~0.02 W/m·K for aerogel, a factor of 20,000?

**Thermal conductivity** k encodes two things simultaneously: how much thermal energy the material can carry per unit temperature difference, and how quickly that energy is transported through the material. At the microscopic level, heat is carried by mobile particles — electrons in metals, phonons (quantized lattice vibrations) in insulators and semiconductors. The product k = (1/3) C_v v_avg λ connects k to three microscopic quantities: C_v is the heat capacity per unit volume (how much energy is stored per degree), v_avg is the average carrier speed, and λ is the **mean free path** (average distance a carrier travels before scattering). Large k requires carriers that are fast, numerous, and rarely scattered.

Metals have high k because free electrons carry heat very effectively: electrons move at ~10⁶ m/s (Fermi velocity), far faster than phonons (~10³ m/s), and their mean free path is tens of nanometers at room temperature (about 40 nm in copper). The **Wiedemann-Franz law** (k/σ = L₀T, where σ is electrical conductivity and L₀ is the Lorenz number) reflects that the same electrons carry both heat and charge in metals — measure one and you know the other. In insulators, heat is carried only by phonons. Phonons scatter off impurities, grain boundaries, and each other; most insulators have k values far lower than metals, though a few very pure crystals such as diamond conduct heat better than copper.

Temperature dependence follows from how scattering changes with T. In metals at room temperature, electron-phonon scattering dominates: more phonons at higher T means more scattering, shorter mean free path, and lower k. In insulators, phonon-phonon scattering (Umklapp processes) also intensifies with temperature, decreasing k above room temperature. Near absolute zero, both behaviors reverse: fewer phonons means less scattering, very long mean free paths, and k can peak dramatically at low T. This non-monotonic behavior — low at high T, low at very low T (where carriers are frozen out), with a peak in between — is characteristic of phonon conductors and is important in cryogenic engineering and thermoelectric device design.
