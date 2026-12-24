---
id: perimeter-finding-regular-shapes-3rd
title: Finding Perimeter of Rectangles and Squares
domain: mathematics
course: 3rd-grade
prerequisites:
- id: perimeter-finding-3rd
  type: hard
builds-toward:
- perimeter
tags:
- perimeter
- rectangles
- squares
stage: concrete-operations
status: validated
---

# Finding Perimeter of Rectangles and Squares

## Core Idea
Perimeter is the distance around a shape. For rectangles and squares, it's the sum of all side lengths. A rectangle with sides 3 and 5 has perimeter 3 + 5 + 3 + 5 = 16 units. For a square, perimeter = 4 × side length.

## How It's Best Learned
You need squared paper, a pencil, a ruler, string and a square piece of paper. String never goes around a neck, and put it away after. Use blunt scissors, sitting down.

Draw a rectangle 5 by 3 on the lines. Go around the edge with a finger and write each side: 5 + 3 + 5 + 3 = 16. Each length came twice, so 2 × (5 + 3) = 16 as well. Show on the drawing why.

A square with side 6 has four equal sides, so the way around is 4 × 6 = 24. A triangle with 3 equal sides of 6 works the same way, with 3 × 6.

Now go backward. A string of 24 cm goes around a square, so each side is 24 ÷ 4 = 6 cm.

Push two squares of side 5 together. The way around is 30, not 40, because the two sides that touch are inside now. Cut a paper square of side 8 into two equal rectangles. Is the way around one of them half of 32? Measure it: it is 24.

If you are stuck, put a finger on a corner, go around until you are back there, and say every length aloud.

## Common Misconceptions
- You think length plus width is enough. That is halfway around; a 5 by 3 rectangle has 16 around it, not 8.
- You multiply length by width. That counts the squares inside, while the way around is a length.
- You count the squares along the edge. A 5 by 3 rectangle has 12 squares at the edge but 16 steps around it, because a corner square has two outside edges.
- You use 4 times a side for every rectangle. It works only when all four sides are equal.
- You think two squares pushed together have twice the way around. The two touching sides are inside now.
- You think half of a square has half the way around. The cut makes a new side.

## Questions

```yaml
- question: "A rectangle has a length of 7 cm and a width of 4 cm. What is its perimeter?"
  type: multiple-choice
  options:
    - "11 cm — add length and width"
    - "28 cm — multiply the length by the width"
    - "22 cm — add all four sides: 7 + 4 + 7 + 4"
    - "14 cm — double the length only"
  answer: 2
  explanation: "Perimeter is the total distance around all four sides. A rectangle with length 7 and width 4 has sides of 7, 4, 7, and 4 (opposite sides are equal). Adding all four: 7 + 4 + 7 + 4 = 22 cm. Option A only adds two sides. Option B (7 × 4 = 28) calculates area — the space inside — not the distance around. Option D only doubles one side. The formula 2 × (7 + 4) = 22 gives the same correct answer."

- question: "A student computes 4 × 7 = 28 square centimeters for a rectangle with length 7 cm and width 4 cm. What measurement did the student calculate?"
  type: multiple-choice
  options:
    - "Perimeter — the distance around the rectangle"
    - "Area — the amount of space enclosed inside the rectangle"
    - "Both area and perimeter — they are the same for rectangles"
    - "Neither — you cannot use multiplication for rectangles"
  answer: 1
  explanation: "4 × 7 = 28 square centimeters is the area of the rectangle — how much surface is enclosed inside. Area is measured in square units (cm², m², ft²). Perimeter is 2 × 7 + 2 × 4 = 22 cm — the distance around the outside, measured in linear units (cm, m, ft). Confusing these two is one of the most persistent errors in geometry. They are different measurements, computed differently, used to answer different questions, and expressed in different units."

- question: "For a rectangle with length 5 and width 3, the perimeter equals 5 + 3 = 8 units."
  type: true-false
  answer: false
  explanation: "This is a very common error — adding only two sides instead of all four. A rectangle has four sides: two lengths and two widths. The perimeter is 5 + 3 + 5 + 3 = 16 units, or equivalently 2 × (5 + 3) = 16. Adding only length + width gives half the perimeter. Remember: perimeter is the distance all the way around the shape, which means you must account for every side."

- question: "Perimeter is measured in linear units (like cm or feet), not square units."
  type: true-false
  answer: true
  explanation: "Perimeter is a distance — how far you'd travel if you walked around the outside edge of a shape. Distance is measured in linear units: centimeters, meters, inches, feet. Area, by contrast, measures how much surface is enclosed, and is measured in square units (cm², m², ft²). Keeping this distinction clear matters for both calculation and interpretation: baseboard trim is measured in linear feet (perimeter), while carpet or flooring is measured in square feet (area)."

- question: "Why is the formula for the perimeter of a rectangle 2 × length + 2 × width, rather than just length × width?"
  type: short-answer
  answer: "Because perimeter is the sum of all four sides, not a product of two sides. A rectangle has two sides equal to the length and two equal to the width. Adding all four gives length + width + length + width, which is the same as 2 × length + 2 × width. Multiplying length × width gives area — the space inside — which is a completely different measurement."
  explanation: "The formula 2l + 2w is just a compressed way of adding all four sides of a rectangle: l + w + l + w = 2l + 2w. It is only a shorter way to write the same sum, and it comes straight from what perimeter means. Length × width is the area formula — it counts how many unit squares fit inside. These two formulas answer two completely different geometric questions about the same shape."
```

## Explainer

You've already worked with the general idea of perimeter — the total distance around the outside of a shape — by adding up all side lengths. Now you're focusing on two special shapes, **rectangles** and **squares**, where the side lengths follow predictable patterns that let you compute perimeter more efficiently.

For a rectangle with length 5 and width 3, the four sides are 5, 3, 5, and 3. Adding them: 5 + 3 + 5 + 3 = 16. Notice you're adding each dimension exactly twice. That pattern leads to a shortcut: **perimeter of a rectangle = 2 × length + 2 × width**, or equivalently 2 × (length + width). Both expressions are just compressed ways of adding all four sides. Use whichever feels more natural — they always give the same result.

A square is a rectangle where all four sides are equal. If one side is 6 units, perimeter = 6 + 6 + 6 + 6 = 24, or faster: **4 × side length**. This formula isn't a rule to memorize blindly — it falls directly out of the fact that you're adding the same number four times, which is what multiplication means. You already know multiplication, so one multiplication in place of adding four equal numbers just saves work.

An important distinction to keep clear: perimeter is a **linear measurement** — it's a distance, measured in units like centimeters or feet. Area, which you'll study soon, measures how much space is enclosed inside a shape — and uses square units. The perimeter of a room is how much baseboard trim you'd need along the walls; the area is how much flooring you'd need to cover the floor. Two different questions, two different measurements, both about the same shape. Keeping this distinction sharp now will prevent a very common confusion that trips students up for years.
