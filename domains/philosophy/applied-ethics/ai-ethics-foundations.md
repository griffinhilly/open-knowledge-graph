---
id: ai-ethics-foundations
title: "AI Ethics: Foundations"
domain: philosophy
course: applied-ethics
prerequisites:
- id: applied-ethics-intro
  type: hard
- id: rights-based-ethics
  type: hard
builds-toward: []
tags:
- artificial-intelligence
- machine-learning
- ethics
- fairness
stage: advanced
status: validated
---

# AI Ethics: Foundations

## Core Idea
AI ethics applies ethical reasoning to the design, deployment, and governance of artificial intelligence systems. Core issues include algorithmic bias and discrimination, transparency and explainability (whether humans can understand AI decisions), accountability (who is responsible when AI harms), and the concentration of power in AI-developing organizations.

## How It's Best Learned
Take one deployed system, such as a résumé-screening or loan-approval model, and trace it through four questions: what data trained it, can a rejected person learn why, who answers when it errs, and who decided it should exist. Then ask which of these concerns Rights-Based Ethics frames well, such as a right against discrimination, and which it leaves out.

## Common Misconceptions
- An AI system that never takes race or sex as an input cannot discriminate by race or sex. (Other inputs, such as postcode or gaps in work history, can stand in for protected attributes, so a model can reproduce group disparities it was never told about.)
- Publishing a model's code makes it transparent. (Code and parameters rarely tell an affected person why a particular decision went against them; explainability concerns whether the reasons for a decision can be made understandable to the people it affects.)
- When an AI system causes harm, either the machine is to blame or no one is. (Most ethicists do not treat current AI systems as agents that can bear blame. The open question is how to share responsibility among the people who build, sell, deploy and use a system when none of them intended the harm.)

## Questions

```yaml
- question: "A bank's credit model does not use race as an input, yet an audit finds it approves far fewer applicants from some largely minority neighborhoods. Which explanation best fits how algorithmic bias usually arises?"
  type: multiple-choice
  options:
    - "Someone must have programmed the model to discriminate on purpose, since nothing else could produce the gap"
    - "Inputs such as postcode can act as proxies for race, so the model can learn historical disparities without seeing race"
    - "The gap shows the applicants are less creditworthy, because a model that never sees race must be neutral"
    - "Bias of this kind appears only when the training data set is too small for the model to be accurate"
  answer: 1
  explanation: "Learned models pick up whatever patterns in past data predict the target. If past lending disadvantaged certain neighborhoods, and postcode correlates with race, the model can reproduce that disparity without any intent and without race as an input. A larger data set would not fix this, since it would contain the same historical pattern, and leaving race out of the inputs does not make the model neutral."

- question: "A hospital uses a vendor's diagnostic AI, and it misses a tumor a radiologist would likely have caught. The vendor says the hospital chose how to use the tool; the hospital says it relied on the vendor's testing. Which core issue does this case most directly raise?"
  type: multiple-choice
  options:
    - "Accountability: responsibility for the harm is spread across parties who each point to another"
    - "Concentration of power: a few firms control the most capable AI systems and the data behind them"
    - "Explainability: the system cannot show which features of the image drove its output"
    - "Bias: the system performs worse for one demographic group than for others"
  answer: 0
  explanation: "The case is built around the question of who answers for the harm. Each party has a plausible reason to deny responsibility, which is the accountability problem. Nothing in the case says the system was opaque to its users, favored some groups over others, or that the vendor dominates the market, so those issues are not what the case raises."

- question: "Publishing the source code of a complex AI model is enough to meet the demand for explainability, because anyone affected can then inspect how a decision was made."
  type: true-false
  answer: false
  explanation: "Explainability asks whether the people affected can understand the reasons for a particular decision. For a large learned model, the code and even the learned parameters rarely yield such reasons. A person refused a loan needs to know which factors counted against them and what could change the outcome, which raw code does not tell them."

- question: "Why might the concentration of AI development in a few organizations be an ethical concern even if each of their systems is accurate and unbiased?"
  type: short-answer
  answer: "Because those organizations gain the power to decide which systems are built, for what purposes and under what rules, and those decisions affect many people who have no say in them. The accuracy and fairness of each system do not answer who sets that agenda or how it can be checked."
  explanation: "This concern is about legitimacy and control, a structural issue above the performance of any single system. It links AI ethics to political questions about how power over shared institutions should be held to account."
```

## Explainer

Introduction to Applied Ethics showed how general moral theories meet particular practices. AI ethics brings that method to systems that learn patterns from data and then make or shape decisions about people: who gets a loan, which résumé reaches a recruiter, which post a user sees. Four clusters of issues organize the field.

The first is **bias and discrimination**. A model trained on past decisions learns the regularities in them, including unjust ones. Removing a protected attribute such as race from the inputs does not settle the matter, because other features, such as postcode or school attended, can carry much of the same information. A system can therefore treat groups very differently without anyone intending it. Rights-Based Ethics offers one way to frame the wrong: people have a right not to be disadvantaged on grounds such as race or sex, and that right does not lapse because the decision-maker is software.

The second is **transparency and explainability**. Many learned models are hard to interpret, even for the people who built them. This matters because a person refused a loan or flagged as a fraud risk may have no way to learn why, and so no way to contest the decision or correct an error. Some argue that people subject to important automated decisions are owed an explanation. Others reply that a useful explanation is hard to define for complex models, and that accuracy may matter more to the people affected than interpretability. How to weigh these is an open debate.

The third is **accountability**. When a human loan officer discriminates, we know whom to hold responsible. When an AI system causes harm, responsibility is spread across the people who collected the data, designed the model, chose to deploy it and relied on its outputs. Each can point to the others. Philosophers disagree about whether this creates a real gap in responsibility or a practical difficulty that law and institutional design can close.

The fourth is **concentration of power**. Building advanced AI takes large amounts of data, computing power and skilled labor, which few organizations have. Those organizations make choices that affect many people who had no part in them. This concern differs from the other three: even a system that is accurate, fair and explainable raises the question of who decided it should exist and who can check that decision.

The four issues interact. A system that cannot be explained is hard to audit for bias, and a firm that faces no accountability has little reason to fix either problem. Studying AI ethics means learning to trace one deployed system through all four questions at once.
