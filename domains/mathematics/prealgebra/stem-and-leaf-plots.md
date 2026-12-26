---
id: stem-and-leaf-plots
title: Stem-and-Leaf Plots
domain: mathematics
course: prealgebra
prerequisites:
- id: mean-median-mode-with-data-sets
  type: soft
- id: decimal-place-value
  type: hard
builds-toward:
- box-and-whisker-plots
- histograms-and-frequency-distributions
tags:
- statistics
- data-display
- stem-and-leaf
- visualization
stage: abstract-reasoning
status: validated
---
# Stem-and-Leaf Plots

## Core Idea
A “stem-and-leaf plot” sorts numbers by splitting each one. The last digit is the “leaf,” and the digits before it are the “stem.” The numbers 23, 25, 31, 34, 34 become two rows:
2 | 3 5
3 | 1 4 4
You see the shape of the data, with heaps and gaps, and you can still read every number. A “key” says what the digits are worth, for example “2 | 3 means 23.”

## How It's Best Learned
1. Take 10 to 20 numbers. Find the smallest and the largest.
2. Write all stems from the first to the last in a column, also a stem without numbers.
3. Go through the data and put each last digit in its row. Tick off each number.
4. Write the plot again with the leaves sorted. Count: there are as many leaves as numbers.
5. Write the key, for example “3 | 4 means 34.”
6. Read it back. Find the median by counting from both ends, and the range as largest minus smallest.

If you are stuck, read one leaf aloud together with its stem.

## Common Misconceptions
- “The median is 3.” Read stem and leaf together: 2 | 3 is 23.
- “Row 3 is empty, so I leave it out.” The empty row shows the gap.
- “15 occurs three times, so I write 5 once.” Each number gets its own leaf.
- “125 has the stem 1.” Only the last digit is the leaf, so the stem is 12.
- “2 | 5 is always 25.” The key decides. It can be 2.5 or 250.
- “The leaves can stay in the order I met them.” Sort them, or you cannot count to the median.

## Questions

```yaml
- question: "A data set holds 12, 15, 21, 22, 28 and 34. What does the row for stem 2 look like in a correct stem-and-leaf plot?"
  type: multiple-choice
  options:
    - "2 | 1 2 8"
    - "2 | 8 2 1"
    - "2 | 21 22 28"
    - "2 | 1 1 2 8"
  answer: 0
  explanation: "21, 22 and 28 have the leaves 1, 2 and 8, written from small to large. The row 8 2 1 is not sorted. Whole numbers do not belong among the leaves. A second 1 would mean that 21 occurs twice."

- question: "What is the key advantage of a stem-and-leaf plot over a histogram displaying the same data?"
  type: multiple-choice
  options:
    - "It is easier to construct for data sets with hundreds of values"
    - "It still shows every single number, not only counts"
    - "It displays the mean more clearly than a histogram"
    - "It eliminates the need to sort data before analysis"
  answer: 1
  explanation: "A histogram may say that 6 values lie between 30 and 40, but not which ones. This plot shows them, for example 31, 34, 34, 38, 39 and 39. With hundreds of values, though, the rows get too long, and a histogram is easier to read. Neither plot shows the mean directly."

- question: "In a stem-and-leaf plot of two-digit numbers, reading a stem and any one of its leaves together always recovers an original data value."
  type: true-false
  answer: true
  explanation: "The leaf is the last digit, and the stem is what stands before it. So stem 3 and leaf 7 give 37. That is why you can read every number back from the plot."

- question: "A data set contains both 43 and 34. Because these values use the same two digits, they would appear in the same row of a stem-and-leaf plot."
  type: true-false
  answer: false
  explanation: "For two-digit numbers the stem is the first digit. So 43 has stem 4 and leaf 3, and 34 has stem 3 and leaf 4. They stand in different rows. The place of a digit counts, not only which digits there are."

- question: "Why does a stem-and-leaf plot need a key? Give an example of what goes wrong without one."
  type: short-answer
  answer: "Without a key nobody knows what the digits are worth. The row 1 | 5 can mean 15, 1.5 or 150. The key settles it, for example “1 | 5 means 1.5 seconds.”"
  explanation: "The plot looks the same in all three cases. So you know the shape, but not the numbers."
```

## Explainer

A list of numbers hides its shape. Sort the numbers into rows, and you can see it.

In a “stem-and-leaf plot” you split each number. The last digit is the “leaf.” What stands before it is the “stem.” So 23 has stem 2 and leaf 3. A “key” says what the digits are worth.

Worked example. These are waiting times in minutes:

23, 8, 31, 12, 25, 34, 12, 27, 52, 19, 34

The smallest is 8 and the largest is 52. So the stems run from 0 to 5. The number 8 has no tens, so its stem is 0. Put each leaf in its row and sort the rows:

0 | 8

1 | 2 2 9

2 | 3 5 7

3 | 1 4 4

4 |

5 | 2

Key: 2 | 3 means 23

Count the leaves. There are 11, one for each of the 11 numbers. If the count is wrong, go through the list again and tick off each number.

Now read the plot. The “median” is the middle number. Of 11 numbers it is the 6th, counted from the top: 25. The “range” is largest minus smallest:

52 − 8 = 44

Two numbers occur twice, 12 and 34. So there are two “modes.”

Row 4 is empty. It has no leaves, which shows a gap: no wait was in the forties. The number 52 stands apart from the rest. It is a possible “outlier.” The empty row has to be there, or you could not see the gap. You can also see where most waits lie: many are between 10 and 39 minutes.

When a data set has an even count, two numbers stand in the middle. Then the median is halfway between them.

A histogram, a chart with bars for groups of numbers, also shows the shape. This plot keeps every single number as well. With hundreds of numbers, though, the rows get too long to read.

Longer numbers and decimals work too. 125 splits into stem 12 and leaf 5. And 2.5 can be written as 2 | 5, if the key says so. Always read the key first.
