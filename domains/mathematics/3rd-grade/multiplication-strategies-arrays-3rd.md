---
id: multiplication-strategies-arrays-3rd
title: Multiplication Strategies Using Arrays
domain: mathematics
course: 3rd-grade
prerequisites:
- id: multiplication-introduction-arrays
  type: hard
builds-toward:
- area-of-rectangles
tags:
- multiplication
- arrays
- visual-models
- strategies
stage: concrete-operations
status: validated
---

# Multiplication Strategies Using Arrays

## Core Idea
A hard × can be cut into two easy ones. Draw 6 rows of 7 and a line after the fifth column. There is 6 × 5 = 30 on one side and 6 × 2 = 12 on the other. Together they make 42, so 6 × 7 = 42. The cut moves no square, so nothing is lost.

## How It's Best Learned
1. Draw the outline of a block with 6 rows and 7 columns on squared paper.
2. Draw one line from top to bottom after the fifth column. Write 30 and 12 into the pieces: 30 + 12 = 42.
3. Draw the block again and cut it after the fourth column: 24 + 18 = 42.
4. Cut across instead, after the fifth row: 5 × 7 = 35 and 1 × 7 = 7. It is 42 again.
5. Choose the cut you like for 8 × 6 and for 7 × 8.
6. Try two lines at once, one each way. You get four pieces, and all four have to be counted.

If you are stuck, cut after the fifth column. The fives are easy to count.

## Common Misconceptions
- When I split an array, the two parts have to be equal halves. (The cut can go after any column, as long as the two column counts add up to the original factor, like 5 + 2 = 7.)
- After splitting, I multiply the two partial products. (The partial products are added, because the two smaller arrays together hold every tile of the original: 30 + 12 = 42.)
- To split 6 × 7, I can split both numbers and use 3 × 5 + 3 × 2. (Cut along one side only, so each part keeps the full other side: 6 × 5 + 6 × 2. Splitting both sides makes four pieces, and 3 × 5 + 3 × 2 counts only two of them.)

## Questions

```yaml
- question: "You draw 7 rows of 6 and a line after the fifth column. Which two pieces do you add?"
  type: multiple-choice
  options:
    - "7 × 5 and 1 loose square"
    - "7 × 5 and 7 × 1"
    - "7 × 5 and one row of 6"
    - "5 × 6 and 1 × 6"
  answer: 1
  explanation: "Both pieces keep all 7 rows: 7 × 5 = 35 and 7 × 1 = 7, together 42. With 1 square you get 36, and with a row of 6 you get 41. 5 × 6 and 1 × 6 make 36, which is only 6 rows."

- question: "What does rotating a 3-by-8 array 90 degrees to produce an 8-by-3 array demonstrate?"
  type: multiple-choice
  options:
    - "3 × 8 produces a different answer than 8 × 3, because the rows and columns switched"
    - "3 × 8 = 8 × 3, because rotation preserves the total number of tiles"
    - "Arrays can only be used for facts up to 5 × 5 before rotation causes errors"
    - "Rotating an array doubles its area"
  answer: 1
  explanation: "Rotating the array changes its orientation but not its tile count. The exact same tiles that were arranged in 3 rows of 8 are now in 8 rows of 3 — still 24 tiles. This is a visual proof of the commutative property of multiplication: the order of the factors doesn't change the product."

- question: "You can find 6 × 9 by splitting a 6-by-9 array into a 6-by-5 and a 6-by-4 array, then adding the two partial products."
  type: true-false
  answer: true
  explanation: "6 × 5 = 30 and 6 × 4 = 24; 30 + 24 = 54 = 6 × 9. The split is valid because 5 + 4 = 9 — the two parts account for all nine columns of the original array. Any split that adds back to the original factor produces the correct answer."

- question: "When you split an array into two smaller arrays to find a product, the total number of tiles changes — that is why you need to add the two partial products at the end."
  type: true-false
  answer: false
  explanation: "The total number of tiles does not change. Splitting the array partitions the existing tiles into two groups — no tiles are added or removed. You add the partial products because the same total has been divided into two parts, and adding the parts recovers the whole. The split is a reorganization, not a change in quantity."

- question: "Explain how splitting an array into two smaller arrays helps you find a multiplication fact you haven't memorized. Why does this strategy always give the correct answer?"
  type: short-answer
  answer: "When you don't know 4 × 7, you can split a 4-by-7 array at any column, say after column 5, creating a 4-by-5 (= 20) and a 4-by-2 (= 8). Adding 20 + 8 = 28 gives the correct answer. The strategy always works because the split partitions the original tiles into two groups without adding or removing any. The two partial products together account for every tile in the original array, so their sum equals the original product."
  explanation: "The 7 was split into 5 and 2, and both parts keep all 4 rows: 4 × 7 = 4 × 5 + 4 × 2. This is called the distributive property."
```

## Explainer

You've worked with arrays before as a way to see what multiplication looks like. Now you're using them as a thinking tool — a way to break hard facts into easier ones. The key insight is that you can split any array into two smaller arrays whose answers you already know, add those answers, and get the fact you wanted. This is called the **break-apart strategy** (or decomposition), and arrays make it visible.

Suppose you want to figure out 4 × 7, and you're not sure of that fact yet. Draw a 4-by-7 array. Now draw a vertical line after the 5th column, splitting it into a 4×5 array and a 4×2 array. You know 4 × 5 = 20 (skip-count by 5s four times) and 4 × 2 = 8. Put them together: 20 + 8 = 28. So 4 × 7 = 28 — and you figured it out from facts you already knew. The array is the visual proof that this split is legal: the 28 tiles in the full array really do equal the 20 tiles plus the 8 tiles.

You may cut after any column or below any row. Choose the cut that gives you facts you know. The cut takes no tile away and adds none, so the two parts always make the whole. This is called the **distributive property**. Turning the array is another idea: 4 rows of 6 become 6 rows of 4, and nothing is cut. Later you will use rows of tiles to find the area of a rectangle.
