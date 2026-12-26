---
id: invariants-and-monovariants-intro
title: Invariants and Monovariants
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: direct-proof-introduction
    type: hard
  - id: proof-by-contradiction-introduction
    type: soft
  - id: conjectures-and-testing
    type: soft
builds-toward:
  - loop-design-and-invariants
tags: [invariants, monovariants, problem-solving, proof]
stage: abstract-reasoning
status: validated
---

# Invariants and Monovariants

## Core Idea
Some puzzles can never be solved, and you can prove it without trying every way. An invariant is something no allowed move changes, such as a sum or “odd or even.” If start and goal differ in it, no way leads there. A monovariant goes only one way at each step. If it moves in whole steps toward a limit, the process must stop.

## How It's Best Learned
1. Lay six coins in a row: five heads and one tail. You may turn over any two at once.
2. Try for a few minutes to get all heads.
3. After each move, write down how many tails there are.
4. The number is always odd. Why? Turning two coins changes it by 2 or by 0.
5. All heads would mean 0 tails, and 0 is even. So it can never be done.
6. Now start with two tails, and it works.

Stuck on a new puzzle? Ask in this order: odd or even? A sum? A leftover after dividing? A coloring in two colors?

## Common Misconceptions
- “I tried a hundred times, so it is impossible.” Perhaps you missed a way. An invariant rules out all ways at once.
- “Start and goal agree, so it works.” Then this invariant does not rule it out. That is all. To show that it works, you have to show a way.
- “Anything that stays the same helps.” It helps only if start and goal differ in it.
- “A monovariant always changes by 1.” It may change by different amounts. What counts is that it never turns back.
- “Whatever gets smaller must stop.” You can halve a number forever. Whole numbers that shrink, but not below 0, must stop.

## Questions

```yaml
- question: "A pile of 100 coins is split into two piles, and so on, until all coins are single. At each split you write down the product of the two new piles. What is the sum of all these products?"
  type: multiple-choice
  options:
    - "99"
    - "100"
    - "4,950"
    - "5,050"
  answer: 2
  explanation: "Look at pairs of coins. A split into a and b coins parts exactly a × b pairs, and each pair is parted once. There are 100 × 99 ÷ 2 = 4,950 pairs. A small test: 3 coins give products 2 and 1, and 2 + 1 = 3 = 3 × 2 ÷ 2."

- question: "A monovariant may go up at one step and down at the next, as long as it ends lower than it began."
  type: true-false
  answer: false
  explanation: "It goes the same way at every step. If it also moves in whole steps toward a limit, the process has to stop."

- question: "A 3 by 3 grid holds eight plus signs and one minus sign. A move changes all signs in one row or one column. Can you reach nine plus signs?"
  type: short-answer
  answer: "No. Take a 2 by 2 block of the grid that holds the minus sign. A row or column runs through two fields of the block or through none. So each move changes 0 or 2 of its signs, and its number of minus signs stays odd: 1 or 3. For nine plus signs it would have to be 0."
  explanation: "The product of all nine signs does not help, because one move changes three signs and flips it. A good invariant is one that no move changes and in which start and goal differ. To find one, look at a smaller part."
```

## Explainer

Take an 8 by 8 checkerboard and cut off two opposite corners. That leaves 62 squares. A domino covers two neighboring squares. Can 31 dominoes cover them all? Max Black posed this puzzle in 1946.

Trying does not settle it, because there are very many ways. So look at the colors instead.

Two opposite corners have the same color. After you cut them off, 32 squares of one color are left and 30 of the other. Each domino covers two neighbors, so it always covers one square of each color.

Put down one domino, then another. Each time, one free square of each color is gone. So the free squares of the first color always number 2 more than those of the second. That difference is an invariant. An invariant is something that no allowed move changes.

At the goal no square is free. Both numbers would be 0, and the difference would be 0. So it can never be done.

This settles every try at once, so you do not have to test them one by one. Notice the two lines of the proof. First, say what each move does. Second, say what the start and the goal show.

The other tool is for a process that must end. Take a pile of 6 counters. Split piles until all counters are single. Each split makes one pile more, so the count goes from 1 to 6. After 5 splits it is over, whichever way you go. The number of piles is a monovariant. It only goes up, in whole steps, and it cannot pass 6.

Where should you look? Try odd or even, sums, leftovers when dividing, and colors.

If start and goal agree, nothing is settled yet. Look for a way, or for another invariant.
