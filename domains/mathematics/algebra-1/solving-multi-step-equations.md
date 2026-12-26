---
id: solving-multi-step-equations
title: Solving Multi-Step Equations
domain: mathematics
course: algebra-1
prerequisites:
- id: two-step-equations
  type: hard
- id: combining-like-terms
  type: hard
- id: distributive-property
  type: hard
- id: variables-and-expressions-review
  type: soft
- id: properties-of-operations
  type: soft
- id: rational-numbers-operations
  type: soft
- id: one-step-equations
  type: hard
builds-toward:
- equations-variables-both-sides
- literal-equations
- systems-substitution
tags:
- equations
- multi-step
- solving
- algebra
stage: abstract-reasoning
status: validated
---
# Solving Multi-Step Equations

## Core Idea
A multi-step equation needs several steps until x stands alone. A plan that always works is this. Take away parentheses, combine like terms, bring letters to one side and numbers to the other, then divide. For 3(2x − 4) + 5 = 17 you get 6x − 12 + 5 = 17, then 6x = 24 and x = 4. Every step does the same to both sides. Test the answer in the first equation: 3(8 − 4) + 5 = 17.

## How It's Best Learned
1. Solve 3(2x − 4) + 5 = 17 with the plan. Write one line for each step.
2. Solve it again, taking 5 away first: 3(2x − 4) = 12. Divide by 3: 2x − 4 = 4. You get x = 4 again.
3. With x on both sides, 5x + 3 = 2x + 15, take 2x away. You get x = 4.
4. With a minus, 8 − (x + 2) = 1 gives 8 − x − 2 = 1, so x = 5.
5. Look at 4x + 7 = 7, which gives x = 0. 2(x + 3) = 2x + 1 has no solution. In 3(x − 2) + 6 = 3x every number fits.
6. With fractions, x/2 + x/3 = 10, multiply every term by 6. With decimals, 0.2x + 1.5 = 2.1, multiply every term by 10: 2x + 15 = 21, so x = 3.
7. Put each answer into the first equation.

If you are stuck, ask which step would undo the last thing done to x.

## Common Misconceptions
- “2(x + 5) = 2x + 5.” The 2 multiplies both terms: 2x + 10.
- “−2(x − 3) = −2x − 6.” Two minus signs give plus: −2x + 6.
- “5x + 3 = 2x + 15, so 7x.” Terms on different sides are not added. Take 2x from both sides: 3x + 3 = 15.
- “4x = 0 has no solution.” x = 0 is one.
- “0 = 5 means x = 5.” It means that no number fits.
- “There is only one right first step.” Any step that treats both sides alike is allowed.
- “9 − 3(x + 1) = 6(x + 1).” Times comes before minus.

## Questions

```yaml
- question: "What is 3(x − 4) + 2 = 11 after the parentheses are taken away?"
  type: multiple-choice
  options: ["3x − 4 + 2 = 11", "3x + 12 + 2 = 11", "3x − 12 + 6 = 11", "3x − 12 + 2 = 11"]
  answer: 3
  explanation: "The 3 multiplies x and −4, but not the 2 outside. The solution is x = 7."

- question: "−3(x − 5) is −3x − 15."
  type: true-false
  answer: false
  explanation: "−3 · (−5) is +15, so it is −3x + 15. Test x = 5: −3 · 0 = 0, and −15 + 15 = 0."

- question: "Solve 5(x + 2) − 3x = 24 and show how you test your answer."
  type: short-answer
  answer: "5x + 10 − 3x = 24, then 2x + 10 = 24, 2x = 14 and x = 7. Test: 5 · 9 − 21 = 45 − 21 = 24."
  explanation: "The test uses the first equation, so it also finds a slip in the first step."
```

## Explainer

Think of an equation as a balance. What you do to one side, you must do to the other. Then it stays level.

A longer equation needs a few steps. This plan always works.
1. Take away the parentheses.
2. Join like terms on each side.
3. Bring the letters to one side and the numbers to the other.
4. Divide.
The plan unwraps x from the outside in.

Here is a full example: 4(x − 3) + 2x = 5x − 7.

Parentheses: 4x − 12 + 2x = 5x − 7.
Like terms: 6x − 12 = 5x − 7.
Take 5x from both sides: x − 12 = −7.
Add 12 to both sides: x = 5.

Check by putting 5 into the first equation. The left side is 4 · 2 + 10 = 18. The right side is 25 − 7 = 18. It fits.

Other orders are fine too, and one may be shorter. For 2(x + 5) = 18 you can divide by 2 first.

Three things may come out. You may get one number, which can be 0 or a fraction. You may get a false line such as 6 = 1. Then there is no solution. Or you may get a true line such as 0 = 0. Then every number fits.

Note that x = 0 is not the same as no solution. Also, do not divide by an expression with x in it, because it could be 0.

A slip hides best in a minus before parentheses. Both signs inside change: 8 − (x + 2) = 8 − x − 2.
