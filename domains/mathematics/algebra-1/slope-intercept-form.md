---
id: slope-intercept-form
title: Slope-Intercept Form
domain: mathematics
course: algebra-1
prerequisites:
  - id: slope-concept
    type: hard
  - id: literal-equations
    type: soft
builds-toward:
  - writing-linear-equations
  - graphing-linear-equations
  - parallel-and-perpendicular-slopes
  - systems-graphing
tags: [slope-intercept, linear-equations, graphing, y-intercept]
stage: abstract-reasoning
status: validated
---

# Slope-Intercept Form

## Core Idea
y = mx + b is the slope-intercept form of a line. The slope m is how much y changes when x grows by 1. The number b tells where the line crosses the y-axis: at the point (0, b). In a story, b is the amount at the start and m is what comes with each step. With 50 dollars once and 30 dollars a month, you get y = 30x + 50.

## How It's Best Learned
1. Take y = 2x + 1. Mark (0, 1), go 1 to the right and 2 up, and mark again. Draw the line.
2. Do it with y = −3x + 4: go 1 to the right and 3 down.
3. With y = (2/3)x − 2, go 3 to the right and 2 up.
4. Read m and b from y = 6 − 2x. The slope is the number at x, −2, and b is 6.
5. When y is not alone, solve for y. 3x + 2y = 12 gives 2y = −3x + 12. Then divide every term: y = −(3/2)x + 6.
6. Make up a story for y = 4x + 10. What is there at the start, and what comes each time?
7. Check any answer by putting one point in.

If you are stuck, put x = 0, and what is left is b.

## Common Misconceptions
- “In y = 5x + 2 the slope is 2.” The slope stands at x: it is 5.
- “In y = 6 − 2x the slope is 6.” Look for the x, not for the first number.
- “2y = 4x + 6 has slope 4.” y is not alone. Divide by 2 and the slope is 2.
- “4x + 2y = 10, so y = −2x + 10.” The 10 is divided too, which gives 5.
- “The y-intercept is the point 4.” A point has two numbers: (0, 4).
- “Every line has this form.” An upright (vertical) line such as x = 4 does not.

## Questions

```yaml
- question: "What is the slope of 3x + 2y = 12?"
  type: multiple-choice
  options: ["−2/3", "3", "−3", "−3/2"]
  answer: 3
  explanation: "2y = −3x + 12, so y = −(3/2)x + 6. The 3 is read before y stands alone, and −3 forgets to divide by 2."

- question: "A service costs 8 dollars a month and 15 dollars once at the start: y = 8x + 15. What does the 15 tell?"
  type: multiple-choice
  options: ["the cost of each further month", "the cost before the first month", "the total cost after 15 months", "the months until it is paid off"]
  answer: 1
  explanation: "At x = 0 it is y = 15. The 8 is what each month adds."

- question: "The line y = mx + b crosses the y-axis at the point (0, b)."
  type: true-false
  answer: true
  explanation: "On the y-axis x is 0, and m · 0 + b = b."

- question: "The line 4x + 2y = 10 has slope 4 and crosses the y-axis at 10."
  type: true-false
  answer: false
  explanation: "y is not alone yet. 2y = −4x + 10 gives y = −2x + 5: slope −2, crossing at 5."

- question: "What goes wrong if you read slope and y-intercept straight from 6x + 3y = 18?"
  type: short-answer
  answer: "You read 6 and 18. Solved for y it is y = −2x + 6, with slope −2 and y-intercept 6."
  explanation: "6x goes to the other side as −6x, then every term is divided by 3. Check the point x = 1: y = 4, and 6 · 1 + 3 · 4 = 18."
```

## Explainer

A line needs two facts: where it starts and how it moves. The form y = mx + b holds both.

The number b is the y at x = 0. That is where the line crosses the y-axis. The number m is the slope: the change in y for each 1 of x.

Think of a parking garage. You pay 5 dollars at the entry and 2 dollars for each hour. The cost is y = 2x + 5. The 5 is there before any time has passed. The 2 comes with every hour.

To draw this line, you mark (0, 5). Then you go 1 to the right and 2 up, and mark again. To read a line you see, look where it crosses the y-axis. Then count how far up or down it goes for 1 to the right.

The sign in front of a number belongs to it. In y = 6 − 2x the slope is −2 and b is 6. The order of the terms does not matter.

Here is a full example. Read and draw 3x + 2y = 12.

y is not alone yet, so solve for y.
Take 3x from both sides: 2y = −3x + 12.
Divide every term by 2: y = −(3/2)x + 6.
The slope is −3/2, and the y-intercept is 6.

To draw it, mark (0, 6). Go 2 to the right and 3 down, to (2, 3).

Check by putting (2, 3) into the first equation: 3 · 2 + 2 · 3 = 12. It fits.

Level (horizontal) lines have m = 0, so y = 4 is a level line. Upright lines cannot be written this way. A line such as x = 4 has an undefined slope: it has no slope, so there is no m to put in.
