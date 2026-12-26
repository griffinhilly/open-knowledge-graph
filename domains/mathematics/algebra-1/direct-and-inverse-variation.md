---
id: direct-and-inverse-variation
title: Direct and Inverse Variation
domain: mathematics
course: algebra-1
prerequisites:
- id: proportional-relationships
  type: hard
- id: solving-multi-step-equations
  type: hard
- id: solving-proportions
  type: soft
- id: proportions
  type: soft
builds-toward:
- graphing-rational-functions
tags:
- variation
- direct
- inverse
- proportionality
- modeling
stage: abstract-reasoning
status: validated
---
# Direct and Inverse Variation

## Core Idea
In direct variation, y = kx, and the ratio y / x is always the same number k. Twice x gives twice y. In inverse variation, y = k / x, and the product x · y is always the same number k. Twice x gives half of y. The first graph is a straight line through (0, 0), and the second is a curve that never meets the axes. To check for inverse variation, look at the product, not just at “one goes up, one goes down”.

## How It's Best Learned
1. Make a table for y = 3x with x = 1, 2 and 4. Work out y / x in each line.
2. Make a table for y = 24 / x with x = 1, 2, 3, 4 and 6. Work out x · y.
3. Make one for y = 10 − x. Neither the ratio nor the product stays the same.
4. Find k from one pair. If y = 12 at x = 4, then k is 3 for direct and 48 for inverse.
5. Use k. At x = 6, the direct rule gives 18 and the inverse rule gives 8.
6. Take a story, such as speed and time for one road. Ask what stays the same.

If you get stuck, double x in your head. Does y double, halve or do something else?

## Common Misconceptions
- “y goes down, so it is inverse.” The rules y = 10 − x and y = −2x go down too. Test the product.
- “Inverse variation is y = −kx.” That is a straight line. Inverse variation is y = k / x.
- A straight line is direct variation only if it goes through (0, 0).
- “Inverse variation has a value at x = 0.” You cannot divide by 0.

## Questions

```yaml
- question: "Somebody says: “If y falls while x grows, it is inverse variation.” Which table shows that this is not always so?"
  type: multiple-choice
  options:
    - "x: 1, 2, 4 and y: 12, 6, 3"
    - "x: 2, 4, 5 and y: 10, 5, 4"
    - "x: 1, 2, 3 and y: −2, −4, −6"
    - "x: 1, 2, 4 and y: 8, 4, 2"
  answer: 2
  explanation: "Here y / x is −2 in each column, so it is direct variation, y = −2x. In the other tables the product stays the same: 12, 20 and 8."

- question: "A car has to go 300 km. How are its speed and its time tied?"
  type: multiple-choice
  options:
    - "direct variation: time is 300 times speed"
    - "inverse variation: speed times time is 300"
    - "direct variation: time divided by speed is 300"
    - "neither: speed plus time is 300 on every trip"
  answer: 1
  explanation: "Twice the speed halves the time. The product is the distance, 300 km."

- question: "The graph of direct variation always goes through (0, 0)."
  type: true-false
  answer: true
  explanation: "For x = 0 the rule y = kx gives y = 0. A line that misses (0, 0), such as y = 2x + 3, is linear but not direct variation."

- question: "Inverse variation means y = −kx."
  type: true-false
  answer: false
  explanation: "The rule y = −kx is a straight line with a fixed ratio, so it is direct variation. Inverse variation is y = k / x, with a fixed product."

- question: "You have a table. How do you find out whether it is direct variation, inverse variation or neither?"
  type: short-answer
  answer: "Work out y / x and x · y in each row. If y / x is always the same, it is direct. If x · y is always the same, it is inverse. Otherwise it is neither."
  explanation: "One row is never enough. The number that stays the same is k."
```

## Explainer

Two quantities can change together in many ways. Two of these ways are very common.

In direct variation, y = kx. The ratio y / x stays the same. Think of price and pounds: twice as many pounds cost twice as much. The graph is a straight line through (0, 0).

In inverse variation, y = k / x. The product x · y stays the same. Think of speed and time on one road: twice the speed takes half the time. The graph is a curve called a hyperbola. It has no value at x = 0.

To tell which one you have, work out y / x and x · y in at least two rows.

Here is a full example. Suppose y varies inversely with x, and y is 15 when x is 4. Find y when x is 10.

First find k from the pair you know:
k = 4 · 15 = 60

The rule is y = 60 / x. Put in 10:
y = 60 / 10 = 6

Check it. The product 10 · 6 is 60, the same as 4 · 15. Also, x grew, so y had to shrink.

Read the words closely. If the same numbers were direct variation, k would be 15 / 4 = 3.75. Then y at 10 would be 37.5.

Watch for a trap. In y = 10 − x the value of y falls while x grows. But the products for x = 1, 2 and 3 are 9, 16 and 21. So it is not inverse variation.

You meet both kinds in science. The stretch of a spring varies directly with its load, as long as it is not pulled too far. The pressure and volume of a gas kept at one temperature vary inversely.
