---
id: thermal-contact-metamorphism
title: 'Thermal Metamorphism: Contact Aureoles and Heat Transfer'
domain: earth-and-space-sciences
course: geology
prerequisites:
- id: metamorphic-rocks
  type: hard
- id: magma-melting-pressure-temperature
  type: soft
tags:
- metamorphism
- contact
- thermal
- aureole
stage: formal-systems
status: validated
---

# Thermal Metamorphism: Contact Aureoles and Heat Transfer

## Core Idea
Igneous intrusions heat surrounding wall rock, creating contact metamorphic aureoles with temperature decreasing away from the contact. Temperature distribution depends on intrusion size, wall-rock thermal properties, and fluid flow. Mineral changes record maximum temperature rather than pressure, distinguishing contact from regional metamorphism.

## How It's Best Learned
Model heat diffusion from an intrusion using geothermal equations. Map mineral isograds in contact aureoles.

## Common Misconceptions
- Contact metamorphism needs high pressure, like all metamorphism. (Contact aureoles form at shallow depth and low pressure with heat as the main driver, which is why andalusite appears instead of kyanite.)
- The width of an aureole depends only on how hot the magma was. (Intrusion size, wall-rock thermal properties and circulating fluids also matter; a large pluton heats a far wider zone than a thin dike.)
- Contact metamorphic rocks are foliated like schists. (Many contact rocks, such as hornfels, are fine-grained and lack foliation because they recrystallize without strong directed stress.)
- Contact metamorphism always leaves the rock's chemistry unchanged. (Fluids from the magma can bring in or remove elements, a process called metasomatism.)

## Questions

```yaml
- question: "A student mapping a contact aureole expects to find kyanite near the intrusion, reasoning that metamorphism always involves high pressure. Why is andalusite the correct prediction instead?"
  type: multiple-choice
  options:
    - "Kyanite only forms at temperatures above 800°C, which cannot be reached in contact aureoles"
    - "Andalusite is the stable Al-silicate polymorph at low pressure; contact metamorphism occurs at shallow crustal depths where pressure is relatively low, regardless of high temperature"
    - "Kyanite only occurs in marine sedimentary rocks, not in the continental crust where intrusions occur"
    - "Intrusive magmas chemically react with Al-silicate minerals, converting kyanite to andalusite during emplacement"
  answer: 1
  explanation: "The three Al-silicate polymorphs (kyanite, andalusite, sillimanite) are stable in different pressure-temperature fields. Kyanite is the high-pressure polymorph; andalusite is the low-pressure polymorph. Contact metamorphism is driven by heat from a nearby intrusion at relatively shallow crustal levels, where lithostatic pressure is low. This low-pressure, high-temperature regime stabilizes andalusite. Kyanite is characteristic of regional metamorphism in deep, high-pressure settings."

- question: "Two intrusions of different sizes are emplaced into identical wall rock. The larger intrusion has a wider contact aureole. What is the primary reason?"
  type: multiple-choice
  options:
    - "Larger intrusions emit more volatile gases that chemically alter a wider zone through metasomatism"
    - "Larger intrusions have greater surface area, radiating heat over a larger contact perimeter"
    - "Larger intrusions store far more thermal energy and sustain elevated temperatures for longer, allowing heat to diffuse further before cooling"
    - "Larger intrusions exert greater mechanical pressure that fractures the wall rock, enabling heat conduction along fractures"
  answer: 2
  explanation: "The total thermal energy stored in an intrusion scales with its volume. A larger intrusion maintains high temperatures at the contact for a longer time, allowing the thermal pulse to diffuse farther outward before the magma solidifies and cools. A small dike may cool in days to weeks, heating only centimeters of surrounding rock; a large batholith may stay hot for millions of years, metamorphosing wall rock for kilometers. Surface area matters less than total heat content."

- question: "Contact metamorphic minerals primarily record the maximum temperature reached at each point in the aureole, not the pressure."
  type: true-false
  answer: true
  explanation: "This is the defining characteristic of contact metamorphism. Pressure in a contact aureole is determined by the depth of emplacement and is approximately uniform throughout the aureole (since the aureole is relatively thin compared to its distance from the surface). Temperature, however, varies dramatically from the intrusion contact outward. The mineral zones (isograds) that develop therefore map temperature contours. This is why contact metamorphism produces different mineral assemblages than regional metamorphism at similar temperatures — the P-T path is fundamentally different."

- question: "Contact metamorphism and regional metamorphism both produce the same mineral assemblages at equivalent peak temperatures because both involve similar P-T conditions."
  type: true-false
  answer: false
  explanation: "Contact and regional metamorphism follow different P-T paths. Contact metamorphism occurs at relatively low pressure (shallow intrusion depths) and high temperature (heat from the intrusion), producing the andalusite stability field in aluminous rocks. Regional metamorphism involves both increasing temperature and increasing pressure as rocks are buried and deformed during mountain building, producing kyanite at high pressure or sillimanite at high temperature and high pressure. The same temperature but different pressure produces different mineral assemblages — which is why the Al-silicate polymorph is a key diagnostic tool."

- question: "Why do contact metamorphic aureoles display concentric mineral zones that decrease in grade with distance from the intrusion, and what factors control the width of the entire aureole?"
  type: short-answer
  answer: "The concentric zones reflect the temperature gradient that forms as heat diffuses outward from the hot intrusion into cooler wall rock. Temperatures are highest at the contact and decrease progressively with distance, following principles of heat conduction. Each mineral or mineral assemblage is stable within a specific temperature range, so as temperature drops with distance, successive mineral zones form: high-grade assemblages (garnet, pyroxene) near the contact, lower-grade assemblages (biotite, chlorite) farther out, and unaltered rock beyond the thermal influence. The boundaries between zones are called isograds. The total width of the aureole depends on: (1) intrusion size — larger intrusions store more thermal energy and heat a wider zone; (2) wall-rock thermal conductivity — better conductors spread heat farther but at lower peak temperatures; and (3) hydrothermal fluid circulation — convecting fluids carry heat much more efficiently than conduction through solid rock, dramatically widening the aureole and potentially introducing metasomatism."
  explanation: "Mapping these mineral isograds in the field allows geologists to reconstruct the thermal structure of ancient intrusions and estimate intrusion size, depth, and fluid activity, essentially reading the temperature fingerprint the magma left in the surrounding rock."
```

## Explainer

When a body of magma intrudes into cooler surrounding rock, it acts like a hot iron pressed against fabric — heat flows outward from the contact, transforming the wall rock in a zone called a **contact metamorphic aureole**. You already know from your study of metamorphic rocks that heat and pressure drive mineral transformations. In contact metamorphism, heat is the dominant agent, while pressure plays a secondary role. This is what distinguishes it from regional metamorphism, where both temperature and pressure increase together over vast areas during mountain-building events.

The aureole is not uniform. Closest to the intrusion, temperatures may reach 700°C or higher, producing high-grade minerals like garnet, pyroxene, or even partial melting. Moving outward, temperature drops and the metamorphic grade decreases in concentric shells. These shells are mapped using **mineral isograds** — boundaries where a particular index mineral first appears. For example, you might find a sillimanite zone nearest the contact, then an andalusite zone, then a biotite zone, and finally unaltered country rock. The pattern is like ripples spreading from a stone dropped in water, except here it is heat spreading through solid rock.

The width of the aureole depends on several factors you can reason about from your understanding of magma and melting. A large pluton stores far more thermal energy than a thin dike, so it heats a wider zone. The thermal conductivity of the wall rock matters too — rocks that conduct heat efficiently spread the thermal pulse farther but at lower peak temperatures, while poor conductors concentrate heat near the contact. **Hydrothermal fluids** released from the cooling magma can dramatically extend the aureole because convecting fluids carry heat much faster than conduction through solid rock alone. Where fluids are active, you may also see chemical changes — new minerals introduced by the fluid, a process called **metasomatism** — superimposed on the purely thermal effects.

One key principle to remember is that contact metamorphic minerals record the **maximum temperature** reached at each point, not the pressure. Because intrusions are typically emplaced at relatively shallow crustal depths, contact metamorphism occurs at low to moderate pressures. This is why the diagnostic aluminum silicate in contact aureoles is usually andalusite (the low-pressure polymorph) rather than kyanite (high-pressure). By mapping which minerals formed and at what distances from the contact, geologists can reconstruct the thermal history of the intrusion — essentially reading the temperature fingerprint that the magma left behind in the surrounding rock.
