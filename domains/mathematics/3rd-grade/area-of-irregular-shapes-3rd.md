---
id: area-of-irregular-shapes-3rd
title: Area of Irregular Shapes Using Unit Squares
domain: mathematics
course: 3rd-grade
prerequisites:
- id: area-by-unit-squares-3rd
  type: hard
- id: area-as-multiplication-3rd
  type: soft
builds-toward:
- area-of-rectangles
tags:
- area
- shapes
- unit-squares
stage: concrete-operations
status: validated
---

# Area of Irregular Shapes Using Unit Squares

## Core Idea
The area of any shape can be found by counting unit squares that cover it. For shapes with irregular edges, students estimate by counting whole squares and combining partial squares. This bridges from concrete counting to the idea that area is a number of square units.

## How It's Best Learned
You need squared paper and a pencil. Keep the pencil point away from faces.

1. Draw a shape with 5 whole squares and 2 halves, each half cut from corner to corner. Two halves make one whole, so you have 6 squares.
2. Draw an L from two rectangles, 4 by 2 and 3 by 2. Find each area and add: 8 + 6 = 14.
3. An L is also a big rectangle with a corner missing. Try a new one: 5 by 4 without a corner of 2 by 1 is 20 − 2 = 18.
4. Trace your hand with the fingers closed. Count the squares wholly inside. That is the least the area can be.
5. Count every square the line touches as well. That is the most. The area lies between the two numbers.
6. Pair a large bit with a small one to come closer, and say about how many squares.

If you are stuck, color the squares that are wholly inside and count those. Then look at one bit at a time.

## Common Misconceptions
- You count each half as a whole. Color two halves and ask yourself how much that is.
- You leave the bits out. Ask of each one: is this part inside the shape?
- You count the edge instead of the inside. Color the inside first.
- You multiply the longest sides of an L. Look for the corner that is not there.
- You add the corner that is cut off. Ask: did the shape get larger or smaller?
- You want one exact number for a curve. Say a number that is too small and one that is too large.

## Questions

```yaml
- question: "A student measures an irregular shape by counting the tick marks around its outside edge and reports 'the area is 16.' What mistake did the student make?"
  type: multiple-choice
  options:
    - "They counted too many squares"
    - "They counted the way around, not the squares inside"
    - "They forgot to multiply length times width"
    - "16 is too small — irregular shapes always have larger areas"
  answer: 1
  explanation: "The student measured the perimeter — the total length of the shape's outline — not the area. Area is the number of unit squares covering the *interior* of the shape. Perimeter and area are two completely different measurements of the same shape: perimeter is about the boundary, area is about the space inside. Counting edge marks gives perimeter; counting square tiles inside gives area."

- question: "An irregular shape on grid paper has 9 complete unit squares inside it, and along the edges, 6 partial squares — each appearing to be roughly half of a unit square. What is the best estimate of the area?"
  type: multiple-choice
  options:
    - "9 square units — partial squares don't count"
    - "15 square units — count every partial square as a full square"
    - "12 square units — 9 whole squares, plus 3 more from pairing the halves"
    - "6 square units — only count the partial squares since they're on the boundary"
  answer: 2
  explanation: "The strategy for partial squares is to pair them: two roughly-half squares combine to make approximately one whole. Six half-squares ≈ 3 whole squares. So the estimate is 9 + 3 = 12 square units. Ignoring partial squares (option A) underestimates the area. Counting every partial as a full square (option B) overestimates. Option D ignores the whole squares entirely, which is backwards — whole squares are the most certain part of the count."

- question: "An oddly shaped blob drawn on grid paper has an area, even though you cannot use length × width to find it."
  type: true-false
  answer: true
  explanation: "Every flat shape has an area: how many unit squares cover it. Length × width gives it for a rectangle. An L can be cut into rectangles, and a blob you count and estimate."

- question: "A shape with a longer perimeter always has a greater area than a shape with a shorter perimeter."
  type: true-false
  answer: false
  explanation: "The perimeter does not tell you the area. A long, thin rectangle (like 1 × 20 units) has a perimeter of 42 units but an area of only 20 square units. A compact square (5 × 5) has a perimeter of 20 units but an area of 25 square units. The thin rectangle has a bigger perimeter but smaller area. This is why the two concepts must be kept strictly separate."

- question: "Why can't you use length × width to find the area of an irregular shape, and what do you do instead?"
  type: short-answer
  answer: "Length × width only works for rectangles, where all rows of squares are complete and equal. So it does not fit a whole irregular shape. If the shape can be cut into rectangles, multiply for each and add. For a blob, count the whole squares inside and pair up the bits."
  explanation: "Multiplying is a quick way to count the squares when every row has the same number. In an irregular shape the rows differ. You can still count, because area means how many unit squares cover the shape."
```

## Explainer

You already know how to find the area of a rectangle by counting unit squares — or by using multiplication as a shortcut. Now you are extending that idea to shapes that are not nice rectangles: blobs, L-shapes, irregular outlines, and anything with a curve or a jagged edge. The definition of area has not changed: **area is the number of unit squares needed to cover a shape completely, with no gaps and no overlaps**. What changes is that length × width does not fit the whole shape now. An L can be cut into two rectangles: find each and add, or take the missing corner away from the full rectangle. For blobs you count squares.

On grid paper, the strategy is to start with the easy part: count every **whole unit square** that falls entirely inside the shape. Give each one a checkmark so you do not lose track. Then look at the leftover spaces — the partial squares where the boundary of the shape cuts through a square, leaving only a piece of it inside. These partial squares are where estimating comes in. Pair the bits so that they make whole squares: two halves make one, and a large bit goes with a small one. Cross out each bit once it is paired. You are not getting an exact answer — you are getting a **reasonable estimate**, and that is appropriate for irregular shapes without perfect measurements.

Every flat shape has an area, and counting smaller squares gives a closer answer.
