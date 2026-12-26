---
id: matrix-operations
title: Matrix Operations
domain: mathematics
course: algebra-2
prerequisites:
  - id: matrices-intro
    type: hard
builds-toward:
  - matrix-inverses
  - eigenvalues-and-eigenvectors
tags: [matrices, addition, multiplication, scalar, determinant]
stage: abstract-reasoning
status: validated
---

# Matrix Operations

## Core Idea
You add or subtract two matrices of the same size place by place. A matrix is a block of numbers, and each number in it is an entry. A number in front multiplies every entry.

To multiply two matrices, AB, take a row of A and a column of B. Multiply them pair by pair and add. That works only if a row of A is as long as a column of B. The order matters: AB and BA are in general different.

## How It's Best Learned
1. Add two 2 × 2 matrices, place by place. Then multiply one of them by 3.
2. Take one row and one column. The row 1, 2 and the column 3, 4 give 1 · 3 + 2 · 4 = 11.
3. Write the sizes side by side, such as 2 × 3 and 3 × 4. The inner numbers must match. The outer ones are the size of the product.
4. Let A have the rows 1, 2 and 3, 4. Let B have the rows 5, 6 and 7, 8. Work out A · B. Its rows are 19, 22 and 43, 50.
5. Now work out B · A. Its rows are 23, 34 and 31, 46, so it is different.
6. Multiply A by the matrix with rows 1, 0 and 0, 1. Nothing changes.

If you are stuck, put one finger on the row and one on the column, and move both.

## Common Misconceptions
- “Multiply number by number in the same place.” A whole row meets a whole column.
- “AB = BA.” Take rows 1, 2 and 3, 4 for A, and rows 5, 6 and 7, 8 for B. The first entry is 19 one way and 23 the other.
- “2 × 3 times 2 × 3 is 2 × 3.” The 3 and the 2 do not match, so there is no product.
- “A matrix full of 1s changes nothing.” The 1s stand only from top left to bottom right. All other entries are 0.
- “Sizes 2 × 3 and 3 × 2 can be added.” Each place needs a partner.

## Questions

```yaml
- question: "A is a 3 × 4 matrix and B is a 4 × 2 matrix. What size is AB?"
  type: multiple-choice
  options:
    - "4 × 4"
    - "2 × 3"
    - "3 × 2"
    - "There is no AB"
  answer: 2
  explanation: "The inner numbers, 4 and 4, match, so AB exists. The outer ones give its size: rows of A, then columns of B."

- question: "For two matrices of size 2 × 2, AB and BA are always equal."
  type: true-false
  answer: false
  explanation: "Take rows 1, 2 and 3, 4 for A, and rows 5, 6 and 7, 8 for B. Then AB begins with 19 and BA with 23. Some pairs are equal, but not all."

- question: "Which 2 × 2 matrix changes nothing when you multiply by it? Why does it have 0s in it?"
  type: short-answer
  answer: "The rows are 1, 0 and 0, 1. The 1 keeps one number of the row, and the 0 leaves the other out. With 1s everywhere the numbers would be added up."
  explanation: "It is called the identity matrix. It does for matrices what the number 1 does for numbers."
```

## Explainer

A school sells tickets on Saturday and Sunday. Each day makes a table of numbers, a **matrix**. Both tables have the same size. To get the weekend, add them place by place.

A number in front, as in 3 · A, multiplies every number in the matrix. Each of these numbers is called an **entry**.

Multiplying two matrices is different. Think of a shopping list and a price list. You buy 2 breads at 4 dollars and 3 cheeses at 5 dollars. You pay 2 · 4 + 3 · 5 = 23 dollars. A row, the numbers of things, meets a column, the prices.

The rule is this. The entry in row r, column c of AB comes from row r of A and column c of B. Multiply them pair by pair and add.

Check the sizes first. A 2 × 3 matrix times a 3 × 4 matrix fits, because 3 = 3. The result is 2 × 4.

**One example from start to end.** A has the rows 1, 2 and 3, 4. B has the rows 5, 6 and 7, 8.

The entries of AB are:

1 · 5 + 2 · 7 = 19
1 · 6 + 2 · 8 = 22
3 · 5 + 4 · 7 = 43
3 · 6 + 4 · 8 = 50

Check with column sums. The columns of A add up to 4 and 6. Then 4 · 5 + 6 · 7 = 62, which equals 19 + 43. And 4 · 6 + 6 · 8 = 72, which equals 22 + 50.

The other order, BA, has the rows 23, 34 and 31, 46. So AB is not BA.

One matrix changes nothing. It has the rows 1, 0 and 0, 1 and is called the **identity matrix**.
