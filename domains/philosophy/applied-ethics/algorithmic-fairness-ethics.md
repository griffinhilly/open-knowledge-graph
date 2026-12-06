---
id: algorithmic-fairness-ethics
title: Algorithmic Fairness & Discrimination
domain: philosophy
course: applied-ethics
prerequisites:
- id: ai-ethics-foundations
  type: hard
- id: distributive-justice-applied
  type: hard
builds-toward: []
tags:
- algorithmic-bias
- fairness
- discrimination
- machine-learning
stage: advanced
status: validated
---

# Algorithmic Fairness & Discrimination

## Core Idea
Algorithmic fairness examines how machine learning systems can perpetuate or amplify discrimination based on race, gender, socioeconomic status, or other protected attributes. The field grapples with defining fairness mathematically (equal opportunity, equalized odds, statistical parity) and recognizing that different fairness criteria often conflict with one another.

## How It's Best Learned
Work this case by hand: Group A has 100 applicants with 50 qualified, Group B has 100 with 20 qualified, and a test flags 80% of qualified and 10% of unqualified applicants in each. Equalized odds holds, yet selection rates differ (45 vs 24), as does the share of flagged applicants who are qualified (89% vs 67%). Then read the COMPAS risk-score dispute, where each side used a different criterion.

## Common Misconceptions
- A fair algorithm is one that meets the correct fairness metric, and experts only need to discover which metric that is. (When groups differ in base rates and prediction is imperfect, common criteria such as calibration and equal error rates cannot all hold at once, so choosing among them requires a moral judgment about which errors matter most.)
- Dropping protected attributes such as race from the data makes a model fair. (Other features can act as proxies for the dropped attribute, and removing it can make disparities harder to measure and correct.)
- If a model is equally accurate for two groups, it treats them equally. (Equal overall accuracy can hide very different false positive and false negative rates, and those errors harm people in different ways, such as wrongful detention versus wrongful release.)

## Questions

```yaml
- question: "A hiring model selects 30% of male applicants and 30% of female applicants. Among applicants who would in fact do well in the job, it selects 80% of the men but only 60% of the women. Which fairness criterion does the model satisfy?"
  type: multiple-choice
  options:
    - "Equal opportunity, since qualified applicants of both sexes had a real chance of selection"
    - "Equalized odds, since the overall rate of selection is balanced between the two groups"
    - "Statistical parity, since men and women are selected at the same rate"
    - "Calibration, since the same share of each group is selected regardless of qualification"
  answer: 2
  explanation: "Statistical parity requires only equal selection rates, which the model meets at 30% for each group. Equal opportunity requires equal true positive rates among qualified applicants, and 80% versus 60% fails that. Equalized odds adds an equal false positive rate to that requirement, so it fails too. Calibration concerns whether a given score means the same chance of success in each group, which selection rates alone cannot show."

- question: "A risk score is imperfect, and the two groups it scores have different base rates of the outcome it predicts. What do the impossibility results in algorithmic fairness show about this situation?"
  type: multiple-choice
  options:
    - "Every common criterion can be met at once if the protected attribute is removed from the inputs"
    - "Calibration and equal error rates become compatible once the training data set is large enough"
    - "Only statistical parity is ruled out, while calibration and equal error rates can still be met together"
    - "Calibration within each group cannot hold together with equal false positive and false negative rates"
  answer: 3
  explanation: "When base rates differ and prediction is imperfect, calibration conflicts with equal error rates. Alexandra Chouldechova proved this for yes-or-no predictions: if the same share of flagged people in each group have the outcome, false positive and false negative rates cannot both be equal. Jon Kleinberg and colleagues proved a parallel result for risk scores, using average scores among people with and without the outcome. The conflict comes from the arithmetic of differing base rates, so removing the attribute or adding data does not dissolve it."

- question: "A model with the same overall accuracy for two groups can still have very different false positive rates for those groups."
  type: true-false
  answer: true
  explanation: "Overall accuracy counts all errors together. A model can make mostly false positives in one group and mostly false negatives in the other while getting the same share of cases right in each. Because a false positive and a false negative can harm people in very different ways, equal accuracy does not settle whether the burdens of error are fairly shared."

- question: "Why is choosing a fairness criterion for a pretrial risk tool a moral decision as well as a technical one?"
  type: short-answer
  answer: "Because when base rates differ the main criteria conflict, so any choice decides whose errors to reduce. Equal false positive rates give people who would not reoffend the same chance of being wrongly flagged in every group, while calibration makes a score mean the same risk in every group, and weighing these depends on values such as liberty, safety and equal treatment."
  explanation: "The impossibility results turn a measurement question into a distributive one: who bears the cost of the tool's mistakes. Mathematics can show the trade-off but cannot say which side of it to choose."
```

## Explainer

AI Ethics: Foundations introduced the worry that learned systems can reproduce discrimination. Algorithmic fairness asks what it would mean for such a system to be fair, and finds several precise answers that pull against each other.

Consider a model that makes a yes-or-no prediction, such as whether a loan will be repaid, for people in two groups. Three criteria named in the Core Idea are common. **Statistical parity** asks that each group receive positive predictions at the same rate. **Equal opportunity** asks that, among people who really have the positive outcome, each group be correctly identified at the same rate, so true positive rates match. **Equalized odds** asks for that and also for equal false positive rates. A further idea, **calibration**, asks that a score mean the same thing in each group: of the people given a 70% risk score, about 70% should have the outcome, whatever their group.

Each criterion captures a real intuition. Parity tracks equal access to a benefit. Equal error rates track the idea that the burden of mistakes should not fall more heavily on one group. Calibration tracks the idea that a score should be equally trustworthy for everyone. The trouble is that when groups differ in how often the outcome occurs, and prediction is imperfect, these criteria cannot all hold together. Alexandra Chouldechova proved this for yes-or-no predictions: if the same share of flagged people in each group have the outcome, false positive and false negative rates cannot both be equal. Jon Kleinberg and colleagues proved a parallel result for risk scores: a calibrated score cannot give equal average scores across groups both to people with the outcome and to people without it.

The dispute over COMPAS, a risk score used in some US courts, shows the stakes. Journalists at ProPublica reported that, among defendants who did not go on to reoffend, Black defendants were more likely than white defendants to have been rated higher risk. The tool's maker replied that its scores predicted reoffending equally well for both groups. Both claims could be true at once, because they measured different criteria.

Here Distributive Justice: Applied Questions becomes relevant. Choosing a criterion means choosing how the costs of error are shared: who is wrongly denied bail, credit or a job, and who is wrongly granted it. Some defend equal error rates on grounds of equal treatment. Others defend calibration as the condition for using scores honestly. Still others argue that the deeper unfairness lies in the unequal base rates themselves, which may reflect past injustice. The field has no settled answer, and learning it well means being able to say, for a given use, which errors matter most and why.
