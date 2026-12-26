---
id: arithmetic-sequences
title: Arithmetic Sequences
domain: mathematics
course: algebra-1
prerequisites:
- id: variable-expressions
  type: hard
- id: slope-concept
  type: soft
- id: writing-linear-equations
  type: soft
- id: arithmetic-patterns-3rd
  type: soft
- id: function-tables
  type: soft
- id: arithmetic-patterns-sequences-3rd
  type: soft
- id: skip-counting-patterns-3rd
  type: soft
builds-toward:
- geometric-sequences
- arithmetic-sequences-and-series
- linear-functions
tags:
- sequences
- arithmetic
- common-difference
- patterns
stage: abstract-reasoning
status: validated
---
# Arithmetic Sequences

## Core Idea
In an arithmetic sequence you add the same number each time: 3, 7, 11, 15, …. That number is the common difference d, and here d = 4. It may also be negative or 0. Term n is aₙ = a₁ + (n − 1)d, because from term 1 to term n there is one step fewer than n. Drawn as points, the terms lie on a straight line with slope d.

## How It's Best Learned
1. Write 5, 8, 11, 14. Subtract neighbors: you always get 3.
2. Count the steps to term 10. There are 9, so it is 5 + 9 · 3 = 32. Write the list to check.
3. Make a formula: 5 + (n − 1) · 3 = 3n + 2. Test n = 1 and n = 2.
4. Do a falling list: 20, 15, 10. Here d = −5.
5. Go backward. Term 4 is 19 and term 7 is 31. That is 12 over 3 steps, so d = 4. Term 1 is 19 − 3 · 4 = 7.
6. Ask whether 65 is in your first list. 5 + (n − 1) · 3 = 65 gives n = 21, a whole number, so yes.
7. Mark the points (1, 5), (2, 8) and (3, 11). They lie on a line.

If you are stuck, draw an arrow from each term to the next and count the arrows.

## Common Misconceptions
- “Term 20 is a₁ + 20 · d.” There are only 19 steps.
- “20, 15, 10 is not arithmetic, because it falls.” It is, with d = −5.
- “18, 14, 10: d is 4.” Take next minus before: d is −4.
- “Term 4 is 19 and term 7 is 31, so d is 12.” That gap covers 3 steps, so d is 4.
- “50 is term 8.67.” Places are whole numbers, so 50 is not in the list 4, 10, 16, ….
- “1, 2, 4, 7 is arithmetic, because it always grows.” The gaps must be equal.

## Questions

```yaml
- question: "Somebody uses a₁ + n · d for term n. What happens?"
  type: multiple-choice
  options: ["Every term comes out twice as large.", "Every term comes out one step too far.", "Only the terms far along the list are wrong.", "It gives the sum of the terms, not one term."]
  answer: 1
  explanation: "With n = 1 you get a₁ + d, which is already term 2. In 3, 7, 11 the third term is 3 + 2 · 4 = 11, not 3 + 3 · 4 = 15."

- question: "You draw 5, 8, 11, 14, 17 as points, place across and term up. What do you see?"
  type: multiple-choice
  options: ["points on a line with slope 5", "points on a curve that bends up", "points on a line with slope 3", "points without any pattern"]
  answer: 2
  explanation: "Each step across goes 3 up, the common difference. The 5 is only the first term, so it is not the slope."

- question: "A list that falls, such as 20, 15, 10, cannot be arithmetic."
  type: true-false
  answer: false
  explanation: "The same number is added each time, here −5. A common difference may be negative."

- question: "The common difference of an arithmetic sequence is the slope of the line through its points."
  type: true-false
  answer: true
  explanation: "aₙ = d · n + (a₁ − d) looks like y = mx + b with m = d. Only whole places n count."

- question: "Row 1 of a theater has 48 seats, and each row has 3 more than the one before. Why is this arithmetic, and how many seats has row 6?"
  type: short-answer
  answer: "The same number, 3, is added each time. There are 5 steps: 48 + 5 · 3 = 63."
  explanation: "From row 1 to row 6 there are 5 steps, not 6. List them to check: 48, 51, 54, 57, 60, 63."
```

## Explainer

Think of a parking lot. You pay 5 dollars at the gate and then 3 dollars for each hour. After 1 hour you have paid 8 dollars. After 2 hours it is 11, and after 3 hours it is 14.

The list 8, 11, 14, … adds the same number, 3, each time. A list like this is an arithmetic sequence. The number you add is the common difference, called d. Here d = 3.

Each number in the list is a term. To reach a term, you start at the first one and take steps. The first term needs no step. The second term needs one step, and the third needs two. So term n needs n − 1 steps.

Here is a full example. The list is 8, 11, 14, …. What have you paid after 10 hours?

The first term is 8, and d = 3.
To get from term 1 to term 10, you take 9 steps.
8 + 9 · 3 = 8 + 27 = 35.
You have paid 35 dollars.

You can check this in another way. You pay 5 at the gate and 10 · 3 for the hours. That is 5 + 30 = 35, the same amount.

You can also write one formula for any term:
8 + (n − 1) · 3 = 3n + 5.
The 3 works like the slope of a line.

You can go backward too. Say term 4 is 19 and term 7 is 31. The terms differ by 12, and there are 3 steps between them. So d = 4. Term 1 lies 3 steps before term 4, so it is 19 − 12 = 7.

Is 50 in the list 4, 10, 16, …? Here d = 6. Term 8 is 4 + 7 · 6 = 46, and term 9 is 52. No term lies between them, so 50 is not in the list.

The difference d may also be negative. Then the list falls, as in 20, 15, 10. You still add the same number each time.
