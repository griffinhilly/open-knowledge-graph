---
id: philosophy-of-climate-science
title: "Philosophy of Climate Science"
domain: philosophy
course: philosophy-of-science
prerequisites:
- id: climate-science-history
  type: hard
builds-toward: []
tags:
- climate-science
- models
- uncertainty
- evidence
stage: advanced
status: validated
---

# Philosophy of Climate Science

## Core Idea
Philosophy of climate science examines unique challenges posed by climate research: How reliable are global climate models? Can we predict future climate states from present data when the system is chaotic? How should we interpret past climates when direct measurement is impossible? The field addresses questions about scientific uncertainty (modeling uncertainty, parametric uncertainty, structural uncertainty), how to make predictions about unprecedented conditions, and how to ethically communicate uncertainty to policymakers. It examines the role of consensus in climate science, the social context of climate research, and how scientific evidence should influence policy in the face of irreducible uncertainty.

## How It's Best Learned
Start with the difference between forecasting next week's weather and projecting the climate of the 2080s, using the history of climate models from your prerequisite. Then take one multi-model projection, such as a change in regional rainfall, and ask whether agreement among models counts as independent evidence. Finish with how IPCC reports use calibrated terms such as "very likely".

## Common Misconceptions
- Weather cannot be forecast more than a couple of weeks ahead, so climate decades ahead cannot be predicted either. (A weather forecast targets the exact state of the atmosphere on a given day, which chaos limits. A climate projection targets long-run statistics, such as average temperature and the frequency of extremes, under changing forcing, and these can be constrained even when daily weather cannot.)
- Climate models are curve fits to past temperature records. (Models are built from physical principles such as conservation of energy, mass and momentum and the physics of radiation. Processes smaller than a grid cell are represented by parameterizations, and some parameters are tuned to observations, which raises real questions about confirmation, but the models are far from fitted trend lines.)
- If many climate models agree, the projection must be right. (Models share code, parameterizations and assumptions, and they were not sampled at random from all possible models. Their agreement may partly reflect shared errors, so it is weaker evidence than the same number of independent confirmations.)
- Scientific uncertainty by itself shows that waiting is the safer choice. (Uncertainty runs in both directions, since outcomes may be worse than central estimates as well as better. Some findings, such as warming from added carbon dioxide, are well established while others are less certain, and how to act under uncertainty is a question of values and decision-making as well as science.)

## Questions

```yaml
- question: "The atmosphere is chaotic, so small errors in today's measurements grow until daily weather cannot be forecast. Why can climate projections still be informative decades ahead?"
  type: multiple-choice
  options:
    - "They target long-run statistics, such as average temperature, that respond to changes in forcing"
    - "Climate models, unlike weather models, contain no chaotic dynamics"
    - "Climate models are fitted to past temperatures and extend the trend forward"
    - "Over decades, chaotic effects cancel out to exactly zero"
  answer: 0
  explanation: "A projection does not try to say what the weather will be on a given day. It estimates how the distribution of weather, its averages and extremes, shifts when greenhouse gas concentrations and other forcings change. Climate models contain the same kind of chaotic dynamics as weather models, which is why ensembles of runs are used to sample internal variability. Models are built from physical principles, not fitted trend lines, and internal variability does not vanish; it adds uncertainty, especially at regional scales and over a decade or two."

- question: "Thirty climate models from different research centers agree that a region will become drier. Why do philosophers of climate science caution against treating this as thirty independent confirmations?"
  type: multiple-choice
  options:
    - "Models built in different countries use different laws of physics, so they cannot be compared"
    - "Agreement among models is always a sign that the models have been overfitted"
    - "The models share code, assumptions and parameterizations, so their errors may be correlated"
    - "Models can never provide evidence about the future; only observations can"
  answer: 2
  explanation: "Multi-model ensembles are sometimes called ensembles of opportunity: they include whatever models exist, not a random sample from all possible models. Many models also descend from common ancestors and share components. Agreement can raise confidence, but how much depends on how independent the models are, which is hard to measure. The other options overstate: models use the same physics, agreement is not always a sign of overfitting, and models can provide evidence when they have been evaluated for the purpose."

- question: "Paleoclimate reconstructions from proxies such as tree rings and marine sediments are free of theoretical assumptions, because they measure past climate directly."
  type: true-false
  answer: false
  explanation: "A proxy records something other than the climate variable of interest, such as ring width or an isotope ratio. Turning it into a temperature or rainfall estimate requires calibration against instrumental records, a dating method, and the assumption that the proxy relationship held in the past. Reconstructions are theory-laden in this sense, and they are reliable to the extent that these assumptions are checked, for example by comparing independent proxies."

- question: "Wendy Parker proposes evaluating climate models for their adequacy for purpose. Explain the idea and why it suits climate modeling."
  type: short-answer
  answer: "Every climate model simplifies and parameterizes, so none is literally true. The useful question is whether a model is good enough for a specific task, such as projecting global mean temperature or regional rainfall. A model can be adequate for one purpose and inadequate for another."
  explanation: "This view moves evaluation from truth to fitness for use. A model with coarse resolution may represent the global energy balance well enough to project global warming while being too coarse to project rainfall in a mountain valley. Evaluating models purpose by purpose also clarifies which observations count as tests of which uses."
```

## Explainer

Your prerequisite on the history of climate science traced the field from Svante Arrhenius's hand calculations of carbon dioxide warming, through the measurements begun at Mauna Loa in 1958, to computer models of the whole climate system. Philosophy of climate science asks what kind of knowledge those models and records provide.

Models come first. A global climate model divides the atmosphere and ocean into grid cells and solves equations for the flow of energy, mass and momentum. Processes smaller than a cell, such as cloud formation, are represented by parameterizations, and some parameters are tuned so that the model reproduces observed features of the climate. That raises a question about confirmation: if observations helped tune a model, can they also confirm it? Some philosophers worry about double counting; others argue that such dual use can be legitimate on a Bayesian analysis. Wendy Parker proposes asking whether a model is adequate for a given purpose, instead of whether it is true.

Uncertainty comes in kinds. Initial-condition uncertainty arises because the system is chaotic, so modelers run ensembles from slightly different starting states. Parametric uncertainty concerns the values of parameters and is explored by varying them within one model. Structural uncertainty concerns the form of the model itself and is explored by comparing models from different centers. Such comparisons help, but models share code and assumptions, so their agreement is not fully independent evidence.

Chaos limits weather forecasts more than climate projections. A forecast targets the exact state of the atmosphere; a projection targets long-run statistics under changing forcing. Those statistics can be constrained even when daily states cannot, though internal variability still limits regional and decade-scale projections.

Past climates are inferred from proxies such as tree rings, ice cores and sediments. Each proxy needs calibration and assumptions about how it responded to climate, so reconstructions are theory-laden. Agreement among independent proxies is one check.

Finally, science meets policy. IPCC reports express uncertainty in calibrated terms; "very likely", for instance, means a probability of 90 to 100 percent. Deciding how much evidence is enough to report a finding involves the value judgments that philosophers discuss under the name inductive risk, and Eric Winsberg and others have argued that values also shape how models are built. Consensus raises its own question: when does broad agreement among experts count as evidence for those who cannot check the work? Where probabilities cannot be assigned with confidence, decision theorists study strategies that perform acceptably across many possible futures.
