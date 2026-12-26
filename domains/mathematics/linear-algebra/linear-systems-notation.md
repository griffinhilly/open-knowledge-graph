---
id: linear-systems-notation
title: 'Linear Systems: Notation and Solution Existence'
domain: mathematics
course: linear-algebra
prerequisites:
- id: systems-of-three-variables
  type: hard
- id: matrices-intro
  type: hard
builds-toward:
- gaussian-elimination
- rank-nullity-theorem
tags:
- systems
- Ax=b
- notation
- existence
stage: formal-systems
status: validated
---

# Linear Systems: Notation and Solution Existence

## Core Idea
A system of m linear equations in n unknowns is written as Ax = b, where A is m×n, x is the unknown vector, and b is the right-hand side. Ax is a sum of the columns of A, each multiplied by one of the unknowns. So a solution exists exactly when b can be built from the columns in this way; all vectors that can be built so form the column space of A. Over the real numbers a system has no solution, exactly one, or infinitely many (a whole line, a plane and so on). The augmented matrix [A | b] writes the system down without the letters.

## How It's Best Learned
Write one small system three ways. Take x + 2y = 5, 3x − y = 1, x + y = 3 as equations, as Ax = b with a 3×2 matrix A, and as x(1,3,1) + y(2,−1,1) = (5,1,3). Solve to get x = 1, y = 2. Then change the last 3 to a 4. The column view shows why no x and y can now reach b.

## Common Misconceptions
- In an m×n coefficient matrix, the m rows stand for the unknowns. (Rows stand for equations and columns stand for unknowns. So x has n entries and b has m entries.)
- A system with more unknowns than equations always has infinitely many solutions. (It can never have exactly one, but it can have none. x + y + z = 1 and x + y + z = 2 have no common solution.)
- The augmented matrix [A | b] is a new system with one more unknown. (The last column holds the constants, not coefficients of a variable. The bar marks the equals signs.)

## Questions

```yaml
- question: "A 3 × 2 matrix A has the columns (1, 0, 0) and (0, 1, 0). For which b does Ax = b have no solution?"
  type: multiple-choice
  options:
    - "b = (3, 5, 0)"
    - "b = (0, 0, 0)"
    - "b = (3, 5, 7)"
    - "b = (0, −2, 0)"
  answer: 2
  explanation: "Every combination of the columns has the form (x, y, 0). So the last entry of b must be 0, and 7 cannot be reached. The other three are fine, with the weights 3 and 5, 0 and 0, and 0 and −2. That b has three entries is necessary, but not enough."

- question: "A is a 4 × 6 matrix. How many solutions does Ax = 0 have?"
  type: multiple-choice
  options:
    - "Exactly one, x = 0"
    - "Infinitely many"
    - "None or one, depending on A"
    - "Exactly two, x = 0 and one more"
  answer: 1
  explanation: "x = 0 is always a solution, so “none” is impossible. Four equations can fix at most four of the six unknowns, so at least two are free. Each choice of the free ones gives a solution. Exactly two never happens: all multiples of a solution of Ax = 0 are solutions too."

- question: "If the system Ax = b has more than one solution, it must have infinitely many solutions."
  type: true-false
  answer: true
  explanation: "Any two solutions x₁ and x₂ differ by a vector in the null space of A: x₁ − x₂ ∈ null(A). If the null space contains a nonzero vector v, then x₁ + tv is a solution for every scalar t, generating infinitely many. There is no way to have exactly 2 solutions: once you have 2, you have infinitely many by taking all scalar multiples of the difference in the null space direction."

- question: "Ax = b has no solution whenever A has more rows than columns."
  type: true-false
  answer: false
  explanation: "It depends on b. More equations than unknowns make it harder for all to agree, but they can: x + y = 3, x − y = 1 and 2x + y = 5 have the solution (2, 1). And two equations in two unknowns can contradict each other: x + y = 1 and x + y = 2."

- question: "Explain what it means geometrically for the system Ax = b to have no solution, exactly one solution, or infinitely many. What linear-algebraic condition determines which case applies?"
  type: short-answer
  answer: "A solution exists if and only if b is in the column space of A (the span of A's columns). If b is not in col(A), no solution exists. If b is in col(A), the number of solutions depends on the null space of A: if null(A) = {0}, the solution is unique; if null(A) contains nonzero vectors, there are infinitely many solutions parameterized by the null space."
  explanation: "The product Ax is a linear combination of A's columns using entries of x as weights. So 'does Ax = b have a solution?' is exactly 'can b be written as a weighted sum of A's columns?' Once we know a solution x₀ exists, any other solution must differ from x₀ by something in the null space. If null(A) = {0}, x₀ is the only solution. If null(A) is nontrivial, every x₀ + v (for v in null(A)) is also a solution, giving infinitely many. These are the only three possibilities for any linear system."
```

## Explainer

You already know how to solve a system of three equations in three unknowns by hand — substitution, elimination, back-substitution. You also know what a matrix is. The notation Ax = b puts the two together.

In the system Ax = b, **A** is the **coefficient matrix** (m rows for equations, n columns for unknowns), **x** is the **unknown vector** (the column of variables you are solving for), and **b** is the **right-hand side vector** (the constants). The product Ax is a weighted sum of A's columns — specifically, the ith entry of Ax is the dot product of the ith row of A with x. Writing a system this way makes it easy to discuss systems of any size, not just 2×2 or 3×3.

The **augmented matrix** [A | b] is a further shorthand: you stack the coefficient matrix and the right-hand side together, separated by a vertical bar. This is the object you actually row-reduce. Writing [A | b] captures the entire system without writing out variables, making manipulations purely mechanical — you work with numbers and rows, not algebraic expressions.

The deepest idea in this topic is the **column space interpretation**. The product Ax is a linear combination of A's columns, using the entries of x as coefficients. So the question "does the system Ax = b have a solution?" becomes: "can b be written as a linear combination of A's columns?" If b lies in the column space of A, a solution exists. If not, there is no solution. Once a solution exists, there are two cases. If x = 0 is the only solution of Ax = 0, the solution is unique. If Ax = 0 has other solutions (together they form the null space of A), you can add each of them to your solution, and there are infinitely many. So a linear system over the real numbers has no solution, one, or infinitely many, and never exactly two.

**A worked example.** Take x + 2y = 5, 3x − y = 1 and 2x − 3y = −4. As columns: x(1, 3, 2) + y(2, −1, −3) = (5, 1, −4). Step 1: from the first equation x = 5 − 2y. Step 2: put it into the second: 15 − 6y − y = 1, so y = 2 and x = 1. Step 3: test the third: 2 − 6 = −4. It fits, so b can be built from the columns, with the weights 1 and 2. There is exactly one solution. Step 4: change the last number to 0. The first two equations still force x = 1 and y = 2, but the third would say −4 = 0. No solution: the new b lies outside the column space.

**What the shape does not tell you.** Three equations in two unknowns may have a solution, as here. Two equations in three unknowns may have none, if they contradict each other. Only this is certain: with fewer equations than unknowns there is never exactly one.
