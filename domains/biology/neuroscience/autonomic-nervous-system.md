---
id: autonomic-nervous-system
title: 'Autonomic Nervous System: Sympathetic and Parasympathetic'
domain: biology
course: neuroscience
prerequisites:
- id: synaptic-transmission
  type: hard
- id: noradrenaline-systems
  type: soft
tags:
- autonomic
- homeostasis
stage: formal-systems
status: validated
---

# Autonomic Nervous System: Sympathetic and Parasympathetic

## Core Idea
Controls involuntary functions (heart rate, digestion, pupils). Sympathetic: fight-or-flight (noradrenaline). Parasympathetic: rest-digest (acetylcholine). Opposing effects on most organs; coordinated by brainstem/hypothalamus.

## How It's Best Learned
Draw two parallel wiring rows, one per division: central neuron, preganglionic fiber, ganglion, postganglionic fiber, target. Label the transmitter at each synapse, where the outflow leaves the CNS, and where the ganglia sit. Then fill an organ table (heart, pupil, gut, salivary glands) for each division. Check it by predicting what atropine, a muscarinic blocker, does to heart rate, pupils, and saliva.

## Common Misconceptions
- The sympathetic division uses only noradrenaline and the parasympathetic uses only acetylcholine. (Both divisions use acetylcholine at the ganglionic synapse. They differ mainly at the target organ.)
- The sympathetic division turns on only in emergencies. (Both divisions are active at rest, and the balance between them shifts continuously.)
- Every organ gets opposing input from both divisions. (Most do, but some targets, such as most blood vessels and sweat glands, are controlled mainly by the sympathetic division.)
- Heart rate rises during exercise only because sympathetic drive increases. (Withdrawal of parasympathetic vagal tone also raises heart rate.)

## Questions

```yaml
- question: "A student experiences a sudden stressful situation and notices: heart rate increasing, pupils dilating, and digestion slowing. Which ANS division and primary neurotransmitter at the target organ are responsible?"
  type: multiple-choice
  options:
    - "Parasympathetic division; acetylcholine"
    - "Sympathetic division; acetylcholine"
    - "Sympathetic division; noradrenaline"
    - "Somatic division; noradrenaline"
  answer: 2
  explanation: "The sympathetic (fight-or-flight) division produces exactly this cluster of responses: increased heart rate to deliver more oxygen to muscles, pupil dilation for wider visual field, and slowed digestion to redirect blood away from the gut. Noradrenaline is the neurotransmitter released by postganglionic sympathetic neurons onto target organs. Acetylcholine is used at the ganglionic synapse (between pre- and postganglionic neurons) in both divisions, but it is not the final effector neurotransmitter for most sympathetic targets."

- question: "Both the sympathetic and parasympathetic divisions use acetylcholine as the neurotransmitter at the synapse between the preganglionic and postganglionic neuron (the ganglionic synapse)."
  type: true-false
  answer: true
  explanation: "This is a common misconception to test. Many students believe the sympathetic system is 'all noradrenaline' and the parasympathetic is 'all acetylcholine.' In fact, BOTH divisions use acetylcholine at the ganglionic synapse. The distinction is at the target organ: parasympathetic postganglionic neurons release acetylcholine onto their effectors, while most sympathetic postganglionic neurons release noradrenaline. The adrenal medulla is an exception — it releases adrenaline (epinephrine) directly into the bloodstream when stimulated by preganglionic sympathetic fibers."

- question: "Why is it functionally important that the sympathetic and parasympathetic systems have opposing effects on the same organs, rather than one system simply turning effects on and off?"
  type: short-answer
  answer: "Dual, opposing innervation allows fine-grained, continuous control. Rather than binary on/off states, most organs can be precisely tuned by varying the relative activity of both divisions — increasing parasympathetic tone slows heart rate while decreasing sympathetic tone does so differently and at different rates. This antagonistic control gives the nervous system greater dynamic range and faster response times than a single on/off pathway could provide."
  explanation: "Consider heart rate regulation: resting heart rate is maintained by relatively high parasympathetic (vagal) tone holding it below the heart's intrinsic pacemaker rate of ~100 bpm. During exercise, both increased sympathetic activity AND withdrawal of parasympathetic tone contribute to the rise in heart rate — and the response can be graded with precision. This push-pull architecture is a fundamental design feature of homeostatic regulation throughout the body."
```

## Explainer

Most of what your nervous system does, you never think about. Your heart beats, your pupils adjust to light, your gut churns through a meal, your blood vessels dilate and constrict — all without any conscious input. The autonomic nervous system (ANS) governs this involuntary physiology, and it does so through two complementary branches with opposing effects on almost every organ they innervate.

You are already familiar with synaptic transmission: a presynaptic neuron releases a neurotransmitter that binds receptors on a postsynaptic cell, producing either excitation or inhibition. The ANS uses this same machinery, but the circuit has two neurons in series rather than one. A preganglionic neuron in the brainstem or spinal cord synapses onto a postganglionic neuron in a ganglion (a cluster of neurons outside the central nervous system), which then projects to the target organ. Crucially, both the sympathetic and parasympathetic divisions use acetylcholine at this first (ganglionic) synapse. The divisions diverge at the second synapse — where the postganglionic neuron meets the target organ.

The sympathetic division prepares the body for action. Its postganglionic neurons release noradrenaline onto target tissues, activating receptors that increase heart rate and contractile force, dilate pupils and airways, constrict blood vessels in the gut (redirecting blood to muscle), and slow digestion. The sympathetic division is also the stimulus for the adrenal medulla, which releases adrenaline (epinephrine) directly into the bloodstream — amplifying and prolonging the fight-or-flight response beyond what local noradrenaline release alone could sustain. The cell bodies of preganglionic sympathetic neurons are located in the thoracic and lumbar spinal cord (the "thoracolumbar" outflow), and their ganglia lie in chains close to the spinal column, giving each preganglionic neuron access to many postganglionic targets simultaneously.

The parasympathetic division promotes the rest-and-digest state. Its postganglionic neurons release acetylcholine onto target organs, activating muscarinic receptors that slow heart rate, constrict pupils, stimulate digestion and glandular secretion, and constrict airways. Parasympathetic preganglionic neurons originate in the brainstem (via cranial nerves, especially the vagus nerve, which reaches most thoracic and abdominal organs) and in the sacral spinal cord — the "craniosacral" outflow. Unlike sympathetic ganglia, parasympathetic ganglia are located close to or within the target organs, giving each preganglionic fiber a more targeted, less broadcast effect.

Both divisions are tonically active at rest, and most organs are under the simultaneous influence of both. This dual innervation allows continuous, graded control. Resting heart rate, for example, is largely held below the heart's intrinsic pacemaker rate by ongoing parasympathetic (vagal) tone — withdraw the vagal brake and heart rate rises even without increasing sympathetic input. The brainstem and hypothalamus integrate sensory information about the body's internal state and orchestrate the relative activity of both divisions to maintain homeostasis, adjusting the balance moment to moment in response to exercise, stress, digestion, and posture.
