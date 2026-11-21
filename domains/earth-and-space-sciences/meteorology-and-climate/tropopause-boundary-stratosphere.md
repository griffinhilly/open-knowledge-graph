---
id: tropopause-boundary-stratosphere
title: 'The Tropopause: Boundary Between Troposphere and Stratosphere'
domain: earth-and-space-sciences
course: meteorology-and-climate
prerequisites:
- id: environmental-lapse-rate
  type: hard
- id: thermal-structure-of-atmosphere
  type: soft
builds-toward:
- stratospheric-thermal-structure
- atmospheric-waves-and-instability
tags:
- boundary-layer
- stratosphere
- temperature-inversion
stage: formal-systems
status: validated
---

# The Tropopause: Boundary Between Troposphere and Stratosphere

## Core Idea
The tropopause is the sharp boundary between the troposphere (where temperature decreases with altitude) and the stratosphere (where it increases), located at ~8–18 km depending on latitude and season. It marks the top of weather and acts as a dynamical barrier limiting vertical motion. The temperature minimum at the tropopause is maintained by ozone absorption of UV radiation in the stratosphere.

## How It's Best Learned
Plot a tropical and a polar radiosonde sounding on the same temperature–height axes. Find the tropopause on each with the lapse-rate rule: the lowest level where cooling slows to 2°C/km or less and stays that slow, on average, through the next 2 km. Compare the two heights and temperatures. The tropical tropopause comes out both higher and colder, which many learners do not expect.

## Common Misconceptions
- The tropics are hot, so the tropical tropopause must be warmer than the polar one. (The tropical tropopause, near 16–18 km, is the colder one, often below −80°C, because the air keeps cooling through a much deeper troposphere. The polar tropopause is near −50°C.)
- The tropopause is a smooth surface at one height. (Its height changes with latitude, season and passing weather, and it has breaks and folds near the jet streams.)
- Nothing crosses the tropopause. (Air rises slowly into the stratosphere over the tropics, the strongest storms overshoot into it, and stratospheric air descends into the troposphere in tropopause folds near jet streams.)

## Questions

```yaml
- question: "Why do severe thunderstorm anvil clouds flatten out near the tropopause instead of continuing to grow upward?"
  type: multiple-choice
  options:
    - "Wind shear at the tropopause mechanically deflects the updraft horizontally"
    - "The tropopause is a physical wall of dense air that blocks rising parcels"
    - "Above the tropopause, temperature increases with altitude, so rising air parcels find themselves surrounded by warmer air and lose buoyancy"
    - "Condensation stops at the tropopause because water vapor is fully depleted by that altitude"
  answer: 2
  explanation: "In the troposphere, temperature decreases with altitude, allowing warm buoyant air to keep rising. At the tropopause, stratospheric temperature begins *increasing* with altitude due to ozone absorbing UV radiation. A rising parcel that crosses the tropopause suddenly finds itself surrounded by air that is warmer — the parcel is now negatively buoyant and decelerates. Only the most violent updrafts have enough momentum to briefly overshoot into the lower stratosphere. The tropopause is a dynamical lid, not a physical wall."

- question: "The tropopause is higher over the equator than over the poles. Which explanation is correct?"
  type: multiple-choice
  options:
    - "Equatorial air contains more water vapor, making it lighter and pushing the tropopause higher"
    - "Intense solar heating at the equator drives vigorous convection that lofts the tropopause to ~16–18 km; weak polar convection allows it to sag to ~8–10 km"
    - "The Coriolis effect pushes the tropopause downward at high latitudes"
    - "Ozone concentration is higher at the equator, warming the stratosphere more and elevating the boundary"
  answer: 1
  explanation: "Tropopause height is controlled by convective activity, which is driven by solar heating. At the equator, intense insolation drives deep convective systems that push the tropopause upward to 16–18 km. At the poles, weak solar heating supports little convection, and the tropopause sits at 8–10 km. The Coriolis effect shapes circulation patterns but does not directly set tropopause height. Ozone is actually concentrated in the polar stratosphere in spring, not at the equator."

- question: "The stratosphere is more humid than the troposphere because it is warmer and can hold more water vapor."
  type: true-false
  answer: false
  explanation: "The stratosphere is extremely dry — humidity near just a few parts per million. The cold tropopause acts as a 'cold trap': as air rises toward the stratosphere, it encounters temperatures so cold (down to -80°C near the equatorial tropopause) that virtually all water vapor condenses and falls back as ice. The tiny amount of air that crosses into the stratosphere has been freeze-dried. Although the stratosphere is warmer than the tropopause minimum, this warming occurs above the cold trap, so entering air is already desiccated."

- question: "Weather systems are confined to the troposphere primarily because of a definitional boundary rather than a physical mechanism."
  type: true-false
  answer: false
  explanation: "The confinement of weather to the troposphere is physical, not definitional. In the troposphere, temperature decreasing with altitude enables convection — warm air rises, cools, and drives cloud formation and storm circulation. The tropopause's thermal inversion actively suppresses vertical motion by making rising air negatively buoyant. This is a real dynamical barrier: updrafts are mechanically suppressed, not simply labeled as ending at the tropopause. The definition follows the physics."

- question: "Explain how the tropopause acts as a 'cold trap' for water vapor, and why this matters for stratospheric composition."
  type: short-answer
  answer: "The cold tropopause (temperatures as low as -80°C near the equatorial tropopause) acts as a cold trap because water vapor condenses and freezes when air cools to these extreme temperatures. As tropospheric air rises toward the stratosphere, it passes through this temperature minimum. Any moisture present condenses into ice crystals that fall back, stripping the air of nearly all water vapor before it enters the stratosphere. The result is stratospheric humidity near 3–5 ppm. This matters because even small amounts of water vapor in the stratosphere can participate in ozone-depleting reactions, and the cold trap is the primary mechanism keeping the stratosphere dry."
  explanation: "The cold trap also matters for contrails: the lower stratosphere is usually so dry that contrail ice sublimates quickly there, and long-lived contrails form mainly in ice-supersaturated air in the upper troposphere. Volcanic aerosols, by contrast, have long residence times in the stratosphere's dry, stable air."
```

## Explainer

You know from studying the environmental lapse rate that temperature in the lower atmosphere generally decreases with altitude — about 6.5°C per kilometer on average. You also know from the thermal structure of the atmosphere that this cooling does not continue indefinitely. At some altitude, the trend reverses and temperature begins to increase. The **tropopause** is the boundary where this reversal happens: the altitude of minimum temperature separating the convectively active troposphere below from the stable, stratified stratosphere above.

The height of the tropopause varies dramatically with latitude. Near the equator, intense solar heating drives vigorous convection that pushes the tropopause up to about **16–18 km**, where temperatures can plunge below −80°C. At the poles, weak solar heating and limited convection allow the tropopause to sag to only **8–10 km**, with temperatures around −50°C. Mid-latitudes fall in between, and importantly, the tropopause is not a smooth, continuous surface — it often features sharp **breaks** or steps, particularly near the subtropical and polar jet streams, where air from different latitudes (and different tropopause heights) meets. These tropopause breaks are dynamically significant and closely associated with jet stream position and the development of weather systems.

The tropopause acts as a **dynamical lid** on weather. In the troposphere, the decrease of temperature with height means that warm, buoyant air can keep rising — this drives convection, clouds, and storms. But at the tropopause, the temperature stops decreasing and begins increasing (due to ozone absorbing UV radiation in the stratosphere above). A rising air parcel suddenly finds itself in an environment that is getting *warmer* rather than cooler, meaning the parcel is no longer buoyant. It decelerates and spreads horizontally. This is why the tops of thunderstorm anvil clouds flatten out at the tropopause — the storm's updraft hits this stable layer and cannot punch through (except in the most violent storms, which briefly overshoot into the lower stratosphere).

Understanding the tropopause also matters for atmospheric composition. Water vapor, pollutants, and aerosols are largely confined to the troposphere because the tropopause limits vertical transport. The stratosphere above is extremely dry — the cold tropopause acts as a **cold trap**, freeze-drying air as it passes through. Any moisture that reaches tropopause altitudes condenses and falls back, keeping the stratosphere's humidity near a few parts per million. This has implications for everything from aircraft contrail formation to the residence time of volcanic aerosols. The tropopause is not just a line on a diagram — it is a physical barrier that shapes where weather happens, how high storms grow, and what reaches the upper atmosphere.
