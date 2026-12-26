---
id: area-and-perimeter-relationship-3rd
title: Relationship Between Area and Perimeter
domain: mathematics
course: 3rd-grade
prerequisites:
- id: area-of-rectangles
  type: hard
- id: perimeter-finding-regular-shapes-3rd
  type: hard
builds-toward:
- area-and-perimeter-problems
tags:
- area
- perimeter
- relationships
stage: concrete-operations
status: validated
---

# Relationship Between Area and Perimeter

## Core Idea
Area is the space inside a shape, and perimeter is the way around it. Two rectangles can have the same space inside and different ways around, or the same way around and different space inside. A long, thin rectangle has a long way around for little space. For the same way around, the one nearest to a square holds the most space.

## How It's Best Learned
1. Tie a string to a loop of 40 cm. Pull it into a thin rectangle, a fatter one and a square. The string stays the same, but the space inside changes.
2. Each time, write down both numbers: the way around and the space inside.
3. Go the other way. Draw 1 by 12, 2 by 6 and 3 by 4. All have 12 squares inside, but the ways around are 26, 16 and 14.
4. Cut a paper rectangle in two and put it together in another way. The paper is the same, but the way around can change.
5. When somebody says "always," look for one example that does not fit.

Never put string around your neck, and put it away after. Use blunt scissors, sitting down.

If you are stuck, multiply for the squares inside, add the sides for the way around, and write both numbers under the drawing.

## Common Misconceptions
- If one rectangle has a larger perimeter than another, it also has a larger area. (A 1×12 rectangle has perimeter 26 units and a 3×4 rectangle has perimeter 14 units, but both have an area of 12 square units.)
- Rectangles with the same perimeter have the same area. (A 1×7 rectangle and a 3×5 rectangle both have perimeter 16 units, but their areas are 7 and 15 square units.)
- A 4×4 square has equal area and perimeter because both come out to 16. (The perimeter is 16 units of length and the area is 16 square units. They measure different things, so the matching numbers do not make the two measures equal.)

## Questions

```yaml
- question: "Rectangle A is 1 by 12, rectangle B is 3 by 4. What is true?"
  type: multiple-choice
  options:
    - "The space inside is the same, the way around is not"
    - "The way around is the same, but the space inside is not"
    - "Both the space inside and the way around are the same"
    - "Neither the space inside nor the way around is the same"
  answer: 0
  explanation: "1 × 12 and 3 × 4 are both 12 squares. The ways around are 26 steps and 14 steps."

- question: "A farmer needs to buy fencing for a rectangular field and also sod to cover the ground inside. Which measurement does each purchase require?"
  type: multiple-choice
  options:
    - "Fencing requires area; sod requires perimeter"
    - "Fencing requires perimeter; sod requires area"
    - "Both fencing and sod require area"
    - "Both fencing and sod require perimeter"
  answer: 1
  explanation: "Fencing goes around the boundary of the field, so it depends on perimeter (the total length of all sides). Sod covers the interior surface, so it depends on area (the amount of space enclosed). This is the real-world meaning of the distinction: perimeter is for borders and boundaries; area is for surfaces and interiors. Confusing them leads to buying far too much or too little material."

- question: "Two rectangles can have the same area but different perimeters."
  type: true-false
  answer: true
  explanation: "This is the central insight of this topic. A 1×12 rectangle and a 3×4 rectangle both have area 12, but their perimeters are 26 and 14 respectively. The space inside can stay the same while the way around changes."

- question: "If you increase the perimeter of a rectangle, its area must also increase."
  type: true-false
  answer: false
  explanation: "Area and perimeter are independent — one can change while the other stays the same or even moves in the opposite direction. For example, a 1×7 rectangle has perimeter 16 and area 7; a 3×5 rectangle also has perimeter 16 but area 15. Or a 2×8 rectangle has perimeter 20 and area 16, while a 4×4 has perimeter 16 and area 16 — smaller perimeter, same area. A longer way around can go with more space, less space or the same space, so one number does not tell you the other."

- question: "Explain why area and perimeter are independent measurements, and give an example showing they can differ for same-area shapes."
  type: short-answer
  answer: "Area measures the interior space (length × width for rectangles); perimeter measures the total boundary length (sum of all sides). They measure different things, so they don't move together. Example: a 2×6 rectangle and a 3×4 rectangle both have area 12 square units, but perimeters of 16 and 14 respectively."
  explanation: "The independence comes from the fact that the same amount of interior space can be arranged into different shapes — long and thin, or short and wide — with very different boundary lengths. This is why real-world problems must specify which measurement they need: fencing (perimeter) and carpeting (area) are genuinely different questions even about the same physical space."
```

## Explainer

Perimeter is the way around a shape. Area is the space inside it. Think of a yard: the fence goes around, and the grass fills the inside.

One number does not tell you the other. A rectangle of 1 by 12 and a rectangle of 3 by 4 both hold 12 squares. But the ways around are 26 units and 14 units.

It works the other way too. A rectangle of 1 by 7 and one of 3 by 5 are both 16 units around. One holds 7 squares and the other holds 15.

With the same number of squares, a long thin rectangle has the longest way around. With the same way around, the rectangle nearest to a square holds the most squares.

If you cut a rectangle in two and put the pieces together in another way, the space inside stays the same. The way around can change.

You can keep one number and change the other. Rectangles of 6 by 4 and 8 by 3 both hold 24 squares, but they are 20 units and 22 units around. Rectangles of 6 by 4 and 7 by 3 are both 20 units around, but they hold 24 and 21 squares.

A 4 by 4 square is 16 units around and holds 16 squares. The number is the same, but it does not mean the same thing. So ask each time: do I want the edge or the inside?
