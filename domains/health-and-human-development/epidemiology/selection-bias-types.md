---
id: selection-bias-types
title: 'Selection Bias: Types and Sources in Epidemiologic Studies'
domain: health-and-human-development
course: epidemiology
prerequisites:
- id: epidemiologic-study-designs
  type: hard
builds-toward:
- stratification-and-adjustment
- sensitivity-analysis-epidemiology
tags:
- selection-bias
- internal-validity
- study-design
stage: advanced
status: validated
---

# Selection Bias: Types and Sources in Epidemiologic Studies

## Core Idea
Selection bias arises when the process selecting study participants is related to both exposure and outcome, distorting the true association. Common types include Berkson's bias (in case-control hospital studies), loss-to-follow-up bias (cohort studies), and healthy worker effect. Selection bias is a threat to internal validity and often cannot be corrected in analysis once it occurs; correction (for example, by inverse probability weighting) is possible only when the factors that drove selection were measured.

## How It's Best Learned
Fill in a 2×2 table for a source population with a known odds ratio, then apply a different selection probability to each of the four cells and recompute the odds ratio. Try selection that depends only on exposure, then only on disease, then on exposure and disease jointly. Matching each scenario to a named bias, such as Berkson's bias or loss to follow-up, makes the mechanism concrete.

## Common Misconceptions
- Any unrepresentative sample produces selection bias. (Selection that depends only on exposure, or only on disease, leaves the odds ratio unchanged and limits generalizability instead; the odds ratio is distorted when selection depends on exposure and disease jointly.)
- Selection bias is another name for confounding. (Confounding comes from a common cause of exposure and outcome, while selection bias comes from how people enter or remain in the study, often through a common effect of both.)
- A larger sample fixes selection bias. (A bigger sample drawn the same way reproduces the same distortion with more precision.)
- Lower mortality among workers shows that work protects health. (Workers are being compared with a general population that includes people too ill to work, so the difference partly reflects who is employed.)

## Questions

```yaml
- question: "A hospital-based case-control study examines smoking as a risk factor for bladder cancer. Cases are bladder cancer patients; controls are hospitalized patients with appendicitis. Appendicitis is independently more common in smokers. Compared to the true odds ratio, what is the most likely result?"
  type: multiple-choice
  options:
    - "The odds ratio will be inflated because smoking is over-represented among cases"
    - "The odds ratio will be biased toward the null because smoking is also elevated in the control group, making cases and controls appear more similar than they truly are"
    - "There will be no bias because both groups are drawn from the same hospital"
    - "The odds ratio will be inflated because hospital patients are generally sicker and more likely to smoke"
  answer: 1
  explanation: "This is Berkson's bias. Controls are drawn from hospitalized patients with appendicitis — a condition independently associated with smoking. This inflates smoking prevalence in the control group, making it artificially similar to the cases. The result is a diluted (biased toward null) odds ratio for smoking-bladder cancer. Berkson's bias flows from selecting controls from a non-representative hospital population where multiple diseases and exposures cluster together."

- question: "An occupational cohort study compares mortality in chemical plant workers to national mortality tables and finds significantly lower death rates among workers. The most accurate interpretation is:"
  type: multiple-choice
  options:
    - "Chemical plant employment is likely protective against mortality"
    - "The healthy worker effect — severely ill people disproportionately do not work, making the employed cohort healthier at baseline than the general population"
    - "Loss-to-follow-up bias has inflated apparent worker survival"
    - "The national mortality tables are calibrated for a different age distribution"
  answer: 1
  explanation: "The healthy worker effect is a form of selection bias: the reference population (all people in national tables) includes severely ill people who cannot work, while the employed cohort systematically excludes them. The comparison group is therefore healthier at baseline, producing an apparent protective effect. This means occupational hazard ratios can be systematically underestimated when national mortality tables serve as reference — a design flaw, not a real protective effect."

- question: "Selection bias can always be removed by adjusting for covariates measured among the people who ended up in the study."
  type: true-false
  answer: false
  explanation: "This is the critical distinction. Confounding can often be addressed analytically (via stratification, regression, matching) if confounders are measured, because the target population is represented in the data. Selection bias distorts the study sample itself — specific cells of the exposure-outcome table are under- or over-represented relative to the target population — and adjusting for covariates among those selected does not undo that. Correction is possible only in some settings: when selection or loss to follow-up depends on measured variables, inverse probability weighting can remove the bias. Otherwise the remedy must come at the design stage: community-based control sampling, intensive follow-up to minimize dropout."

- question: "Selection bias requires that the probability of study inclusion differs jointly across both exposure and disease status — differential inclusion based on exposure alone (without involving disease) is not sufficient to produce a biased association estimate."
  type: true-false
  answer: true
  explanation: "Precisely right. If selection depends only on exposure (say, exposed people are twice as likely to be recruited, regardless of disease status), the exposure-disease association is not distorted — the data are still internally valid, just externally generalizable to a restricted population. Selection bias occurs when the selection probabilities differ across the combined exposure-disease cells: P(selected|E=1,D=1)/P(selected|E=1,D=0) ≠ P(selected|E=0,D=1)/P(selected|E=0,D=0). This differential pattern is what distorts the observed odds ratio."

- question: "Explain why selection bias often cannot be corrected through statistical analysis after data collection, unlike many forms of confounding."
  type: short-answer
  answer: "Selection bias distorts which people are in the study — the data collected do not adequately represent all cells of the exposure-outcome table in the target population. Because people with certain exposure-outcome combinations are systematically missing or over-represented, there is no data to adjust. Confounding, by contrast, involves a third variable present in the data that can be adjusted away statistically if measured. With selection bias, the problem is in the denominator of your study — who was never there — not in a measured variable you can control for. Correction is possible only when the factors that drove selection or dropout were measured, for example by inverse probability weighting for loss to follow-up."
  explanation: "The metaphor is instructive: confounding is a problem with the data you have (a covariate you can model); selection bias is a problem with the data you don't have (people who should have been sampled but weren't, or were sampled at wrong rates). You can't regress your way out of a sample that doesn't represent the population you want to study."
```

## Explainer

Selection bias is about the gap between who you wanted to study and who you actually studied — and when that gap is systematically related to both the exposure and the outcome you're investigating. You already know from epidemiologic study designs that different designs have different sampling schemes: cohort studies enroll participants based on exposure status and follow them forward, while case-control studies sample based on outcome status. Each design has characteristic vulnerabilities to selection bias that flow directly from how participants enter the study.

The core mechanism is simple: selection bias occurs when the probability of being included in the study is not equal across all combinations of exposure and disease status. Write it this way: if P(selected | E=1, D=1) / P(selected | E=1, D=0) ≠ P(selected | E=0, D=1) / P(selected | E=0, D=0), then the observed odds ratio will not equal the true population odds ratio. The selection probabilities multiply through to distort the observed association. Larger samples do not solve it, and analysis can correct it only when the factors that drove selection were measured — the target population you want to make inferences about is not adequately represented in your sample.

**Berkson's bias** (or Berkson's fallacy) is the canonical selection bias in hospital-based case-control studies. When you recruit both cases and controls from hospitalized patients, you are sampling from people sick enough to be hospitalized — not from the general population. People with multiple conditions are disproportionately hospitalized. As a result, if your exposure (say, smoking) independently increases hospitalization risk, it will appear more commonly in both cases and controls than in the general population. If the control condition (say, appendicitis) is associated with smoking, you'll see artificially low odds ratios because smoking is inflated in the control group too. The bias flows entirely from the selection of controls from a non-representative hospital population.

**Loss-to-follow-up bias** strikes cohort studies when participants who drop out differ systematically from those who remain. If sicker participants are more likely to die or stop coming to clinic (informative censoring), and if their illness is related to the exposure, the remaining cohort is a healthier, non-representative subset. The classic example: workers in an occupational cohort who develop serious illness quit the workforce and are lost to follow-up; the remaining workers appear healthier than they truly are. This connects directly to the **healthy worker effect** — the observation that employed populations consistently show lower mortality than the general population in reference tables, not because employment is protective but because severely ill people disproportionately don't work. Comparing a worker cohort to general population mortality tables therefore creates a systematic downward bias in estimated occupational hazard ratios.

The critical clinical and methodological lesson is that selection bias **often cannot be corrected analytically** after the fact; weighting can correct it only when selection or dropout depends on measured variables. Unlike confounding, which can sometimes be addressed by statistical adjustment if the confounders are measured, selection bias distorts the study sample itself — the data you have simply do not represent the target population in the relevant cells of the exposure-outcome table. The remedy must come at the design stage: community-based (rather than hospital-based) control recruitment, intensive follow-up to minimize loss, and explicit attention to what process selects participants into and out of the study and whether that process is related to exposure and outcome simultaneously.
