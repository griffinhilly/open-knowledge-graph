---
id: systems-substitution
title: Systems of Equations — Substitution Method
domain: mathematics
course: algebra-1
prerequisites:
- id: systems-graphing
  type: soft
- id: solving-multi-step-equations
  type: hard
- id: equations-variables-both-sides
  type: soft
builds-toward:
- systems-word-problems
- systems-nonlinear
tags: [systems, substitution, solving, linear-equations]
stage: abstract-reasoning
status: validated
---

# Systems of Equations — Substitution Method

## Core Idea
The substitution method puts what one letter equals into the other equation. With y = 2x + 1 and 3x + y = 11, you get 3x + (2x + 1) = 11, so x = 2 and y = 5. It is short when a letter stands alone or has 1 or −1 in front. Put the whole expression in, with parentheses. Then find both letters and test the pair in both equations.

## How It's Best Learned
1. Solve y = 3x and x + y = 20: x + 3x = 20, so x = 5 and y = 15.
2. Solve y = x − 4 and 5x − y = 12: 5x − (x − 4) = 12, then 4x + 4 = 12, x = 2 and y = −2.
3. Free a letter first. With 3x + y = 7 and 2x − 5y = 16, y = 7 − 3x. Then 2x − 35 + 15x = 16, so 17x = 51, x = 3 and y = −2.
4. When both start with y =, set the right sides equal.
5. Look at y = 2x + 3 with 4x − 2y = 1. You get −6 = 1: no solution. With 4x − 2y = −6 it is always true.
6. Test each pair in both equations.

If you are stuck, write ( ) in place of the letter, then fill it.

## Common Misconceptions
- “y = x − 4, so 5x − y = 5x − x − 4.” Use parentheses: 5x − (x − 4) = 5x − x + 4.
- “I put it into the equation it came from.” That gives only 0 = 0, so use the other one.
- “x = 2, finished.” Find y too.
- “3 = 8 means x = 3, y = 8.” No pair fits, so there is no solution.
- “6 = 6 means (6, 6).” Every point of the line fits.
- “I must free y.” Free the letter that is easiest.

## Questions

```yaml
- question: "y = 3x − 2 and 5x − y = 8. What do you get when you put the first into the second?"
  type: multiple-choice
  options: ["5x − 3x − 2 = 8", "5(3x − 2) − y = 8", "5x − (3x − 2) = 8", "3x − 2 = 3x − 2"]
  answer: 2
  explanation: "All of 3x − 2 replaces y. Then 5x − 3x + 2 = 8, x = 3 and y = 7. Without parentheses the 2 has the wrong sign."

- question: "You put one equation into the other and get 5 = 5. What does it mean?"
  type: multiple-choice
  options: ["The solution is the pair (5, 5).", "Both equations give the same line.", "The two lines are parallel.", "One of the steps must be wrong."]
  answer: 1
  explanation: "The line is always true, so every point of the line fits both. A false line such as 0 = 5 would mean parallel lines."

- question: "y = 7 − 2x in 4x − 3y = 1 gives 4x − 21 − 6x = 1."
  type: true-false
  answer: false
  explanation: "−3 · (−2x) is +6x, so it is 4x − 21 + 6x = 1. Then x = 2.2 and y = 2.6."

- question: "After you have found x, you still need y, and the pair must fit both equations."
  type: true-false
  answer: true
  explanation: "A solution is a point. Put x into the solved equation, then test the pair in the other."

- question: "Why do you put the expression into the other equation and not back into the same one?"
  type: short-answer
  answer: "The same equation only says that the expression equals itself, so you get 0 = 0 for every x. The other equation brings the second condition."
  explanation: "The solution must fit both equations, so you must use both."
```

## Explainer

Say you know that y = 2x + 1. Then y and 2x + 1 are the same number. So one may stand in for the other. That is substitution.

The steps go like this.
1. Free one letter, if none stands alone yet.
2. Put what it equals into the other equation, with parentheses.
3. Solve for the letter that is left.
4. Go back and find the second letter.
5. Test the pair in both equations.

Here is a full example: x + 2y = 4 and 3x − 4y = 22.

x is easy to free: x = 4 − 2y.
Put it into the other equation: 3(4 − 2y) − 4y = 22.
Then 12 − 6y − 4y = 22.
So −10y = 10, and y = −1.
Go back: x = 4 − 2 · (−1) = 6.

Check in both: 6 + 2 · (−1) = 4, and 3 · 6 − 4 · (−1) = 22. Both fit.

Which letter should you free? Pick one that stands with 1 or −1. Then no fractions appear.

The main trap is the parentheses. A minus or a number in front of them reaches every term inside.

Sometimes the letters vanish. A false line, such as 0 = 5, means the lines are parallel. A true line, such as 0 = 0, means both equations give one and the same line.

When two terms are opposite, such as 4y and −4y, adding the two equations is shorter than substituting.
