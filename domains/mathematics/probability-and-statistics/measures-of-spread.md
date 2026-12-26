---
id: measures-of-spread
title: Measures of Spread
domain: mathematics
course: probability-and-statistics
prerequisites:
- id: mean-median-mode
  type: hard
- id: mean-median-mode-with-data-sets
  type: hard
- id: box-and-whisker-plots
  type: soft
builds-toward:
- five-number-summary
- boxplots-and-five-number-summary
tags:
- spread
- variability
- range
- iqr
- variance
- std-dev
stage: formal-systems
status: validated
---

# Measures of Spread

## Core Idea
Measures of spread quantify variability in data. Range = max - min (sensitive to outliers). Interquartile range (IQR) = Q3 - Q1 (robust to outliers). Variance = average squared distance from the mean, and standard deviation = √variance, back in the unit of the data. For a whole population the sum of squares is divided by n (signs σ², σ). For a sample that stands for a larger group it is usually divided by n − 1 (signs s², s). Quartiles are found by different rules in different books, so the IQR of a small set may differ a little.

## How It's Best Learned
1. Take 2, 4, 4, 5, 7, 8. The range is 6. With each quartile taken as the median of one half, the quartiles are 4 and 7, so the IQR is 3. The mean is 5.
2. Make a table: value, distance from 5, squared distance. The sum of the squares is 24. If these six values are the whole population, divide by n: σ = √(24/6) = 2. If they are a sample, divide by n − 1: s = √(24/5), about 2.19.
3. Change the 8 to 80 and do it all again. Range and standard deviation jump, but the IQR stays 3.
4. Go back to the first set. Add 10 to every value: no measure of spread changes. Double every value: which measures double, and which becomes four times as large?

If you are stuck, add the distances with their signs. They must give 0; if not, the mean is wrong.

## Common Misconceptions
- “The standard deviation is the average distance from the mean.” That is the mean absolute deviation. The standard deviation is the root of the mean square and is never smaller. For 0, 0, 0, 0, 10, dividing by n, the two are 3.2 and 4.
- “Variance and standard deviation are the same.” The variance is in squared units. The standard deviation is its root.
- “The IQR covers all the data.” It covers only the middle half.
- “Always divide by n”, or “always by n − 1”. For a whole population divide by n. For a sample that stands for more, divide by n − 1.
- “More values mean more spread.” Writing every value twice leaves σ as it is.

## Questions

```yaml
- question: "A dataset of exam scores has a mean of 75 but includes one outlier score of 15. Which measure of spread best represents the variability experienced by most students?"
  type: multiple-choice
  options: ["Range", "Variance", "Interquartile range (IQR)", "None — all measures are equally affected"]
  answer: 2
  explanation: "IQR measures the spread of the middle 50% of data (Q3 - Q1), making it resistant to outliers. Range = max - min, so the single score of 15 would dominate it entirely. Variance and standard deviation are also pulled by extreme values because they use squared deviations from the mean."

- question: "The standard deviation of a dataset is always smaller than its variance."
  type: true-false
  answer: false
  explanation: "Standard deviation = √variance. When variance is less than 1, its square root is larger — for example, a variance of 0.25 gives a standard deviation of 0.5. Whether std dev is larger or smaller than variance depends entirely on the scale of the data, not a fixed rule."

- question: "Why is the standard deviation usually reported in place of the variance, and why is it not “the average distance from the mean”?"
  type: short-answer
  answer: "The variance is in squared units, such as square points. Its root is in the unit of the data. It is not the average distance, because the distances are squared before the mean is taken; far values get more weight."
  explanation: "For 0, 0, 0, 0, 10 the mean is 2. The average distance is (2 + 2 + 2 + 2 + 8)/5 = 3.2, but σ = √(80/5) = 4. The standard deviation is never smaller than the average distance."

- question: "A sample is 1, 3, 8. What is the sample standard deviation s, dividing by n − 1?"
  type: multiple-choice
  options:
    - "13"
    - "About 2.9"
    - "About 3.6"
    - "7"
  answer: 2
  explanation: "The mean is 4, the squares are 9, 1 and 16, together 26. 26/2 = 13 is the variance s², and √13 is about 3.6. Dividing by 3 gives about 2.9, the value for a whole population. 7 is the range."

- question: "Every worker in a firm gets a raise of 10 percent and then $500 on top. What happens to the standard deviation of the pay?"
  type: multiple-choice
  options:
    - "It grows by 10 percent and $500"
    - "It grows by 10 percent"
    - "It stays the same"
    - "It grows by 21 percent"
  answer: 1
  explanation: "Multiplying all values by 1.1 multiplies all distances from the mean by 1.1. The $500 moves everybody alike and changes no distance. 21 percent is the growth of the variance, because 1.1 · 1.1 = 1.21."
```

## Explainer

You already know how to find the center of a dataset — the mean, median, and mode each describe a typical value. But two datasets can have the same mean and look completely different. Imagine one class where every student scores between 70 and 80, and another where scores range from 10 to 100. Both might have a mean of 75. Measures of spread exist to capture this difference.

The simplest measure is the **range**: maximum minus minimum. It is easy to compute but fragile — one extreme outlier can make a dataset look far more variable than it really is. A single student who scores 0 on an exam inflates the range for the whole class, even if everyone else clustered tightly.

The **interquartile range (IQR)** solves this by ignoring the extremes. It measures the span of the middle 50% of data: Q3 (the 75th percentile) minus Q1 (the 25th percentile). IQR is robust to outliers because those extreme values lie outside the range it measures. This is why box plots use IQR as their primary spread statistic — it describes where the middle half of the data lies.

**Variance** takes a different approach: compute each value's distance from the mean, square those distances, and average them. Without squares the distances above and below the mean would cancel to 0. Squaring also gives far values more weight. The variance is in squared units, so one takes the root: the **standard deviation**, in the unit of the data.

**A worked example.** Five parcels weigh 2, 4, 4, 6 and 9 pounds. Step 1: the mean is 25/5 = 5. Step 2: the distances are −3, −1, −1, 1, 4; they add up to 0, as they must. Step 3: the squares are 9, 1, 1, 1, 16, together 28. Step 4: if these five parcels are all you ask about, divide by 5: the variance is 5.6 and σ = √5.6, about 2.37 pounds. If they are a sample from a truckload, divide by 4: 7, and s = √7, about 2.65 pounds. Why n − 1? A sample lies closer to its own mean than to the unknown mean of the truckload. So dividing by n would make the variance too small on average.

Do not read 2.37 as “the average distance from the mean”. That would be (3 + 1 + 1 + 1 + 4)/5 = 2.

The key judgment call is which measure to use. If your data has outliers or is skewed, IQR is more informative than standard deviation. If your data is roughly symmetric and outlier-free, standard deviation is preferred because it uses all the data and connects cleanly to probability theory. The range is a quick first look.

**What no measure of spread shows** is the shape. The sets 0, 10, 10, 20 and 3, 3, 17, 17 have the same mean and nearly the same standard deviation. But one has two values in the middle, and the other has none there. So draw the data as well.
