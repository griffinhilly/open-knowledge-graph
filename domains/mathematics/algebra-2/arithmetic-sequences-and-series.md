---
id: arithmetic-sequences-and-series
title: Arithmetic Sequences and Series
domain: mathematics
course: algebra-2
prerequisites:
- id: equations-variables-both-sides
  type: soft
- id: arithmetic-sequences
  type: hard
builds-toward:
  - geometric-sequences-and-series
  - sigma-notation
tags: [sequences, series, arithmetic, common-difference]
stage: abstract-reasoning
status: validated
---

# Arithmetic Sequences and Series

## Core Idea
Add the same number each time, as in 3, 5, 7, 9, and you get an arithmetic sequence. The number you add is called the common difference, d. Term number n is aₙ = a₁ + (n − 1) · d, where a₁ is the first term. The first term needs no step, so there are n − 1 steps.

The sum of the terms is called a series. Pair the first term with the last, the second with the second to last. Every pair has the same sum. So the first n terms add up to Sₙ = n · (a₁ + aₙ) / 2.

## How It's Best Learned
1. Write 3, 5, 7, 9, 11, 13 and mark the steps. Each one is “+ 2.”
2. Count the steps. To reach term 6 there are 5 of them: 3 + 5 · 2 = 13.
3. Write the same list backward underneath. Add column by column. You always get 16.
4. Six columns of 16 are 96. You used the list twice, so the sum is 48. Check it by adding.
5. Do the same with the numbers 1 to 20. The sum is 210. Then try a story, such as seats in rows or logs in layers.
6. Before every task, ask: do I need one term or a sum?

If you are stuck, work it out for only 4 terms and count.

## Common Misconceptions
- “Term 8 of 5, 8, 11, … is 5 + 8 · 3.” From term 1 to term 8 there are 7 steps: 5 + 7 · 3 = 26.
- “Last minus first, divided by d, gives the number of terms.” It gives the number of steps. Add 1.
- “The sum is n · (first + last).” That counts every term twice. Halve it.
- “Every list with a pattern is arithmetic.” The list 2, 6, 18 multiplies. The list 1, 4, 9 has steps that grow.
- “A sequence cannot go down.” The difference d may be negative, as in 30, 27, 24.

## Questions

```yaml
- question: "The first term is 5 and the common difference is 3. What is the 8th term?"
  type: multiple-choice
  options:
    - "24"
    - "26"
    - "29"
    - "21"
  answer: 1
  explanation: "From term 1 to term 8 there are 7 steps: 5 + 7 · 3 = 26. The number 29 adds the step 8 times. The number 24 is 8 · 3 and leaves out the start. The number 21 is only what is added."

- question: "A sequence starts at 2, with common difference 4. What is the sum of the first 10 terms?"
  type: multiple-choice
  options:
    - "400"
    - "38"
    - "200"
    - "210"
  answer: 2
  explanation: "Term 10 is 2 + 9 · 4 = 38, so the sum is 10 · (2 + 38) / 2 = 200. The number 38 is one term. The number 400 was not halved. The number 210 takes 10 · 4 = 40 as the last term."

- question: "A list with a regular pattern may still not be arithmetic."
  type: true-false
  answer: true
  explanation: "The list 2, 6, 18, 54 is regular, but it multiplies by 3. Arithmetic means that the difference is always the same."

- question: "To get from the first term to the 12th term, you add the common difference 12 times."
  type: true-false
  answer: false
  explanation: "The first term is there already, so there are 11 steps. That is why the rule has n − 1."

- question: "Why can you add 1 + 2 + 3 + … + 100 by making pairs? What is the sum?"
  type: short-answer
  answer: "1 + 100, 2 + 99, 3 + 98 and so on all make 101. There are 50 pairs, so the sum is 50 · 101 = 5,050."
  explanation: "Going in from the front adds 1. Going in from the back takes 1 away. So the sum of a pair never changes."
```

## Explainer

Picture cans stacked in rows. The top row has 3 cans, and each row below has 2 more. The rows hold 3, 5, 7, 9, and so on.

This list is an **arithmetic sequence**: the same number is added each time. That number is called the **common difference**, d. Here d = 2. Each number in the list is called a **term**.

How many cans are in row 10? From row 1 to row 10 there are only 9 steps. So row 10 has 3 + 9 · 2 = 21 cans.

The same idea works for any such list:

aₙ = a₁ + (n − 1) · d

Here a₁ means the first term, and aₙ means term number n.

Now a new question: how many cans are in all 10 rows together? Write the row sizes forward, and under them backward. Then add each column: 3 + 21, then 5 + 19, then 7 + 17. You always get 24.

There are 10 columns of 24, which makes 240. But you wrote every row twice, so there are 120 cans.

As a rule:

Sₙ = n · (a₁ + aₙ) / 2

Sₙ means the sum of the first n terms. Such a sum of terms is called a **series**.

**One example from start to end.** A list begins 14, 11, 8. What do its first 8 terms add up to?

Each step takes 3 away, so d = −3. Term 8 is 14 + 7 · (−3) = −7. The sum is 8 · (14 + (−7)) / 2 = 28.

Check by adding them one by one: 14 + 11 + 8 + 5 + 2 − 1 − 4 − 7 = 28.

Before you start a task, ask yourself: does it want one term, or the sum?

A story says that Carl Friedrich Gauss found these pairs as a schoolboy. It is not certain that it happened just that way.
