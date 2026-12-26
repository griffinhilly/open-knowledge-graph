---
id: graphing-linear-equations
title: Graphing Linear Equations
domain: mathematics
course: algebra-1
prerequisites:
- id: slope-intercept-form
  type: hard
- id: standard-form-linear-equations
  type: soft
- id: coordinate-plane-intro
  type: hard
- id: coordinate-plane-all-four-quadrants
  type: soft
- id: function-tables
  type: soft
- id: proportional-relationships
  type: soft
- id: parallel-and-perpendicular-slopes
  type: soft
builds-toward:
- systems-graphing
- graphing-quadratics
tags:
- graphing
- linear-equations
- coordinate-plane
- slope
stage: abstract-reasoning
status: validated
---
# Graphing Linear Equations

## Core Idea
The graph of an equation such as y = 2x + 1 shows all pairs (x, y) that make it true. These points lie on a straight line. You can draw it from the y-intercept and the slope, from both crossings with the axes, or from a table. Two points fix the line, and a third is your check. y = 5 is a level (horizontal) line. x = 3 is an upright (vertical) line, and its slope is undefined: it has no slope. The crossing with the x-axis is the x-intercept. For y = 2x − 8, put y = 0: from 0 = 2x − 8 you get x = 4.

## How It's Best Learned
1. Draw y = 2x + 1. Mark (0, 1), then go 1 right and 2 up.
2. Put x = 3 in and get 7. Does (3, 7) lie on your line?
3. Draw 3x + 4y = 12 from its crossings, (4, 0) and (0, 3).
4. Draw y = (2/3)x − 1 from a table. Choose x = −3, 0 and 3, so that y is a whole number.
5. Draw y = 4 and x = −2. Write three points for each.
6. Test a point off the line. Its numbers do not fit.
7. Look at the scale before you read anything off a graph.

If you are stuck, make a table with x = 0, 1 and 2.

## Common Misconceptions
- “Slope 3/4: mark the point (3, 4).” Slope is a move: from a point of the line, go 4 right and 3 up.
- “y = 3 is upright.” y never changes, so the line is level.
- “x = 3 is level.” x never changes, so the line is upright.
- “Two points are enough, so I need no check.” A wrong point gives a wrong line, so take a third.
- “Only the marked points belong to the line.” Every pair that fits lies on it.
- “A level piece in a distance graph means walking on flat ground.” The distance stays the same. You may be standing still.

## Questions

```yaml
- question: "Where does y = 3x − 4 cross the y-axis?"
  type: multiple-choice
  options: ["at 4", "at 3", "at −4", "at −3"]
  answer: 2
  explanation: "At x = 0 the y is −4. The minus belongs to the 4, and 3 is the slope."

- question: "The graph of y = 5 is an upright line."
  type: true-false
  answer: false
  explanation: "y is always 5 and x may be anything, so the line is level. The line x = 5 is upright."

- question: "You draw y = (3/4)x + 2 and have marked (0, 2). How do you get the next point, and how do you check it?"
  type: short-answer
  answer: "Go 4 to the right and 3 up, to (4, 5). Check: (3/4) · 4 + 2 = 5."
  explanation: "Slope is rise over run, so the 4 goes across. A third point, such as (−4, −1), is a further check."
```

## Explainer

An equation such as y = 2x + 1 is a rule. It links x with y. Its graph is the picture of all pairs that obey the rule. For an equation like this, the picture is a straight line.

There are three ways to draw it.

Start and slope works well when y stands alone on one side. You mark where the line crosses the y-axis, then move by the slope.

Crossings work well for something like 3x + 4y = 12. You put y = 0 in to find one point, and x = 0 to find the other.

A table always works. You choose values of x and work out y. Choose x so that y is a whole number, which is easier to mark.

Here is a full example. Draw y = −(2/3)x + 4.

First mark (0, 4).
The slope is −2/3. So go 3 right and 2 down, and mark (3, 2).
Draw the line through both points, and let it run past them.

Now check it with a third point. Put x = 6 in:
−(2/3) · 6 + 4 = −4 + 4 = 0.
So (6, 0) must lie on your line. Look at it. If it does not, one of your points is wrong.

Level and upright lines look different. For y = 5, the points (0, 5), (2, 5) and (7, 5) all fit, so the line is level. For x = 3, the points (3, 0), (3, 2) and (3, 7) fit, so the line is upright.

In a story, only some values of x may make sense. You can buy 4 tickets but not half of one. Then the graph is a row of single points.

Read the scale on both axes before you judge a line. The same line can look steep on one graph and gentle on another. Its slope stays the same.
