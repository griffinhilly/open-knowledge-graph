---
id: equations-variables-both-sides
title: Equations with Variables on Both Sides
domain: mathematics
course: algebra-1
prerequisites:
- id: solving-multi-step-equations
  type: hard
- id: two-step-equations
  type: hard
builds-toward:
- literal-equations
- systems-substitution
tags: [equations, variables-both-sides, solving, algebra]
stage: abstract-reasoning
status: validated
---

# Equations with Variables on Both Sides

## Core Idea
When x stands on both sides of an equation, first gather the x-terms on one side. Put the plain numbers on the other. In 5x + 3 = 2x + 15 you take 2x from both sides, then 3. That gives 3x = 12, so x = 4. Sometimes x drops out. A false line such as 1 = 5 means no solution, and a true line such as 6 = 6 means every number is a solution.

## How It's Best Learned
1. Write 5x + 3 = 2x + 15. Take the smaller x-term from both sides and go on to x = 4.
2. Put 4 into both sides. You get 23 and 23.
3. Solve 2x + 9 = 5x. Here x ends up on the right, and that is fine.
4. Solve 7x + 2 = 3x + 14 twice. First clear the x from the right, then from the left. Both times x = 3.
5. Try 4x + 1 = 4x + 6 and 3(x + 2) = 3x + 6. Is the last line false or true?
6. Compare with 3x = 0. Here x is still there, so x = 0.

If you get stuck, write under both sides what you do, such as “− 2x”.

## Common Misconceptions
- “I take 2x from the right side only.” Both sides need the same step, or they are no longer equal.
- “1 = 5, so x = 0.” The x is gone, and a false line means that no number works.
- “6 = 6, so x = 6.” A true line means that every number works.
- “3x = 0 has no solution.” It has one, and it is 0.
- The x does not have to end up on the left. 9 = 3x says the same as 3x = 9.

## Questions

```yaml
- question: "3x + 7 = 3x − 2. Taking 3x from both sides leaves 7 = −2. What is the solution?"
  type: multiple-choice
  options:
    - "x = 0, because no x is left in the line."
    - "x = 9, because 7 and 2 are 9 apart."
    - "Every number, because x has dropped out."
    - "There is none, because 7 = −2 is false."
  answer: 3
  explanation: "The x-terms are the same on both sides and the numbers differ, so no x can make the sides equal. With x = 0 you get 7 on the left and −2 on the right."

- question: "2(x + 4) = 2x + 8 turns into 8 = 8. Which numbers solve the equation?"
  type: multiple-choice
  options:
    - "only the 8"
    - "every number"
    - "only the 0"
    - "no number at all"
  answer: 1
  explanation: "Multiplied out, both sides are 2x + 8. Whatever you put in, they agree."

- question: "An equation turns into 0 = 0 after all x-terms have dropped out. Then every number is a solution."
  type: true-false
  answer: true
  explanation: "The line 0 = 0 is true whatever x is. The two sides were the same expression in two forms."

- question: "2x + 1 = 2x + 5 leads to 1 = 5, so the solution is x = 0."
  type: true-false
  answer: false
  explanation: "Put 0 in: you get 1 on the left and 5 on the right. A false line without x means that there is no solution."

- question: "Why does 3x + 4 = 3x + 9 have no solution, while every number solves 3(x + 4) = 3x + 12?"
  type: short-answer
  answer: "In the first, taking 3x away leaves 4 = 9, which is false. In the second, both sides are 3x + 12, so 12 = 12 is left, which is true."
  explanation: "Same x-terms with different numbers give no solution. The same expression on both sides gives every number."
```

## Explainer

An equation says that two sides are equal. Solving it means finding the number that makes them so. Sometimes x stands on both sides.

Here is a full example: 7x − 4 = 3x + 12.

First bring the x-terms to one side. Take 3x from both sides:
4x − 4 = 12

Then bring the numbers to the other side. Add 4 to both sides:
4x = 16

Now divide both sides by 4:
x = 4

Check it in the first line. On the left, 7 × 4 − 4 = 24. On the right, 3 × 4 + 12 = 24. Both sides agree, so 4 is right.

You may clear either side. Taking away the smaller x-term keeps the number in front of x positive.

Sometimes x drops out completely. Look at 2x + 5 = 2x + 9. Take 2x from both sides and 5 = 9 is left. That is false, so there is no solution. The school word for such an equation is a contradiction.

Now look at 3(x + 2) = 3x + 6. Multiply out, take 3x away, and 6 = 6 is left. That is true, so every number is a solution. The school word is an identity.

Do not mix this up with 3x = 0. There is still an x, and its solution is 0. No solution and the solution zero are two different things.

You can use this to compare two offers. One costs 24 + 5x dollars for x visits, the other 8x dollars. They cost the same when 24 + 5x = 8x, which happens at x = 8.

One warning: each step has to happen on both sides. If you take 3x away on the left only, the sides are no longer equal, and your check will fail. Then compare each line with the line above it.
