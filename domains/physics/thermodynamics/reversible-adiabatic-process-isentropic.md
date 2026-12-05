---
id: reversible-adiabatic-process-isentropic
title: Reversible Adiabatic (Isentropic) Processes
domain: physics
course: thermodynamics
prerequisites:
- id: adiabatic-processes
  type: hard
- id: boundary-work-pv-diagram
  type: hard
tags:
- adiabatic
- reversible-processes
- isentropic
stage: formal-systems
status: validated
---

# Reversible Adiabatic (Isentropic) Processes

## Core Idea
In a reversible adiabatic (isentropic) expansion, no heat is transferred (Q = 0), so W = −ΔU. For an ideal gas, this follows PV^γ = constant and TV^(γ−1) = constant, where γ = Cp/Cv. The process is both reversible (quasi-static) and adiabatic (no heat transfer), making entropy change zero.

## How It's Best Learned
Compress air (γ = 1.4) reversibly and adiabatically from 300 K to one tenth of its volume: T₂ = 300 K × 10^0.4 ≈ 754 K, hot enough to ignite diesel fuel sprayed into it. Then sketch, on a T-s diagram, this vertical isentrope beside an irreversible adiabatic compression to the same final pressure, which ends to the right at higher entropy and higher temperature.

## Common Misconceptions
- Every adiabatic process is isentropic. (Irreversibilities such as friction or free expansion generate entropy even with Q = 0. Isentropic requires both adiabatic and reversible.)
- With Q = 0 the gas temperature cannot change. (The gas does work at the expense of its internal energy, so adiabatic expansion cools it and adiabatic compression heats it.)
- Adiabats and isotherms through the same point on a P-V diagram have the same slope. (The adiabat is steeper by a factor of γ, since PV^γ = constant.)

## Questions

```yaml
- question: "A gas expands rapidly into a vacuum (free expansion) inside a perfectly insulated container. What happens to the entropy of the gas?"
  type: multiple-choice
  options:
    - "It decreases, because the process is adiabatic and Q = 0"
    - "It remains constant, because dS = dQ/T = 0 when Q = 0"
    - "It increases, because the process is irreversible even though Q = 0"
    - "It remains constant only if the gas is ideal"
  answer: 2
  explanation: "The formula dS = dQ_rev/T only applies to reversible heat transfer — it is not a general statement about all adiabatic processes. Irreversibility generates entropy internally through friction, mixing, or unrestrained expansion, regardless of heat flow. Free expansion is irreversible (the gas cannot spontaneously re-compress) so entropy increases despite Q = 0. Isentropic specifically requires both adiabatic AND reversible conditions to eliminate both sources of entropy change."

- question: "An ideal gas (γ = 5/3) undergoes an isentropic expansion from volume V₁ to V₂ = 8V₁. If the initial temperature is T₁, what is the final temperature T₂?"
  type: multiple-choice
  options:
    - "T₂ = T₁/8 — temperature drops by the same factor as the volume increase"
    - "T₂ = T₁/4 — from TV^(γ−1) = constant with (1/8)^(2/3) = 1/4"
    - "T₂ = T₁/2 — temperature drops by the square root of the volume ratio"
    - "T₂ = T₁ — temperature is unchanged because Q = 0"
  answer: 1
  explanation: "Using TV^(γ−1) = constant: T₂ = T₁(V₁/V₂)^(γ−1) = T₁(1/8)^(2/3) = T₁/4. Option D is the key misconception — Q = 0 means no heat flows, but work is still done by the expanding gas, which decreases internal energy and hence temperature. Option A confuses the volume ratio with the temperature ratio directly, ignoring the γ−1 exponent."

- question: "In a reversible adiabatic process, the work done by the gas equals the decrease in its internal energy."
  type: true-false
  answer: true
  explanation: "From the first law: ΔU = Q − W. For any adiabatic process, Q = 0, so ΔU = −W, meaning W = −ΔU. The work done by the gas equals the decrease in internal energy. This holds for all adiabatic processes — reversible or not — because it follows from the first law alone, not from any reversibility condition."

- question: "Any adiabatic process is also isentropic, since Q = 0 implies dS = 0."
  type: true-false
  answer: false
  explanation: "This is the central misconception about isentropic processes. Entropy can change through two independent mechanisms: heat transfer (dS = dQ_rev/T) and internal irreversibility (friction, free expansion, turbulence). Setting Q = 0 eliminates the first source but not the second. An irreversible adiabatic process still generates entropy internally. Isentropic requires both conditions simultaneously — zero heat flow and zero irreversible entropy generation — leaving total entropy unchanged. On a T-S diagram, only a reversible adiabatic process is a vertical line."

- question: "Why is an isentropic process specifically a reversible adiabatic process, and why does irreversibility increase entropy even when no heat is transferred?"
  type: short-answer
  answer: "Entropy can increase from two independent sources: heat flowing into a system, and irreversibilities generated internally (friction, mixing, unrestrained expansion). Q = 0 eliminates the heat-transfer source but not the irreversibility source. A reversible process, by definition, generates no internal entropy — every step can be undone without net change. Combining both conditions (adiabatic + reversible) eliminates both entropy sources, giving ΔS = 0. Free expansion is adiabatic but irreversible: entropy increases from the irreversible mixing/expansion even with no heat flow."
  explanation: "This distinction matters in engineering: real turbines and compressors are approximately adiabatic but not perfectly reversible. Their isentropic efficiency compares actual work to the ideal isentropic work, quantifying the entropy generated by irreversibilities (fluid friction, eddies, heat losses to surroundings). A 90% isentropic efficiency turbine loses 10% of potential work to irreversible entropy generation."
```

## Explainer

From your study of adiabatic processes, you know that Q = 0 implies ΔU = −W, and for an ideal gas undergoing a quasi-static adiabatic process, the constraint PV^γ = constant holds. From your work with PV diagrams and boundary work, you know that the work done by a gas is the area under the PV curve: W = ∫P dV. The **reversible adiabatic** process — also called **isentropic** — combines both conditions: no heat transfer and no irreversibility. The result is a process in which entropy is perfectly conserved.

The entropy connection is the key. Recall that the differential entropy change is dS = dQ_rev / T. For any adiabatic process, dQ = 0, so dS = 0 only if the process is also reversible. An irreversible adiabatic process (like a free expansion) also has Q = 0, but entropy *increases* because irreversibility generates entropy internally. The isentropic label signals that we have the special case where both entropy sources vanish — zero heat flow and zero irreversible entropy generation — leaving total entropy unchanged. On a T-S diagram, an isentropic process is simply a vertical line.

The useful relations follow directly from PV^γ = constant and the ideal gas law. Combining them gives two equivalent forms: TV^(γ−1) = constant (pressure eliminated) and T^γ P^(1−γ) = constant (volume eliminated). The TV relation is often more useful in practice: if a gas expands from volume V₁ to V₂, the final temperature is T₂ = T₁ (V₁/V₂)^(γ−1). Since γ > 1, expansion (V₂ > V₁) means T₂ < T₁ — the gas cools. Compression heats it. The boundary work done by the gas is W = (P₁V₁ − P₂V₂) / (γ − 1) = nCᵥ(T₁ − T₂), which is simply the decrease in internal energy (confirming ΔU = −W).

Isentropic processes are the idealized working strokes in many engineering devices. The adiabatic legs of the Carnot cycle are isentropic. In turbines, nozzles, and compressors, the working fluid undergoes rapid pressure changes that are well approximated as isentropic — the process is too fast for significant heat transfer, and well-designed devices minimize friction and other irreversibilities. Real devices are characterized by an **isentropic efficiency** (the ratio of actual work to ideal isentropic work) that quantifies how closely they approach the reversible limit. A turbine with 90% isentropic efficiency extracts 90% of the work that a perfect isentropic expansion would deliver — the remaining 10% is lost to irreversibilities that generate entropy and deposit waste heat.
