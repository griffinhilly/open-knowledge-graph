---
id: area-of-rectangles-3rd
title: Area of Rectangles
domain: mathematics
course: 3rd-grade
prerequisites:
- id: area-by-unit-squares-3rd
  type: hard
tags:
- area
- rectangles
- formula
stage: concrete-operations
status: validated
---

# Area of Rectangles

## Core Idea
The area of a rectangle is length times width: A = l × w. A 5-by-3 rectangle has area 5 × 3 = 15 square units. This works because length and width create the array structure.

## How It's Best Learned
You need squared paper, plain paper, a ruler and a pencil.

1. Draw a rectangle 6 squares long and 2 squares high on squared paper. Count one row: 6. Count the rows: 2. 2 rows of 6 are 2 × 6 = 12 squares, and 6 × 2 gives the same.
2. On plain paper, draw one 7 cm by 3 cm. Measure two sides that meet at a corner: 7 × 3 = 21 square centimeters. Draw the lines inside to check.
3. Run a finger around its edge: 7 + 3 + 7 + 3 = 20 cm. That is the way around, not the area.
4. Compare 6 by 1 with 3 by 3. The long one has 6 squares and the short one has 9, so longer is not larger.
5. Start with a 5 by 1 rectangle, which has 5 squares. Double one side and you get 10, twice as much. Double both sides and you get 20, four times as much.

If you are stuck, draw the first row of squares. Then ask how many such rows fit.

## Common Misconceptions
- You add two sides, so 5 by 3 is 8. Draw the squares and count them.
- You give the way around. Ask: do I need this for carpet or for a fence?
- You multiply two sides that lie across from each other. Put a finger on a corner and use the two sides that meet there.
- You say 15 inches for an area. Draw a square inch, because that is what you counted.
- You think the longer one is larger. Count the squares in both.
- You think twice as long and twice as wide is twice the area. Draw the small one into the large one and see that it fits four times.

## Questions

```yaml
- question: "A rectangle is 7 centimeters long and 4 centimeters wide. What is its area?"
  type: multiple-choice
  options:
    - "11 square centimeters — add the length and width"
    - "22 centimeters — add all four sides"
    - "28 square centimeters — multiply length times width"
    - "28 centimeters — multiply length times width"
  answer: 2
  explanation: "Area = length × width = 7 × 4 = 28 square centimeters. Option A confuses area with addition. Option B gives the perimeter (2 × 7 + 2 × 4 = 22 cm). Option D has the right number but wrong units — area is always in square units, because you count squares, not a length."

- question: "Why does the formula A = l × w work for finding the area of a rectangle?"
  type: multiple-choice
  options:
    - "Because length and width are the only two measurements of a rectangle, so they must be multiplied"
    - "Because multiplying is faster than adding, and area problems need quick answers"
    - "Because unit squares fill it in rows, and multiplying counts that array"
    - "Because area formulas are rules mathematicians agreed on, not explanations of why they work"
  answer: 2
  explanation: "The formula comes from the array structure. A 5-by-3 rectangle can be filled with 3 rows of 5 unit squares each — exactly the equal-groups model of multiplication. Multiplying counts all the squares without listing them one by one. The formula is not arbitrary — it is a shortcut for counting a rectangular arrangement of unit squares."

- question: "Every rectangle with a perimeter of 20 cm has the same area."
  type: true-false
  answer: false
  explanation: "An 8 by 2 rectangle is 20 cm around and has an area of 16 square centimeters. A 6 by 4 rectangle is also 20 cm around and has 24 square centimeters. So the way around does not tell you the area."

- question: "If you know that 6 × 8 = 48, you already know the area of a 6-by-8 rectangle in square units — no separate formula is needed."
  type: true-false
  answer: true
  explanation: "The area formula A = l × w is simply multiplication applied to rectangle dimensions. Knowing 6 × 8 = 48 directly gives the area as 48 square units. The formula is not a separate procedure — it is the same multiplication you already know, applied to the specific case of a rectangular array of unit squares."

- question: "What is the difference between area and perimeter, and why must area always be expressed in square units rather than regular units?"
  type: short-answer
  answer: "Perimeter measures the distance around the outside of a shape — it is a length, measured in regular units (cm, inches). Area measures the surface covered — how many unit squares fill the shape — measured in square units (sq cm, sq in). Area requires square units because you are counting squares, not lengths."
  explanation: "Perimeter is a length, and area is how much is covered. The word square tells which one you mean: 28 cm describes a length; 28 sq cm describes a surface covering 28 unit squares."
```

## Explainer

You already know that **area** is measured by counting unit squares — small squares each covering exactly one square unit of space. When you covered a rectangle with unit squares before, you probably noticed that the squares lined up into neat rows and columns. A rectangle that is 5 units long and 3 units wide forms an array of squares: 5 columns of 3, or 3 rows of 5. Instead of counting all 15 squares one by one, you can multiply: 5 × 3 = 15. That is where the formula **A = l × w** (area equals length times width) comes from — it is just a shortcut for counting a rectangular array.

This connection to multiplication is not a coincidence. The same thinking that tells you "4 groups of 6 is 24" tells you that a 4-by-6 rectangle covers 24 square units. Area and multiplication are two ways of describing the same structure. When you draw grid lines on your rectangle and see 4 rows of 6 squares each, you are looking at a multiplication fact in geometric form.

The most important thing to remember is that area is measured in **square units** — not just units. A rectangle that is 5 inches long and 3 inches wide has an area of 15 **square inches**, because you are counting squares, not line segments. This is different from perimeter, which measures the distance around the outside of the shape and is counted in regular units (inches, centimeters). Perimeter goes around; area fills in. A common way to keep them straight: if you were fencing a yard, you need perimeter; if you were laying carpet, you need area.

To avoid using the wrong dimensions, always label what you measure. Use two sides that meet at a corner. Which one you call length does not matter. In a square both have the same length: 4 × 4 = 16. If a rectangle is 6 cm on one pair of sides and 4 cm on the other pair, its area is 6 × 4 = 24 square centimeters.
