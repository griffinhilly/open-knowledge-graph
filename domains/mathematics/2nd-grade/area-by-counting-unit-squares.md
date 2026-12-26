---
id: area-by-counting-unit-squares
title: Finding Area by Counting Unit Squares
domain: mathematics
course: 2nd-grade
prerequisites:
- id: area-by-counting-squares
  type: hard
- id: multiplication-introduction-arrays
  type: soft
- id: area-rectangles-counting-squares-2nd
  type: soft
builds-toward:
- area-of-rectangles
tags:
- area
- measurement
- arrays
stage: concrete-operations
status: validated
---
# Finding Area by Counting Unit Squares

## Core Idea
Area is how much a flat shape covers. You find it by covering the shape with squares of the same size and counting them. Leave no gap, put no square on top of another and let none stick out. A larger square gives a smaller number, so say which square you used. In a rectangle the rows are all alike, so you can count row by row.

## How It's Best Learned
1. Cut some squares of the same size out of paper, or use square notes.
2. Your child covers a book or a tray with them: no gap, none on top of another.
3. Count together and say what you counted: 12 squares.
4. Lay the squares badly on purpose, with a gap or an overlap. Ask what is wrong.
5. Cover the same thing with larger squares. Will it take more or fewer? Guess first.
6. Draw different shapes on squared paper that all have 5 squares.

Your child cuts sitting down, with blunt scissors. Put them away after.

If your child is stuck, put a dot into each square while counting, so that none is counted twice.

## Common Misconceptions
- Your child leaves out the squares at the edge. Show that every square inside counts, also those at the edge.
- Your child counts the way around. That is not the area: around a rectangle of 3 by 4 it is 14 steps, and inside there are 12 squares.
- Your child leaves a gap or an overlap. Point out that this spoils the count, even if the counting is good.
- Your child says a shape got larger when turned, or cut and put together in another way. It does not.
- Your child gives a number alone. Ask which square they used: 6 large squares can cover the same as 24 small ones.

## Questions

```yaml
- question: "A rectangle is 4 squares wide and 3 squares high. Ben walks around it with a finger and counts 14 steps. What did he find?"
  type: multiple-choice
  options:
    - "How many squares fit inside"
    - "How long the way around is"
    - "How many squares lie at the edge"
    - "How many rows and columns there are"
  answer: 1
  explanation: "The way around is 4 and 3 and 4 and 3 steps, 14 in all. Inside there are 12 squares."

- question: "A rectangle has 5 rows of unit squares and 4 columns. What is its area?"
  type: multiple-choice
  options:
    - "18 square units (5 + 4 + 5 + 4)"
    - "9 square units (5 + 4)"
    - "20 square units (5 × 4)"
    - "54 square units"
  answer: 2
  explanation: "Area = length × width = 5 × 4 = 20 square units. The rectangle forms an array of 5 rows and 4 columns, which contains 5 × 4 = 20 unit squares in total. Options A and B both compute perimeter-style calculations (adding the side lengths), not area. Option A (18) is actually the perimeter of a 4×5 rectangle. Multiplying rows by columns — the same structure as an array — is exactly equivalent to counting all 20 unit squares one by one."

- question: "For a rectangle, multiplying its length by its width gives the same result as counting every unit square inside it."
  type: true-false
  answer: true
  explanation: "This equivalence is the key insight of this topic. A 3-by-4 rectangle is the same structure as a 3-row, 4-column array — the multiplication shortcut works because the rectangle IS an array of unit squares. Counting gives 12; multiplying gives 3 × 4 = 12. Both methods measure the same thing: how many unit squares fit inside. Later, multiplication becomes the standard shortcut, but it is always grounded in this counting meaning."

- question: "Area is measured in regular units (like inches or centimeters), not in square units."
  type: true-false
  answer: false
  explanation: "Area is always measured in square units — square inches, square centimeters, square feet, etc. This is because area measures a two-dimensional surface (length × width), and multiplying a length by a length gives a squared unit. Regular (linear) units measure length along one dimension. Saying a room's area is '120 feet' is incorrect; the correct expression is '120 square feet.' This distinction reflects the geometric meaning: you are covering a flat surface with squares, not marking off a line."

- question: "What is a unit square, and why do we count unit squares to measure area instead of just measuring the edges of a shape?"
  type: short-answer
  answer: "A unit square is a square with sides of length 1 (one unit). We count unit squares because area measures how much flat surface a shape covers — a two-dimensional quantity. Measuring edges only captures one-dimensional length (perimeter), not the interior surface. Counting how many unit squares tile the interior tells you exactly how much space is inside."
  explanation: "The distinction between measuring edges (perimeter) and counting interior tiles (area) is fundamental. A long, thin rectangle and a squat, wide rectangle can have the same perimeter but very different areas. Understanding that area = surface covered clarifies why square units are the right tool: you are asking 'how many equal-sized tiles fit inside?' not 'how long is the boundary?'"
```

## Explainer

How much paper does a shape cover? That is its area. To find out, cover it with squares that are all the same size and count them. One such square is called a unit square.

There are three rules: no gap, none on top of another, none sticking out. If a rectangle has 3 rows of 4 squares, 12 tiles can fit just right. With 10 tiles there must be a gap somewhere. With 14 tiles that all stay inside, some must lie on top of others.

In a rectangle you can count by rows: 4, 8, 12. Later you will write that as 3 times 4.

Now take larger squares, each as big as 4 small ones, 2 by 2. A shape of 24 small squares needs only 6 of them. The shape has not changed, so always say which squares you counted.

Shapes can look very different and still cover the same. Draw 4 squares in a row, then 4 squares as a block. The way around is something else: around the row it is 10 steps, around the block 8. So ask yourself: do I cover it, or do I walk around it?

