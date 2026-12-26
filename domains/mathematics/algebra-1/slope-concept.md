---
id: slope-concept
title: Slope of a Line
domain: mathematics
course: algebra-1
prerequisites:
- id: coordinate-plane-intro
  type: hard
- id: unit-rates
  type: hard
- id: dividing-integers
  type: hard
- id: coordinate-plane-all-four-quadrants
  type: soft
- id: function-tables
  type: soft
- id: proportional-relationships
  type: soft
builds-toward:
- slope-intercept-form
- point-slope-form
- parallel-and-perpendicular-slopes
tags:
- slope
- rate-of-change
- linear
- graphing
stage: abstract-reasoning
status: validated
---
# Slope of a Line

## Core Idea
Slope tells how steep a line is and which way it goes. It is rise over run: the change in y divided by the change in x between two points. In letters, m = (y₂ − y₁) / (x₂ − x₁), and it tells how much y changes when x grows by 1. A positive slope goes up from left to right, and a negative one goes down. A level line, also called horizontal, has slope 0. An upright line, also called vertical, has no slope, because you cannot divide by 0. School says its slope is undefined.

## How It's Best Learned
1. Draw a line through (1, 2) and (5, 10) on squared paper.
2. Count 4 to the right and 8 up. The slope is 8/4 = 2.
3. Check with the formula: (10 − 2) / (5 − 1) = 2.
4. Take the points the other way round: (2 − 10) / (1 − 5) = 2 again.
5. Draw a falling line through (0, 6) and (3, 0). The slope is −6/3 = −2.
6. Draw a level line and an upright line. Write rise and run beside each.
7. Make a table where x goes up by 5 and y by 2. The slope is 2/5, not 2.

If you are stuck, put a finger on the left point, go across first, then up or down.

## Common Misconceptions
- “Slope is run over rise.” Rise comes first: the change in y divided by the change in x.
- “(9 − 3) / (1 − 5) is fine.” Begin with the same point above and below.
- “An upright line has slope 0.” Its run is 0, so it has no slope. A level line has slope 0.
- “Slope −5 is less steep than slope 2.” The sign shows the direction, and 5 down for each 1 across is steeper than 2 up.
- “y goes up by 2 in the table, so the slope is 2.” Divide by the step in x as well.
- “Points farther apart give a greater slope.” Rise and run grow together.

## Questions

```yaml
- question: "Which sentence about slope is true?"
  type: multiple-choice
  options: ["An upright line has the slope 0.", "A level line has no slope at all.", "A line with a negative slope goes down from left to right.", "Of two lines, the steeper one always has the greater slope."]
  answer: 2
  explanation: "With a negative slope, y falls while x grows. An upright line has no slope, and a level line has slope 0. A slope of −5 is steeper than 1, although −5 is less than 1."

- question: "If you divide run by rise, you get the slope turned over: 1/2 instead of 2."
  type: true-false
  answer: true
  explanation: "With rise 4 and run 2 the slope is 4/2 = 2. Run over rise is 2/4 = 1/2, the reciprocal, which belongs to another line."

- question: "For (2, 5) and (6, 13), one person writes (13 − 5) / (6 − 2) and another writes (5 − 13) / (2 − 6). Why do both get the same slope?"
  type: short-answer
  answer: "Both get 2. The second person turned both subtractions around, so both signs change: −8 / −4 = 8/4 = 2."
  explanation: "The slope belongs to the line, not to the order of the points. Only mixing the order, one way above and the other way below, gives the wrong sign."
```

## Explainer

A hill, a ramp and a line on paper can be steep or gentle. They can go up or down. Slope puts both of these in one number.

The number is rise over run. The rise is the change in y. It is negative when the line goes down. The run is the change in x.

Here is a full example. Find the slope of the line through (−2, 7) and (4, −5).

Keep one order: second point minus first point, above and below.
Rise: −5 − 7 = −12.
Run: 4 − (−2) = 6.
Slope: −12/6 = −2.

Check it by walking. Start at (−2, 7). Go 6 to the right, and 6 times 2 down. Since 7 − 12 = −5, you land on (4, −5).

Look at the picture as well. The line falls, and the slope is negative. Both fit.

A level line has a rise of 0, so its slope is 0. An upright line has a run of 0. You cannot divide by 0, so its slope is undefined: it has no slope at all.

Slope is also a rate. Picture hours across and miles up. A slope of 60 means 60 miles for each hour. This is the unit rate you already know.

To compare how steep two lines are, leave the signs away. A line with slope −5 is steeper than a line with slope 2.

Any two points of the line will do, near or far apart. Rise and run grow together, so their ratio stays the same.
