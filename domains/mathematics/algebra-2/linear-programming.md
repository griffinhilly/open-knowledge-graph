---
id: linear-programming
title: Linear Programming
domain: mathematics
course: algebra-2
prerequisites:
- id: systems-of-inequalities
  type: soft
- id: systems-word-problems
  type: soft
builds-toward: []
tags:
- optimization
- linear-programming
- constraints
- feasible-region
- objective-function
stage: formal-systems
status: validated
---
# Linear Programming

## Core Idea
Linear programming is a method for finding the maximum or minimum value of a linear objective function (such as profit = 3x + 5y) subject to a set of linear inequality constraints. All points that meet every constraint form the feasible region. With two unknowns it is an area with straight borders. If it is closed on all sides and not empty, the best value is reached at a corner (the Corner Point Theorem). So you find the corners, work out the objective at each and compare. If the region is open on one side, a best value may not exist.

## How It's Best Learned
1. Take the conditions 2x + 3y ≤ 12, x + y ≤ 5, x ≥ 0 and y ≥ 0. Draw the region on squared paper.
2. Lay a ruler along 4x + 5y = 20. Slide it, without turning, away from (0, 0).
3. Note the last point it touches, (3, 2). Calculate it from 2x + 3y = 12 and x + y = 5.
4. Work out 4x + 5y at all four corners: 0, 20, 22, 20.
5. Change the objective, the quantity you want to make large, to 4x + 6y. Now the ruler ends up along a whole edge, and (0, 4) and (3, 2) both give 24.

If you are stuck with a crossing point, put it into every constraint. If it breaks one, it is no corner.

## Common Misconceptions
- “Try many points inside the region and take the best.” From an inside point a small step always gives more. Compare the corners.
- Forgetting x ≥ 0 and y ≥ 0. Nobody bakes −3 cakes, but the formulas do not know that.
- “Every crossing point of two border lines is a corner.” Only those that meet all the other constraints.
- “There is always a best value.” An open region may let the objective grow without end, and an empty region has no solution.

## Questions

```yaml
- question: "A feasible region has the corners (0, 0), (0, 4), (3, 3) and (5, 0). The objective is P = 3x + 5y. What is its largest value?"
  type: multiple-choice
  options:
    - "20, at (0, 4)"
    - "24, at (3, 3)"
    - "15, at (5, 0)"
    - "More than 24, at a point inside the region"
  answer: 1
  explanation: "P is 0, 20, 24 and 15 at the four corners. Inside the region you can always take a small step to the right or upward and get more, so no inside point is best. The point farthest up or farthest right need not win; both numbers count."

- question: "Which action correctly applies the Corner Point Theorem when solving a linear programming problem?"
  type: multiple-choice
  options:
    - "Evaluate the objective function at many points inside the feasible region and find the largest"
    - "Evaluate the objective function at each vertex of the feasible region and compare"
    - "Find where the objective function equals zero and check nearby vertices"
    - "Evaluate the objective function along each boundary edge and average the results"
  answer: 1
  explanation: "The Corner Point Theorem states that the maximum (or minimum) of a linear objective function over a closed polygonal feasible region always occurs at one of the vertices. The correct procedure is: (1) find all corner points by solving pairs of intersecting boundary lines, (2) evaluate the objective at each, (3) pick the best. Sampling interior points or averaging edges is both inefficient and unreliable."

- question: "If the feasible region is bounded and not empty, the largest value of a linear objective is reached at one of its corners."
  type: true-false
  answer: true
  explanation: "Slide the line “objective = k” in the direction of growing k. The last contact with the region is a corner or a whole edge, and an edge has two corners. “Bounded” is needed: on the region x ≥ 0, y ≥ 0 the objective x + y has no largest value."

- question: "If the objective is steep enough, a point inside the feasible region can beat all corners."
  type: true-false
  answer: false
  explanation: "From an inside point you can take a small step in every direction, so also in one that raises the objective. This holds for every slope. Only an objective that is the same everywhere, such as 0x + 0y, makes no difference between points."

- question: "Somebody picks the point near the middle of a bounded feasible region because it “looks balanced”. Why is this no good, and what should be done?"
  type: short-answer
  answer: "From an inside point a small step in the right direction always raises a linear objective, so no inside point is best. Find all corners by solving pairs of border equations, throw out those that break another constraint, work out the objective at each corner and take the best. If two neighboring corners tie, the whole edge between them is best."
  explanation: "“Balance” is not what the objective measures. It counts x and y at fixed rates, the same everywhere in the region."
```

## Explainer

From your work with systems of inequalities, you know how to graph the region satisfying multiple linear constraints simultaneously — each inequality cuts away part of the plane, and the overlapping region that satisfies all constraints is the **feasible region**. Linear programming adds one more ingredient: a goal. Among all the points in that region, which one makes some quantity (profit, cost, time) as large or as small as possible?

Set up the problem with two decision variables. Say a bakery can make x loaves of bread and y cakes, each requiring different amounts of time and ingredients. The constraints become inequalities: maybe 2x + 3y ≤ 12 (hours of oven time), x + y ≤ 5 (pounds of flour), plus x ≥ 0 and y ≥ 0 (you can't make negative quantities). These four inequalities together carve out a polygon — the feasible region. Every point inside or on this polygon represents a production plan the bakery could actually execute.

The **objective function** is what you're optimizing: profit P = 4x + 5y (4 dollars for a loaf, 5 for a cake). Think of the level lines of P: for each fixed profit k, the equation 4x + 5y = k is a straight line. As k increases, this line shifts parallel to itself across the plane. You want to push it as far as possible in the direction of increasing k while still touching the feasible region. The last point of the feasible region the sliding line touches before leaving it entirely is the optimum. This is the **Corner Point Theorem**: take a feasible region that is not empty and is closed on all sides. On it a linear objective has a largest and a smallest value, and each is reached at a corner. If the line runs parallel to a border, it may touch a whole edge last. Then every point of that edge is equally good, its two corners included.

The solution procedure: (1) define your variables, (2) write constraints as inequalities (don't forget x ≥ 0, y ≥ 0), (3) graph the feasible region, (4) find all corner points by solving the intersecting boundary lines, (5) evaluate the objective at each corner, (6) pick the best.

**The bakery, worked out.** The corners on the axes are (0, 0), (5, 0) and (0, 4). The points (6, 0) and (0, 5) are crossings too, but each breaks the other constraint. The fourth corner lies on 2x + 3y = 12 and x + y = 5. Take twice the second from the first: y = 2, so x = 3. Now compare P = 4x + 5y: 0 at (0, 0), 20 at (5, 0), 22 at (3, 2), 20 at (0, 4). Best plan: 3 loaves and 2 cakes, 22 dollars.

**Where the method stops.** With an open region the objective may grow without end. With contradicting constraints there is no solution at all. And here the corner happened to be a pair of whole numbers. If it had been (3.5, 2), rounding could leave the region or miss the best whole-number plan; that is a harder problem of its own. Real problems have thousands of unknowns. Nobody draws them, but the idea of comparing corners lives on in the simplex method.
