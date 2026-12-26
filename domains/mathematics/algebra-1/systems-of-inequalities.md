---
id: systems-of-inequalities
title: Systems of Inequalities
domain: mathematics
course: algebra-1
prerequisites:
- id: solving-inequalities
  type: hard
- id: compound-inequalities
  type: soft
- id: systems-graphing
  type: soft
- id: systems-word-problems
  type: soft
builds-toward:
- linear-programming
tags:
- inequalities
- systems
- graphing
- feasible-region
stage: abstract-reasoning
status: validated
---
# Systems of Inequalities

## Core Idea
An inequality with x and y fits all the points on one side of a line. With ≤ or ≥ the line is solid, and its points count. With < or > the line is dashed, and they do not. A system of inequalities fits the points where all shadings overlap. To find the right side, test a point such as (0, 0).

## How It's Best Learned
1. For y > x, draw y = x as a dashed line.
2. Test (0, 2), which lies beside the line. Since 2 > 0 is true, shade that side.
3. Add y < 4 with a dashed line at the height 4, and shade below.
4. The overlap has both shadings. Test (1, 3) in both.
5. Draw x + y ≤ 6 and test (0, 0).
6. Turn a story into limits, such as 5x + 8y ≤ 40 and x + y ≥ 3. Find three whole points.

If you get stuck, do not shade at all. Mark ten points and write beside each one which lines it makes true.

## Common Misconceptions
- “Everything that is shaded is a solution.” Only the part where all shadings overlap counts.
- “≥ means shade above.” That holds only if y stands alone. The side for −y ≥ 2x − 1 is below its line, so test a point.
- “The line always belongs to it.” It does not for < and >.
- “The solution is the point where the lines cross.” That is so for equations. Here it is a whole region.
- “I always test (0, 0).” Not if the line goes through it.

## Questions

```yaml
- question: "Somebody draws y > x and y < 4 and shades every point that fits at least one of them. What is wrong?"
  type: multiple-choice
  options:
    - "Only the two border lines should be marked."
    - "Only the overlap of both shadings counts."
    - "The lines must be drawn in another order."
    - "Both border lines must be drawn solid."
  answer: 1
  explanation: "A system wants all lines true at once. The point (5, 2) fits y < 4 but not y > x, so it is no solution. The point (1, 3) fits both."

- question: "How is the border of 2x + y < 5 drawn?"
  type: multiple-choice
  options:
    - "solid, along 2x + y = 5"
    - "dashed, along x = 5/2"
    - "dashed, along 2x + y = 5"
    - "solid, along y = 5"
  answer: 2
  explanation: "On the line, 2x + y is exactly 5, and 5 < 5 is false. So its points do not count. With ≤ the line would be solid."

- question: "A system of inequalities can have no solution."
  type: true-false
  answer: true
  explanation: "The pair y > 5 and y < 2 shares no point. So do y > x + 3 and y < x − 1, whose borders are parallel."

- question: "A point is a solution of a system if it fits at least one of the inequalities."
  type: true-false
  answer: false
  explanation: "It must fit all of them. “At least one” is a different question."

- question: "Why can one test point show the right side of a line, and when is (0, 0) no good?"
  type: short-answer
  answer: "The line cuts the plane into two sides. On one side the inequality is true everywhere, and on the other nowhere, so one point tells it. The point (0, 0) is no good if the line goes through it."
  explanation: "Then take another point beside the line, such as (1, 0). For y > x it gives 0 > 1, which is false, so the other side fits."
```

## Explainer

On a number line, x > 2 is a stretch. With two letters x and y, an inequality covers one side of a line, called a half-plane.

The border is that line. It is solid for ≤ and ≥ and dashed for < and >.

Which side? Test a point that is not on the line.

A system asks for points that fit all inequalities at once. That is where the shadings overlap. In school this is also called the feasible region.

Here is a full example: y ≥ x − 1 and x + y < 5.

First draw y = x − 1 as a solid line. Test (0, 0): 0 ≥ −1 is true, so shade the side with (0, 0).

Then draw x + y = 5 as a dashed line. Test (0, 0): 0 < 5 is true, so shade that side.

The overlap lies to the left of the crossing (3, 2).

Check some points. For (1, 2) you get 2 ≥ 0 and 3 < 5, both true. For (4, 0) the first line gives 0 ≥ 3, which is false. The crossing (3, 2) is no solution, because 5 < 5 is false.

Stories work the same way. Suppose you may spend at most 40 dollars and want at least 3 tickets. Then only whole points that are not negative make sense.

An overlap can be a triangle, a strip, an endless wedge or nothing at all.
