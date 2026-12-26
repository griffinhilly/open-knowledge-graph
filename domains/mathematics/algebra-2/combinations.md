---
id: combinations
title: Combinations
domain: mathematics
course: algebra-2
prerequisites:
  - id: permutations
    type: hard
  - id: counting-principles-probability-and-statistics
    type: hard
builds-toward:
  - binomial-theorem
  - probability-with-combinatorics
tags: [combinatorics, combinations, counting, order-irrelevant]
stage: abstract-reasoning
status: validated
---

# Combinations

## Core Idea
A pizza with corn, ham and onion is the same as one with onion, corn and ham. The order does not matter. A choice in which only the group counts is called a combination. You count as if the order mattered, and then divide by the number of orders of one group. C(8, 3), read “8 choose 3”, is the number of groups of 3 out of 8: 56.

## How It's Best Learned
1. Write five first letters: A, B, C, D, E.

2. List all pairs with a plan: first all with A, then all others with B, and so on.

3. Count them. There are 10.

4. Compare with 5 × 4 = 20, and find each pair twice in it.

5. Write beside each pair the three letters that are left. Now you have all the groups of three.

6. Do it again with six letters, first by the rule, then by a list.

If you get stuck, take 2 out of 3 and write everything down. Work alone, or check your lists with a partner.

## Common Misconceptions
- “8 × 7 × 6 is the number of groups of 3.” This counts each group six times, once for each order.
- “For groups of 3 I divide by 3.” Three things have 3 × 2 × 1 = 6 orders.
- “C(9, 0) is 0.” To take nothing is one way to choose, so it is 1.
- “C(10, 7) is much larger than C(10, 3).” Whoever takes 7 leaves 3. Both are 120.
- “The word choose means that the order does not matter.” Look at what is done with the chosen. A captain and a deputy have different jobs.

## Questions

```yaml
- question: "Out of 8 people 3 are to carry the chairs. How many groups are possible?"
  type: multiple-choice
  options:
    - "336"
    - "56"
    - "112"
    - "24"
  answer: 1
  explanation: "8 × 7 × 6 = 336 counts each group six times. 336 / 6 = 56."

- question: "For 3 out of 10 people there are as many groups as there are ways to give out gold, silver and bronze."
  type: true-false
  answer: false
  explanation: "With medals the order counts: 10 × 9 × 8 = 720. Each group of 3 can get them in 6 ways, so there are 720 / 6 = 120 groups."

- question: "Explain without working it out why C(10, 7) = C(10, 3)."
  type: short-answer
  answer: "Whoever chooses 7 of 10 leaves 3. To each group of 7 belongs exactly one group of 3, the rest. So there are equally many."
  explanation: "That is handy: C(10, 3) is quicker to work out. 10 × 9 × 8 / 6 = 120, and so C(10, 7) is 120 too."
```

## Explainer

Three of eight friends may ride along. How many groups are there? It does not matter who is named first: “Ana, Ben, Kim” is the same group as “Kim, Ana, Ben”.

Start with a case that you can list: 2 out of the 5 letters A, B, C, D, E.

With A: AB, AC, AD, AE. Others with B: BC, BD, BE. With C: CD, CE. With D: DE.

Together that is 4 + 3 + 2 + 1 = 10.

Now use a rule. You have five choices for the first and four for the second: 5 × 4 = 20. But AB and BA have both been counted. Each pair is there twice, so 20 / 2 = 10.

Here is one example from start to end: 3 out of 8.

First, count as if the order mattered: 8 × 7 × 6 = 336.

Second, in how many orders can you write a group of three? ABC, ACB, BAC, BCA, CAB, CBA: 3 × 2 × 1 = 6.

Third, each group was counted 6 times: 336 / 6 = 56.

One writes C(8, 3) = 56 and reads it “8 choose 3”. Such a choice is called a combination, a group in which the order does not count.

When may you count like this? Swap two of the chosen. Does anything change? On a pizza nothing changes. On a winners’ stand it does, and then you must not divide.

There is also a mirror image. Whoever takes 3 of 8 leaves 5. So there are as many groups of 5 as of 3: C(8, 5) = C(8, 3) = 56. This saves work: C(20, 18) is C(20, 2) = 20 × 19 / 2 = 190.

At the edges, there is one way to take none and one way to take all. So C(8, 0) = 1 and C(8, 8) = 1.

With a condition, deal with the condition first. Does Ana have to come along? Then choose 2 more out of the other 7: C(7, 2) = 21.
