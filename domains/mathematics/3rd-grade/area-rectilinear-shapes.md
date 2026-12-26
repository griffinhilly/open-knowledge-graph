---
id: area-rectilinear-shapes
title: Area of Rectilinear Shapes
domain: mathematics
course: 3rd-grade
prerequisites:
- id: area-by-counting-squares
  type: hard
- id: area-of-rectangles
  type: hard
builds-toward:
- area-of-parallelograms
- area-of-triangles
tags:
- area
- rectilinear
- decompose
- compound-shapes
stage: concrete-operations
status: validated
---

# Area of Rectilinear Shapes

## Core Idea
An L, a T and a flight of stairs have only square corners, and they are made of rectangles. You can cut such a shape into rectangles that do not overlap and leave nothing out, find the area of each and add. Or you can find the full rectangle around the shape and take away what is missing. A side without a number can be found from the sides across from it.

## How It's Best Learned
1. Draw an L on squared paper. Make it 10 wide and 8 high, with a corner 4 wide and 3 high gone.
2. Write a number on every side. Find the missing ones: 10 less 4 is 6, and 8 less 3 is 5.
3. Draw one line that cuts it into two rectangles. Color them in two colors. No place may have both colors, and none may stay white.
4. Multiply for each part and add: 8 × 6 = 48 and 5 × 4 = 20, which makes 68 squares.
5. Check with the full rectangle: 10 × 8 = 80, less 4 × 3 = 12, is 68 too.
6. Draw the plan of a small home and find its floor space.

If you are stuck, write the numbers on the drawing before you multiply. Ask which sides lie across from the empty one.

## Common Misconceptions
- You guess a side because it looks long. Work it out from the sides across from it.
- You keep the full side after the cut. For the L of 10 by 8, 8 × 6 + 5 × 10 counts a part twice, since the second part is only 4 wide.
- You leave a piece out. Color the parts and look for white.
- You add the corner that is gone. 80 + 12 is larger than the full rectangle, and that cannot be.
- You take the missing lengths off both sides first. 6 × 5 = 30 loses two whole strips, so take away only the corner.

## Questions

```yaml
- question: "An L is a rectangle of 10 by 8 squares with a corner of 4 by 3 squares cut out. Kim writes 80 + 12 = 92. What went wrong?"
  type: multiple-choice
  options:
    - "Nothing: the two numbers must be added"
    - "The corner is gone, so you take the 12 away"
    - "The full rectangle has 36 squares, not 80"
    - "You may only split an L; you may not take a piece away"
  answer: 1
  explanation: "The L cannot be larger than the full rectangle. 80 less 12 is 68 squares."

- question: "You split an L into two rectangles. You multiply without a slip, but the area is wrong. What is the most likely reason?"
  type: multiple-choice
  options:
    - "An L can never be split into two rectangles"
    - "One of the two parts has a wrong side length"
    - "You should have added the sides of each part"
    - "You should have multiplied the two areas with each other"
  answer: 1
  explanation: "After the cut a side is often shorter than before. Find the lengths without a number first."

- question: "To find the area of a rectilinear shape, you must always split it into rectangles and add the parts — the subtraction method is not a valid alternative."
  type: true-false
  answer: false
  explanation: "Both strategies are equally valid and always produce the same answer. The 'add the parts' method decomposes the shape into non-overlapping rectangles, computes each area, and sums them. The 'subtract the missing piece' method computes the area of a bounding rectangle and subtracts the rectangular notch. The choice between them depends on which side lengths are easier to work with — not on which method is more correct."

- question: "In an L, only one of the sides that run across has no number. You can find it from the other two."
  type: true-false
  answer: true
  explanation: "An L has three sides that run across. The long one is as long as the two short ones together. So if the long one is 10 and one short one is 4, the other is 6."

- question: "Why is finding the missing side lengths the most critical step when calculating the area of an L-shaped figure?"
  type: short-answer
  answer: "The missing side lengths define the dimensions of the component rectangles. Without them, you cannot compute any rectangle's area — you do not know what to multiply. In an L-shape, not all sides are labeled; you must derive the unlabeled lengths from the labeled ones by recognizing that opposite sides must account for the same total span. If you skip this step, every area calculation that follows will be based on wrong dimensions, no matter how accurately you apply length × width."
  explanation: "This step is where most errors in rectilinear area problems originate. The arithmetic (multiplication and addition or subtraction) is usually straightforward; the conceptual challenge is seeing that the shape's right-angle structure provides enough information to determine all missing lengths before any calculation begins."
```

## Explainer

An L, a T and a flight of stairs have only square corners. You can cut shapes like these into rectangles. Find the area of each rectangle, then add.

Here is an example. An L is 9 cm wide at the bottom and 4 cm wide at the top. It is 6 cm high on the left and 2 cm high on the right.

The step is not marked. The sides across from each other must come to the same length, so the step is 9 − 4 = 5 cm wide.

Now draw one line straight down from the inside corner. The left part is 4 cm wide and 6 cm high: 4 × 6 = 24 square cm. The right part is 5 cm wide and 2 cm high: 5 × 2 = 10 square cm. Together that is 34 square cm.

After you cut, check each part. Does it still have the full side, or only a piece of it?

You can also take away. A full rectangle around this L is 9 cm by 6 cm, which is 54 square cm. The missing corner is 5 cm by 4 cm, which is 20 square cm. 54 − 20 = 34 square cm. Both ways give the same number.

A shape with a hole, like a picture frame, works this way too. Take the full rectangle and take away the hole.
