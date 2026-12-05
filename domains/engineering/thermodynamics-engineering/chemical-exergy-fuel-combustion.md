---
id: chemical-exergy-fuel-combustion
title: Chemical Exergy and Fuel Combustion Analysis
domain: engineering
course: thermodynamics-engineering
prerequisites:
- id: exergy-concept-availability
  type: hard
- id: combustion-thermodynamic-analysis
  type: hard
- id: exergy-balance-control-volume
  type: hard
builds-toward:
- second-law-efficiency-exergy-based
tags:
- chemical-exergy
- fuel
- combustion
- maximum-work-potential
- environmental-reference
stage: formal-systems
status: validated
---

# Chemical Exergy and Fuel Combustion Analysis

## Core Idea
Chemical exergy represents the maximum useful work available from a chemical substance relative to the reference environment at equilibrium. For fuels, chemical exergy is approximately the lower heating value; precise values depend on composition and environmental standard state. Chemical exergy accounting reveals true second-law efficiency of combustion-based power cycles and identifies losses to irreversible mixing.

## How It's Best Learned
Follow methane's chemical exergy through a simple gas turbine in one table: fuel exergy in, exergy of the hot products after adiabatic combustion, turbine work, and exergy left in the exhaust. Label each drop as destroyed (inside a component) or lost (carried out by a stream). Set a first-law table for the same plant beside it to see which losses the energy view hides.

## Common Misconceptions
- Adiabatic combustion keeps all of the fuel's work potential because no heat escapes. (The reaction itself generates entropy, so a large share of the fuel's chemical exergy is destroyed inside even a perfectly insulated combustor.)
- Chemical exergy and heating value are the same thing. (Heating value is an enthalpy change; chemical exergy is a maximum work that also counts entropy changes and the composition of the reference environment. For hydrocarbons the two are close but not equal.)
- A fuel has one fixed chemical exergy. (The value depends on the chosen reference environment, including its temperature, pressure and the amounts of CO₂ and H₂O in the air.)

## Questions

```yaml
- question: "A natural gas combustor operates adiabatically — zero heat loss to the surroundings. A first-law analysis confirms that all the fuel's chemical energy is retained within the system as hot combustion products. Does this mean the combustor has achieved 100% second-law efficiency? Why or why not?"
  type: multiple-choice
  options:
    - "Yes — if no heat escapes, no exergy is lost, and all the fuel's work potential is preserved in the hot products"
    - "No — irreversible combustion (finite-temperature mixing, off-equilibrium reactions) generates entropy, destroying 25–30% of the fuel's chemical exergy even with no heat loss"
    - "Yes — second-law efficiency equals first-law efficiency for adiabatic processes because there is no thermal exergy transfer to the surroundings"
    - "No — adiabatic combustors always have lower efficiency because restricting heat loss prevents the products from reaching equilibrium with the environment"
  answer: 1
  explanation: "Entropy generation — and thus exergy destruction — occurs internally during combustion, independent of whether heat escapes. The irreversibility of combustion arises from mixing fuel and air at finite temperature, from kinetically-driven reactions far from chemical equilibrium, and from large temperature gradients within the flame. These processes generate entropy within the system, destroying exergy that cannot be recovered. A first-law energy balance shows energy is conserved; an exergy balance reveals that 25–30% of the fuel's chemical exergy is typically destroyed in the combustor alone. Adiabatic operation preserves energy, not exergy."

- question: "A simple gas turbine burning natural gas achieves 40% first-law (thermal, LHV basis) efficiency and about 38.5% second-law (exergy) efficiency. What accounts for the gap of about 1.5 points between these two metrics?"
  type: multiple-choice
  options:
    - "Heat rejection to the environment, which first-law efficiency includes but second-law efficiency excludes"
    - "Internal irreversibilities — entropy generation from combustion, heat transfer across finite temperature differences, and fluid friction — that destroy work potential before it can be converted to shaft work"
    - "The two efficiencies divide the same net work by different measures of the fuel input: the lower heating value for the first, and the chemical exergy, about 4% larger for methane, for the second"
    - "The compressor work that must be subtracted from turbine output, which is counted in second-law efficiency but not first-law efficiency"
  answer: 2
  explanation: "For a plant whose only exergy input is the fuel, η_I = W_net/(ṁ_fuel × LHV) and η_II = W_net/(ṁ_fuel × e_ch). Both use the same net work, so their ratio is simply LHV/e_ch. For methane e_ch/LHV ≈ 1.04, so 40% thermal efficiency corresponds to about 40/1.04 ≈ 38.5% exergy efficiency. Internal irreversibilities are real and large, but they lower the work, and with it both efficiencies equally; they do not open a gap between them. What exergy analysis adds is location: it shows where work potential is destroyed, such as the 25–30% of the fuel's exergy lost in the combustor, which an energy balance cannot show."

- question: "A combustion system that rejects no heat to the environment achieves 100% second-law efficiency because all energy is retained as thermal exergy in the exhaust."
  type: true-false
  answer: false
  explanation: "Second-law efficiency measures useful exergy output divided by chemical exergy input — not just whether energy is retained. Adiabatic combustion converts chemical exergy to thermal exergy in the products, but the irreversible combustion process itself destroys a significant fraction of exergy through entropy generation. Additionally, hot exhaust gas at high temperature contains thermal exergy, but if that exergy is not extracted (by a turbine or heat exchanger), it is eventually rejected to the environment and lost. Second-law efficiency requires actually capturing the exergy, not merely retaining the energy."

- question: "Chemical exergy of a fuel is approximately equal to its lower heating value because both represent the maximum work or heat extractable from complete combustion relative to the reference environment."
  type: true-false
  answer: true
  explanation: "The lower heating value (LHV) represents the heat released in complete combustion with water remaining as vapor. Chemical exergy represents the maximum work obtainable from reversible reaction to environmental equilibrium (CO₂ and H₂O at atmospheric partial pressures). These two quantities are close because Gibbs free energy of combustion ≈ enthalpy of combustion for most hydrocarbons — the TΔS term is relatively small. The ratio e_ch/LHV is typically 1.01–1.10 for common fuels (about 1.04 for methane; for hydrogen it is about 0.98). For engineering calculations, LHV is often used as an approximation for chemical exergy."

- question: "What does second-law (exergy) analysis reveal about combustion that first-law (energy) analysis cannot, and why does this distinction matter for improving power plant efficiency?"
  type: short-answer
  answer: "First-law analysis tracks energy quantities (input heat, work output, heat rejection) and concludes that all unrecovered energy is 'lost to exhaust.' It cannot locate *where* in the cycle work potential was irreversibly destroyed. Exergy analysis tracks the quality of energy — its capacity to do work — and identifies internal irreversibilities that destroy exergy within the system. For a combustor, exergy analysis reveals that 25–30% of fuel's chemical exergy is destroyed by the combustion process itself, even before any heat rejection occurs. This tells engineers that simply recovering exhaust heat (a first-law improvement) leaves a large untapped gain available by reducing combustion irreversibility — through higher combustion temperatures, staged combustion, or alternative thermodynamic cycles."
  explanation: "This distinction is practically significant because it directs improvement efforts. If first-law analysis suggests 60% of energy is 'lost to exhaust,' an engineer might focus entirely on heat recovery. Exergy analysis reveals that perhaps 25% is destroyed in combustion itself (irreversible) and 35% is thermal exergy in the exhaust (potentially recoverable). Combined cycle plants recover much of the exhaust exergy using a bottoming steam cycle, pushing second-law efficiency above 55%. Knowing the location and magnitude of each exergy destruction term tells engineers exactly where further improvements are possible and which losses are fundamentally unavoidable."
```

## Explainer

Your prerequisite on exergy (availability) established that exergy measures the maximum work extractable as a system moves to equilibrium with its environment — the **dead state**. That concept applied to thermal and mechanical disequilibrium: a hot gas has thermal exergy, a compressed gas has pressure exergy. Chemical exergy extends the same logic to *chemical* disequilibrium: a fuel is not in chemical equilibrium with the atmosphere (oxygen, nitrogen, CO₂, H₂O in ambient proportions), and that disequilibrium is a potential source of work.

The **chemical exergy** of a fuel is the maximum useful work obtainable if the fuel reacts reversibly to the reference environment composition — meaning complete combustion with all products reaching environmental partial pressures. For a hydrocarbon fuel, this means the carbon fully oxidizes to CO₂ at atmospheric CO₂ partial pressure, and the hydrogen oxidizes to liquid water. The result is approximately equal to the fuel's **lower heating value (LHV)** — the heat released in complete combustion with water vapor remaining as gas. More precisely, for hydrocarbons chemical exergy slightly exceeds LHV because it includes the Gibbs free energy of mixing products with atmospheric species. For methane, the ratio e_ch/LHV ≈ 1.04; for hydrogen it is slightly below 1, about 0.98 (roughly 236 kJ/mol against an LHV of about 242 kJ/mol).

Why does this matter for engineering? In an actual combustion-based power plant, fuel's chemical exergy enters the system and work exits. First-law analysis compares heat released to work produced and calls the difference "losses to exhaust and heat rejection." But this is misleading — it misses that some work potential is destroyed by the irreversibility of combustion itself. The exergy balance for the combustor shows that burning fuel irreversibly (finite-temperature mixing of fuel and air, kinetically-driven reactions far from equilibrium) **destroys exergy** even before any heat loss occurs. A typical natural gas combustor operating at adiabatic flame temperature destroys 25–30% of the fuel's chemical exergy in the reaction alone. Exergy analysis makes this loss visible and quantifiable.

**Second-law efficiency** for a combustion system is defined as useful exergy output divided by fuel chemical exergy input. A simple gas turbine with 40% thermal efficiency (first law, LHV basis) has a second-law efficiency of about 38.5% on methane: both divide the same work, and methane's chemical exergy is about 4% above its LHV. Internal irreversibilities lower both numbers together; exergy analysis shows where they occur. Combined cycle plants push second-law efficiency above 55% by recovering exhaust exergy in a steam bottoming cycle. These improvements come from reducing entropy generation: operating combustors at higher equivalence ratios, recovering heat at temperature levels closer to the source, and using staged combustion to reduce irreversible mixing. Chemical exergy accounting is the analytical tool that identifies exactly where the remaining exergy goes — and how much is theoretically recoverable versus fundamentally irreversible.
