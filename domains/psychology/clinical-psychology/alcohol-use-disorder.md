---
id: alcohol-use-disorder
title: Alcohol Use Disorder
domain: psychology
course: clinical-psychology
prerequisites:
- id: substance-use-disorder
  type: hard
- id: addiction-neurobiology-dopamine
  type: soft
- id: alcohol-and-cns-depressant-effects
  type: soft
tags:
- alcohol
- substance-use
- addiction
- aud
stage: advanced
status: validated
---

# Alcohol Use Disorder

## Core Idea
Alcohol Use Disorder involves problematic alcohol use with tolerance, withdrawal, unsuccessful cut-down attempts, and continued use despite harm. Alcohol is a CNS depressant affecting GABAergic and glutamatergic systems; chronic use causes neuroadaptations producing withdrawal syndrome (tremor, seizures, delirium tremens in severe cases). AUD has significant medical consequences (liver cirrhosis, cardiomyopathy, neuropathy) and major psychosocial impacts.

## How It's Best Learned
Draw a seesaw with GABA inhibition on one side and glutamate excitation on the other, and redraw it at three stages: the first drink, chronic drinking after the brain adapts, and the first days without alcohol. The third drawing explains withdrawal seizures and why benzodiazepines are the treatment. Then place tremor, seizures and delirium tremens on a 0–96 hour timeline after the last drink.

## Common Misconceptions
- Alcohol withdrawal is unpleasant but not dangerous, like a bad hangover. (Severe withdrawal can cause seizures and delirium tremens, which can be fatal, so a heavy drinker stopping abruptly may need medical supervision.)
- Someone who can drink a lot without seeming drunk is at lower risk. (High tolerance reflects neuroadaptation and is one of the DSM-5 criteria for AUD, so it signals more risk, not less.)
- You only have AUD if you drink every day. (AUD is defined by problems such as loss of control, craving and continued use despite harm, so a person who drinks heavily only on weekends can meet the criteria.)

## Questions

```yaml
- question: "A patient with severe AUD is admitted after stopping drinking abruptly and is at risk for seizures. Why are benzodiazepines — rather than opioid antagonists or sodium-channel-blocking anticonvulsants — the first-line treatment?"
  type: multiple-choice
  options:
    - "Benzodiazepines sedate the patient, preventing the agitation that triggers seizures"
    - "Benzodiazepines act on GABA-A receptors, substituting for alcohol's GABAergic effect and allowing gradual stabilization"
    - "Benzodiazepines block NMDA receptors, directly counteracting the withdrawal-induced glutamate excess"
    - "Benzodiazepines are chosen because they are less addictive than alternatives in this population"
  answer: 1
  explanation: "Alcohol's primary mechanism is positive allosteric modulation of GABA-A receptors and NMDA receptor antagonism. Chronic use causes GABA-A downregulation and NMDA upregulation. Withdrawal unmasks CNS hyperexcitability. Benzodiazepines act at the same GABA-A receptors as alcohol — they substitute for alcohol's inhibitory effect, stabilizing the nervous system and allowing a controlled taper. Option C is wrong: benzodiazepines act on GABA-A, not NMDA. The mechanistic specificity — same receptor system — is why benzos are so effective and why medications acting on different systems are second-line."

- question: "Which complication of chronic heavy alcohol use is most directly explained by alcohol's mechanism on GABA and glutamate systems during withdrawal?"
  type: multiple-choice
  options:
    - "Liver cirrhosis, caused by chronic hepatocyte damage from alcohol metabolism"
    - "Peripheral neuropathy, caused by direct axonal toxicity and thiamine deficiency"
    - "Seizures during withdrawal, caused by unmasked CNS hyperexcitability as compensatory neuroadaptations are suddenly unopposed"
    - "Alcoholic cardiomyopathy, caused by direct cardiotoxicity"
  answer: 2
  explanation: "Seizures during alcohol withdrawal are the direct consequence of the GABA/NMDA neuroadaptation. Chronic alcohol exposure causes GABA-A downregulation and NMDA upregulation as compensatory responses. When alcohol is removed, these adaptations operate in a normal neurochemical environment but were calibrated for constant GABAergic enhancement and glutamatergic suppression — producing net CNS hyperexcitability, manifesting as tremor, autonomic instability, and seizures. The other complications reflect different mechanisms: hepatic metabolism toxicity, thiamine deficiency, and direct cardiac toxicity are not explained by GABA/NMDA dynamics."

- question: "Chronic heavy alcohol use causes NMDA glutamate receptors to be upregulated as a compensatory response to alcohol's inhibitory effect on those receptors."
  type: true-false
  answer: true
  explanation: "Alcohol is an NMDA receptor antagonist — it blocks glutamate-driven excitation, reducing excitatory neurotransmission. The brain adapts by upregulating NMDA receptors (increasing their number and sensitivity) to re-establish baseline excitatory tone. Simultaneously, GABA-A receptors are downregulated in response to alcohol's enhancement of inhibitory tone. These paired adaptations explain withdrawal: removing alcohol leaves the downregulated GABA system unable to balance the now-upregulated NMDA excitation, producing the characteristic hyperexcitable state."

- question: "Alcohol withdrawal syndrome is less medically dangerous than opioid withdrawal because alcohol, unlike opioids, is a legal substance."
  type: true-false
  answer: false
  explanation: "Legal status has no bearing on medical danger. Severe alcohol withdrawal (delirium tremens) can be fatal, and the risk is highest when it goes untreated, primarily from seizures, cardiovascular collapse, and metabolic derangements. Opioid withdrawal, while intensely uncomfortable, is rarely fatal in otherwise healthy individuals — the greater danger is relapse and subsequent overdose, not the withdrawal syndrome itself. The severity of alcohol withdrawal reflects the neurobiological mechanism: GABA/NMDA neuroadaptation causes potentially lethal CNS hyperexcitability when abruptly reversed."

- question: "Explain why abrupt alcohol cessation in a chronic heavy drinker can cause seizures, tracing the chain of events from chronic alcohol exposure through neuroadaptation to withdrawal."
  type: short-answer
  answer: "During chronic heavy drinking, the brain adapts to constant GABAergic enhancement and NMDA blockade by downregulating GABA-A receptors and upregulating NMDA receptors — re-establishing functional equilibrium calibrated to expect alcohol. When alcohol is abruptly removed, these adaptations remain but the compensating input is gone. The now-reduced GABA system cannot adequately suppress the now-upregulated NMDA-driven excitation. The net result is CNS hyperexcitability: neurons fire more readily and in less controlled patterns, producing tremor, autonomic instability, and — in severe cases — generalized tonic-clonic seizures at 6–48 hours post-cessation."
  explanation: "Seizure risk peaks at 24–48 hours after the last drink, when alcohol has been cleared but neuroadaptations have not yet reversed. Delirium tremens (48–96 hours) involves more severe global brain dysfunction. This timing is clinically critical: a patient who arrives sober but recently stopped drinking may be entering active withdrawal. The mechanism also justifies treatment: benzodiazepines restore GABAergic inhibition, directly counteracting neuroadaptation-induced hyperexcitability and preventing progression to seizures and delirium."
```

## Explainer

From your study of substance use disorders, you know that the defining features of addiction involve tolerance, withdrawal, loss of control, and continued use despite negative consequences. Alcohol Use Disorder (AUD) exemplifies this pattern, but its specific neurochemical mechanisms differ from stimulants or opioids — understanding those mechanisms explains why alcohol withdrawal can be medically dangerous in a way that opioid withdrawal typically is not.

Alcohol is a **positive allosteric modulator of GABA-A receptors** and an **antagonist at NMDA glutamate receptors**. In plain terms, it amplifies the brain's main inhibitory signal (GABA) and suppresses the main excitatory signal (glutamate). The immediate effect is sedation, anxiolysis, and the loosened social inhibition characteristic of mild intoxication. Over time, the brain adapts to compensate: GABA-A receptors are downregulated (fewer receptors, reduced sensitivity) and NMDA receptors are upregulated (more receptors, increased sensitivity). The nervous system re-establishes a functional equilibrium, but it is now calibrated to expect constant alcoholic input.

When alcohol is abruptly removed, this compensatory adaptation is suddenly unmasked. Without alcohol dampening GABA activity, the now-reduced GABA system cannot adequately inhibit the now-upregulated NMDA-driven excitation. The result is **CNS hyperexcitability**: tremor within hours, then insomnia, sweating, and autonomic instability, progressing in severe cases to **seizures** (at 6–48 hours) and **delirium tremens** (48–96 hours) — a life-threatening state of confusion, hallucinations, and severe autonomic dysregulation. This is why alcohol withdrawal is treated with **benzodiazepines**, which substitute for alcohol's GABAergic effect, allowing the brain to be gradually tapered rather than abruptly deprived.

The medical consequences of chronic heavy drinking extend far beyond the CNS. The liver, which metabolizes most ingested alcohol, mainly via alcohol dehydrogenase, bears the greatest burden: fatty liver progresses to alcoholic hepatitis and eventually **cirrhosis** (irreversible scarring), which impairs clotting factor synthesis, bile production, and toxin clearance. Direct cardiotoxicity produces **alcoholic cardiomyopathy** (dilated, weakened heart muscle). **Peripheral neuropathy** — pain, numbness, weakness in hands and feet — results from direct toxic effects on axons and thiamine (B1) deficiency. Severe thiamine deficiency produces **Wernicke-Korsakoff syndrome**, a devastating neurological condition combining acute encephalopathy with permanent amnesia. Understanding these mechanisms helps clinicians prioritize both the immediate treatment of withdrawal (preventing seizures) and the longer-term management of end-organ damage.
