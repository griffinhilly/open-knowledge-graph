---
id: mean-absolute-deviation
title: Mean Absolute Deviation
domain: mathematics
course: prealgebra
prerequisites:
  - id: mean-median-mode-with-data-sets
    type: hard
  - id: absolute-value
    type: hard
  - id: box-and-whisker-plots
    type: soft
builds-toward:
  - variance-standard-deviation
tags: [statistics, variability, spread, data-analysis, mean]
stage: abstract-reasoning
status: validated
---

# Mean Absolute Deviation

## Core Idea
Two lists can have the same mean and still look quite different, such as 9, 10, 11 and 0, 10, 20.

The mean absolute deviation, MAD for short, tells how far the values are from their mean on average. Find the mean. Then find the distance of each value from it, and the mean of those distances. A small MAD means close together, and a large one means scattered.

## How It's Best Learned
1. Write the list 5, 10, 15, 20, 25 and find its mean, 15.
2. Make a table with each value and its distance from the mean: 10, 5, 0, 5, 10.
3. Write every distance without a minus sign.
4. Add the distances. You get 30.
5. Divide by the number of values: 30 ÷ 5 = 6.
6. Do the same with 14, 15, 15, 15, 16. You get 2 ÷ 5 = 0.4.
7. Draw both lists as dots on a number line. Compare the pictures with your two results.

If you are stuck, draw the mean as a line. Then count the steps from that line to each dot.

## Common Misconceptions
- “Average the differences with their signs.” They always add up to 0.
- “A larger mean means a larger MAD.” The list 100, 100, 100 has MAD 0. The list 1, 5, 9 has about 2.7.
- “The MAD is the range.” The range uses only the two ends.
- “A distance of 0 need not be counted.” It belongs to a value, so divide by all the values.
- “A MAD of 3 keeps all values within 3 of the mean.” It is an average, so some are farther.

## Questions

```yaml
- question: "Find the mean absolute deviation of 2, 4, 6, 8."
  type: multiple-choice
  options:
    - "0"
    - "2"
    - "5"
    - "8"
  answer: 1
  explanation: "The mean is 5. The distances are 3, 1, 1, 3. Their sum is 8, and 8 ÷ 4 = 2. With signs you would get 0."

- question: "You may average the differences from the mean with their plus and minus signs to get the MAD."
  type: true-false
  answer: false
  explanation: "With signs they always cancel and give 0. Use distances, which are never negative."

- question: "Class A has the mean score 80 and MAD 2. Class B has the mean 80 and MAD 9. What is the difference?"
  type: short-answer
  answer: "Both have the same average. In A the scores are about 2 points from 80 on average, in B about 9 points. So B is much more spread out."
  explanation: "The mean tells where the middle is. The MAD tells how far the values lie from it."

- question: "What is the MAD of 7, 7, 7, 7, 7? For which lists does this happen?"
  type: short-answer
  answer: "0; only for lists in which all values are equal"
  explanation: "Each distance is 0. One different value would make the MAD larger than 0."
```

## Explainer

Two players both score 15 points a game on average. The first scores 14, 15, 16, 15, 15. The second scores 5, 25, 10, 20, 15. The mean is the same, but the games look very different.

The question is this: how far is a game from the mean on average? The answer is the mean absolute deviation, or MAD.

Here is one example from start to end, for the second player. First find the mean. The scores add up to 75, and 75 ÷ 5 = 15. Next find how far each score is from 15. The distances are 10, 10, 5, 5 and 0. Add them to get 30. Last, divide by the number of games: 30 ÷ 5 = 6. So a game is 6 points from the mean on average.

Now the first player. The distances are 1, 0, 1, 0, 0. Their sum is 2, and 2 ÷ 5 = 0.4. This player is far steadier.

Why drop the minus signs? Look at the differences with signs: −10 + 10 − 5 + 5 + 0 = 0. The mean is the balance point of the list, so this sum is always 0. A distance tells only how far, not which way.

The MAD has the same unit as the data, here points. It tells about spread, not about size. Add 100 to each score, and the mean grows by 100, but the MAD stays. Multiply every score by 3, and the MAD becomes 3 times as large.

There are other measures of spread. The range uses only the largest and the smallest value. The interquartile range, the spread of the middle half, goes with the median.

The letters MAD are also used for a measure around the median. So say which one you mean.
