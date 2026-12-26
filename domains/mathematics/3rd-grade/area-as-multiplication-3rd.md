---
id: area-as-multiplication-3rd
title: Area as Multiplication
domain: mathematics
course: 3rd-grade
prerequisites:
- id: area-by-counting-unit-squares
  type: hard
- id: multiplication-facts-threes-through-nines
  type: hard
- id: multiplication-strategies-arrays-3rd
  type: soft
builds-toward:
- area-of-parallelograms
tags:
- area
- multiplication
- measurement
stage: concrete-operations
status: validated
---
# Area as Multiplication

## Core Idea
A rectangle is filled by rows of squares that are all alike. So 4 rows of 6 squares are 4 × 6 = 24 squares, and length times width gives the area in square units. One row and one column are enough to know how many squares fill it. In an L or a triangle the rows are not all alike.

## How It's Best Learned
1. Draw a rectangle of 6 by 4 on squared paper. Count all the squares.
2. Color the first row, which has 6 squares. Count the rows: there are 4. So 4 × 6 = 24, the same number.
3. Now draw a rectangle with only its first row and first column. How many squares will fill it? The corner square is in both.
4. Cover a table with a few sheets of paper. Lay one row and one column, then multiply. Pick up any sheets from the floor after, since paper slides underfoot.
5. Go backward. There are 24 squares and one side is 6. What times 6 makes 24?
6. Try an L shape. Why is one times sum not enough?

If you are stuck, draw the rows in and count one row.

## Common Misconceptions
- To find the area, you add the length and the width. (Adding 6 + 4 gives 10, but a 6-by-4 rectangle holds 4 rows of 6 squares, which is 4 × 6 = 24 square units.)
- The area formula is a separate rule that has nothing to do with counting squares. (Length × width counts the same unit squares row by row; the multiplication is a shortcut for that count.)
- Length × width works for any shape, including an L-shape. (The shortcut needs every row to hold the same number of squares. An L-shape must first be split into rectangles, and their areas added.)
- Area can be written in plain units, such as centimeters. (Area counts squares, so it is written in square units, such as square centimeters.)

## Questions

```yaml
- question: "You count the squares in a 6 by 4 rectangle: 24. Then you multiply 6 × 4: 24. Why do both ways always match?"
  type: multiple-choice
  options:
    - "It is only by chance, and it fails with large rectangles"
    - "All rows are alike, so 4 rows of 6 make just 4 × 6"
    - "Both are only about right, so they come out close"
    - "Somebody chose the rule so that it fits this one rectangle"
  answer: 1
  explanation: "Each row holds 6 squares and there are 4 rows. Counting row by row is just what 4 × 6 means: 24 squares."

- question: "Why is one times sum not enough for an L?"
  type: multiple-choice
  options:
    - "An L has more than 4 sides, so it has no area"
    - "Its sides must first be changed into another unit"
    - "The rows of an L are not all of the same length"
    - "It is enough if you take the longest and the widest side"
  answer: 2
  explanation: "Length times width counts rows that are all alike. In an L some rows are shorter. Split it into two rectangles and add."

- question: "A rectangle that is 5 units long and 4 units wide contains exactly 4 rows of 5 unit squares."
  type: true-false
  answer: true
  explanation: "There are 4 rows with 5 unit squares in each row. 4 × 5 = 20, so the area is 20 square units."

- question: "Once you know the formula Area = length × width, there is no value in also knowing how to find area by counting unit squares."
  type: true-false
  answer: false
  explanation: "Knowing how to count unit squares gives you a way to verify the formula and understand why it works. If you multiply length × width and get a number you can also confirm by tiling and counting, the formula is no longer a mysterious rule — it's a shortcut you can trust. For irregular shapes where the formula doesn't apply, counting (or decomposing into rectangles) also remains essential."

- question: "Why does the formula 'Area = length × width' only work for rectangles, and not for all 2D shapes?"
  type: short-answer
  answer: "The formula works for rectangles because every row contains the same number of unit squares, making multiplication a valid shortcut for counting. Other shapes — triangles, L-shapes, circles — have rows of different lengths, so no single 'length × width' multiplication captures all their squares. The formula depends on the rectangular array structure, which only rectangles possess."
  explanation: "In a triangle the rows get shorter toward the top, so rows times the longest row is too much. A triangle that is half of a 6 by 4 rectangle has 12 squares, not 24."
```

## Explainer

Area is the space inside a shape. You can count it in little squares.

Picture a rectangle that is 6 squares wide and 4 squares high. It has 4 rows, and each row has 6 squares. You do not have to count them one by one. 4 rows of 6 are 4 × 6 = 24 squares. So length times width gives the area.

This works because all the rows are alike. In an L or a triangle some rows are shorter, so one times sum is not enough.

You can also go back. A rectangle has 24 squares, and one side is 6 squares long. 6 times what is 24? The other side is 4 squares long.

If you add one more row like the others, you add 6 squares. Then there are 24 + 6 = 30 squares.

Now picture a floor where only the first row of 6 tiles and the first column of 4 tiles are laid. The corner tile is in both. So 9 tiles lie there, not 10. The whole floor takes 24 tiles, so 24 − 9 = 15 tiles are missing.

To check your answer, draw the rows in and count the squares. You should get the same number both ways.
