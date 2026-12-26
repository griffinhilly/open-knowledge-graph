---
id: scatterplots-and-correlation
title: Scatterplots and Correlation
domain: mathematics
course: probability-and-statistics
prerequisites:
- id: coordinate-plane-all-four-quadrants
  type: hard
builds-toward:
- correlation-coefficient
- linear-regression-basics
tags:
- scatterplot
- bivariate-data
- association
stage: formal-systems
status: validated
---

# Scatterplots and Correlation

## Core Idea
A scatterplot displays paired observations (x, y) as points on a coordinate plane. Scatterplots reveal the nature of association between two variables: linear or nonlinear, positive or negative, strong or weak, with or without outliers. The correlation coefficient r, a number from −1 to 1, says how closely the points follow a straight line, and nothing else. So draw the plot first. Neither the plot nor r tells you why the two quantities move together.

## How It's Best Learned
1. Draw the points (1, 2), (2, 3), (3, 5), (4, 4), (5, 6). Describe direction, form and strength. The correlation coefficient r is 0.9.
2. Change the last point to (5, 0). Now r falls to about −0.2: one point decides.
3. Draw y = x² for x from −2 to 2. The pattern is perfect, and r is 0.
4. Train your eye with a free simulator, such as “Guess the Correlation”: guess, then look.
5. For each link that you meet, ask: could it run the other way? Could something else move both? Is it only chance?

If you are stuck between “strong” and “weak”, ask how wide the narrowest pencil-shaped band is that holds the points.

## Common Misconceptions
- “r = 0 means no link.” It means no straight-line trend. Points on a U can have r = 0.
- “A steeper line has a larger r.” r is 1 for every rising line on which all points lie, steep or flat.
- “r = −0.9 is weak.” Strength goes by the distance from 0.
- “They move together, so one causes the other.” The cause may run the other way, both may have a common cause, the choice of cases may make the link, or it may be chance.
- “Without an experiment you can say nothing.” The link still helps to predict, and many kinds of evidence together can show a cause.

## Explainer

A **scatterplot** shows two quantities for the same cases. Each case is one point: its x-coordinate is the value of one quantity, its y-coordinate the value of the other. Draw it before you calculate anything.

Three features describe the pattern in a scatterplot. **Direction**: a positive association means that as x increases, y tends to increase (points slope upward from left to right); a negative association means y tends to decrease as x increases (points slope downward). **Form**: the pattern may be approximately linear (following a straight line), curved (quadratic, exponential, logarithmic), or have no discernible form. **Strength**: strong associations show points clustered tightly around the underlying pattern; weak associations show a loose, dispersed cloud. A strong positive linear association looks like a narrow band of points ascending from left to right; a weak association looks like a diffuse oval.

The **correlation coefficient** r quantifies only the linear component of the association. It ranges from −1 (perfect negative linear) to +1 (perfect positive linear), with 0 indicating no linear relationship. But r = 0 does not mean "no relationship" — it means "no linear relationship." A curve in the shape of an even U has r = 0, because its falling half and its rising half cancel. If you see only one half of the U, r is far from 0. In 1973 the statistician Francis Anscombe published four small data sets with the same means, nearly the same spreads and the same r, 0.816. Drawn, they are a loose straight cloud, a curve, a line with one stray point, and a stack of points with one far away.

**A worked example.** Take (1, 2), (2, 3), (3, 5), (4, 4), (5, 6). Step 1: direction: from left to right the points rise, so r is positive. Step 2: form: no bend, roughly straight. Step 3: strength: only (3, 5) and (4, 4) break the order, so r should be high. Calculated, it is 0.9. Step 4: far points: none. Now replace the last point by (5, 0). The other four still rise on the whole, but r drops to about −0.2. One point out of five has changed the sign.

A strong association in a scatterplot does **not** establish causation. The usual textbook example: more ice cream is sold in the months in which more people drown. Hot weather stands behind both; it is called a **confounding variable**. A link can also run the other way round, come from the choice of cases, or be chance.

**What it takes to show a cause.** The clearest way is an experiment in which chance decides who gets what. Where that is impossible, many kinds of evidence have to agree. That smoking causes lung cancer was shown without making anyone smoke. Studies followed people over many years. The risk rose with the amount smoked and fell after stopping. So a correlation is no proof of a cause, but it can be a good reason to look for one.

## Questions

```yaml
- question: "A plot of room temperature (x) and time needed for a puzzle (y) looks like a U. People are slow when it is cold, fast at medium warmth and slow when it is hot. r is about 0. What follows?"
  type: multiple-choice
  options:
    - "Temperature and time are not linked"
    - "The link is strong but curved, so r misses it"
    - "The times were measured wrongly"
    - "The time falls steadily with the temperature"
  answer: 1
  explanation: "r measures only the straight-line part. Here the falling half and the rising half cancel. The plot shows a clear pattern all the same. A steady fall would give a negative r."

- question: "Which of the following can a scatterplot reliably tell you about two variables?"
  type: multiple-choice
  options:
    - "Whether one variable causes changes in the other"
    - "The direction, form, and strength of the association between the variables"
    - "The true population relationship, as opposed to the sample relationship"
    - "Whether the observed association would hold in a different context or population"
  answer: 1
  explanation: "Scatterplots reveal the nature of the observed association: whether it's positive or negative (direction), whether it's linear or curved (form), and whether points cluster tightly or loosely around the pattern (strength). They also reveal outliers. What scatterplots cannot establish is causation — an association between two variables might be driven by a third variable, or be coincidental. Causation requires experimental or quasi-experimental methods, not just observing covariation."

- question: "A strong positive association in a scatterplot means that an increase in x causes an increase in y."
  type: true-false
  answer: false
  explanation: "The plot shows that the two move together, not why. Something else may move both, as hot weather does with ice cream sales and swimming accidents in the textbook example. The cause may run from y to x. Or the choice of cases may create the pattern."

- question: "A scatterplot can reveal a strong relationship between two variables even when the linear correlation coefficient r is close to zero."
  type: true-false
  answer: true
  explanation: "Yes — r only measures linear association. If the true relationship is curved (quadratic, sinusoidal, etc.), r can be near zero while the scatterplot clearly shows a systematic, strong pattern. This is precisely why examining a scatterplot is the first step in bivariate analysis: it shows the full picture, while r summarizes only the linear component. Relying solely on r without looking at the plot can lead to badly mistaken conclusions about the data."

- question: "Explain why examining a scatterplot before computing a correlation coefficient is important, not just a formality."
  type: short-answer
  answer: "The correlation coefficient r summarizes only the strength and direction of linear association. A scatterplot reveals whether the relationship is actually linear, whether there are outliers that might distort r, and whether a nonlinear pattern exists that r would miss entirely. Without the scatterplot, you might compute r ≈ 0 and conclude 'no association' when there's a strong curved relationship, or r ≈ 0.8 driven entirely by a single outlier in an otherwise flat cloud. The scatterplot is the raw visual evidence; r is a summary statistic that makes sense only after confirming the relationship is approximately linear."
  explanation: "The principle is: visualize before you summarize. Summary statistics compress information and can mislead — Anscombe's Quartet shows four datasets with nearly identical means, variances, and correlation coefficients that look completely different when plotted. Scatterplots protect against this by showing the actual shape, outliers, and form of the relationship that r cannot distinguish."
```
