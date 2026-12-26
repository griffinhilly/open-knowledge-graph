---
id: proportional-relationships
title: Proportional Relationships
domain: mathematics
course: prealgebra
prerequisites:
  - id: proportions
    type: hard
  - id: unit-rates
    type: hard
  - id: coordinate-plane-all-four-quadrants
    type: soft
builds-toward:
  - slope-concept
  - direct-and-inverse-variation
  - graphing-linear-equations
tags: [proportional, relationships, constant-of-proportionality, graphing]
stage: abstract-reasoning
status: validated
---

# Proportional Relationships

## Core Idea
y is **proportional** to x when y ÷ x is the same number for every pair.
That number k is the **constant of proportionality**, or unit rate. The graph of y = kx is a straight line through (0, 0).
At 12 dollars an hour, dollars ÷ hours is 12 for 1, 2 or 3 hours.
A start amount breaks this, even though the graph stays straight.

## How It's Best Learned
1. Pick a story with a fixed rate, such as 4 dollars a pound. Make a table for 1, 2, 3 and 5 pounds.
2. Divide y by x in each row. It is always 4, and this is k.
3. Draw the points on squared paper and join them. The line goes through (0, 0).
4. Write y = 4x. Find the 4 in the table, on the graph (the height at x = 1) and in the equation.
5. Now add a start amount of 3 dollars for a basket. The costs are 7, 11, 15 and 23. The ratios differ, and the line starts at 3.
6. For each new story, ask if y ÷ x is always the same, and if y is 0 when x is 0.

If you are stuck, find y for x = 1 first.

## Common Misconceptions
- “A straight line always means proportional.” It must also go through (0, 0).
- “The first two ratios match, so the table is proportional.” Check every row.
- “The table has no row for 0, so I cannot tell.” Equal ratios in every row are enough for the pairs shown.
- “k is where the line starts.” A proportional line starts at 0, and k is how much y goes with 1 of x.
- “From 3 and 12, k is 12 − 3.” Divide: 12 ÷ 3 = 4.

## Questions

```yaml
- question: "A table has x = 1, 2, 3 and y = 3, 6, 10. Is y proportional to x?"
  type: multiple-choice
  options:
    - "yes, two of the three ratios are equal to 3"
    - "no, the ratios y/x are not all equal"
    - "yes, y goes up whenever x goes up"
    - "no, the table does not start with x = 0"
  answer: 1
  explanation: "3/1 = 3 and 6/2 = 3, but 10/3 is about 3.33. Two equal ratios are not enough, and going up is not enough. A table need not show x = 0."

- question: "Every straight line on a graph shows a proportional relationship."
  type: true-false
  answer: false
  explanation: "The line must also go through (0, 0). The line y = 2x + 1 is straight, but at x = 0 it is at 1. Its ratios 3/1 and 5/2 are not equal."

- question: "A table shows x = 4, 6, 10 and y = 14, 21, 35. How do you find k, and what is it?"
  type: short-answer
  answer: "Divide any y by its x: 14/4 = 21/6 = 35/10 = 3.5."
  explanation: "The ratio is the same in every row, so y = 3.5x. The number k tells how much y goes with 1 of x."
```

## Explainer

You already know a proportion such as 3/4 = x/12. Now the same ratio holds for a whole list of pairs. Then y is **proportional** to x.

Here is a worked example. 3 notebooks cost 7.50 dollars, and each costs the same.

Make a table of notebooks and dollars:
1 notebook, 2.50
3 notebooks, 7.50
4 notebooks, 10
6 notebooks, 15
Divide dollars by notebooks in each row. You always get 2.50. This number is k, the **constant of proportionality**. The equation is y = 2.5x.

Now find the cost of 9 notebooks:
2.5 × 9 = 22.50 dollars
Check it another way. 9 notebooks are 3 times 3 notebooks, and 3 × 7.50 = 22.50.

On a graph, the points (1, 2.5), (4, 10) and (6, 15) lie on a straight line through (0, 0). The line starts there because no notebooks cost nothing.

You can see k in three places. In the table it is y ÷ x. On the graph it is the height at x = 1. In the equation it is the number in front of x. A steeper line has a larger k.

Now suppose the shop adds 4 dollars for delivery. 1 notebook costs 6.50, and 4 cost 14. The ratios are 6.50 and 3.50, so they differ. The line is still straight, but it starts at 4. This is not proportional.

The side and area of a square are not proportional either. Sides 1, 2 and 3 give areas 1, 4 and 9, and the graph bends.

Ask two questions of any table or story. Is y ÷ x the same every time? Is y zero when x is zero?
