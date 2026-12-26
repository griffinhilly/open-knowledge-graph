---
id: systems-elimination
title: Systems of Equations — Elimination Method
domain: mathematics
course: algebra-1
prerequisites:
  - id: systems-graphing
    type: soft
  - id: solving-multi-step-equations
    type: hard
  - id: standard-form-linear-equations
    type: soft
builds-toward:
  - systems-word-problems
  - matrices-intro
tags: [systems, elimination, solving, linear-equations]
stage: abstract-reasoning
status: validated
---

# Systems of Equations — Elimination Method

## Core Idea
The elimination method adds or subtracts two equations so that one letter vanishes. With x + y = 10 and x − y = 4, adding gives 2x = 14, so x = 7 and y = 3. This is allowed because you add equal amounts to both sides. If no letter vanishes, first multiply an equation, every term on both sides. Then put your first value back in, find the other and test the pair in both.

## How It's Best Learned
1. Add x + y = 10 and x − y = 4: 2x = 14, so x = 7, y = 3.
2. Subtract 3x + 2y = 7 from 5x + 2y = 9. You get 2x = 2, so x = 1 and y = 2. Subtracting changes every sign of the second equation.
3. Multiply one. For 2x + 3y = 7 and x − y = 1, take the second times 3 and add: 5x = 10, so x = 2 and y = 1.
4. Multiply both. For 2x + 5y = 1 and 3x + 2y = 7, take them times 3 and times 2: 6x + 15y = 3 and 6x + 4y = 14. Subtract: 11y = −11, so y = −1 and x = 3.
5. 2x − 3y = 4 and 4x − 6y = 9 give 0 = 1: no solution. With 8 on the right you get 0 = 0, one line.
6. Test each pair in both.

If stuck, put the numbers at x and y in a table.

## Common Misconceptions
- “4x and 4x: add them.” That gives 8x, so subtract.
- “2y − (−4y) = −2y.” It is 6y.
- “x + 2y = 5 times 3 is 3x + 6y = 5.” The 5 is multiplied too: 15.
- “x = 3, finished.” Find y as well.
- “0 = 9 means the solution (0, 9).” It means there is no solution.
- “0 = 0 means (0, 0).” It means that both equations are one line.

## Questions

```yaml
- question: "Which step clears a letter at once from 4x + 3y = 10 and 4x + y = 6?"
  type: multiple-choice
  options: ["adding the second equation to the first", "multiplying the first equation by 4", "subtracting the second from the first", "dividing the second equation by 4"]
  answer: 2
  explanation: "Both have 4x, so 4x − 4x = 0, and 2y = 4 is left. Adding gives 8x + 4y."

- question: "You add two equations and get 0 = 7. What does it mean?"
  type: multiple-choice
  options: ["The solution is the pair (0, 7) on the y-axis.", "No pair fits both; the lines are parallel.", "Every pair fits both; it is one line.", "You made a slip; this can never come out."]
  answer: 1
  explanation: "0 = 7 is false for every x and y. A line such as 0 = 0 would mean one and the same line."

- question: "x + 2y = 5 times 3 is 3x + 6y = 5."
  type: true-false
  answer: false
  explanation: "Every term is multiplied, also the right side: 3x + 6y = 15."

- question: "Equations may be added because equal amounts are added to both sides."
  type: true-false
  answer: true
  explanation: "If A = B and C = D, then A + C = B + D."

- question: "You have found x = 2 for 3x + y = 5 and x − 2y = 4. What is left to do?"
  type: short-answer
  answer: "Put x = 2 into one equation: 6 + y = 5, so y = −1. Then test (2, −1) in both: 6 − 1 = 5 and 2 + 2 = 4."
  explanation: "A solution is a pair. Testing in both equations also finds slips."
```

## Explainer

Picture two orders at a stand. Both hold the same number of apples, and one holds more pears. The difference in price then tells what the extra pears cost.

Elimination works the same way. You may add equal things to equal things. So you can add two equations, left side to left side and right side to right side. You may subtract them too.

If a letter has opposite numbers, add. If it has the same number, subtract every term.

Here is a full example: 2x + 5y = 1 and 3x − 2y = 11.

To clear y, look at 5 and −2. Take the first equation times 2 and the second times 5:
4x + 10y = 2
15x − 10y = 55
Add them: 19x = 57, so x = 3.
Put it back: 6 + 5y = 1, so 5y = −5 and y = −1.

Check in both. 2 · 3 + 5 · (−1) = 1. And 3 · 3 − 2 · (−1) = 11. Both fit.

You could also clear x. Look at 2 and 3, and take the equations times 3 and times 2. The same pair comes out.

Sometimes both letters vanish. A false line, such as 0 = 5, means there is no solution. A true line, such as 0 = 0, means there are endlessly many.

When a letter already stands alone, such as y = 3x − 5, putting it into the other equation is shorter.
