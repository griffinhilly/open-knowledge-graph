---
id: standard-form-linear-equations
title: Standard Form of Linear Equations
domain: mathematics
course: algebra-1
prerequisites:
  - id: slope-intercept-form
    type: hard
  - id: literal-equations
    type: soft
builds-toward:
  - systems-elimination
  - graphing-linear-equations
tags: [standard-form, linear-equations, Ax-By-C, intercepts]
stage: abstract-reasoning
status: validated
---

# Standard Form of Linear Equations

## Core Idea
Standard form has both letters on one side: Ax + By = C, as in 3x + 5y = 45. Most books want whole numbers for A, B and C, and A above 0. It fits stories with two kinds of things and one total: 3 dollars for each x and 5 dollars for each y make 45 dollars. The crossings with the axes are quick to find: y = 0 gives 3x = 45, and x = 0 gives 5y = 45.

## How It's Best Learned
1. Take 4x + 3y = 24. Put y = 0 and get x = 6. Put x = 0 and get y = 8. Mark both points and draw the line.
2. Test a third point: (3, 4) gives 12 + 12 = 24.
3. Solve for y: 3y = −4x + 24, so y = −(4/3)x + 8. The slope is −4/3.
4. Go the other way. Start with y = (2/3)x − 4. Times 3 gives 3y = 2x − 12, and then 2x − 3y = 12.
5. Multiply every term, on both sides.
6. Write a story with two kinds of coins and one sum.

If you are stuck, put 0 in for one letter.

## Common Misconceptions
- “4x + 3y = 24 crosses the x-axis at 4.” Put y = 0, and x = 6. This is the x-intercept. It works for every form: y = 2x − 8 gives 0 = 2x − 8, so x = 4.
- “The slope of 6x + 5y = 30 is 6.” Solve for y: the slope is −6/5.
- “2x + 3y = 7 is the same as 4x + 6y = 7.” The 7 must be doubled too.
- “y = 3x − 8, so 3x + y = 8.” It is 3x − y = 8.
- “−3x + 6y = 12 is wrong.” It is a right equation. Most books turn the signs so that x has a positive number: 3x − 6y = −12.

## Questions

```yaml
- question: "Where does 4x + 3y = 24 cross the x-axis?"
  type: multiple-choice
  options: ["at x = 8", "at x = 6", "at x = 4", "at x = 24"]
  answer: 1
  explanation: "On the x-axis y is 0, so 4x = 24. The 8 belongs to the y-axis, and 4 is only the number at x."

- question: "You want to solve 3x + 2y = 12 and x − 2y = 4 together. What does their form make easy?"
  type: multiple-choice
  options: ["Reading off both slopes: 3 and 1.", "Seeing that they have no common point.", "Adding them: +2y and −2y cancel.", "Dividing both of them by 2 at once."]
  answer: 2
  explanation: "The sum is 4x = 16, so x = 4 and y = 0. The slopes are not 3 and 1, because y does not stand alone."

- question: "2x + 3y = 7 and y = −(2/3)x + 7/3 are two different lines."
  type: true-false
  answer: false
  explanation: "Solve the first for y: 3y = −2x + 7, so y = −(2/3)x + 7/3. It is one line in two forms."

- question: "In 3x + 5y = 45 you find both crossings by putting 0 in for one letter at a time."
  type: true-false
  answer: true
  explanation: "y = 0 gives x = 15, and x = 0 gives y = 9."

- question: "When is Ax + By = C handier than y = mx + b, and when is it not?"
  type: short-answer
  answer: "It is handier for both crossings, for adding two equations and for stories with two kinds and one total. It is less handy when you want the slope or the start."
  explanation: "Both forms describe the same line, so choose the one that fits the question."
```

## Explainer

A line can be written in more than one form. The points on it stay the same. Standard form puts both letters on one side: Ax + By = C.

It often comes from a story. Say x tickets cost 3 dollars each and y tickets cost 5 dollars each. Together they cost 45 dollars. That gives 3x + 5y = 45.

The crossings with the axes tell you something here. Put y = 0 and x is 15: you could buy 15 of the first kind alone. Put x = 0 and y is 9: you could buy 9 of the second kind alone.

Here is a full example. Bring y = (2/3)x − 4 into standard form.

Multiply every term by 3: 3y = 2x − 12.
Take 2x away from both sides: −2x + 3y = −12.
Most books want a positive number at x. So multiply by −1: 2x − 3y = 12.

Check it with a point. In the first form, x = 6 gives y = (2/3) · 6 − 4 = 0. In the last form, 2 · 6 − 3 · 0 = 12. It fits.

Try a second point. At x = 0 you get y = −4, and 2 · 0 − 3 · (−4) = 12.

To find the slope, solve for y again. Then you can read it at x.

When the line goes through (0, 0), both crossings are the same point. Find one more point before you draw.

Upright (vertical) lines fit this form too. The line x = 4 is the same as 1x + 0y = 4.
