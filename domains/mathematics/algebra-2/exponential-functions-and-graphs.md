---
id: exponential-functions-and-graphs
title: Exponential Functions and Graphs
domain: mathematics
course: algebra-2
prerequisites:
  - id: exponent-rules-product-power-quotient
    type: hard
  - id: rational-exponents
    type: soft
  - id: geometric-sequences
    type: soft
builds-toward:
  - exponential-growth-and-decay
  - logarithms-intro
  - natural-logarithm-and-e
tags: [exponential, functions, graphing, growth]
stage: abstract-reasoning
status: validated
---

# Exponential Functions and Graphs

## Core Idea
In an exponential function, x stands in the exponent: y = a · bˣ. The base b is above 0 and is not 1. Each step of 1 in x multiplies y by b. The number a is the start, the value at x = 0.

For a start above 0, a base above 1 grows. A base between 0 and 1 shrinks. The shrinking side comes closer and closer to the x-axis and never reaches it. Such a line is called an asymptote.

## How It's Best Learned
1. Make a table for y = 2ˣ with x from −3 to 4. You get 1/8, 1/4, 1/2, 1, 2, 4, 8 and 16.
2. Draw the points and join them with a smooth curve.
3. Write under the table what happens at each step: times 2.
4. Do the same for y = (1/2)ˣ: 8, 4, 2, 1, 1/2, 1/4, 1/8, 1/16. The two curves are mirror images of each other.
5. Change the start to y = 3 · 2ˣ. See which point moved to (0, 3).
6. Compare 2ˣ with x² for x from 1 to 6: 2, 4, 8, 16, 32, 64 and 1, 4, 9, 16, 25, 36.

If you are stuck, divide each value by the one before it. Is it always the same number?

## Common Misconceptions
- “2ˣ and x² are the same kind of growth.” In x² the base changes, and in 2ˣ the exponent changes. At x = 10 they give 100 and 1,024.
- “The curve touches the x-axis in the end.” The values 1/2, 1/4, 1/8 and so on never become 0.
- “A negative x gives a negative value.” The power 2⁻³ is 1/8.
- “4 · 3² is 12².” The power comes first: 4 · 9 = 36.
- “10% less each year means times 0.1.” There is 90% left, so multiply by 0.9.

## Questions

```yaml
- question: "What does the graph of y = 3ˣ do far to the left?"
  type: multiple-choice
  options:
    - "It reaches the x-axis and stays on it for good"
    - "It comes near the x-axis but never meets it"
    - "It goes below the x-axis and falls"
    - "It turns around and rises again"
  answer: 1
  explanation: "The values 3⁻¹ = 1/3, 3⁻² = 1/9 and so on get smaller but never reach 0. The x-axis is the line that the curve comes near. It is a horizontal asymptote. The curve never turns, since every step left divides by 3."

- question: "The rules y = (1/2)ˣ and y = 2⁻ˣ give different values."
  type: true-false
  answer: false
  explanation: "Since 1/2 is 2⁻¹, (1/2)ˣ is the same as 2⁻ˣ. At x = 3 both give 1/8."

- question: "At x = 5, x² is 25 and 2ˣ is 32. Why does 2ˣ run away from x² after that?"
  type: short-answer
  answer: "Each step doubles 2ˣ. The square of x also grows, but its factor from step to step gets smaller. From 10² to 11² it is only 1.21. So 2ˣ gains more and more."
  explanation: "From 100 to 121 is less than one and a half times as much. At x = 10 it is 1,024 against 100."
```

## Explainer

Fold a sheet of paper in half, then again and again. You get 1, 2, 4, 8, 16 layers.

Each fold multiplies the number of layers by 2. After x folds there are 2ˣ layers.

The small raised number is the **exponent**. It counts the factors. Here x stands there, so this is called an **exponential function**.

The general rule is

y = a · bˣ

The number a is the start, the value at x = 0, because b⁰ = 1. The number b is the factor for one step. It is called the base, and it is above 0 and not 1.

With a start above 0, a base above 1 gives **growth**. A base between 0 and 1 gives **decay**, which means shrinking by the same factor each time. The list 80, 40, 20, 10 follows y = 80 · (1/2)ˣ.

Go left on the graph of y = 2ˣ. The values are 1/2, 1/4, 1/8. They come near 0 and never get there. So the x-axis is the **horizontal asymptote**, a line that the graph approaches.

**One example from start to end.** A curve y = a · bˣ goes through (0, 5) and (2, 45), with b above 0.

At x = 0 you see that a = 5. Then 5 · b² = 45, so b² = 9 and b = 3. The rule is y = 5 · 3ˣ.

Check both points: 5 · 3⁰ = 5 and 5 · 3² = 5 · 9 = 45.

Percents work the same way. Growth by 10% each step means times 1.1. A loss of 10% means times 0.9.

To read a rule, put in x = 0 and x = 1. The first gives you the start. Comparing the two gives you the factor.

Real things follow such a rule only for a while. A dough stops rising, and a pond gets full.
