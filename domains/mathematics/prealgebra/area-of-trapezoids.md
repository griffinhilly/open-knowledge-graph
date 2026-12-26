---
id: area-of-trapezoids
title: Area of Trapezoids
domain: mathematics
course: prealgebra
prerequisites:
- id: area-of-parallelograms
  type: hard
- id: area-of-triangles
  type: soft
- id: adding-fractions-unlike-denominators
  type: soft
builds-toward:
- surface-area-intro
tags:
- area
- trapezoids
- geometry
- measurement
stage: abstract-reasoning
status: validated
---
# Area of Trapezoids

## Core Idea
A trapezoid has two parallel sides, its bases, b₁ and b₂.
Its height h is the distance straight across between them, not a slanted side.
The area is half of the base sum times the height: A = 1/2 (b₁ + b₂) h.
That is the same as the mean of both bases times the height.
The reason is that two equal trapezoids make a parallelogram.

## How It's Best Learned
1. Draw a trapezoid on squared paper with bases of 8 and 4 boxes and a height of 5.
2. Color the two parallel sides. Draw the height at a right angle to them.
3. Add the bases, 12. Take half, 6. Times the height, that is 30 boxes.
4. Cut out two equal ones. Turn one upside down and join them along a slanted side. You get a parallelogram 12 long and 5 high, with 60 boxes. One trapezoid is half.
5. Draw one that lies on its side, with upright bases, and do the same.
6. Go backward. The area is 30 and the bases are 4 and 6. How high is it?

If you are stuck, ask which two sides would never meet.

## Common Misconceptions
- “The height is the slanted side.” The height goes straight across at a right angle.
- “The bases are the two longest sides.” The bases are the two parallel sides.
- “(5 + 9) × 4 = 56 is the area.” That counts two trapezoids, so one has 28.
- “I work out 5 + 9 ÷ 2.” Add first, then halve: (5 + 9) ÷ 2 = 7.
- “With the mean of the bases you still have to halve.” The mean already holds the half.

## Questions

```yaml
- question: "A trapezoid has parallel sides of 5 cm and 11 cm, slanted sides of 5 cm each and a height of 4 cm. What is its area?"
  type: multiple-choice
  options:
    - "64 square cm"
    - "32 square cm"
    - "20 square cm"
    - "40 square cm"
  answer: 1
  explanation: "The mean of the bases times the height is (5 + 11) ÷ 2 × 4 = 32. The answer 64 forgets the half. The answer 20 uses the slanted sides as bases. The answer 40 uses a slanted side as the height."

- question: "You join two equal trapezoids into a parallelogram. What does this show about the area of one?"
  type: multiple-choice
  options:
    - "It is half of (b₁ + b₂) × h."
    - "It is all of (b₁ + b₂) × h."
    - "It is half of b₁ × b₂."
    - "It is b₁ × h."
  answer: 0
  explanation: "One is turned upside down and pushed against a slanted side. A long and a short base then lie in one line. So the parallelogram has the base b₁ + b₂ and the height h. It holds two equal pieces, and one piece has half."

- question: "In the formula A = (1/2)(b₁ + b₂)h, b₁ and b₂ are always the two longest sides of the trapezoid."
  type: true-false
  answer: false
  explanation: "The letters b₁ and b₂ stand for the two parallel sides, however long they are. The height is the distance between them, at a right angle. A slanted side can be longer than a base, and it still does not count."

- question: "If both bases are equal, the trapezoid rule gives the same as base times height."
  type: true-false
  answer: true
  explanation: "With two equal bases b, (b + b) ÷ 2 × h = b × h. Some books count a parallelogram as a trapezoid. Others say a trapezoid has only one pair of parallel sides. The rule works either way."

- question: "How do two equal trapezoids explain the area rule?"
  type: short-answer
  answer: "Turn one upside down and join it to the other along a slanted side. They make a parallelogram with base b₁ + b₂ and height h, and one trapezoid is half of it."
  explanation: "The parallelogram has the area (b₁ + b₂) × h. Turning a copy by half a circle puts a short base beside a long one. Joined along a base, the two would make another figure."
```

## Explainer

Many things have two edges that run side by side but differ in length. A table top or a paper bag can look like that.

Such a shape is a **trapezoid**. Its two parallel sides are the **bases**, written b₁ and b₂. Parallel sides never meet, however long you make them. The **height**, h, is the distance straight across from one base to the other. A slanted side is not the height.

Books differ on one point. Some count a parallelogram as a trapezoid, and others do not. The area rule works for it either way.

Where does the rule come from? Picture a second trapezoid just like the first. Turn it upside down and join the two along a slanted side. Now a long base and a short base lie in one line. The new shape is a parallelogram. Its base is b₁ + b₂, and its height is h. So its area is (b₁ + b₂) × h. One trapezoid is half of that:
A = 1/2 (b₁ + b₂) h

You can also say it this way. Take the mean of the two bases, then multiply by the height.

Here is a worked example. A wall stands under a sloping roof. It is 7 feet high at one end, 11 feet high at the other and 8 feet wide. How large is the wall?

The two upright edges are parallel, so they are the bases. The distance between them, 8 feet, is the height in the rule.
Add the bases:
7 + 11 = 18
Take half:
18 ÷ 2 = 9
Multiply by the height:
9 × 8 = 72 square feet

Check with two rectangles. One that is 7 by 8 has 56 square feet. One that is 11 by 8 has 88. The number 72 lies halfway between.

The rule covers other shapes too. With equal bases it becomes b × h. With one base of 0, the shape is a triangle, and the area is half of b × h.
