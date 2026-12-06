---
id: philosophy-of-neuroscience
title: "Philosophy of Neuroscience"
domain: philosophy
course: philosophy-of-science
prerequisites:
- id: emergence-and-levels
  type: soft
- id: reduction-emergence-science
  type: soft
builds-toward: []
tags:
- neuroscience
- mind-body
- consciousness
- reduction
stage: advanced
status: validated
---

# Philosophy of Neuroscience

## Core Idea
Philosophy of neuroscience examines questions about consciousness, neural explanation, and the relationship between brain and mind that emerge from neuroscience research. Core issues include: do neural correlates of consciousness constitute a full explanation of consciousness, or does consciousness involve something beyond neural activity? How should we interpret neuroimaging studies linking brain activity to mental states? The field addresses reductionism in neuroscience, the concept of localization, neural plasticity, and whether neuroscience can explain subjective experience. It also explores the ethics of neurotechnology and brain enhancement.

## How It's Best Learned
Take one neuroimaging headline, such as a claim that a brain region "lights up" for love or fear, and trace the inference: the task contrast, the signal measured, and the step from region to mental state. Then compare a mechanistic explanation of spatial memory, from hippocampal place cells to synaptic change, with the question of why any of it is experienced.

## Common Misconceptions
- When a region lights up in a brain scan, that region is where the mental function happens. (fMRI measures changes in blood oxygenation, an indirect sign of neural activity, relative to a comparison task. Most regions take part in many functions, so inferring a mental process from activation is weak unless the region responds selectively to that process.)
- Finding the neural correlates of consciousness would explain consciousness. (A correlate tells us which neural activity goes along with an experience. Whether that would also explain why the activity is experienced at all is the contested question David Chalmers calls the hard problem.)
- If neuroscience explains behavior, psychology and everyday mental concepts become obsolete. (Eliminativists and ruthless reductionists expect something close to this, but many philosophers hold that explanations in neuroscience span levels, linking cognitive capacities to cellular and molecular mechanisms without discarding the higher levels. The question remains open.)
- Each mental function has one fixed home in the brain. (Damage to particular areas can impair particular abilities, as Broca's patients showed for speech production. But many functions rely on distributed networks, and the brain can reorganize, as when visual cortex in people blind from early life responds during Braille reading.)

## Questions

```yaml
- question: "A study finds that the amygdala is more active when people watch political ads than when they watch neutral clips, and concludes that the ads make people afraid. Why is this inference weak?"
  type: multiple-choice
  options:
    - "Brain scanners cannot record activity in deep structures such as the amygdala, only at the surface"
    - "Mental states such as fear have no connection to brain activity"
    - "The amygdala responds in many states besides fear, so its activation is weak evidence of fear in particular"
    - "Comparing activity across two tasks can never reveal anything about what a brain region does"
  answer: 2
  explanation: "This is a reverse inference: reasoning from activation in a region to the presence of a mental process. Its strength depends on how selectively the region responds to that process. The amygdala also responds to novel, salient and rewarding stimuli, so its activation does not single out fear. Scanners do measure amygdala activity, and task comparisons are informative when the inference runs from a manipulated task to brain activity."

- question: "On the mechanistic view of neuroscientific explanation, developed by Carl Craver and others, how is a capacity such as spatial memory explained?"
  type: multiple-choice
  options:
    - "By describing components and activities at several levels, from hippocampal circuits to synaptic change, that together produce it"
    - "By deriving the laws of psychology from the laws of physics through bridge laws"
    - "By locating the single brain region in which spatial memory is stored"
    - "By replacing talk of memory with talk of neurons, since memory is a folk concept"
  answer: 0
  explanation: "Craver's central example is spatial memory, explained by a hierarchy of mechanisms: the hippocampus and its role in navigation, long-term potentiation at synapses, and molecular processes involving NMDA receptors. Each level is a mechanism whose parts are mechanisms at the level below. This differs from classical reduction by bridge laws, from strict localization, and from eliminativism, since the higher-level capacity remains what is explained."

- question: "If a type of conscious experience is always accompanied by a specific pattern of neural activity, this correlation by itself shows that the activity causes the experience."
  type: true-false
  answer: false
  explanation: "A correlation fits several relations. The activity might be a prerequisite of the experience, such as general arousal, or a consequence of it, such as preparing to report what was seen, or both might share a common cause. Research on neural correlates of consciousness tries to separate these, for example by comparing trials where the stimulus is the same but awareness differs. Even a causal link would leave open whether the activity explains why the experience feels as it does."

- question: "Explain the explanatory gap between neural activity and conscious experience, and summarize why some philosophers think neuroscience will close it while others do not."
  type: short-answer
  answer: "Even a full account of which neural processes accompany an experience seems to leave unexplained why those processes are accompanied by experience at all. David Chalmers holds that this hard problem will not yield to functional explanation; Patricia Churchland and Daniel Dennett argue that the sense of a gap reflects current ignorance or confused concepts and will fade as neuroscience explains more."
  explanation: "Joseph Levine introduced the term explanatory gap, and Chalmers distinguished the hard problem from the easy problems of explaining functions such as discrimination and report. Deflationists reply that once all the functions are explained, nothing further will need explaining. The disagreement is unresolved, and it shapes how researchers interpret findings about neural correlates."
```

## Explainer

Your prerequisites on reduction and emergence and on levels of organization asked whether higher-level sciences reduce to lower ones. Neuroscience is where that question becomes most personal, because the higher level is the mind. Philosophy of neuroscience examines how neuroscience explains, what its methods can show, and what it might say about consciousness.

Start with explanation. Patricia Churchland's Neurophilosophy argued that philosophy of mind should be informed by brain science, and Patricia and Paul Churchland defended eliminative materialism: everyday concepts such as belief may be replaced by a mature neuroscience. John Bickle's ruthless reductionism holds that the real explanations of cognition are cellular and molecular. Carl Craver and other mechanists see a different structure. Neuroscience explains a capacity such as spatial memory by a hierarchy of mechanisms, from hippocampal circuits to synaptic potentiation to receptor molecules, and no single level does all the work. On this view the levels are integrated and none is eliminated.

Methods raise their own questions. Functional MRI measures changes in blood oxygenation, an indirect and delayed sign of neural activity, and reports activation relative to a comparison task. Inferring a mental process from activation, called reverse inference, is only as strong as the region's selectivity, and most regions take part in many functions. Statistical choices matter too: without correction for the many comparisons made across a brain, scans can show apparent activity where there is none. Localization claims face similar limits. Broca's patients linked a region to speech production, but many functions rely on distributed networks, and plasticity lets the brain reorganize after injury.

Consciousness is the hardest case. Research on neural correlates of consciousness looks for the minimal neural activity that goes with a given experience, often by holding a stimulus fixed while awareness varies. A correlate is not yet an explanation. Joseph Levine called the remaining puzzle the explanatory gap, and David Chalmers separated the hard problem, why processing is experienced at all, from the easy problems of explaining functions such as report and discrimination. Patricia Churchland and Daniel Dennett argue that the gap reflects ignorance or confused concepts. The debate is open.

Philosophers also examine what M. R. Bennett and P. M. S. Hacker call the mereological fallacy: saying that the brain sees or decides when only the whole person does. Finally, neuroethics asks how to use technologies such as deep brain stimulation, brain-computer interfaces and cognitive enhancement, and whether brain data should count as evidence in court.
