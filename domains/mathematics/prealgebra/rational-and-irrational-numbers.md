---
id: rational-and-irrational-numbers
title: Rational and Irrational Numbers
domain: mathematics
course: prealgebra
prerequisites:
  - id: square-roots-intro
    type: hard
  - id: converting-fractions-decimals-percents
    type: hard
  - id: rational-numbers-operations
    type: soft
builds-toward:
  - radical-expressions-simplifying
  - completeness-axiom
tags: [real-numbers, irrational-numbers, decimals, square-roots, number-system]
stage: abstract-reasoning
status: validated
---

# Rational and Irrational Numbers

## Core Idea
A rational number can be written as a fraction of two integers, the bottom not 0, as in 5 = 5/1, 0.75 = 3/4 and 0.333… = 1/3. Its decimal ends or repeats a block forever.

An irrational number is a real number that cannot be written so. Its decimal never ends and never repeats a block, as for √2 and π.

## How It's Best Learned
1. Turn 3/8, 2/11 and 1/7 into decimals by division. Write each remainder down.
2. See what happens. A remainder of 0 ends the decimal. A remainder that comes back makes the digits repeat.
3. Go back the other way. Set x = 0.444…, so 10x = 4.444…. Then 9x = 4 and x = 4/9.
4. Close in on √2: 1.4 × 1.4 = 1.96, and 1.5 × 1.5 = 2.25.
5. Sort √16, √15, 0.121212…, 22/7 and π. Work out what you can before you judge.
6. Put all five on a number line.

If you are stuck, ask: can I write it as a fraction of integers?

## Common Misconceptions
- “π is 22/7.” 22/7 = 3.1428… and π = 3.1415…, so 22/7 is only close.
- “Every root is irrational.” √16 = 4, and √(9/25) = 3/5.
- “A decimal that never ends is irrational.” 0.333… is 1/3. It must also never repeat a block.
- “0.1010010001… is rational, since it has a pattern.” No block repeats in it.
- “Irrational times irrational is irrational.” √2 × √2 = 2.

## Questions

```yaml
- question: "Which of these numbers is irrational?"
  type: multiple-choice
  options:
    - "√25"
    - "√7"
    - "−4/9"
    - "0.272727…"
  answer: 1
  explanation: "√25 = 5, and −4/9 is a fraction of integers. 0.272727… = 3/11 repeats. 7 is not a perfect square."

- question: "22/7 is exactly equal to π."
  type: true-false
  answer: false
  explanation: "22/7 is a fraction, so it is rational, and π is irrational. They differ from the third decimal place on: 3.142… and 3.141…"

- question: "Between which two neighboring tenths does √2 lie? How do you know?"
  type: short-answer
  answer: "Between 1.4 and 1.5, because 1.4 × 1.4 = 1.96 and 1.5 × 1.5 = 2.25."
  explanation: "2 lies between the two squares, so its root lies between the two numbers."

- question: "Write 0.444… as a fraction."
  type: short-answer
  answer: "4/9"
  explanation: "Set x = 0.444…, so 10x = 4.444…. The difference is 9x = 4, so x = 4/9. Every repeating decimal can be turned into a fraction like this."
```

## Explainer

Many numbers can be written as a fraction of two integers: 5 = 5/1, −3 = −3/1 and 0.75 = 3/4. These are the rational numbers. The word comes from “ratio”.

Their decimals end or repeat. Here is why. When you divide by 7, the only remainders are 0 to 6. A remainder of 0 ends the decimal. Any other one comes back at some time, and then the digits repeat.

You can go the other way, too. Here is one example from start to end. Let x = 0.181818…. Two digits repeat, so multiply by 100: 100x = 18.181818…. Subtract x, and the endless tails cancel: 99x = 18. So x = 18/99 = 2/11.

Not all numbers are like that. Take √2, the number whose square is 2. You know 1.4 × 1.4 = 1.96 and 1.5 × 1.5 = 2.25. So it lies between 1.4 and 1.5. Next try 1.41 and 1.42, and so on without end. No list of digits on paper can prove that it never repeats. A proof shows that no fraction has the square 2. It has been known since ancient Greece.

Such a number is irrational. So are √3, √5 and every root of a whole number that is not a perfect square. So is π.

Both kinds together are the real numbers, and they fill the number line.

Be careful with results. 1 + √2 is irrational. But √2 × √2 = 2 is not.
