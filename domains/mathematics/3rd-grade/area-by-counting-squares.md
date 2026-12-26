---
id: area-by-counting-squares
title: Area by Counting Unit Squares
domain: mathematics
course: 3rd-grade
prerequisites:
- id: multiplication-facts-within-100
  type: soft
- id: arrays
  type: hard
- id: recognizing-2d-shapes
  type: soft
- id: partition-shapes-equal-parts
  type: soft
builds-toward:
- area-of-rectangles
- area-rectilinear-shapes
- area-and-perimeter-problems
tags:
- area
- unit-squares
- measurement
- geometry
stage: concrete-operations
status: validated
---

# Area by Counting Unit Squares

## Core Idea
Area is the amount of flat space inside a shape. You measure it by counting how many unit squares fit inside with no gaps and no overlaps, and a unit square is a square whose sides are each 1 unit long. A 4×6 rectangle covers 24 unit squares, so its area is 24 square units. Counting squares shows you what area is before you use a formula.

## How It's Best Learned
1. Get squared paper and a pencil. Keep pencil points away from faces.
2. Draw a rectangle 4 squares high and 6 squares wide.
3. Count the squares in one row. There are 6. Count the rows. There are 4.
4. Add row by row: 6, 12, 18, 24. Say what you counted: 24 squares.
5. Draw a shape with uneven rows, such as 3, 5, 5 and 2 squares. Add the rows: 15.
6. One row times the number of rows does not work here. Say why.
7. Walk a finger along the edge of your 4 by 6 rectangle. You take 20 steps. That is another number, and it is not the area.
8. Draw a new rectangle and lay a paper over its middle. Use the edges you can see to work out all its squares. Lift the paper and check.

If you get stuck, color one row at a time. Write the total so far at the end of each row.

## Common Misconceptions
- You may count the steps along the edge. Color the squares inside first, then count what you colored.
- You may count the points where lines meet. Put a dot in the middle of each square and count the dots.
- You may multiply when the rows are not alike. Add the rows one by one.
- You may say 24 and not say of what. Say 24 squares, or 24 square centimeters if each square is 1 centimeter wide.
- You may leave out half squares. Two halves together cover as much as one whole square.

## Questions

```yaml
- question: "A rectangle is 5 units long and 3 units wide. A student writes its area as '8 units.' What errors did this student make?"
  type: multiple-choice
  options:
    - "The student multiplied incorrectly; the correct product is 15 units"
    - "The student found the perimeter of two sides instead of the area"
    - "The student added, not multiplied, and forgot square units"
    - "The student forgot to count the corners, which adds 4 to the total"
  answer: 2
  explanation: "Area requires multiplying length × width (3 × 5 = 15), not adding them (3 + 5 = 8). The student also used 'units' when area must be expressed in 'square units' — because area counts two-dimensional unit squares, not one-dimensional lengths. Both errors reflect common confusions: mixing up area with perimeter, and forgetting that the unit is two-dimensional."

- question: "A 4×6 rectangle and a 4-by-6 array of tiles are placed side by side. Which statement best explains their connection to area?"
  type: multiple-choice
  options:
    - "They are unrelated — arrays are for multiplication and area is for measurement"
    - "The array shows repeated addition while area uses multiplication, so they work differently"
    - "Both show the same thing: 4 rows of 6 unit squares, giving an area of 24 square units"
    - "The array counts individual objects while area counts the empty space between them"
  answer: 2
  explanation: "An array and a filled rectangle are mathematically identical structures. Both arrange unit squares in rows and columns. The area of a rectangle is the number of unit squares that fit inside it — which is exactly what the array counts. This is why area of a rectangle equals length × width: it's a shortcut for counting the array."

- question: "A shape is made of exactly 12 squares that do not overlap, each 1 centimeter on every side. Its area is 12 square centimeters."
  type: true-false
  answer: true
  explanation: "Each square covers 1 square centimeter, so 12 of them cover 12 square centimeters. How you lay them out does not change that. A shape of another form can cover the same amount, for example with half squares."

- question: "Two shapes with the same perimeter always have the same area."
  type: true-false
  answer: false
  explanation: "Perimeter (the total boundary length) and area (the interior space) are independent measurements. A 1×5 rectangle has perimeter 12 and area 5; a 3×3 square also has perimeter 12 but area 9. Same perimeter, different area. Confusing the two is the most common misconception in early measurement."

- question: "Why is area measured in 'square units' rather than just 'units'? What does the word 'square' add that a plain number would not convey?"
  type: short-answer
  answer: "Area measures two-dimensional space — how much flat surface a shape covers. A 'square unit' is a 1×1 tile, which has two dimensions (length and width). Saying '15 cm' suggests a length (one dimension); saying '15 square cm' specifies a surface area (two dimensions). The word 'square' identifies the kind of unit being counted and signals that the measurement is of flat space, not distance along a line."
  explanation: "Units communicate what type of quantity is being measured. Linear units (cm, inches) measure one-dimensional distance. Square units (cm², in²) measure two-dimensional area. Omitting 'square' from an area answer is mathematically incomplete — like writing a weight without a unit."
```

## Explainer

Area is how much flat surface a shape covers. A small card covers a little of a table. A big poster covers much more. On squared paper you can find an area by counting the squares inside the shape. The squares must leave no gaps, and they must not overlap.

Think of a rectangle that is 6 squares wide and 4 squares high. It has 4 rows of 6. You can count by rows: 6, 12, 18, 24. You can also multiply: 4 × 6 = 24. You are counting the same squares, so you get the same number. Multiplying works because all the rows are alike.

Some shapes have rows that are not alike. Then you add the rows. Rows of 3, 5, 5 and 2 squares make 15. If a shape has half squares, two halves count as one square.

On 4 rows of 6 you could count three different things. There are 24 squares inside. There are 20 steps along the edge. There are 35 points where lines cross or meet, because 5 lines go one way and 7 go the other. Only the squares inside are the area. The way around the edge is called the perimeter.

Always say your unit: 24 squares. If each square is 1 centimeter wide, say 24 square centimeters. With inches, say 24 square inches.

Part of a rectangle may be hidden. If you can see one full row and you know the number of rows, you have enough. Now try this. Which covers more paper, a block letter H or a block letter O? Count and see.
