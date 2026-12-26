---
id: growing-patterns
title: Growing Patterns
domain: formal-sciences-and-logic
course: patterns-and-logic
prerequisites:
- id: number-patterns-logic
  type: hard
- id: shape-patterns
  type: hard
- id: pattern-rules
  type: soft
- id: patterns-and-sequences
  type: soft
builds-toward:
- sequences-and-series-logic
tags:
- patterns
- growth
- algebra-readiness
- visual
stage: concrete-operations
status: validated
---

# Growing Patterns

## Core Idea
A growing pattern gets larger at each step, by a rule. Look at the jumps between the steps: they can be the same each time, larger each time or smaller each time. A picture shows you what is new and what stays. With the step number you can find a far step without all the steps before it.

## How It's Best Learned
1. Draw a pool of 1 square with a row of tiles all around it. That takes 8 tiles.
2. Do it with a pool of 2 by 2, then 3 by 3. They take 12 and 16 tiles.
3. Write a table with the step number and the number of tiles.
4. Write the jumps: 4 and 4.
5. Color what stays the same, the four corners.
6. Say step 10 without drawing it. 4 sides of 10 and 4 corners make 44.
7. Fold a sheet again and again and count the layers: 1, 2, 4, 8. What do the jumps do?

If you are stuck, write the jump between each two numbers.

## Common Misconceptions
- You may think that every pattern grows by the same. 1, 3, 6, 10 has the jumps 2, 3 and 4.
- You may look at the numbers and not at the jumps. 5, 14, 21, 26 grows by less each time: 9, 7, 5.
- You may add the last jump again. After 1, 3, 6, 10 comes 15, with a jump of 5.
- You may double step 5 to get step 10. Pool 5 has 24 tiles and pool 10 has 44, not 48, because the corners are there only once.
- You may take the number of jumps for the step number. Step 1 has no jump before it.

## Questions

```yaml
- question: "Stairs of blocks: 1, 3, 6, 10. How many blocks are added each time?"
  type: multiple-choice
  options:
    - "always 2 blocks, as at the start"
    - "always 3 blocks, as in the middle"
    - "2, then 3, then 4"
    - "4, then 3, then 2"
  answer: 2
  explanation: "3 − 1 = 2, 6 − 3 = 3, 10 − 6 = 4. Each jump is one larger. The next number is 10 + 5 = 15."

- question: "A growing pattern adds 4 tiles at each step. Step 1 has 4 tiles. How many tiles does step 7 have?"
  type: multiple-choice
  options:
    - "24 tiles"
    - "28 tiles"
    - "32 tiles"
    - "16 tiles"
  answer: 1
  explanation: "The number of tiles is 4 times the step number. For step 7 that is 4 × 7 = 28."

- question: "A repeating pattern and a growing pattern are the same thing because both follow rules."
  type: true-false
  answer: false
  explanation: "Red, blue, red, blue comes again and again and does not get larger. 1, 3, 5, 7 gets larger at each step."

- question: "A pool of 1 by 1 needs 8 tiles around it, 2 by 2 needs 12, 3 by 3 needs 16. How many does 10 by 10 need, and why?"
  type: short-answer
  answer: "44. Each of the four sides has 10 tiles, that is 40, and there are 4 corners."
  explanation: "You could also start at 8 and add 4 nine times: 8 + 36 = 44."
```

## Explainer

A wall that repeats red, blue, red, blue does not grow. Stairs do.

Build stairs of blocks and count: 1, 3, 6, 10. Each time you add one more block than before. Write the jumps under the numbers: 2, 3, 4. So the next jump is 5, and the next number is 15.

Some patterns grow by the same each time. 8, 12, 16 always grows by 4.

Some grow by less each time. 5, 14, 21, 26 has the jumps 9, 7, 5. It still gets larger.

Some double: 1, 2, 4, 8, 16. Each jump is as large as the number before it.

Think of tiles around a square pool. Why does the number grow by 4? Each of the four sides gets one more tile, and the corners stay. So for any pool you take 4 times the width and 4 more. Pool 10 has 44 tiles.

This rule has two steps, times and then plus. Test it on step 1: 4 × 1 + 4 = 8.

You can go backward too. Which pool needs 60 tiles? Take away the 4 corners, which leaves 56. 56 ÷ 4 = 14.

Not every number comes up. 61 tiles never fit exactly.
