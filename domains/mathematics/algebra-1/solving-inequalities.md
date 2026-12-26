---
id: solving-inequalities
title: Solving Multi-Step Inequalities
domain: mathematics
course: algebra-1
prerequisites:
  - id: one-step-inequalities
    type: hard
  - id: solving-multi-step-equations
    type: hard
builds-toward:
  - compound-inequalities
  - absolute-value-inequalities
  - systems-of-inequalities
tags: [inequalities, solving, graphing, number-line]
stage: abstract-reasoning
status: validated
---

# Solving Multi-Step Inequalities

## Core Idea
Solve an inequality like an equation: multiply out, gather x on one side and undo the steps. One rule is new. If you multiply or divide both sides by a negative number, the sign turns around. So −3x + 7 > 1 becomes −3x > −6, and then x < 2. The answer is usually a whole stretch of the number line, not one number.

## How It's Best Learned
1. Solve the equation −3x + 7 = 1 first. The border is 2.
2. Now solve −3x + 7 > 1 step by step. Turn the sign when you divide by −3, which gives x < 2.
3. Test 0, 2 and 3 in the first line. 7 > 1 is true, but 1 > 1 and −2 > 1 are false.
4. Draw it with an open circle at 2 and an arrow to the left.
5. Do 2x + 9 < 5x. Keep the x-term positive: 9 < 3x, so x > 3.
6. Solve 10 − x ≥ 4 in two ways, with a turn and without one.

If you get stuck, find the border with an equation. Then test one number on each side.

## Common Misconceptions
- “−2x > 8, so x > −4.” Dividing by −2 turns the sign, so x < −4. Test −5: 10 > 8.
- “There is a minus in it, so I turn the sign.” Only times or divided by a negative number turns it. From x + 5 < 2 you get x < −3.
- “9 < 3x means x < 3.” It means x > 3. Read it from the side of x.
- “The answer is 2.” Here 2 is only the border.
- “n ≤ 10.5, so 11.” Eleven is too many, so take 10.

## Questions

```yaml
- question: "Somebody solves −2x > 8 and writes x > −4. What happened?"
  type: multiple-choice
  options:
    - "They should have multiplied both sides by −2."
    - "They should have taken 2 from both sides."
    - "They divided by −2 and did not turn the sign."
    - "Nothing is wrong, for −4 is the right border."
  answer: 2
  explanation: "It must be x < −4. Test −5: −2 × (−5) = 10, and 10 > 8. Test 0, which x > −4 lets in: 0 > 8 is false."

- question: "What are the solutions of −3x + 7 > 1?"
  type: multiple-choice
  options:
    - "x > 2"
    - "x < 2"
    - "x < −2"
    - "x > −2"
  answer: 1
  explanation: "First −3x > −6, and dividing by −3 turns the sign. The number 0 fits, since 7 > 1. The number 3 does not, since −2 is not more than 1."

- question: "If x is the only letter in an inequality, the solution is always a stretch of the number line with one border."
  type: true-false
  answer: false
  explanation: "Mostly it is, as in x < 2. But 3x + 1 < 3x + 5 is true for every number, and 3x + 5 < 3x + 1 is true for none."

- question: "The sign turns whenever you take a positive number from both sides."
  type: true-false
  answer: false
  explanation: "Adding and subtracting never turn it: x + 3 > 7 gives x > 4. It turns only when you multiply or divide by a negative number."

- question: "Why does the sign turn when both sides are multiplied by a negative number? Use two numbers."
  type: short-answer
  answer: "The line 3 > 1 is true. Times −1 the numbers become −3 and −1, and −3 < −1, because −3 lies further to the left."
  explanation: "Times −1 mirrors the number line at 0. What lay to the right now lies to the left."
```

## Explainer

An inequality asks for which x a statement is true. You solve it almost like an equation.

Here is a full example: 5 − 2(x + 1) ≤ 11.

First multiply out: 5 − 2x − 2 ≤ 11, so 3 − 2x ≤ 11.

Take 3 away from both sides:
−2x ≤ 8

Divide by −2, and turn the sign around:
x ≥ −4

Check in the first line. At the border −4 you get 5 − 2 × (−3) = 11, and 11 ≤ 11 is true. At 0 you get 3, which is fine. At −5 you get 5 − 2 × (−4) = 13, and 13 ≤ 11 is false.

On a number line, draw a filled circle at −4 and an arrow to the right.

Why does the sign turn? We know 3 > 1, but −3 < −1. Multiplying by a negative number mirrors the line at 0.

You can also avoid the turn. Add 2x to both sides instead: 3 ≤ 11 + 2x. Then −8 ≤ 2x, so −4 ≤ x. That is the same answer.

Sometimes x drops out. A true line such as 1 < 5 means every number is a solution. A false line means there is none.

In a story, check what the letter counts. If you get n ≤ 10.5 for guests, at most 10 can come.
