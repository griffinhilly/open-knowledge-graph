---
id: histograms-and-frequency-distributions
title: Histograms and Frequency Distributions
domain: mathematics
course: probability-and-statistics
prerequisites:
- id: mean-median-mode
  type: soft
- id: stem-and-leaf-plots
  type: soft
builds-toward:
- normal-distribution
- sampling-distributions
tags:
- histogram
- frequency
- distribution-shape
- visualization
stage: formal-systems
status: validated
---

# Histograms and Frequency Distributions

## Core Idea
A histogram displays the distribution of numerical data by dividing the range into bins and showing frequency (or density) on the y-axis. Histograms reveal the shape of a distribution: whether it is symmetric, skewed, unimodal, or multimodal. The bars can show counts, shares of the total (relative frequencies) or densities (share divided by the width of the bin). When the bins differ in width, use densities: then the area of a bar, not its height, shows the share. A histogram keeps how many values lie in each bin, but not the values themselves.

## How It's Best Learned
Take these 16 values: 11, 12, 13, 18, 19, 21, 22, 28, 29, 31, 32, 38, 39, 41, 42, 48. A value on a border goes into the bin that begins there.

Draw a histogram with bins of width 10 from 10 on. You should get the counts 5, 4, 4, 3. Then draw one with bins that begin at 5: the counts are 3, 4, 4, 4, 1.

Write down what both pictures have in common. Only that is a fact about the data.

Now join the last two bins of the first picture into one bin of width 20. Which height must the new bar have so that its area is right? It is the mean of the two old densities, where density means share divided by width.

If you are stuck, check that the counts add up to the number of values.

## Common Misconceptions
- “A gap is only a matter of drawing.” An empty bin means that no value lies there.
- “The higher bar always holds more values.” Only when the bins are equally wide. Otherwise compare areas.
- “The choice of bins makes no difference.” Width and start can make bumps appear and vanish.
- “A peak on the left means skewed to the left.” The name goes by the long tail, so such a shape with its tail to the right is skewed to the right.
- “You can read the values from a histogram.” You read only how many lie in each bin. Mean and median can be estimated.
- “A histogram is a bar chart.” A bar chart shows named groups, whose order is free. A histogram stands on a number line.

## Questions

```yaml
- question: "A density histogram has two adjacent bins. Bin A has width 5 and height 0.04. Bin B has width 10 and height 0.04. Which bin contains more data?"
  type: multiple-choice
  options:
    - "Bin A, because it has the same height but is narrower, indicating more concentrated data"
    - "Both bins contain the same proportion of data because they have the same height"
    - "Bin B, because its area (10 × 0.04 = 0.40) is twice Bin A's area (5 × 0.04 = 0.20)"
    - "Cannot be determined without knowing the total sample size"
  answer: 2
  explanation: "In a density histogram, the AREA of each bar (width × height) represents the proportion of data in that bin — not the height alone. Bin A: area = 5 × 0.04 = 0.20 (20% of data). Bin B: area = 10 × 0.04 = 0.40 (40% of data). Bin B contains twice as much data despite having the same height. This is the critical insight: equal heights do NOT mean equal frequencies when bin widths differ. Density = frequency / bin width, so height is a rate, not a count."

- question: "Incomes in a city: most people earn between $20,000 and $80,000, a few earn millions. Which statement is most likely right?"
  type: multiple-choice
  options:
    - "The mean and the median are about equal"
    - "The median is well above the mean"
    - "The mean is well above the median"
    - "The histogram is skewed to the left"
  answer: 2
  explanation: "A few very large values raise the mean a great deal but hardly move the median, which depends only on the order. The tail lies on the right, so the shape is skewed to the right. For a long tail this is the usual case, not a law: in sets with few different whole numbers it can be otherwise. So work out both."

- question: "Changing the bin width of a histogram built from the same data can make the distribution appear symmetric or skewed."
  type: true-false
  answer: true
  explanation: "Bin width is a major determinant of apparent distribution shape. Too few wide bins compress variation and can mask skewness. Too many narrow bins create jagged noise that obscures the underlying shape. With intermediate bins, the same dataset can appear roughly symmetric or noticeably skewed depending on where bin boundaries fall. This is why analysts try multiple bin widths before drawing conclusions about shape. The choice of bin width is a modeling decision, not an objective fact about the data."

- question: "In a density histogram with bins of width 10, a bar of height 0.03 stands for 3 percent of the data."
  type: true-false
  answer: false
  explanation: "Share = height · width = 0.03 · 10 = 0.30, so 30 percent. The height is the share per unit of the axis. The two numbers agree only for bins of width 1."

- question: "Why does a gap in a histogram have a specific and meaningful interpretation, unlike gaps in a bar chart for categorical data?"
  type: short-answer
  answer: "A histogram represents a continuous numerical variable divided into adjacent bins covering a contiguous range. Because the bins are adjacent and cover every value in the range without overlap, a gap — a bin with zero height — means no observations fell in that interval. It is not a display artifact or a missing category; it is a real absence of data in that range. In a bar chart for categorical data, categories are unordered and bars are separated by convention, so gaps carry no information about the data. In a histogram, the spatial position of each bar on the number line is meaningful."
  explanation: "This is why histograms have touching bars (no spaces between them) while categorical bar charts typically have spaces. The touching-bar convention signals that the x-axis is continuous and that any visible gap genuinely represents a data-free interval."
```

## Explainer

You already know how to compute the mean, median, and mode of a dataset — single-number summaries of a distribution. A histogram reveals something those summaries cannot: the **shape** of the distribution. Where are values concentrated? Are they spread evenly or clumped? Does the data have one peak or two? A histogram makes these patterns visible at a glance.

To build a histogram, you divide the range of data into intervals called **bins**, usually equally wide, and count how many observations fall in each bin. You then draw a bar for each bin, with height proportional to the count (or frequency). The result is a picture that shows where data is dense and where it's sparse. Notice that, unlike a bar chart for categorical data, the bars in a histogram are adjacent — no gaps — because the bins cover a continuous range. A gap in a histogram genuinely means no observations in that range.

**Bin width** is a critical design choice. Too few bins and the histogram is a featureless blob that hides structure; too many bins and it becomes jagged noise where every bin has 0 or 1 observation. The right bin width shows meaningful patterns without overfitting noise. As a rule of thumb, begin with about √n bins for n values, then try some more and some fewer. Different widths, and even different starting points, can make the same data look symmetric or skewed. Books also differ on values that sit exactly on a border. Here such a value goes into the bin that begins there.

**A worked example.** Twenty rides took: 4 under 10 minutes, 10 from 10 to under 20, and 6 from 20 to under 50. Step 1: shares: 0.2, 0.5, 0.3. Step 2: the last bin is three times as wide, so draw densities. Divide each share by its width: 0.2/10 = 0.02, 0.5/10 = 0.05, 0.3/30 = 0.01. Step 3: check the areas: 0.2 + 0.5 + 0.3 = 1. Step 4: read it. The last group is larger than the first, 0.3 against 0.2, but its bar is only half as high, because its values are spread over 30 minutes. Step 5: what you cannot read: the longest ride. It took at least 20 and under 50 minutes.

Reading histogram **shapes** connects to the distributions you'll encounter in statistical inference. In a **symmetric** histogram with one peak, mean and median lie close together. If it also has the shape of a bell, a normal distribution may fit; other distributions have a similar shape. A **right-skewed** histogram has a long tail to the right. A few large values usually pull the mean above the median. This is a rule of thumb: with few different whole numbers it can fail, so work out both. A **left-skewed** histogram has its long tail on the left. A **bimodal** histogram has two peaks. Two groups may be mixed in the data, but in a small set two peaks can also be chance. Finally, **density histograms** rescale the y-axis so that bar areas (not heights) sum to 1, making them directly comparable to probability density functions — a key bridge between exploratory data analysis and the theoretical distributions you'll encounter in inference.
