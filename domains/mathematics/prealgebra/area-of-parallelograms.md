---
id: area-of-parallelograms
title: Area of Parallelograms
domain: mathematics
course: prealgebra
prerequisites:
- id: area-of-rectangles
  type: hard
- id: area-and-perimeter-problems
  type: soft
- id: area-rectilinear-shapes
  type: soft
- id: area-as-multiplication-3rd
  type: hard
builds-toward:
- area-of-triangles
- area-of-trapezoids
- surface-area-intro
tags:
- area
- parallelograms
- geometry
- measurement
stage: abstract-reasoning
status: validated
---
# Area of Parallelograms

## Core Idea
The area of a parallelogram is its base times its height:
A = b × h
The “height” is the straight distance from the base to the side across, at a right angle. It is not the slanted side. You can see why: cut a triangle off one end and move it to the other. You get a rectangle with the same base and the same height.

## How It's Best Learned
1. Draw a parallelogram on squared paper with base 8 and height 5. Move the top 3 boxes to the right.
2. Draw a line straight down from the left end of the top. Cut off the triangle and move it to the other end. Sit at a table and use blunt scissors, or fold and tear.
3. Count. The rectangle has 8 × 5 = 40 boxes, and nothing was lost.
4. Measure the slanted side. It is longer than 5, so 8 times that would be too much.
5. Turn the sheet and take the other side as the base. Draw the height that belongs to it.

If you are stuck, look for the small square that marks a right angle. The line with that mark is the height.

## Common Misconceptions
- “Base 8, slanted side 6, so the area is 48.” You need the height. With height 5 the area is 40.
- “The base is the side at the bottom.” Any side can be the base, but each has its own height.
- “The height must lie inside.” When the shape leans far, it stands outside. It is the distance between the two parallel lines.
- “You have to halve it.” Half is for triangles.
- “Leaning makes the area larger.” With the same base and height, the area stays the same.

## Questions

```yaml
- question: "A parallelogram has a base of 8 cm, a slanted side of 6 cm and a height of 5 cm. What is its area?"
  type: multiple-choice
  options:
    - "48 cm²"
    - "40 cm²"
    - "28 cm²"
    - "20 cm²"
  answer: 1
  explanation: "Area is base times height: 8 × 5 = 40 cm². The number 48 uses the slanted side. 28 is the distance around, 2 × (8 + 6), which is in cm and not cm². 20 takes half, which is for triangles."

- question: "Why does the area formula use the height and not the slanted side?"
  type: multiple-choice
  options:
    - "Because the slanted side is very hard to measure exactly"
    - "Because moving a triangle makes a rectangle that tall"
    - "Because the slanted side belongs to the triangle formula"
    - "Because the height is always the longest line in the shape"
  answer: 1
  explanation: "Cutting off a triangle and moving it keeps the area. The new rectangle has the same base, and its other side is the height. In a leaning shape the height is shorter than the slanted side, not longer."

- question: "The formula for the area of a parallelogram is different from the formula for the area of a rectangle."
  type: true-false
  answer: false
  explanation: "Both rules are base times height. Cut a triangle off a parallelogram and move it to the other end, and you have a rectangle. It has the same base, the same height and the same area. So the rule has to be the same."

- question: "The triangle area formula A = ½bh is derived from the parallelogram formula because two identical triangles can be joined to form a parallelogram with the same base and height."
  type: true-false
  answer: true
  explanation: "Copy the triangle and give the copy a half turn (180 degrees). The two fit along a shared side and make a parallelogram with the same base and height. So the triangle is half of it: A = ½ × b × h. You can rebuild the triangle rule this way."

- question: "When a parallelogram leans, why does base times slanted side give too much? And why is base times height right?"
  type: short-answer
  answer: "When the shape leans, the slanted side is longer than the height. Together with the height it makes a right triangle, and in that triangle the slanted side is the longest. Base times height is right because a triangle can be moved from one end to the other. This gives a rectangle with the same base and height."
  explanation: "Only in a rectangle are the side and the height the same. The same idea of moving pieces gives the rules for triangles and trapezoids."
```

## Explainer

Think of a stack of cards. From the side it is a rectangle. Push it, and it leans. No card was added or lost, so the area of the side view is the same. The base and the height are the same too.

A “parallelogram” is a four-sided shape whose opposite sides are parallel. You can turn one into a rectangle. Draw a parallelogram that leans to the right. Cut straight down from the left end of the top. You have cut off a triangle. Slide it to the right end. Now you have a rectangle, and no paper was lost. So:

A = b × h

Here b is the base, the side you choose. And h is the “height.” It is the straight distance from the base to the parallel side, at a right angle. The slanted side is longer than the height. If the shape leans very far, the height stands outside it. Then make the base line longer and measure from there.

A frame of four sticks behaves differently. When you push it, its sides keep their length, so its height shrinks. Then the area shrinks too.

Worked example. A parallelogram has a base of 12 cm, a slanted side of 10 cm and a height of 8 cm. What is its area?

Choose the base: the side of 12 cm. Find the line at a right angle to it: that is the height, 8 cm. Multiply:

12 × 8 = 96 square cm

Check whether that makes sense. A rectangle with sides 12 and upright sides 10 would have:

12 × 10 = 120 square cm

The leaning shape must have less than that, and 96 is less.

The same shape has a second base. Take the side of 10 cm as the base. The area is still 96, so the height that belongs to this side is:

96 ÷ 10 = 9.6 cm

So every base has its own height. Before you multiply, ask whether your two numbers meet at a right angle.

What comes next builds on this. A triangle is half of a parallelogram with the same base and height. Once you can see the rectangle inside the parallelogram, you can find the triangle rule yourself.
