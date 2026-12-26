---
id: mean-median-mode-with-data-sets
title: Mean, Median, and Mode with Data Sets
domain: mathematics
course: prealgebra
prerequisites:
- id: adding-integers
  type: hard
- id: dividing-integers
  type: hard
builds-toward:
- stem-and-leaf-plots
- box-and-whisker-plots
- measures-of-spread
tags:
- statistics
- mean
- median
- mode
- central-tendency
stage: abstract-reasoning
status: validated
---
# Mean, Median, and Mode

## Core Idea
Three numbers can stand for a whole list. The mean adds all the values and divides by how many there are: 2, 3, 3, 12 gives 20 ÷ 4 = 5.

The median is the middle of the sorted list, here halfway between 3 and 3, so 3. The mode is the most frequent number, here 3, and some lists have none or several. One far number pulls the mean and hardly moves the median.

## How It's Best Learned
1. Write down a list, such as 8, 3, 10, 3, 6.
2. Sort it: 3, 3, 6, 8, 10.
3. Find the mode. Which number comes most often? It is 3.
4. Find the median. Cross out one number at each end until the middle is left. It is 6.
5. With an even count, two numbers are left. Go halfway between them.
6. Find the mean: 30 ÷ 5 = 6.
7. Change the 10 into 60. The mean is now 16, and the median is still 6.

If you are stuck, picture the mean as sharing everything out evenly.

## Common Misconceptions
- “The median of 12, 3, 9 is 3.” Sort first: 3, 9, 12. The median is 9.
- “For 3, 7, 9, 12 the median is 9.” It is halfway between 7 and 9, so 8.
- “Every list has one mode.” Some have none, and some have two or more.
- “Zeros do not count in the mean.” The list 0, 4, 5 has the mean 9 ÷ 3 = 3.
- “Mean and median are always close.” The list 1, 2, 3, 4, 100 has mean 22 and median 3.

## Questions

```yaml
- question: "Nine houses in a street cost about 300,000 dollars each. One more costs 5,000,000. Why does the mean mislead here?"
  type: multiple-choice
  options:
    - "The mean is always too low."
    - "Prices cannot be averaged."
    - "One far value pulls it up."
    - "Only the mode suits prices."
  answer: 2
  explanation: "With nine normal houses and one far one, the mean is (9 × 300,000 + 5,000,000) ÷ 10 = 770,000. No house has that price. The median stays at 300,000."

- question: "Somebody says the median of 2, 5, 8, 11 is 8. What went wrong?"
  type: multiple-choice
  options:
    - "The list was not sorted first."
    - "Two numbers are in the middle."
    - "The mean was asked for here."
    - "The right middle number is 5."
  answer: 1
  explanation: "With four numbers, go halfway between 5 and 8, which is 6.5. The list was sorted already."

- question: "A list of numbers can have no mode, or more than one."
  type: true-false
  answer: true
  explanation: "The list 3, 7, 11 has no mode. The list 4, 4, 7, 7, 9 has two: 4 and 7."

- question: "The mean and the median of a list always lie close together."
  type: true-false
  answer: false
  explanation: "For 1, 2, 3, 4, 100 the mean is 22 and the median is 3. Far values pull only the mean."

- question: "In a firm most people earn 50,000 to 80,000 dollars, and one earns 5 million. Which average fits a usual worker, and why?"
  type: short-answer
  answer: "The median. One very large number pulls the mean far up, but the middle one stays among the usual pay."
  explanation: "The median looks at the place in the row, not at how far the last number lies."
```

## Explainer

Suppose you have a whole list of numbers, and somebody asks: what is typical? You can answer with one number. There are three common ways to find it.

Here is one example from start to end, with seven quiz scores: 70, 80, 90, 85, 75, 95, 5.

The mean shares everything out evenly. Add the scores to get 500. Then divide by the number of scores: 500 ÷ 7 is about 71.

The median is the middle of the sorted list. Sort the scores: 5, 70, 75, 80, 85, 90, 95. The fourth one, 80, has three on each side, so the median is 80.

Now compare. Six of the seven scores are 70 or more. The single 5 pulls the mean down. A value so far from the rest is called an outlier.

With an even count, two numbers stand in the middle. For 70, 80, 85, 90, go halfway between 80 and 85. The median is 82.5.

The third way is the mode, the value that comes most often. In 4, 4, 7, 9, 4, 11 the mode is 4. It is the only one of the three that works for words, such as favorite colors.

None of the three is always the best. The mean uses every number. It also tells you the total: mean times count. The median holds steady against far values. When you give one of them, say which one you used.

Totals let you join groups. Say 10 people have a mean of 5, and 20 people have a mean of 8. The totals are 50 and 160. Together the mean is 210 ÷ 30 = 7, not 6.5.
