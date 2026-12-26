---
id: matrices-intro
title: Matrices Introduction
domain: mathematics
course: algebra-2
prerequisites:
- id: systems-of-three-variables
  type: soft
- id: systems-elimination
  type: hard
builds-toward:
- matrix-operations
tags:
- matrices
- introduction
- dimensions
- augmented-matrix
stage: abstract-reasoning
status: validated
---
# Matrices Introduction

## Core Idea
A matrix is a block of numbers in rows and columns. Rows go across, and columns go down. Its size is told as rows × columns, so a 2 × 3 matrix has 2 rows and 3 columns.

A matrix can hold a system of equations, several equations that must all be true at once. Each equation gets one row. Each letter gets one column, and the last column holds the right sides. Then you solve the system by working with rows of numbers, without writing the letters.

## How It's Best Learned
1. Write a small table, such as the fruit sold on three days. Name its size and one place, row first.
2. Write 2x + y = 7 and x + y = 4 as two rows: 2, 1, 7 and 1, 1, 4.
3. A letter alone counts as 1, and a missing letter as 0.
4. Take row 2 away from row 1. You get 1, 0, 3, so x = 3. Then y = 1.
5. Put both numbers into the equations you started with.
6. Learn the allowed steps. You may swap rows. You may multiply a row by a number other than 0. You may add a multiple of one row to another.

If you are stuck, write the row as an equation again.

## Common Misconceptions
- “A 2 × 3 matrix has 2 columns.” The rows come first, so it has 2 rows and 3 columns.
- “If a letter is missing, I leave its place out.” Write 0, or the columns no longer fit.
- “x has no number, so I write 0.” The letter x alone is 1 times x.
- “Swapping two rows changes the solution.” It is the same two equations in another order.
- “I need not change the last column.” A step goes through the whole row.

## Questions

```yaml
- question: "A matrix has the size 3 × 5. What does it look like?"
  type: multiple-choice
  options:
    - "5 rows and 3 columns"
    - "3 rows and 5 columns"
    - "3 rows and 3 columns"
    - "15 rows and 1 column"
  answer: 1
  explanation: "The rows are named first, then the columns. It does hold 15 numbers, but in 3 rows of 5."

- question: "If you multiply a whole row of a system’s matrix by 2, the solution changes."
  type: true-false
  answer: false
  explanation: "Both sides of the equation are doubled. The equations x = 3 and 2x = 6 have the same solution."

- question: "Write the system 3x + y = 10 and x = 2 as a matrix. What does each column stand for?"
  type: short-answer
  answer: "The rows are 3, 1, 10 and 1, 0, 2. The first column holds the numbers in front of x. The second holds those in front of y, and the last the right sides."
  explanation: "In x = 2 the letter y is missing, so its number is 0. Check: x = 2 gives 6 + y = 10, so y = 4."
```

## Explainer

A shop writes down how many apples and pears it sold on three days. Each day is a row, and each fruit is a column.

Such a block of numbers is a **matrix**. For more than one, say matrices. This one has the size 3 × 2: 3 rows and 2 columns. The row is always named first, also when you name one place.

On this page, matrices help with equations. Take 2x + 3y = 7 and x − y = 1. They become these rows, with a line before the last column:

[ 2  3 | 7 ]
[ 1  −1 | 1 ]

This is called an **augmented matrix**, which means a matrix with the right sides added.

Each column must keep the same letter. A letter alone counts as 1. A missing letter counts as 0.

Three steps keep the solution. You may swap rows. You may multiply a row by a number other than 0. You may add a multiple of one row to another.

**One example from start to end.** The rows are 1, 3, 10 and 2, 1, 5.

Take 2 times row 1 away from row 2. The new row 2 is 0, −5, −15.

Read it as an equation: −5y = −15, so y = 3.

Now row 1 says x + 9 = 10, so x = 1.

Check in both equations: 1 + 3 · 3 = 10 and 2 · 1 + 3 = 5. Both are true.

Why not keep the letters? You could. With only two letters the gain is small. With many letters, rows of numbers are much shorter to write. A computer can work with them too.

Before you start, check the order. Bring all letters to the left, x first, then y. Put the plain numbers on the right. Then copy the numbers, one equation to a row.
