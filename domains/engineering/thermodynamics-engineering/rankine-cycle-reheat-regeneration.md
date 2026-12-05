---
id: rankine-cycle-reheat-regeneration
title: 'Rankine Cycle Improvements: Reheat and Regenerative Feedwater Heating'
domain: engineering
course: thermodynamics-engineering
prerequisites:
- id: rankine-cycle-thermodynamic-analysis
  type: hard
- id: rankine-power-generation-cycles
  type: hard
- id: turbine-staging-multistage
  type: soft
tags:
- rankine-cycle
- reheat
- regeneration
- power-plants
stage: formal-systems
status: validated
---

# Rankine Cycle Improvements: Reheat and Regenerative Feedwater Heating

## Core Idea
Reheat (reheating vapor mid-expansion) and regeneration (extracting intermediate steam to preheat boiler feedwater) both improve Rankine efficiency and are ubiquitous in modern power plants. These modifications reduce exergy destruction, lower cooling water requirements, and allow higher turbine outlet qualities (less moisture damage). Analysis of multi-stage reheated and regenerative cycles requires careful state tracking and appropriate component models.

## How It's Best Learned
Analyze one base cycle in three versions (simple, with reheat, and with one open feedwater heater) and tabulate w_net, q_in, η and turbine exit quality side by side. For the heater, solve the bleed fraction y = (h_f,heater − h_pump1)/(h_bleed − h_pump1) from its energy balance, where h_f,heater is saturated liquid at heater pressure. Label every line on the T-s diagram with its mass fraction (1, y or 1 − y) before summing work.

## Common Misconceptions
- Reheat is mainly an efficiency upgrade. (Its main purpose is drier steam at the low-pressure turbine exit, which permits higher boiler pressure; its direct efficiency gain is modest and depends on the reheat pressure, and too low a reheat pressure can lower efficiency.)
- An open feedwater heater can heat feedwater above the saturation temperature at the bleed pressure. (In the ideal heater the outlet is saturated liquid at the heater pressure, since the feedwater mixes with steam condensing at that pressure.)
- A cycle with one open feedwater heater needs only one pump. (The heater runs at the bleed pressure, so one pump raises condensate to the heater pressure and a second raises the heater outlet to boiler pressure.)
- Regeneration raises the cycle's peak temperature. (The peak is unchanged; regeneration raises the temperature at which the boiler starts adding heat.)

## Questions

```yaml
- question: "In a regenerative Rankine cycle with an open feedwater heater, a fraction of steam is extracted from an intermediate turbine stage and used to heat the feedwater. What is the primary thermodynamic reason this improves cycle efficiency?"
  type: multiple-choice
  options:
    - "The extracted steam reduces the load on the condenser, so less cooling water infrastructure is needed"
    - "The extracted steam preheats the feedwater so that heat is added to the boiler at a higher average temperature, reducing the irreversibility of low-temperature heat addition"
    - "The bleed reduces total mass flow through the turbine, allowing the remaining steam to expand more efficiently"
    - "The extraction removes the wettest, lowest-quality steam from the cycle, preventing turbine blade erosion"
  answer: 1
  explanation: "The thermodynamic mechanism is raising the mean temperature of heat addition. In a simple Rankine cycle, cold feedwater (near condenser saturation temperature, ~40–50°C) must be heated through the entire subcooled liquid range in the boiler — a low-temperature process with high irreversibility. Regeneration uses bled steam to do this preheating, so the boiler only receives feedwater that is already near the bleed-point saturation temperature. The boiler then adds heat over a narrower, higher-temperature range, closer to Carnot's ideal. Option D describes the benefit of reheat, not regeneration."

- question: "A student claims that reheat improves Rankine cycle efficiency because it reduces the total amount of heat that must be added to the cycle. This reasoning is:"
  type: multiple-choice
  options:
    - "Correct — reheating mid-expansion uses steam work already extracted, reducing boiler duty"
    - "Correct — splitting expansion into two stages reduces the irreversibility of each stage, requiring less total heat input"
    - "Incorrect — reheat actually increases total heat input; efficiency improves because the additional turbine work gained from the second expansion exceeds the additional heat cost of reheating"
    - "Incorrect — reheat improves efficiency only by eliminating moisture, not by any thermodynamic cycle improvement"
  answer: 2
  explanation: "Reheat adds more fuel (more heat input to reheat the steam at intermediate pressure). It improves efficiency because the additional turbine work from the second LP expansion exceeds the heat cost of reheating — the work/heat ratio improves. The thermodynamic justification is that reheating raises the mean temperature at which heat is added: you are adding heat at an intermediate turbine pressure (a higher temperature than the condenser) rather than allowing inefficient expansion deep into the wet region. It is NOT a net reduction in heat input."

- question: "Both reheat and regeneration improve Rankine cycle efficiency by the same underlying thermodynamic principle: raising the mean temperature at which heat is added to the working fluid."
  type: true-false
  answer: true
  explanation: "True — both modifications move the actual heat addition profile closer to the Carnot ideal of a constant high-temperature source. Reheat adds heat at intermediate turbine pressure (rather than allowing expansion all the way into low-quality wet steam territory). Regeneration eliminates the inefficient low-temperature heating of cold feedwater by substituting bled steam. In both cases, the cycle average T_H increases, and by the Carnot relationship, efficiency improves. This shared principle is why modern plants implement both simultaneously."

- question: "In a regenerative Rankine cycle, bleeding steam from the turbine for feedwater heating lowers the cycle's thermal efficiency compared to a simple Rankine cycle at the same turbine inlet conditions, because the bled steam skips the lower turbine stages."
  type: true-false
  answer: false
  explanation: "False — the bled steam does bypass the lower turbine stages, so net work per kilogram of boiler steam falls, but the cycle efficiency increases, meaning more net work is obtained per unit of heat input. The mass flow through the LP turbine decreases, but the boiler heat input decreases by more than proportionally (because the preheated feedwater requires less heat addition). The result is a higher work-to-heat ratio — higher efficiency — not less net work per unit heat. Regeneration is economically beneficial precisely because it improves the conversion efficiency."

- question: "Explain in one to two sentences the thermodynamic principle shared by both reheat and regeneration that explains why each improves Rankine cycle efficiency."
  type: short-answer
  answer: "Both modifications raise the mean temperature at which heat is added to the working fluid, which improves thermal efficiency because Carnot efficiency increases with T_H. Reheat adds energy at an intermediate turbine pressure (a higher temperature than the condensation range) instead of continuing expansion into the wet region, while regeneration uses extracted steam to preheat feedwater, eliminating the inefficient addition of heat to cold water at low temperatures."
  explanation: "The underlying principle is the Carnot relationship: η = 1 − T_L/T_H. Anything that raises T_H (the mean temperature of heat addition) while holding T_L fixed (condenser temperature is constrained by the environment) improves efficiency. Neither reheat nor regeneration changes the condenser temperature — they both act on the heat-addition side of the cycle, making the temperature profile of that process more favorable."
```

## Explainer

The basic Rankine cycle you analyzed as a prerequisite has a fundamental efficiency limitation: heat addition in the boiler occurs over a range of temperatures (as compressed water is heated, vaporized, and superheated), but the condensation temperature is fixed by the cold reservoir. Carnot's theorem says efficiency improves when you raise the average temperature at which heat is added. Both reheat and regeneration are engineering strategies to do exactly that — raise the mean temperature of heat addition without violating material or safety constraints.

**Reheat** addresses a specific problem: as high-pressure steam expands through the turbine, its quality (fraction vapor) drops. If expansion continues too far, you enter the wet region where liquid droplets erode turbine blades. The fix is to extract the steam partway through expansion (at an intermediate pressure P_rh), send it back to the boiler where it is reheated to near the original turbine inlet temperature, and then expand it through a second (low-pressure) turbine stage. The work output from both turbine stages increases, and the turbine exit quality improves because you are now expanding from a higher temperature at the intermediate pressure. The thermodynamic analysis requires tracking two expansion states: state 1 → state 2 (high-pressure turbine, HP-T), reheating from state 2 → state 3, then expanding state 3 → state 4 (low-pressure turbine, LP-T). Turbine work = (h₁ − h₂) + (h₃ − h₄), net work is that minus the pump work, and heat input = (h₁ − h_feed) + (h₃ − h₂).

**Regeneration** works on a different principle. In the basic Rankine cycle, feedwater entering the boiler is cold (near saturation temperature at condenser pressure — typically around 40–50°C). Heating this cold water through the subcooled liquid region in the boiler is thermodynamically wasteful because it occurs far from the boiler pressure saturation temperature. In a **regenerative Rankine cycle**, you bleed a fraction ṁ_bleed of steam from an intermediate turbine stage and mix it with the cold feedwater in an **open feedwater heater (OFWH)**. The bleed steam condenses, heating the feedwater to the saturation temperature at the bleed pressure. The remaining feedwater enters the boiler much hotter, so less heat needs to be added in the inefficient low-temperature region. The analysis requires mass and energy balances on the OFWH: ṁ_bleed × h_bleed + (1 − ṁ_bleed) × h_pump_out = 1 × h_sat_liquid_bleed, which determines the bleed fraction.

In practice, modern power plants combine multiple stages of reheat and regeneration — typically one or two reheat stages and five to eight feedwater heaters operating at different extraction pressures. The result is a cycle whose heat addition profile more closely approximates a constant high-temperature source, approaching (but never reaching) Carnot efficiency. State-tracking becomes the main analytical challenge: you must label every state point, apply energy and mass balances to each component, and correctly account for the varying mass flow rates through different sections of the turbine. The reward for this complexity is real: a modern coal plant with reheat and regeneration achieves thermal efficiencies of 38–45%, several percentage points above what the same plant would reach without them.
