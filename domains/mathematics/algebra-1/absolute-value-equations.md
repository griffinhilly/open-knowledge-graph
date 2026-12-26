---
id: absolute-value-equations
title: Absolute Value Equations
domain: mathematics
course: algebra-1
prerequisites:
  - id: absolute-value
    type: hard
  - id: solving-multi-step-equations
    type: hard
builds-toward:
  - absolute-value-inequalities
  - piecewise-functions
tags: [absolute-value, equations, solving, two-cases]
stage: abstract-reasoning
status: validated
---

# Absolute Value Equations

## Core Idea
An absolute value equation such as “|2x − 3| = 7” asks about a distance from zero. The bars say that 2x − 3 is 7 or −7. Solve both equations, and you get x = 5 or x = −2. Before you split, get the bars alone on one side. Bars equal to 0 give one solution, and bars equal to a negative number give none.

## How It's Best Learned
1. Say “|x| = 4” in words: x is 4 away from zero. Mark 4 and −4 on a number line.
2. Solve “|x − 6| = 2”. The inside is 2 or −2, so x is 8 or 4.
3. Solve “|2x − 3| = 7”. Put 5 and −2 back in to check them.
4. Now add something outside: “|2x − 3| + 5 = 12”. Take 5 away first.
5. Compare “|x| − 8 = −6” with “|x| = −6”. Only the second has no solution.
6. Make up an equation with the solutions 1 and 9. The middle is 5 and the distance is 4.

If you get stuck, cover the bars and everything in them with a coin. Ask which number must be under the coin.

## Common Misconceptions
- “|2x − 3| = 7, so x = 5.” The inside may also be −7, and then x = −2.
- “The other answer is −5.” Solve the second equation. Do not just change the sign of the first answer.
- “|2x − 3| + 5 = 12 gives 2x − 3 + 5 = −12.” Get the bars alone first.
- “|x + 1| = −4 gives −5 and 3.” A distance is never negative, so there is no solution.
- A minus on the right does not always mean none. In “|x| − 8 = −6” you add 8 first and get |x| = 2.

## Questions

```yaml
- question: "Somebody solves |3x + 6| − 4 = 8 and writes at once: 3x + 6 = 8 or 3x + 6 = −8. What went wrong?"
  type: multiple-choice
  options:
    - "The second equation should not be there."
    - "The 4 outside the bars was not undone first."
    - "The 6 should have been taken away first."
    - "Nothing, for both of the equations are right."
  answer: 1
  explanation: "Adding 4 to both sides gives |3x + 6| = 12. So 3x + 6 = 12 or −12, and x = 2 or x = −6. Check: |12| − 4 = 8 and |−12| − 4 = 8."

- question: "What are the solutions of |x − 5| = −3?"
  type: multiple-choice
  options:
    - "2 and also 8"
    - "−2 and also −8"
    - "There are none."
    - "2, but not 8"
  answer: 2
  explanation: "The bars give a distance, and a distance is never negative. The numbers 2 and 8 solve |x − 5| = 3, which is a different equation."

- question: "If the bars stand alone and equal 0, there is no solution."
  type: true-false
  answer: false
  explanation: "There is exactly one: |x + 2| = 0 holds for x = −2. Only a negative number on the other side means there is none."

- question: "To solve |5x − 2| + 3 = 11, first take 3 from both sides, then split."
  type: true-false
  answer: true
  explanation: "This gives |5x − 2| = 8, so 5x − 2 = 8 or −8. Then x = 2 or x = −6/5. Splitting at once would use the wrong numbers."

- question: "Why does |2x − 3| = 7 lead to two equations?"
  type: short-answer
  answer: "The bars say that 2x − 3 is 7 away from zero. Two numbers are that far away, 7 and −7. So 2x − 3 = 7 or 2x − 3 = −7."
  explanation: "The two equations give x = 5 and x = −2. Both are solutions, because |7| = 7 and |−7| = 7."
```

## Explainer

The bars around a number stand for its absolute value. That is its distance from zero on the number line. So |x| is the distance of x from zero.

An equation such as “|2x − 3| = 7” says that the inside, 2x − 3, is 7 away from zero. Two numbers are that far from zero: 7 and −7. So the inside is one or the other, and you solve both equations.

Here is a full example: “|2x + 1| + 4 = 13”.

First get the bars alone. Take 4 away from both sides:
|2x + 1| = 9

Now split:
2x + 1 = 9 or 2x + 1 = −9

Take 1 from both sides of each:
2x = 8 or 2x = −10

Then divide by 2:
x = 4 or x = −5

Check both in the first equation. For 4 you get |9| + 4 = 13. For −5 you get |−9| + 4 = 13. Both work.

The word “or” matters here. Each time, x is one number or the other. Both numbers belong to your answer.

How many solutions can there be? Look at the other side once the bars are alone. A positive number gives two solutions. Zero gives one, because 0 and −0 are the same number. A negative number gives none, since no distance is below zero.

Do not decide too early. The equation “|x| − 8 = −6” has a minus on the right. Add 8 to both sides and you get |x| = 2. So it still has two solutions, 2 and −2.

A picture shows the three cases. The graph of y = |x − 2| is a V with its tip on the horizontal axis. Draw a level line across it. Above the tip it meets the V twice. Through the tip it meets it once. Below the tip it never meets it.
