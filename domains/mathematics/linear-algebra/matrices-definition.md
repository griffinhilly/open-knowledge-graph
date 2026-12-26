---
id: matrices-definition
title: 'Matrices: Definition, Notation, and Special Types'
domain: mathematics
course: linear-algebra
prerequisites:
- id: matrices-intro
  type: soft
builds-toward:
- matrix-addition-subtraction
- matrix-multiplication
- systems-of-linear-equations
tags:
- matrices
- definition
- notation
stage: formal-systems
status: validated
---
# Matrices: Definition, Notation, and Special Types

## Core Idea
An m × n matrix is a rectangular array of m rows and n columns of scalars. Matrices are denoted A, B, etc., with entry a_ij in row i and column j. In a square matrix m = n. Some square matrices have names. Diagonal: 0 everywhere off the main diagonal. Triangular: 0 everywhere below it, or everywhere above it. Symmetric: equal to its mirror image in the main diagonal. Identity: 1 on the diagonal, 0 elsewhere. A matrix can stand for the numbers of a linear system, for a map of the plane, or simply for a table of data.

## How It's Best Learned
Write a 3 × 4 matrix whose entries are its own indices, so a_ij is written as "ij" (row 1 reads 11, 12, 13, 14). Read off a_23 and a_32 and see that they sit in different places. Then sort a set of small square matrices into the special types, noting that one matrix can belong to several (the identity is diagonal, triangular and symmetric). When you are stuck, test one condition at a time: look only at the places below the diagonal, then only at those above, then compare mirror pairs.

## Common Misconceptions
- An m × n matrix has m columns and n rows. (The first number counts rows and the second counts columns, so a 2 × 3 matrix has 2 rows and 3 columns.)
- In a_ij, the first subscript gives the horizontal position, like an x-coordinate. (The first subscript is the row, which is the vertical position counted from the top.)
- A diagonal matrix must have nonzero numbers on its diagonal. (A diagonal matrix only needs zeros off the diagonal; diagonal entries may be zero, so the zero square matrix is diagonal.)
- Each matrix belongs to exactly one special type. (The types overlap: every diagonal matrix is both upper and lower triangular and also symmetric.)

## Questions

```yaml
- question: "In a matrix A, which entry does the notation a₃₂ refer to?"
  type: multiple-choice
  options:
    - "The entry in column 3, row 2"
    - "The entry in row 3, column 2"
    - "The entry in row 2, column 3"
    - "The entry at position 32 counted left-to-right, top-to-bottom"
  answer: 1
  explanation: "In the notation a_ij, the first subscript i always indicates the row and the second subscript j always indicates the column. So a₃₂ is the entry in row 3, column 2. This convention — row first, then column — is consistent throughout all of linear algebra, regardless of the operation. The confusion between a₃₂ and a₂₃ is extremely common and can cause significant errors in matrix multiplication and other operations."

- question: "A 3 × 3 matrix has a_ij = 1 if i = j and a_ij = 0 if i ≠ j. Which description leaves only this one matrix?"
  type: multiple-choice
  options:
    - "Symmetric, with 1s on the diagonal"
    - "Upper triangular, with 1s on the diagonal"
    - "Diagonal, with 1s on the diagonal"
    - "Square, with exactly three 1s and six 0s"
  answer: 2
  explanation: "It is the identity matrix. All four descriptions fit it. But “symmetric” leaves equal numbers off the diagonal free. “Upper triangular” leaves the places above the diagonal free. “Three 1s and six 0s” does not say where the 1s stand. “Diagonal” fixes all other places as 0."

- question: "A 3 × 5 matrix has more columns than rows."
  type: true-false
  answer: true
  explanation: "Matrix dimensions are always stated as m × n where m is the number of rows and n is the number of columns. A 3 × 5 matrix has 3 rows and 5 columns — more columns than rows. This is a non-square matrix. Getting the convention right matters immediately: a 3 × 5 and a 5 × 3 matrix are completely different objects (the first has 3 rows and 5 columns; the second has 5 rows and 3 columns), and matrix multiplication rules depend critically on which dimension is which."

- question: "In the notation a_ij, the subscript j is the number of the row."
  type: true-false
  answer: false
  explanation: "i is the row and j is the column. The size m × n has the same order: rows first. So a 2 × 3 matrix has an entry a_13, but no a_31."

- question: "Somebody always reads a_ij as “column i, row j”. Which matrix is this person really using, and for which matrices does nobody notice?"
  type: short-answer
  answer: "The transpose: the entry in row j, column i is read in place of the one in row i, column j. For symmetric matrices the two are equal, so the slip stays hidden there."
  explanation: "For the 2 × 3 matrix with the rows 1, 2, 3 and 4, 5, 6 the right a_21 is 4; read the other way it would be 2. A slip that a symmetric example cannot show is a good reason to test with one that is not symmetric."
```

## Explainer

A **matrix** is simply a way of organizing numbers into a grid. An m × n matrix has m rows and n columns, so a 3 × 2 matrix has 3 rows and 2 columns. The entry in row i and column j is written a_ij — the row index always comes first. This double-subscript notation is the key to reading and writing matrix entries fluently: a_23 means row 2, column 3.

The power of the matrix format is that it packages a lot of information in a structured way that supports systematic computation. Take the system 2x + 3y − z = 4 and x − 5z = 1. The numbers in front of the unknowns form a 2 × 3 matrix with the rows (2, 3, −1) and (1, 0, −5). The 0 is there because y is missing in the second equation. The right sides 4 and 1 are not in this matrix; with them you get a 2 × 4 matrix, the augmented matrix.

Several **special matrix types** appear constantly and deserve careful attention. A **square matrix** has equal numbers of rows and columns (m = n). The **identity matrix** I is a square matrix with 1s on the main diagonal and 0s everywhere else — it behaves like the number 1 in multiplication, leaving any matrix unchanged. A **diagonal matrix** has nonzero entries only on the main diagonal; these are the easiest matrices to work with because their properties are determined entirely by those diagonal entries. **Triangular matrices** (upper or lower) have zeros either below or above the main diagonal, which makes solving linear systems especially straightforward. A **symmetric matrix** satisfies A = Aᵀ, meaning it equals its own transpose — row i equals column i. A table of straight-line distances between towns is symmetric: from A to B is as far as from B to A.

**A worked example.** Build the 3 × 3 matrix with a_ij = |i − j| and find its type. Step 1: row 1 has i = 1, so its entries are |1 − 1|, |1 − 2|, |1 − 3|, that is 0, 1, 2. Step 2: row 2 gives 1, 0, 1, and row 3 gives 2, 1, 0. Step 3: is it triangular? No: a_21 = 1 stands below the diagonal and a_12 = 1 above it. Step 4: is it symmetric? |i − j| = |j − i|, so every entry equals its mirror partner. Yes, and this holds for every size n × n, not just for 3 × 3. Step 5: is it diagonal? No, although its diagonal is there: all zeros.

**Where to be careful.** A matrix by itself is only an ordered table. What rows and columns stand for has to be said beside it. Row first, then column, is the rule in all of mathematics, but many programming languages count from 0, so a_23 sits in row 1, column 2 there.
