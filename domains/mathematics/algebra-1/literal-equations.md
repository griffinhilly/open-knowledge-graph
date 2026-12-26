---
id: literal-equations
title: Literal Equations
domain: mathematics
course: algebra-1
prerequisites:
- id: solving-multi-step-equations
  type: hard
- id: equations-variables-both-sides
  type: soft
- id: variables-and-expressions-review
  type: soft
builds-toward:
- slope-intercept-form
- quadratic-formula
tags:
- literal-equations
- formulas
- rearranging
- solving
stage: abstract-reasoning
status: validated
---
# Literal Equations

## Core Idea
A formula ties several letters together. To solve it for one letter means to get that letter alone on one side. Treat the other letters like numbers, and undo the steps on both sides. So d = r · t becomes t = d / r, if r is not 0. The answer is an expression, and you can put numbers in whenever you need them.

## How It's Best Learned
1. Solve 3x + 6 = 21 and write each step.
2. Solve ax + b = c with the same steps. You get x = (c − b) / a, if a is not 0.
3. Take A = (1/2) · b · h and get h alone: h = 2A / b.
4. Test it. With b = 6 and h = 4 you get A = 12, and 2 × 12 / 6 is 4 again.
5. Try one with parentheses, y = 3(x − k). First divide, then add.
6. Try one where the letter stands twice: ax + bx = c. Take x out to get x(a + b) = c.

If you get stuck, write a small number above each letter except the one you want. Do the steps, then put the letters back.

## Common Misconceptions
- “There are no numbers, so I cannot solve it.” The answer is an expression, such as t = d / r.
- “w = P / 2 − 2l.” The whole side must be divided, so the 2l is halved too.
- You cannot always divide by a. You can do it only if a is not 0.
- “x = (c − bx) / a is solved.” The x still stands on both sides, so gather it first.

## Questions

```yaml
- question: "The area of a triangle is A = (1/2) · b · h. What is b?"
  type: multiple-choice
  options:
    - "b = 2A − h"
    - "b = 2A · h"
    - "b = 2A / h"
    - "b = A / (2h)"
  answer: 2
  explanation: "Double both sides to get 2A = b · h, then divide by h. Test it with b = 6, h = 4 and A = 12: 24 / 4 = 6."

- question: "Somebody says about d = r · t: “I cannot solve it for t, there are no numbers.” What would help them?"
  type: multiple-choice
  options:
    - "You always need a second equation with numbers."
    - "The answer may be an expression, t = d / r."
    - "Pick values for d and r before you begin."
    - "Only formulas with a plus sign can be turned."
  answer: 1
  explanation: "The steps are the same as with numbers. The result holds for each trip in which r is not 0."

- question: "To solve a formula for one letter, you treat all the other letters like numbers."
  type: true-false
  answer: true
  explanation: "They stand for numbers, only you do not know yet for which. So the usual steps work."

- question: "P = 2l + 2w gives w = P / 2 − 2l."
  type: true-false
  answer: false
  explanation: "The whole side is halved, so 2l becomes l: w = P / 2 − l. With P = 24 and l = 7 that is 5, and 2 × 7 + 2 × 5 = 24."

- question: "In ax + b = cx + d the letter x stands on both sides. How do you solve for x, and what must be true of a and c?"
  type: short-answer
  answer: "Gather to get ax − cx = d − b. Take x out: x(a − c) = d − b. Divide: x = (d − b) / (a − c). The numbers a and c must not be equal."
  explanation: "If a = c, you would divide by 0. The x-terms cancel, and there is either no solution or each number is one."
```

## Explainer

A formula is an equation with several letters. One you may know is d = r · t: distance equals speed times time.

Sometimes you want a different letter alone. You use the same steps as with numbers. To solve 3x + 12 = 27, you take 12 away and divide by 3. To solve ax + b = c, you take b away and divide by a.

Here is a full example. The perimeter of a rectangle is P = 2l + 2w. Solve for w.

Take 2l away from both sides:
P − 2l = 2w

Divide the whole side by 2:
w = (P − 2l) / 2

Check with numbers. With l = 7 and w = 5, the perimeter is 24. Put P = 24 and l = 7 back in: (24 − 14) / 2 = 5. It matches.

The area of a triangle works the same way. In A = (1/2) · b · h, double both sides and divide by b to get h = 2A / b. With b = 6 and A = 12 the height is 4.

Watch for one slip. Writing P / 2 − 2l divides only one part. For the same rectangle it gives −2, and no side is that long.

Sometimes the letter stands twice, as in ax + b = cx + d. Gather the x-terms and take x out: x(a − c) = d − b. Then divide by a − c, which must not be 0.

This is a general rule. Before you divide by a letter, say that it is not 0.

Why do all this? One turned formula answers the same question for every rectangle. You only put in new numbers. Later in this course, the quadratic formula is made in the same way.
