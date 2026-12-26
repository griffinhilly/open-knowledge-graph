---
id: writing-linear-equations
title: Writing Linear Equations
domain: mathematics
course: algebra-1
prerequisites:
  - id: slope-concept
    type: hard
  - id: slope-intercept-form
    type: hard
  - id: point-slope-form
    type: hard
builds-toward:
  - systems-word-problems
  - parallel-and-perpendicular-slopes
tags: [writing-equations, linear, slope, modeling]
stage: abstract-reasoning
status: validated
---

# Writing Linear Equations

## Core Idea
Two facts fix a line, and from them you can write its equation. With slope and y-intercept, write y = mx + b at once. With slope and any other point, use y − y₁ = m(x − x₁), or put the point into y = mx + b and find b. With two points, work out the slope first. In a story, look for what is there at the start and what comes with each step.

## How It's Best Learned
1. Slope 2, crossing at 5: y = 2x + 5.
2. Slope 3 through (4, 7): 7 = 3 · 4 + b, so b = −5 and y = 3x − 5. Do it with the point-slope form too.
3. Points (2, 1) and (6, 9): the slope is 8/4 = 2, then 1 = 2 · 2 + b, so y = 2x − 3.
4. In a table, take two rows as two points. The x column may jump by more than 1.
5. For a story, write “x is …, y is …” with units. Which number comes each time, and which is there at the start?
6. Two points with the same x give the line x = that number.
7. Test by putting both given points into the result.

If you are stuck, draw a rough picture.

## Common Misconceptions
- “Slope 3 through (4, 7) is y = 3x + 7.” The 7 is the y at x = 4, not at x = 0.
- “From (2, 3) and (8, 6) the slope is 6/3.” Rise over run gives 3/6.
- “50 dollars to come and 75 an hour: y = 50x + 75.” The hourly price goes with x.
- “18 cm after 4 weeks, so the start is 18.” Go back 4 weeks first.
- “Every line can be written with y = mx + b.” An upright (vertical) line is x = a number.
- “One point fits, so the equation is right.” Test the second point too.

## Questions

```yaml
- question: "A line has slope 3 and goes through (4, 7). Which equation is it?"
  type: multiple-choice
  options: ["y = 3x + 7", "y = 3x + 4", "y = 3x − 5", "y = 7x + 3"]
  answer: 2
  explanation: "Put x = 4 in: 3 · 4 − 5 = 7. The 7 is the y at x = 4, not where the line crosses the y-axis."

- question: "A taxi costs 3 dollars at the start and 2.50 dollars a mile: c = 2.5m + 3. What does the 3 tell?"
  type: multiple-choice
  options: ["the cost for each mile, the slope", "the cost at 0 miles, the intercept", "the miles that you get for free", "the cost of a ride of 3 miles"]
  answer: 1
  explanation: "At m = 0 it is c = 3. The slope 2.5 is what each mile adds."

- question: "Two different points with different x are enough to write the equation of a line."
  type: true-false
  answer: true
  explanation: "They give the slope, and then either point gives b. Two points with the same x lie on an upright line, x = a number."

- question: "To write the equation of a line, you must be told where it crosses the y-axis."
  type: true-false
  answer: false
  explanation: "Slope 4 and the point (3, 11) are enough: y − 11 = 4(x − 3), which is y = 4x − 1."

- question: "You know the slope and one point that is not on the y-axis. Show two ways to the equation with slope 2 and (3, 10)."
  type: short-answer
  answer: "One way: y − 10 = 2(x − 3), so y = 2x + 4. Another way: 10 = 2 · 3 + b, so b = 4 and y = 2x + 4."
  explanation: "Both are right, so choose the one where you make fewer slips."
```

## Explainer

You can graph a line from its equation. Now go the other way: from facts to the equation.

There are three common cases. You may know the slope and b. You may know the slope and a point. Or you may know two points.

Here is a full example. Renting a boat costs 26 dollars for 2 hours and 44 dollars for 5 hours, on a straight line.

Let x be the hours and y the dollars.
The two points are (2, 26) and (5, 44).
Slope: (44 − 26) / (5 − 2) = 18/3 = 6 dollars an hour.
Then 26 = 6 · 2 + b, so b = 14.
The equation is y = 6x + 14.

Check by putting the other point in: 6 · 5 + 14 = 44. It fits.

The numbers tell a story. You pay 14 dollars before the first hour and 6 dollars for each hour.

A common trap is to divide 26 by 2. That would be right only if the price began at 0.

Some words point to the slope: each, per, every, a week. Other words point to b: at the start, once, to begin with.

An amount from later on is a point, not the start. If a plant is 18 cm tall after 4 weeks, 18 is not b.

With two points that have the same x, the line is upright. Its slope is undefined: it has no slope, so you write x = a number.
