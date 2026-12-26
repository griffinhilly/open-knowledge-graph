---
id: sequences-and-series-logic
title: Sequences and Series
domain: formal-sciences-and-logic
course: patterns-and-logic
prerequisites:
- id: pattern-rules
  type: hard
- id: growing-patterns
  type: hard
- id: number-patterns-logic
  type: soft
builds-toward:
- ordinal-reasoning
- step-by-step-instructions
tags:
- sequences
- series
- order
- patterns
stage: concrete-operations
status: validated
---

# Sequences and Series

## Core Idea
A sequence is a list in order, so 3, 5, 7 is not the same as 7, 5, 3. In a set only what is in it counts, not the order. A sequence may follow a rule, but it need not. A series is what you get when you put plus signs between the numbers of a sequence: 3 + 5 + 7, and its sum is 15.

## How It's Best Learned
1. Write the letters A, R and T on slips. Lay all the orders: ART, ATR, RAT, RTA, TAR, TRA.
2. How many are there? There are 6. How many sets are there? Only 1.
3. Make a list of things where the order matters, and of things where it does not.
4. Write the steps for putting on socks and shoes on slips. Which may trade places?
5. Go down a row: 400, 388, ?, 364. The step is 12, so the number is 376.
6. Add the first four numbers of 3, 6, 9, 12, 15. 3 + 6 + 9 + 12 = 30.
7. Add 1 to 10 from both ends. You get 5 pairs of 11.

If you are stuck, swap two things and ask whether it is still the same.

## Common Misconceptions
- You may think that the same numbers make the same sequence. 2, 4, 6 and 6, 4, 2 are different.
- You may think that the order always matters. Coins in a pocket are worth the same in any order.
- You may think that a sequence must have a rule. 1, 7, 3, 9 is a sequence too.
- You may mix up the fourth number and the sum of the first four. In 3, 6, 9, 12 the fourth is 12 and the sum is 30.
- You may think that a sequence must be made of numbers. Letters, notes and steps work too.

## Questions

```yaml
- question: "Is the sequence 2, 4, 6 the same as the sequence 6, 4, 2?"
  type: multiple-choice
  options:
    - "yes, the same numbers are in it"
    - "yes, all are even"
    - "no, the order is different"
    - "no, the second one has larger numbers in it"
  answer: 2
  explanation: "In a sequence the place counts. The first starts with 2, the second with 6. As sets they are the same."

- question: "A row starts at 10, and you take away 2 each time. What is the 5th number?"
  type: multiple-choice
  options:
    - "2"
    - "4"
    - "0"
    - "6"
  answer: 0
  explanation: "Write the row: 10, 8, 6, 4, 2. From the 1st number to the 5th are 4 steps of 2, and 10 − 8 = 2."

- question: "A sequence must always follow a pattern or rule."
  type: true-false
  answer: false
  explanation: "A list in order is enough. 3, 17, 1, 42 is a sequence without a rule. Only nobody can tell what comes next."

- question: "Name one list where the order matters and one where it does not. Say why."
  type: short-answer
  answer: "A phone number: with the digits in another order you call somebody else. A shopping list: in any order you come home with the same things."
  explanation: "To test it, swap two things in your mind and ask what changes."
```

## Explainer

Beads in a bag have no first and no last. Beads on a string do.

A bag is like a set, where only what is in it counts: the set of 3, 5 and 7 is the same as the set of 7, 5 and 3. A string is like a sequence: 3, 5, 7 and 7, 5, 3 are two different ones.

TAR, RAT and ART have the same letters. The order makes the word.

Three things have 6 orders. Each of the 3 can stand first, and for each of them there are 2 orders of the rest.

Here is a test. Swap two of them. If something changes, the order matters. For a phone number it does. For a shopping list it does not.

A rule makes a sequence easy to go on with: 400, 388, 376, where you take away 12 each time. If a number is missing, use the step from both sides. Without a rule it is still a sequence, only nobody can tell the next number.

Put plus signs between the numbers and you have a series: 3 + 6 + 9 + 12. Its sum is 30.

There is a trick when the step is always the same. Take 1 + 2 + … + 10. Pair 1 + 10, 2 + 9, 3 + 8, and so on. Each pair is 11, and 5 pairs make 55.

Why does it work? One side goes up by 1 while the other goes down by 1. It does not work for 1 + 2 + 4 + 8, where the steps differ.
