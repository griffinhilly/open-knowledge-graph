---
id: area-of-rectangles
title: Area of Rectangles
domain: mathematics
course: 4th-grade
prerequisites:
- id: perimeter
  type: soft
- id: arrays
  type: soft
- id: area-by-counting-squares
  type: soft
- id: area-by-unit-squares-3rd
  type: hard
- id: area-by-counting-unit-squares
  type: hard
- id: arrays-2nd-grade
  type: soft
- id: multiplication-arrays-3rd
  type: soft
- id: multiplication-strategies-arrays-3rd
  type: soft
builds-toward:
- volume-of-rectangular-prisms
- measurement-conversions-customary
tags:
- measurement
- geometry
- area
- multiplication
stage: concrete-operations
status: validated
---
# Area of Rectangles

## Core Idea
Area is how much a flat shape covers, counted in squares. In a rectangle every row has the same number of squares, so area is length times width. The answer is in square units, such as square feet, because you count squares. If you know the area and one side, you can find the other side by dividing.

## How It's Best Learned
1. Draw a rectangle, 6 centimeters by 4, and fill it with squares of 1 centimeter.
2. How many are in a row? How many rows? Multiply, then count to check.
3. Draw the next one without squares and only write the sides. Find the area.
4. Go backward: the area is 48 square centimeters, one side is 6 centimeters. How long is the other?
5. Write the unit each time: square centimeters for the area, centimeters for the sides.
6. Cut a rectangle of 4 by 6 centimeters into two long thin halves. Lay them end to end by their short sides, so that it is 2 by 12. What stays the same? What changes? The way around grows from 20 to 28 centimeters.

Cut sitting down, with blunt scissors. Put them away after.

Look around you. What do you cover, and what do you go along?

Stuck? Draw just the first row and ask how many rows like it there are.

## Common Misconceptions
- You add two sides. That does not give the area: 8 by 5 is 40 squares, not 13. Draw the rows and count.
- You go once around. That does not give it either: it is 26 steps along the edge. Color the inside to see what is asked.
- You mix up feet and square feet. Feet measure a line, and square feet measure what is covered: 40 feet is a rope, 40 square feet is a floor.
- You think the same area means the same way around. 4 by 6 and 3 by 8 both cover 24 squares, but around them it is 20 and 22.
- You cut a shape into two rectangles and count a part twice. Count each part once.

## Questions

```yaml
- question: "A rectangle is 8 centimeters long and 5 centimeters wide. What is its area?"
  type: multiple-choice
  options:
    - "13 square centimeters"
    - "26 square centimeters"
    - "40 centimeters"
    - "40 square centimeters"
  answer: 3
  explanation: "5 rows of 8 squares are 40 squares, each 1 centimeter on every side. 40 centimeters would be a length. 13 comes from adding, and 26 is the way around."

- question: "Area and perimeter both measure the same property of a rectangle — they just use different formulas."
  type: true-false
  answer: false
  explanation: "Area and perimeter measure completely different things. Perimeter is the total length of the boundary — it is measured in linear units (cm, m, etc.) and tells you how far you would walk around the rectangle. Area is the amount of surface the rectangle covers — measured in square units (cm², m²) and tells you how many unit squares fit inside. Two rectangles can have the same perimeter but very different areas, and vice versa."

- question: "Explain in your own words why the area formula for a rectangle is length × width and not length + width."
  type: short-answer
  answer: "If you tile a rectangle with unit squares, the length tells how many squares are in a row, and the width tells how many rows there are. The number of squares is rows times squares in a row, and that is length times width. You may turn the drawing, and the product stays. Addition would only give the number of squares along two sides, not the full interior."
  explanation: "Multiplication counts the total entries in a rectangular array — this is the core model for what multiplication means. Area is arguably the most important physical application of this idea. Addition (length + width) is the wrong operation because it combines two measurements of different rows/columns rather than counting all squares across the entire grid."
```

## Explainer

How much carpet does a floor need? How much paint does a wall need? You want to know the area. You count squares, and in a rectangle there is a quick way.

Take one that is 6 centimeters long and 4 centimeters wide. Along the length 6 squares fit into a row, and there are 4 rows. 4 times 6 is 24, so the area is 24 square centimeters.

Area is length times width. It does not matter which one you say first. Why square? Because you count squares. 24 centimeters would be a piece of string.

The way around is different: 6 and 4 and 6 and 4 is 20 centimeters. Its name is perimeter.

You can go backward. The area is 48 square centimeters and one side is 6 centimeters. 6 times what is 48? The other side is 8 centimeters.

Cut a rectangle of 4 by 6 into two long thin halves and lay them end to end by their short sides. It covers as much as before, but the way around has grown from 20 to 28 centimeters. So two shapes can have the same area and not the same way around.

Before you start, ask: do I cover something, or go along it?
