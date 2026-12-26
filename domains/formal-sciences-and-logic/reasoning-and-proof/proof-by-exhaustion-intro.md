---
id: proof-by-exhaustion-intro
title: Proof by Exhaustion
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: direct-proof-introduction
    type: hard
  - id: systematic-listing
    type: soft
builds-toward:
  - when-is-something-proven
  - proof-by-cases-exhaustion
  - proof-by-cases
tags: [proof, exhaustion, cases, enumeration]
stage: abstract-reasoning
status: validated
---

# Proof by Exhaustion

## Core Idea
Sometimes you prove a claim by cutting it into cases and settling each one. This is called proof by exhaustion, or proof by cases. To exhaust means to use up, so no case is left. With few cases you can check every single one. Endlessly many numbers can fall into two or three kinds, such as even and odd. The proof is good only if every number belongs to at least one case.

## How It's Best Learned
1. Take the claim “n × n + n is even for every whole number n.” Try 3, 4 and 10.
2. List the cases: n is even, or n is odd. Is any number left out?
3. Case 1: n = 2k. Then n × n + n = 4 × k × k + 2k = 2(2 × k × k + k). That is even.
4. Case 2: n = 2k + 1. Then n × n + n = 4 × k × k + 4k + 1 + 2k + 1.
That is 4 × k × k + 6k + 2 = 2(2 × k × k + 3k + 1), which is even.
5. Test with k = 1: 3 × 3 + 3 = 12, and 2 × (2 + 3 + 1) = 12.
6. Write: every whole number is even or odd, so the claim holds for all.

Stuck? Write the cases as headings first. Check the borders: 0, 1, equal numbers, numbers below 0.

## Common Misconceptions
- “I checked 1, 2, 3, 4 and 5, so I checked the cases.” That is true only if the claim speaks of no other numbers.
- “It works only when there are few things.” Endlessly many numbers can fall into two kinds, and then two cases are enough.
- “Positive and negative are all the numbers.” 0 is neither one. Look at the borders.
- “The cases must not overlap.” They may. A number treated twice does no harm, but a number left out does.

## Questions

```yaml
- question: "You want to prove a claim about all prime numbers with one digit by checking each. How many cases are there?"
  type: multiple-choice
  options:
    - "3"
    - "4"
    - "5"
    - "9"
  answer: 1
  explanation: "They are 2, 3, 5 and 7. The number 1 is not prime, and 9 = 3 × 3."

- question: "To prove something about all whole numbers by cases, you have to check endlessly many cases."
  type: true-false
  answer: false
  explanation: "You can sort the numbers into a few kinds, such as even and odd. Then you prove the claim once for each kind, with letters. Each kind holds endlessly many numbers."

- question: "Prove by checking all cases: for n = 1, 2, 3, 4, the number n × n is at most 20."
  type: short-answer
  answer: "n = 1: 1. n = 2: 4. n = 3: 9. n = 4: 16. All four are at most 20, and the claim speaks of no other numbers."
  explanation: "Here checking is a full proof, because there are only four cases. For n = 5 you get 25, but the claim says nothing about 5."
```

## Explainer

Can the square of a whole number end in 7? A square is a number times itself. You try 7 × 7 = 49, 13 × 13 = 169 and 27 × 27 = 729. None ends in 7. But there are endlessly many numbers. You cannot try them all.

Here is the idea. The last digit of n × n depends only on the last digit of n. So there are just ten cases:

- A number ending in 0 has a square ending in 0.
- 1 gives 1, and 2 gives 4.
- 3 gives 9, and 4 gives 6.
- 5 gives 5, and 6 gives 6.
- 7 gives 9, and 8 gives 4.
- 9 gives 1.

The digits 2, 3, 7 and 8 never turn up. Every whole number ends in one of the ten digits. So no square ends in 7, and you have proved it.

This is a proof by exhaustion, also called proof by cases. You check all the cases, and none is left out. It needs two things. The list of cases must be complete, and each case must be settled.

The usual thing to go wrong is a gap. “n is larger than 0, or smaller than 0” forgets 0. “a is larger, or b is larger” forgets equal numbers.

An overlap is no fault. “At most 10” and “at least 10” both hold the number 10, and that does no harm.

Five examples are something else. There nobody has looked at the other numbers.

Sometimes the list of cases is very long. Take a flat map. Neighbors are to have different colors. In 1976 Kenneth Appel and Wolfgang Haken proved that four colors are enough for any such map. They used a computer and a very long list of cases.
