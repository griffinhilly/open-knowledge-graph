---
id: box-and-whisker-plots
title: Box-and-Whisker Plots
domain: mathematics
course: prealgebra
prerequisites:
- id: mean-median-mode-with-data-sets
  type: hard
- id: stem-and-leaf-plots
  type: soft
builds-toward:
- measures-of-spread
tags:
- statistics
- box-plot
- quartiles
- data-display
stage: abstract-reasoning
status: validated
---
# Box-and-Whisker Plots

## Core Idea
A box plot shows a sorted list with five numbers: smallest, first quartile, median, third quartile, largest. On this page, the quartiles are the medians of the lower and upper half. Other books and spreadsheets may use other rules.

The box holds the middle half, and the lines called whiskers reach to the ends. Each of the four parts holds about a quarter, and a long part means spread out, not more.

## How It's Best Learned
1. Sort the list: 2, 4, 4, 7, 9, 12, 12, 15.
2. Find the median. It is halfway between 7 and 9, so it is 8.
3. Take the lower half, 2, 4, 4, 7. Its median is the first quartile, Q1 = 4.
4. Take the upper half, 9, 12, 12, 15. Its median is the third quartile, Q3 = 12.
5. Draw a number line from 0 to 16 with equal steps.
6. Draw a box from 4 to 12 and a line at 8. Draw whiskers to 2 and 15.
7. Read the box length: 12 − 4 = 8. This is the interquartile range.

With an odd count, the rule of this page puts the middle value in neither half.

If you are stuck, write four groups of two values under the line.

## Common Misconceptions
- “A long whisker means many values.” Each whisker holds about a quarter of them.
- “The line in the box is the mean.” It is the median.
- “The box length is the range.” The range goes from end to end.
- “Other quartiles in another book are wrong.” Books and calculators use different rules. Name yours.
- “You can read how many values there are.” The plot shows only shares.

## Questions

```yaml
- question: "Class A has Q1 = 65 and a whisker down to 40. Class B has Q1 = 72 and a whisker down to 60. What does the long whisker of A mean?"
  type: multiple-choice
  options:
    - "More students of A have low scores."
    - "A has more students than class B."
    - "Its lowest quarter is more spread out."
    - "The mean of A is lower than that of B."
  answer: 2
  explanation: "Each whisker holds about a quarter of its class. From 40 to 65 is a longer way than from 60 to 72. The plot shows neither the number of students nor the mean."

- question: "A list has Q1 = 50 and Q3 = 80. What does the interquartile range 30 tell you?"
  type: multiple-choice
  options:
    - "The middle half spans 30."
    - "The whole list spans 30."
    - "The mean of the list is 65."
    - "The box holds 30 values."
  answer: 0
  explanation: "80 − 50 = 30 is the length of the box. It says nothing about the ends, the mean or how many values there are."

- question: "A longer whisker means that there are more values in it."
  type: true-false
  answer: false
  explanation: "Both whiskers hold about a quarter of the values. In a longer whisker they are more spread out."

- question: "Each of the four parts of a box plot holds about a quarter of the values."
  type: true-false
  answer: true
  explanation: "That is how the quartiles are made. The lengths of the parts can still be very different."

- question: "Find the five numbers for 1, 3, 3, 5, 7, 8, 8, 10, and the interquartile range."
  type: short-answer
  answer: "1, 3, 6, 8, 10; interquartile range 5"
  explanation: "The median is halfway between 5 and 7. The halves are 1, 3, 3, 5 and 7, 8, 8, 10. Then 8 − 3 = 5."
```

## Explainer

A list of 200 numbers is hard to see at a glance. A box plot, also called a box-and-whisker plot, turns it into a picture with five numbers.

The five numbers are the smallest value, the first quartile Q1, the median, the third quartile Q3 and the largest value. The median is the middle of the sorted list. The quartiles cut off about a quarter at each end.

Here is one example from start to end. Take 3, 5, 6, 8, 10, 13, 15, 20. The list is sorted. The median is halfway between 8 and 10, so it is 9. The lower half is 3, 5, 6, 8, and its median gives Q1 = 5.5. The upper half is 10, 13, 15, 20, which gives Q3 = 14. Draw a box from 5.5 to 14 with a line at 9. Draw lines, called whiskers, out to 3 and 20.

An odd count needs a rule. In 1, 3, 5, 5, 7, 9, 11, 13, 13, 15, 20, the sixth value, 9, is the median. On this page it belongs to neither half. So Q1 = 5 and Q3 = 13. Other books keep the 9 in both halves. For this list both ways agree. For 1, 2, 3, 4, 5 they do not: Q1 is 1.5 one way and 2 the other.

Now read the plot. It has four parts, each with about a quarter of the values. A short part means those values are close together. The length of the box, Q3 − Q1, is the interquartile range. It measures the spread of the middle half. Making one far value even larger does not change it.

To compare two plots, put them on one scale. Look at the medians first, then the boxes, then the ends.

Some things are not in the plot: how many values there are, and their mean. Some programs draw far values as single dots.
