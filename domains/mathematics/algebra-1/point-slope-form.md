---
id: point-slope-form
title: Point-Slope Form
domain: mathematics
course: algebra-1
prerequisites:
  - id: slope-concept
    type: hard
  - id: slope-intercept-form
    type: soft
builds-toward:
  - writing-linear-equations
  - parallel-and-perpendicular-slopes
tags: [point-slope, linear-equations, slope, writing-equations]
stage: abstract-reasoning
status: validated
---

# Point-Slope Form

## Core Idea
One point and the slope are enough to write a line: y − y₁ = m(x − x₁). Here m is the slope and (x₁, y₁) is a point you know. A line with slope 3 through (2, 5) is y − 5 = 3(x − 2). It is the slope formula, multiplied by x − x₁. Any point of the line will do.

## How It's Best Learned
1. Write the slope formula m = (y − y₁) / (x − x₁). Multiply both sides by x − x₁.
2. Take slope 3 and point (2, 5): y − 5 = 3(x − 2).
3. Use a point with negative numbers. For slope 2 and (−3, 4), write y − ( ) = 2(x − ( )) first. Then fill in: y − 4 = 2(x + 3).
4. Bring it to y = mx + b: y − 4 = 2x + 6, so y = 2x + 10.
5. Check with the point: 2 · (−3) + 10 = 4.
6. With two points, work out the slope first. Then use the easier point.
7. Read one backwards: y + 1 = 5(x − 6) goes through (6, −1).

If you are stuck, ask which x makes the parentheses 0.

## Common Misconceptions
- “Slope 2 through (−3, 4) is y − 4 = 2(x − 3).” x − (−3) is x + 3.
- “y − 3 = 4(x + 2) goes through (2, 3).” It goes through (−2, 3).
- “You must use the first of two points.” Either one gives the same line.
- “y − 7 = 3(x − 2) is y = 3x + 5.” The 3 also multiplies the 2: y = 3x + 1.
- “The 7 in (2, 7) is where it crosses the y-axis.” That is only so when x is 0.

## Questions

```yaml
- question: "A line goes through (−3, 4) with slope 2. Which equation is it?"
  type: multiple-choice
  options: ["y − 4 = 2(x − 3)", "y − 4 = 2(x + 3)", "y + 4 = 2(x + 3)", "y − 4 = 2x + 3"]
  answer: 1
  explanation: "y₁ = 4 and x₁ = −3, and x − (−3) = x + 3. The 2 belongs to the whole parentheses."

- question: "A line has slope 3 and goes through (2, 7). Where does it cross the y-axis?"
  type: multiple-choice
  options: ["at 7", "at 13", "at 1", "at −1"]
  answer: 2
  explanation: "y − 7 = 3(x − 2) gives y = 3x + 1. The 7 is the y at x = 2, and 13 comes from a wrong sign."

- question: "With two points given, either one may be used as (x₁, y₁)."
  type: true-false
  answer: true
  explanation: "The two equations look different, but both simplify to the same y = mx + b."

- question: "The line y − 3 = 4(x + 2) goes through (2, 3)."
  type: true-false
  answer: false
  explanation: "x + 2 is x − (−2), so it goes through (−2, 3). At x = 2 the y is 3 + 4 · 4 = 19."

- question: "Where does the point-slope form come from, and what must you know to use it?"
  type: short-answer
  answer: "From the slope formula m = (y − y₁) / (x − x₁), multiplied by x − x₁ on both sides. You need the slope and one point, or two points, which give the slope."
  explanation: "The numbers of the point are taken away from x and y. So a negative number shows up as plus."
```

## Explainer

You can pin down a line with two things: one point on it and its slope. Picture holding a ruler at the point and tilting it until the slope is right. Then there is only one line it can be.

The slope formula is m = (y − y₁) / (x − x₁). Here (x₁, y₁) is the point you know, and (x, y) is any other point of the line. Multiply both sides by x − x₁ and you get the point-slope form:
y − y₁ = m(x − x₁).

A plain case: slope 3 and point (2, 5) give y − 5 = 3(x − 2).

Here is a full example. Find the line through (−3, 4) and (1, 12).

First find the slope: (12 − 4) / (1 − (−3)) = 8/4 = 2.
Use the point (−3, 4): y − 4 = 2(x − (−3)).
So y − 4 = 2(x + 3).
Without parentheses: y − 4 = 2x + 6.
Add 4: y = 2x + 10.

Check it with the other point: 2 · 1 + 10 = 12. It fits.

The other point works too. It gives y − 12 = 2(x − 1), which is also y = 2x + 10.

The formula takes the number of the point away. So a −3 in the point shows up as + 3 in the parentheses.

You can also read an equation backwards. Find the x that makes the parentheses 0. That is the x of the point.

An upright (vertical) line has an undefined slope: it has no slope, so this form does not work for it. You write it as x = a number.
