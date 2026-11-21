---
id: zooplankton-food-web-structure
title: Zooplankton and Marine Food Web Structure
domain: earth-and-space-sciences
course: oceanography
prerequisites:
- id: marine-phytoplankton-primary-production
  type: hard
builds-toward:
- marine-food-webs
- coral-symbiosis-reef-ecosystem
tags:
- zooplankton
- herbivory
- trophic-levels
- food-web
stage: formal-systems
status: validated
---

# Zooplankton and Marine Food Web Structure

## Core Idea
Zooplankton are heterotrophic organisms (mainly copepods, krill, and invertebrate larvae) that feed on phytoplankton and transfer primary production up the food web to fish and marine mammals. Zooplankton abundance, body size, and community composition are sensitive to water temperature, phytoplankton food quality, and predation, making them important indicators of ecosystem change.

## How It's Best Learned
Sort a plankton tow sample, or a set of labeled images, by body length on a log scale: picoplankton under 2 µm, many diatoms at tens of micrometers, copepods at a few millimeters, krill at a few centimeters. Draw who-eats-whom arrows, noting that most grazers take prey much smaller than themselves. Then count how many links it takes to reach a fish starting from diatoms versus from picoplankton.

## Common Misconceptions
- Zooplankton are all tiny animals. (The group is defined by drifting and by eating rather than photosynthesizing. It includes single-celled protists such as ciliates and large drifters such as jellyfish and salps.)
- Zooplankton cannot swim, so they go wherever the water takes them. (Many swim actively, and some migrate hundreds of meters up and down each day. They count as plankton because they cannot make headway against horizontal currents.)
- If phytoplankton production stays the same, the fish catch it supports stays the same. (The size of the phytoplankton matters too. Small picoplankton usually pass through protists and small zooplankton before reaching fish, and each extra link loses most of the energy.)
- Every zooplankter stays in the plankton for life. (Crab, sea urchin and fish larvae drift as zooplankton for weeks before they settle or grow into strong swimmers. Many copepods, by contrast, spend their whole life cycle in the plankton.)

## Questions

```yaml
- question: "Why do highly productive upwelling zones support major commercial fisheries while the vast subtropical gyres, despite their enormous area, support comparatively little harvestable fish biomass?"
  type: multiple-choice
  options:
    - "Upwelling zones have warmer water, which fish prefer over cold gyre waters"
    - "Subtropical gyres lack zooplankton entirely because salinity is too high"
    - "Upwelling zones have shorter food chains, so more of the primary production energy reaches fish"
    - "Gyres have too many large predators that consume fish before they can be harvested"
  answer: 2
  explanation: "Each trophic transfer loses roughly 80–90% of energy as metabolic heat. Upwelling zones support large diatoms eaten directly by large copepods and krill, which are then eaten by fish — only two or three steps from sunlight to harvestable fish. Subtropical gyres have longer chains: tiny picoplankton → microzooplankton → small copepods → larger zooplankton → fish, with each additional step multiplying the energy loss. Upwelling waters also have higher primary production per unit area, so the two effects compound."

- question: "A warming ocean causes a shift from large diatom-dominated phytoplankton to smaller picoplankton in a previously productive region. What would you predict for fish biomass at higher trophic levels?"
  type: multiple-choice
  options:
    - "Fish biomass increases because more phytoplankton organisms are now available at the base"
    - "Fish biomass stays the same because total phytoplankton carbon is unchanged"
    - "Fish biomass decreases because the food chain becomes longer and each additional step loses 80–90% of energy"
    - "Fish biomass increases because picoplankton are more nutritious per unit mass than diatoms"
  answer: 2
  explanation: "Smaller phytoplankton cannot be eaten efficiently by large zooplankton — they require intermediate steps through microzooplankton, adding trophic levels and compounding energy loss. Even with the same primary production at the base, each additional link in the chain multiplies the energy lost to metabolism. A chain of five steps delivers far less energy to fish than a chain of three, even starting from the same amount of sunlight-fixed carbon."

- question: "Zooplankton diel vertical migration actively transports carbon from surface waters to the deep ocean."
  type: true-false
  answer: true
  explanation: "During diel vertical migration, zooplankton feed on phytoplankton in the surface layer at night, then descend hundreds of meters at dawn to avoid visual predators. At depth, they metabolize, respire, and excrete the carbon they consumed at the surface. This physically carries carbon from the sunlit surface layer to the deep ocean — part of the process called the 'biological pump.' It is one reason this nightly migration has major consequences for ocean carbon cycling and climate."

- question: "In the Southern Ocean around Antarctica, copepods are the primary food source for baleen whales."
  type: true-false
  answer: false
  explanation: "Antarctic krill — small shrimp-like crustaceans 1–6 cm long — are the primary food of the Southern Ocean's baleen whales, penguins, and many fish. Copepods (tiny crustaceans, 1–5 mm) are the most abundant zooplankton in most ocean regions, including the Arctic. The distinction matters because krill's larger size makes them an efficient single-step link between phytoplankton and large marine mammals."

- question: "Explain why food chain length matters for the amount of energy available to top marine predators like tuna and baleen whales."
  type: short-answer
  answer: "Each trophic transfer is highly inefficient — only about 10% of the energy at one level passes to the next (roughly 80–90% is lost as metabolic heat, respiration, and excretion). So a longer food chain means more multiplied inefficiencies. Starting with 1,000 units of primary production: a 3-step chain (phytoplankton → zooplankton → fish) delivers about 10 units to fish. A 5-step chain delivers only about 0.1 units. Top predators eating from shorter chains therefore have far more energy available, which is why productive upwelling zones with short chains support major fisheries while nutrient-poor gyres with long chains do not."
  explanation: "This principle — trophic efficiency — explains the fishery productivity paradox: enormous areas of open ocean can be biologically 'empty' for large animals despite having phytoplankton at the base, simply because the energy path to top predators is too long and lossy."
```

## Explainer

From your study of marine phytoplankton and primary production, you know that photosynthetic microorganisms in the surface ocean fix carbon and form the base of marine food webs. But phytoplankton cannot directly feed a whale or a tuna — that energy must be packaged and transferred upward through the food web. **Zooplankton** are the critical link that makes this transfer happen, and their community structure determines how efficiently solar energy captured by phytoplankton reaches fish, seabirds, and marine mammals.

The term zooplankton covers an enormous diversity of organisms united by two traits: they are heterotrophic (they eat rather than photosynthesize) and they drift with currents rather than swimming strongly against them. The most abundant group is **copepods** — tiny crustaceans typically 1–5 mm long that dominate the zooplankton in nearly every ocean. A single copepod can filter thousands of phytoplankton cells per day using feathery appendages that create feeding currents. In the Southern Ocean around Antarctica, **krill** (small shrimp-like crustaceans, 1–6 cm) are the primary food of baleen whales, penguins, and many fish species. Other zooplankton include jellyfish, arrow worms (chaetognaths), salps, and the larval stages of organisms that become bottom-dwelling adults — crab larvae, sea urchin larvae, and fish larvae all spend weeks as zooplankton before settling.

The structure of the zooplankton community profoundly affects how energy flows through the food web. A key concept is **food chain length**. In productive upwelling regions with large diatoms, large copepods and krill eat the phytoplankton directly, and fish eat the zooplankton — a short, efficient chain with only two or three steps between sunlight and a commercially harvested fish. In nutrient-poor subtropical gyres where tiny picoplankton dominate, the food chain is longer: picoplankton are eaten by microzooplankton (protists), which are eaten by small copepods, which are eaten by larger zooplankton, which are finally eaten by fish. Each transfer loses roughly 80–90% of the energy as metabolic heat, so a five-step chain delivers far less energy to top predators than a three-step chain. This is why highly productive upwelling zones support major fisheries while the vast subtropical gyres, despite their enormous area, support comparatively little harvestable fish biomass.

Zooplankton also perform one of the ocean's most remarkable daily migrations. Many species undertake **diel vertical migration** — rising to the surface at night to feed on phytoplankton under cover of darkness, then descending hundreds of meters at dawn to avoid visual predators like fish. This nightly migration is the largest synchronized animal movement on Earth, and it has major consequences for ocean carbon cycling: zooplankton feed in the surface, then metabolize and excrete at depth, actively transporting carbon from the sunlit zone to the deep ocean. Changes in zooplankton community composition — driven by warming, acidification, or shifts in phytoplankton availability — therefore ripple through the entire marine ecosystem, affecting everything from fisheries yields to the ocean's capacity to sequester atmospheric carbon.
