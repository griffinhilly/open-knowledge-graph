---
id: two-layer-energy-balance
title: Two-Layer Energy Balance Model
domain: earth-and-space-sciences
course: climate-science
prerequisites:
- id: energy-balance-models
  type: hard
- id: radiative-convective-equilibrium
  type: hard
- id: surface-energy-balance
  type: soft
- id: transient-climate-response
  type: soft
builds-toward:
- general-circulation-models
- climate-models-and-projections
tags:
- energy-balance
- modeling
- climate-response
- temperature-structure
stage: expert
status: validated
---
# Two-Layer Energy Balance Model

## Core Idea
A two-layer model divides the climate system into a surface and an atmosphere, each with a temperature. This simplified model captures the essential physics that atmospheric back-radiation increases surface temperature while maintaining radiative balance to space. Despite its simplicity, it reproduces key climate sensitivities and feedback mechanisms, making it useful for understanding how atmospheric properties control surface warming.

## How It's Best Learned
Write the two balances with S ≈ 240 W/m² of absorbed sunlight: surface S + εσTa⁴ = σTs⁴, and atmosphere εσTs⁴ = 2εσTa⁴. Solving gives Ts⁴ = 2S/[σ(2 − ε)]. Tabulate Ts for ε = 0, 0.5, 0.8 and 1 (about 255, 274, 290 and 303 K), then find the ε that gives the observed 288 K (about 0.77).

## Common Misconceptions
- A colder atmosphere cannot warm a warmer surface, so back-radiation breaks the second law. (Net heat still flows from the warmer surface to the colder atmosphere. Back-radiation reduces the surface's net loss, so the surface must reach a higher temperature to shed the sunlight it absorbs.)
- With ε = 1 the layer traps all the surface's infrared, so the surface heats without limit. (A single fully absorbing layer gives a finite surface temperature, 2^(1/4) times the effective temperature, or about 303 K. More warming in this framework requires more layers.)
- The absorbing atmospheric layer ends up warmer than the surface. (The atmosphere's balance gives Ta = Ts/2^(1/4), about 84% of the surface temperature in kelvin, so the layer is colder than the surface.)

## Questions

```yaml
- question: "A student explains the greenhouse effect as 'the atmosphere acts like a lid on a pot, trapping heat and preventing it from escaping to space.' Which response best corrects this picture using the two-layer model?"
  type: multiple-choice
  options:
    - "The student is correct — the atmosphere acts as a perfect reflector that bounces outgoing infrared back to the surface"
    - "The atmosphere absorbs outgoing infrared and re-emits some of it back downward as back-radiation, adding a second energy source to the surface. The surface must warm to maintain energy balance against this larger total input"
    - "The greenhouse effect works by blocking incoming solar radiation, slowing the energy input rather than changing the output"
    - "The greenhouse effect is purely a surface phenomenon and does not involve the atmospheric layer's temperature"
  answer: 1
  explanation: "The 'lid on a pot' metaphor implies heat is simply prevented from leaving — but energy must still balance to space. The correct picture: the atmosphere absorbs surface infrared and re-emits energy in both directions. Back-radiation downward adds an additional energy input to the surface. For the surface to maintain equilibrium (energy in = energy out), it must warm to emit more infrared upward. The atmosphere still radiates the same total energy to space — it is the surface's energy budget that changes, not the amount of energy ultimately leaving the system."

- question: "In the two-layer model, the atmospheric emissivity is increased from 0.5 to 1.0 (simulating higher greenhouse gas concentration). What happens to surface temperature at the new equilibrium?"
  type: multiple-choice
  options:
    - "Surface temperature stays the same — the atmosphere still emits the same total energy to space"
    - "Surface temperature decreases — higher emissivity means more energy is radiated to space, cooling the surface"
    - "Surface temperature increases — greater emissivity means more back-radiation from the atmosphere, requiring the surface to warm to maintain its energy balance"
    - "Surface temperature increases, but only if incoming solar radiation also increases proportionally"
  answer: 2
  explanation: "Higher emissivity means the atmosphere absorbs more of the surface's outgoing infrared and re-emits a larger fraction as back-radiation downward. The surface now receives more total energy (solar + atmospheric) and must reach a higher temperature to emit enough infrared to balance its budget. Solar input is unchanged — the warming comes entirely from the change in atmospheric back-radiation."

- question: "In the two-layer energy balance model, the surface is warmer than a single-layer model predicts because it receives energy from two sources: direct solar absorption and atmospheric back-radiation."
  type: true-false
  answer: true
  explanation: "The single-layer model treats Earth as one object balancing solar input against its own infrared emission. The two-layer model shows that the surface receives both solar radiation and downward infrared from the atmosphere. Because its total energy input is larger, the surface must maintain a higher temperature to emit enough infrared to balance both sources — this is the quantitative mechanism of the greenhouse effect."

- question: "When greenhouse gas concentrations increase, both the surface and the stratosphere warm, because the atmosphere retains more energy overall."
  type: true-false
  answer: false
  explanation: "The stratosphere actually cools when greenhouse gases increase — a counterintuitive but observationally confirmed signature. This surface-plus-one-layer model cannot show it, because here the atmospheric layer warms as emissivity rises; explaining stratospheric cooling needs a more detailed model, for example one in which the upper layer is also heated by absorbed sunlight, as the real stratosphere is by ozone. The troposphere and surface warm while the stratosphere cools. This stratospheric cooling fingerprint is one of the key observational tests distinguishing greenhouse warming from solar-driven warming."

- question: "Using the two-layer energy balance model, explain why increasing atmospheric emissivity causes surface warming without any change in incoming solar radiation."
  type: short-answer
  answer: "In the two-layer model, the atmosphere absorbs outgoing infrared from the surface (fraction determined by emissivity) and re-emits energy both upward to space and downward toward the surface. When emissivity increases, the atmosphere absorbs more infrared and delivers more back-radiation to the surface. The surface now has two energy inputs — solar radiation (unchanged) plus larger atmospheric back-radiation — and must warm until its upward infrared emission balances the sum of both inputs. The warming is not caused by more solar energy but by the surface being forced to balance a larger total energy budget."
  explanation: "Writing the energy balance equations makes this concrete: surface balance is (absorbed solar) + (atmospheric back-radiation) = (surface emission), and both terms on the left increase when emissivity rises. Solving the coupled equations shows surface temperature as a monotonically increasing function of emissivity — the quantitative basis for climate sensitivity calculations."
```

## Explainer

From your work with energy balance models, you understand that Earth's temperature adjusts until incoming solar radiation equals outgoing longwave radiation. The simplest version — a single-layer model — treats the entire planet as one object with one temperature and gets surprisingly close to reality, but it cannot explain why Earth's surface is warmer than the single-layer prediction. The **two-layer energy balance model** solves this by splitting the system into two interacting components: a surface layer and an atmospheric layer, each with its own temperature and energy budget.

The key insight is that the atmosphere is partly transparent to incoming shortwave solar radiation but partly opaque to outgoing longwave (infrared) radiation emitted by the surface. In the model, the surface absorbs solar energy and radiates infrared upward. The atmospheric layer absorbs some fraction of that outgoing infrared — determined by its **emissivity**, which depends on greenhouse gas concentration — and then radiates energy both upward to space and back downward toward the surface. This **back-radiation** is the mechanism behind the greenhouse effect. The surface receives energy from two sources: the sun and the atmosphere above it. Because it receives more total energy than in the single-layer case, it must warm to a higher equilibrium temperature to radiate enough energy to balance its budget.

Writing out the energy balance equations for each layer makes the physics concrete. The atmosphere must be in radiative equilibrium: the infrared it absorbs from below must equal the total infrared it emits (upward plus downward). The surface must also balance: absorbed solar radiation plus atmospheric back-radiation must equal the surface's upward infrared emission. Solving these two coupled equations simultaneously yields both temperatures. When atmospheric emissivity is zero (no greenhouse gases), the model collapses back to the simple one-layer case. As emissivity increases toward one, the surface temperature rises — quantifying how greenhouse gas concentration controls warming.

Despite having only two layers and no convection, winds, or ocean currents, this model captures the essential **climate sensitivity** concept: how much surface temperature changes per unit change in atmospheric properties. You can perturb the model — increase emissivity to simulate adding CO₂ — and calculate the resulting surface warming. This is the conceptual foundation for understanding climate feedbacks in more complex general circulation models. The model also has a clear limit: it cannot show the observed cooling of the stratosphere under added greenhouse gases, because here the atmospheric layer warms as emissivity rises. Explaining stratospheric cooling needs a more detailed model, for example one in which the upper layer is also heated by absorbed sunlight, as the real stratosphere is by ozone.
